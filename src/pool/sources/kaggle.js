// Track B pool — Kaggle source (own code, no steal).
// Keyed auth/reachability probe for the Kaggle API (future P6 GPU path:
// kernels push/status runs here). Creds in the P3 vault under "kaggle" (slot A)
// plus "kaggle2".."kaggle6" (slots B-F, overflow/failover): NEW system preferred — bare
// "KGAT_..." access token (or JSON {token}), sent as `Authorization: Bearer`.
// Legacy {u,k} (username + kaggle.json key) still accepted via HTTP Basic.
// KGAT_ sent as Basic 401s — that was the 2026-11-11 failure (new token saved
// as a legacy key).
// Probe = tiny AUTH-GATED kernels/list read (datasets/list is PUBLIC and
// proves nothing — it 200s with no credentials at all, so it must never
// be the probe). Kernel submit/poll comes with the GPU wiring, not here.
// 401/403 -> vault.markAuthFailure (dead + re-paste prompt), per slot.
// Keys live ONLY in the visitor's local IndexedDB (kv-plugin, per-generator
// origin partition). Nothing here holds, logs, or transmits key material
// except as the Authorization header. Six slots, no keys in repo/scratch/DOM.
(function () {
"use strict";

var ENDPOINT_BASE = "https://www.kaggle.com/api/v1";
var PROVIDER_LINK = "https://www.kaggle.com/account";
var CALL_TIMEOUT_MS = 30000;

function transport() {
  try {
    if (typeof window !== "undefined" && window.root && window.root.superFetch) return window.root.superFetch;
  } catch (e) { /* fall through */ }
  return (typeof fetch !== "undefined" ? fetch : null);
}

function nowFn() {
  if (typeof performance !== "undefined" && performance.now) return function () { return performance.now(); };
  return function () { return Date.now(); };
}

var KAGGLE_SLOTS = ["kaggle", "kaggle2", "kaggle3", "kaggle4", "kaggle5", "kaggle6"];

function parseRaw(raw) {
  if (!raw) return { error: "no-key" };
  var t = String(raw).trim();
  if (!t) return { error: "no-key" };
  // Bare new-system token pasted directly.
  if (/^KGAT_/.test(t) && t.charAt(0) !== "{") return { creds: { token: t } };
  try {
    var c = JSON.parse(raw);
    if (c && c.token) return { creds: { token: String(c.token).trim() } };
    if (c && c.t) return { creds: { token: String(c.t).trim() } };
    // New token nested in the legacy-shaped slot.
    if (c && c.k && /^KGAT_/.test(String(c.k).trim())) return { creds: { token: String(c.k).trim() } };
    if (c && c.u && c.k) return { creds: { u: c.u, k: c.k } };
    return { error: "bad-creds" };
  } catch (e) { return { error: "bad-creds" }; }
}

function getCreds(slot) {
  var V = window.__pool && window.__pool.vault;
  if (!V) return Promise.resolve({ error: "no-vault" });
  slot = slot || "kaggle";
  if (KAGGLE_SLOTS.indexOf(slot) < 0) return Promise.resolve({ error: "bad-slot" });
  return V.getKey(slot).then(function (raw) {
    var r = parseRaw(raw);
    if (!r.error) r.slot = slot;
    return r;
  });
}

// getCredsAll() -> {slot: {creds}|{error}} for A-F, key material never leaves
// except through the single accessor path (callers use .creds only as headers).
// getCredsBoth() kept as an alias (same full map) for older callers.
function getCredsAll() {
  return Promise.all(KAGGLE_SLOTS.map(getCreds)).then(function (rs) {
    var out = {};
    for (var i = 0; i < KAGGLE_SLOTS.length; i++) out[KAGGLE_SLOTS[i]] = rs[i];
    return out;
  });
}
function getCredsBoth() {
  return getCredsAll();
}

// test(slot) -> auth/reachability via a tiny AUTH-GATED kernels/list read.
// (datasets/list answers 200 with no credentials — never use it as a probe.)
// ok: {ok:true, wallMs, slot, detail}. fail: {ok:false, reason, ...} (never throws).
function test(slot) {
  slot = slot || "kaggle";
  var t0 = nowFn()();
  function done(base) { base.slot = slot; base.wallMs = nowFn()() - t0; return base; }
  return getCreds(slot).then(function (g) {
    if (g.error) {
      var r = { reason: g.error };
      if (g.error === "no-key") { r.needsKey = true; r.needs = "KGAT_ access token (or legacy username+key)"; r.providerLink = PROVIDER_LINK; }
      return done(r);
    }
    var t = transport();
    if (!t) return done({ ok: false, reason: "no-transport" });
    var auth = g.creds.token ? "Bearer " + g.creds.token
      : "Basic " + btoa(unescape(encodeURIComponent(g.creds.u + ":" + g.creds.k)));
    var finished = false;
    return new Promise(function (resolve) {
      var timer = setTimeout(function () {
        if (!finished) { finished = true; resolve(done({ ok: false, reason: "timeout>" + CALL_TIMEOUT_MS + "ms" })); }
      }, CALL_TIMEOUT_MS);
      function finish(x) { if (!finished) { finished = true; clearTimeout(timer); resolve(done(x)); } }
      Promise.resolve(t(ENDPOINT_BASE + "/kernels/list?pageSize=1", {
        method: "GET", headers: { "Authorization": auth }
      })).then(function (resp) {
        if (!resp) { finish({ ok: false, reason: "no-response" }); return; }
        if (resp.status === 401 || resp.status === 403) {
          var V = window.__pool && window.__pool.vault;
          if (V) V.markAuthFailure(slot, String(resp.status));
          finish({ ok: false, reason: "auth-" + resp.status, needsRePaste: true, providerLink: PROVIDER_LINK });
          return;
        }
        if (!resp.ok) { finish({ ok: false, reason: "http-" + resp.status }); return; }
        return resp.json().then(function (j) {
          var n = Array.isArray(j) ? j.length : -1;
          finish({ ok: true, detail: "kernels/list auth ok, entries=" + n });
        }, function (e) { finish({ ok: false, reason: "bad-json: " + String((e && e.message) || e).slice(0, 120) }); });
      }, function (e) { finish({ ok: false, reason: "net: " + String((e && e.message) || e).slice(0, 120) }); });
    });
  });
}

window.__pool = window.__pool || {};
window.__pool.sources = window.__pool.sources || {};
window.__pool.sources.kaggle = {
  test: test, getCreds: getCreds, getCredsBoth: getCredsBoth, getCredsAll: getCredsAll,
  SLOTS: KAGGLE_SLOTS.slice(),
  PROVIDER_LINK: PROVIDER_LINK, keyed: true, kind: "gpu-future"
};
})();
