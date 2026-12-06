// alien-graph queries — runs in execute_js. Set globalThis.Q = {op:"lineage"|"dependents"|"orphans", file, kinds?} then run.
async function load() {
  const txt = await fs.readTextFile("src/tools/alien-graph/edges.jsonl");
  return txt.split("\n").filter(l => l.trim()).map(l => JSON.parse(l));
}
function lineage(edges, f) {
  const seen = new Set(), out = [];
  const walk = x => {
    for (const e of edges) if (e.s === x && !seen.has(e.o + e.r)) {
      seen.add(e.o + e.r); out.push(e.r + " -> " + e.o); walk(e.o);
    }
  };
  walk(f); return out;
}
function dependents(edges, f) {
  const seen = new Set(), out = [];
  const walk = x => {
    for (const e of edges) if (e.o === x && !seen.has(e.s + e.r)) {
      seen.add(e.s + e.r); out.push(e.s + " (" + e.r + ")"); walk(e.s);
    }
  };
  walk(f); return out;
}
async function orphans(edges) {
  const files = (await fs.listFiles()).map(f => f.path)
    .filter(p => p.startsWith("src/evidence/alien/") || p.startsWith("src/evidence/bigmonty-port") || p.startsWith("src/evidence/next-steps/") || p.startsWith("src/tools/kernels/kaggle-a"));
  const rel = f => f.replace(/^src\/(evidence|tools\/kernels)\//, "").replace(/^kernels\//, "tools/kernels/");
  const touched = new Set();
  for (const e of edges) { touched.add(e.s); touched.add(e.o); }
  const norm = new Set([...touched].map(t => "src/" + (t.startsWith("tools/") ? t : "evidence/" + t)));
  return files.filter(f => !norm.has(f)).sort();
}
// Driver (caller supplies Q): set globalThis.Q = {op, file} then:
//   const edges = await load();
//   lineage(edges, Q.file) | dependents(edges, Q.file) | await orphans(edges)
