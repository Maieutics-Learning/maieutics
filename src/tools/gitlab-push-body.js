// GitLab overlay push body — runs inside live page via page_eval (async fn body).
// Expects injected globals: __PATHS__ (src/** list), __STAGED__ {path:text},
// __MSG__, __PROJECT_PATH__ (e.g. "owner/maieutics" or ""), __VISIBILITY__
// ("public"/"private"), __CREATE__ (bool). Token from vault "gitlab" slot,
// in-page only; never returned. Overlay: creates/updates changed files only,
// never deletes remote-only paths (same policy as GitHub pushes).
let TOKEN = await window.__pool.vault.getKey("gitlab");
if (!TOKEN) {
  const gh = await window.__pool.vault.getKey("github");
  if (gh && gh.indexOf("glpat-") === 0) TOKEN = gh;
}
if (!TOKEN) return { error: "no GitLab PAT in vault (paste a glpat- token into any vault box - it auto-files under GitLab - then Test)" };
const BASE = "https://gitlab.com/api/v4";
const H = { Authorization: "Bearer " + TOKEN, Accept: "application/json", "Content-Type": "application/json" };
async function gl(method, path, body) {
  const r = await fetch(BASE + path, { method: method, headers: H, body: body ? JSON.stringify(body) : undefined, cache: "no-store" });
  const t = await r.text();
  let j = null; try { j = JSON.parse(t); } catch (e) {}
  if (!r.ok) { const err = new Error(method + " " + path + " HTTP " + r.status + " " + ((j && (j.message || j.error)) || t.slice(0, 200))); err.status = r.status; throw err; }
  return j;
}
async function sha1hex(bytes) {
  const pre = new TextEncoder().encode("blob " + bytes.length + "\0");
  const all = new Uint8Array(pre.length + bytes.length);
  all.set(pre, 0); all.set(bytes, pre.length);
  const d = await crypto.subtle.digest("SHA-1", all);
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, "0")).join("");
}
function b64(bytes) {
  let bin = "";
  const CH = 32768;
  for (let i = 0; i < bytes.length; i += CH) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
  return btoa(bin);
}
const me = await gl("GET", "/user");
const username = me.username;
let project = null, created = false;
if (__PROJECT_PATH__) {
  try { project = await gl("GET", "/projects/" + encodeURIComponent(__PROJECT_PATH__)); }
  catch (e) { if (!__CREATE__ || e.status !== 404) throw e; }
}
if (!project && !__PROJECT_PATH__) {
  const mine = await gl("GET", "/users/me/projects?per_page=100&search=maieutics");
  project = (mine || []).find(p => p.path_with_namespace === username + "/maieutics") || null;
  if (project && __PROJECT_PATH__ !== "" && project.path_with_namespace !== __PROJECT_PATH__) project = null;
}
if (!project && __CREATE__) {
  const wantPath = __PROJECT_PATH__ || (username + "/maieutics");
  const parts = wantPath.split("/");
  const body = { name: parts[parts.length - 1], path: parts[parts.length - 1], visibility: __VISIBILITY__ || "private" };
  if (parts.length > 1 && parts.slice(0, -1).join("/") !== username) {
    const nsPath = parts.slice(0, -1).join("/");
    let ns = null;
    try { ns = await gl("GET", "/namespaces/" + encodeURIComponent(nsPath)); } catch (e) { return { error: "namespace not found: " + nsPath + " (status " + (e.status || "?") + ")", user: username }; }
    body.namespace_id = ns.id;
  }
  project = await gl("POST", "/projects", body);
  created = true;
}
if (!project) return { error: "GitLab project not found and __CREATE__ is false", user: username, wantedPath: __PROJECT_PATH__ || (username + "/maieutics") };
const pid = project.id;
let branchExists = true;
try { await gl("GET", "/projects/" + pid + "/repository/branches/main"); } catch (e) { branchExists = false; }
async function remoteTree() {
  const map = new Map();
  if (!branchExists) return map;
  let page = 1;
  for (;;) {
    const items = await gl("GET", "/projects/" + pid + "/repository/tree?recursive=true&ref=main&per_page=100&page=" + page);
    for (const it of items) if (it.type === "blob") map.set(it.path, it.id);
    if (!items || items.length < 100) break;
    page++;
  }
  return map;
}
const remote = await remoteTree();
const localSha = new Map();
const changed = [];
async function consider(path, bytes) {
  const sha = await sha1hex(bytes);
  localSha.set(path, sha);
  const rem = remote.get(path);
  if (!rem || rem !== sha) changed.push({ path: path, sha: sha, bytes: bytes, existed: !!rem });
}
for (const p of __PATHS__) {
  const r = await fetch(encodeURI(p), { cache: "no-store" });
  if (!r.ok) throw new Error("local fetch failed " + p + " HTTP " + r.status);
  await consider(p, new Uint8Array(await r.arrayBuffer()));
}
for (const p of Object.keys(__STAGED__)) await consider(p, new TextEncoder().encode(__STAGED__[p]));
const pats = [/ghp_[A-Za-z0-9]{20,}/, /github_pat_[A-Za-z0-9_]{20,}/, /AKIA[0-9A-Z]{16}/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /sk-[A-Za-z0-9]{20,}/, /glpat-[A-Za-z0-9_-]{15,}/];
const hits = [];
for (const c of changed) {
  if (c.bytes.length > 3000000) continue;
  let s = "";
  try { s = new TextDecoder("utf-8", { fatal: true }).decode(c.bytes); } catch (e) { continue; }
  for (const re of pats) if (re.test(s)) hits.push(c.path);
}
if (hits.length) return { error: "secret-pattern hits, aborted before any write", hits: [...new Set(hits)], user: username, project: project.path_with_namespace, changedCount: changed.length };
if (!changed.length) return { ok: true, note: "nothing changed vs GitLab remote", user: username, project: project.path_with_namespace, projectId: pid, created: created, branchExists: branchExists };
// chunk commits by raw bytes
const chunks = [];
let cur = [], curBytes = 0;
for (const c of changed) {
  if (cur.length && (cur.length >= 100 || curBytes + c.bytes.length > 1500000)) { chunks.push(cur); cur = []; curBytes = 0; }
  cur.push(c); curBytes += c.bytes.length;
}
if (cur.length) chunks.push(cur);
const commits = [];
for (let i = 0; i < chunks.length; i++) {
  const res = await gl("POST", "/projects/" + pid + "/repository/commits", {
    branch: "main",
    commit_message: __MSG__ + " (chunk " + (i + 1) + "/" + chunks.length + ")",
    actions: chunks[i].map(c => ({ action: c.existed ? "update" : "create", file_path: c.path, content: b64(c.bytes), encoding: "base64" }))
  });
  commits.push(res.id);
}
branchExists = true;
const remote2 = await remoteTree();
let mismatches = 0; const mismSample = [];
for (const [p, sha] of localSha) {
  if (remote2.get(p) !== sha) { mismatches++; if (mismSample.length < 20) mismSample.push(p); }
}
return {
  ok: true,
  user: username,
  project: project.path_with_namespace,
  projectId: pid,
  created: created,
  branchExistedNow: true,
  changedCount: changed.length,
  chunkCount: chunks.length,
  commits: commits,
  verified: { checked: localSha.size, mismatches: mismatches, mismSample: mismSample }
};
