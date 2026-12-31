// Stage 3B V4 CONF driver — NOT FIRED. Derived from countersigned v4 calib
// driver (1c31c5cfdc8f26eba0135d824a64e77119140a88137e92a9d60ce0b349ef1174)
// per stage3-3B-v4-conf-prereg-DRAFT.md (post-patch 5372ff1b...). Status:
// parse-checked constructed-only + non-reserved diagnostic smoke seeds 1-3 only;
// ZERO reserved seeds scored. Fires only after owner countersign naming this
// driver hash + separate fire order -> x2 bit-identical on seeds 130001-130040.
// MINIMAL DIFFS vs v4 calib driver: seeds 130001-130040; scope/mode/verdict
// strings (3B-V4-CONF-PASS/FAIL). GM0 frozen prefix (identity 120/120, GM0
// 068a7f88), G1 16762d35, FULL BIC K + 4-start EM, FROZEN-k3, nb+B13,
// rand+B13, probes, x2 bit-identical execution and ALL gate bars unchanged.
// Stage 3B V4 CALIB driver — NOT FIRED. Derived from countersigned v4 scan
// driver (77e0c066df250946bdb5bc608b67d48624126343db493610f4a0779364a4a716)
// per stage3-3B-v4-calib-prereg-DRAFT.md (post-patch 2725ac6d...). Status:
// parse-checked constructed-only + non-reserved diagnostic smoke seeds 1-3 only;
// ZERO reserved seeds scored. Fires only after owner countersign naming this
// driver hash + separate fire order -> x2 bit-identical on seeds 129001-129040.
// MINIMAL DIFFS vs v4 scan driver: seeds 129001-129040; runBlock() called twice
// with row-by-row JSON.stringify assert (x2 bit-identical); frozen-gate verdict
// evaluation (3B-V4-CALIB-PASS/FAIL); scope/mode/replication fields. GM0 frozen
// prefix (identity 120/120, GM0 068a7f88), G1 16762d35, FULL BIC K + 4-start EM,
// FROZEN-k3, nb+B13, rand+B13, probes and ALL gate bars are verbatim unchanged.
// Stage 3B V4 SCAN driver — REPORT-ONLY, NOT FIRED. Derived from countersigned
// stage3-3B-v3-scan-driver.js (8e7c2e9b...) per stage3-3B-v4-prereg-DRAFT.md.
// Status: parse-checked constructed-only + non-reserved diagnostic smoke seeds 1-3 only;
// ZERO reserved seeds scored. Fires only after owner countersign naming this driver
// hash + separate fire order. MINIMAL DIFFS vs v3: FULL-side BIC K selection over
// K in {3,4,5} with 4-start missing-data soft SBM EM (lambda=10, R=8) replacing
// v3 single-start EM with eigengap K; seeds 128001-128040; scope/mode/diagnostics.
// Historical driver headers below are retained verbatim for provenance.
// Stage 3B V3 SCAN driver — REPORT-ONLY, NOT FIRED. Derived from countersigned
// stage3-3B-v2-scan-driver.js (7eaefbc3...) per stage3-3B-v3-prereg-DRAFT.md.
// Status: parse-checked + smoke-tested on NON-RESERVED diagnostic seeds 1-3 only;
// ZERO reserved seeds scored. Fires only after owner countersign naming this
// driver hash + separate fire order. MINIMAL DIFFS vs v2: missing-data soft SBM
// EM (K=selected K, lambda=10, R=8) on observed door rows of visited rooms
// replaces v2 R=2 majority smoothing on FULL only; seeds 125001-125040; scope.
// Historical driver headers below are retained verbatim for provenance.

// Stage 3B V2 SCAN driver — REPORT-ONLY, NOT FIRED. Derived from countersigned
// stage3-3B-v1-scan-driver.js (51c7a44d8870360cf1c4bf19b3962f70) per battery-complete patched
// stage3-3B-v2-prereg-DRAFT.md. Status: parse-checked + smoke-tested on NON-RESERVED diagnostic seeds
// 1-3 only; ZERO reserved seeds scored. Fires only after owner countersign naming this driver hash +
// separate fire order. SCAN REPORT-ONLY: files G1 adjHash, selected-K distribution, R=2 diagnostics,
// and both comparison summaries; asserts no PASS/FAIL and sets no bar.
// MINIMAL DIFFS vs v1 driver: (1) frozen GM0 prefix verbatim UNCHANGED (identity assert 120/120 +
// GM0 068a7f88); (2) pickKByEigengap replaced by absolute-eigengap K in {3,4,5} (d(K)=mu_K-mu_(K-1),
// mu_0:=0, fallback K=3 if m<3); (3) added obsAdjacency + smoothLabels(ev, model, 2) applied to FULL
// model only (immutable lab_old -> lab_new synchronous sweeps over observed doors); (4) seeds 122001-122040;
// (5) mode/scope/verdict/spec strings + smoothingSweeps field. Everything else verbatim.

// Stage 3A V5 CONF5 driver — derived from stage3-3A-calib5-driver.js (7fc92472, crash fix inherited) per stage3-3A-conf5-prereg.md (battery complete 3/3, 2026-12-29).
// NOT RUN at build: parse-checked constructed-only. Fires only on owner countersign naming this hash + separate fire order.
// GATES (all must pass, carried UNCHANGED from calib5 / fixed by parent v5 prereg 4db3b61f): pooled FULL-FROZEN changed gap >= +100 probes;
// sign v4 exact one-sided p <= 4598479/2^40 AND W>=28; exact perm p<.01 (DP, one-sided);
// retention FULL>=FROZEN-0.05; rig pooled nb+B13 > rand+B13 (changed+unchanged probes). Verdict CONF5-PASS/FAIL in ledger.
// DIFFS vs calib5 driver (only these): (1) seeds 118001-118040; (2) mode/scope/verdict strings. Crash fix, DP perm, rig arm, frozen components otherwise identical.
// CRASH FIX INHERITED (2026-12-27, first scan5 fire attempt, NO ledger/scores produced): continuePolicy left `next` undefined
// when the walker reached a room isolated in adj2 (seed 116032: room 40's only door rewired away, none added) ->
// TypeError on discover(undefined). Fix: no doors in adj2 => walker stays in place that step (next=cur), preserving
// the 48-step walk. Patched scan driver 907eb46e superseded countersigned 84e25385 pre-ledger; calib5 driver 7fc92472
// inherited the fix and fired cleanly. Disclosed in scan5 closeout and calib5/conf5 preregs.
// Stage 3A V5 CALIB5 driver — derived from PATCHED stage3-3A-v5-scan-driver.js (907eb46e, crash fix inherited) per stage3-3A-calib5-prereg.md (battery complete 3/3, 2026-12-29).
// NOT RUN at build: parse-checked constructed-only. Fires only on owner countersign naming this hash + separate fire order.
// GATES (all must pass): pooled FULL-FROZEN changed gap >= +100 probes (fixed by parent v5 prereg, scan5 +101 sets no bar);
// sign v4 exact one-sided p <= 4598479/2^40 AND W>=28; exact perm p<.01 (DP, one-sided);
// retention FULL>=FROZEN-0.05; rig pooled nb+B13 > rand+B13 (changed+unchanged probes). Verdict CALIB5-PASS/FAIL in ledger.
// DIFFS vs patched v5 scan driver (only these): (1) seeds 117001-117040; (2) mode/scope/verdict strings;
// (3) signV4 diagnostic promoted to GATE + pooled/perm/retention/rig gates + verdict CALIB5-PASS/FAIL.
// CRASH FIX INHERITED (2026-12-27, first scan5 fire attempt, NO ledger/scores produced): continuePolicy left `next` undefined
// when the walker reached a room isolated in adj2 (seed 116032: room 40's only door rewired away, none added) ->
// TypeError on discover(undefined). Fix: no doors in adj2 => walker stays in place that step (next=cur), preserving
// the 48-step walk. Countersigned scan driver hash 84e25385 was superseded by patched 907eb46e pre-ledger; disclosed in
// scan5 closeout and calib5 prereg. Calib5 driver builds on 907eb46e, NOT on 84e25385.
// Stage 3A V5 SCAN driver — derived from stage3-3A-v4-scan-driver.js per stage3-3A-v5-prereg.md (battery complete 3/3).
// NOT RUN at build: parse-checked constructed-only. Fires only on owner countersign naming this hash + separate fire order.
// SCAN5 REPORT-ONLY: records signV4 diagnostic (exact one-sided p <= 4598479/2^40 AND W>=28), pooled gap, DP perm, rig totals. No PASS/FAIL asserted.
// V5 pooled bar is FIXED absolute >= +100 (calib5/conf5), NOT derived from scan5 pooled (v5 prereg). Scan5 pooled sets no bar.
// DIFFS vs v4 scan driver (only these): (1) seeds 116001-116040; (2) mode/scope/verdict strings. DP perm, rig arm, signV4
// diagnostic, frozen components otherwise identical.
// CRASH FIX (2026-12-27, first scan5 fire attempt, NO ledger/scores produced): continuePolicy left `next` undefined
// when the walker reached a room isolated in adj2 (seed 116032: room 40's only door rewired away, none added) ->
// TypeError on discover(undefined). Fix: no doors in adj2 => walker stays in place that step (next=cur), preserving
// the 48-step walk. Countersigned driver hash superseded by this fix; disclosed in scan5 closeout.
// Stage 3A V4 SCAN driver — derived from stage3-3A-v3-scan-driver.js per stage3-3A-v4-prereg.md (battery complete 3/3).
// NOT RUN at build: parse-checked constructed-only. Fires only on owner countersign naming this hash + separate fire order.
// SCAN4 REPORT-ONLY: records signV4 diagnostic (exact one-sided p <= 4598479/2^40 AND W>=28), pooled gap, DP perm, rig totals. No PASS/FAIL asserted.
// DIFFS vs v3 scan driver (only these): (1) seeds 114001-114040; (2) mode/scope; (3) signV3 diagnostic replaced by signV4
// diagnostic (exact binomial tail vs alpha, definition from v4 prereg). DP perm, rig arm, frozen components otherwise identical.
// Stage 3A V3 SCAN driver — derived from stage3-3A-v2-scan-driver.js per stage3-3A-v3-prereg.md (battery complete 3/3).
// NOT RUN at build: parse-checked constructed-only. Fires only on owner countersign naming this hash + separate fire order.
// SCAN3 REPORT-ONLY: records signV3 diagnostic (S=W+T/2>=34 AND W>=28), pooled gap, DP perm, rig totals. No PASS/FAIL asserted.
// DIFFS vs v2 scan driver (only these): (1) seeds 111001-111040; (2) mode/scope; (3) signV2 diagnostic replaced by signV3
// diagnostic (definition from v3 prereg). DP perm, rig arm, frozen components otherwise identical.
// Stage 3A V2 SCAN driver — derived from stage3-3A-calib-driver.js per stage3-3A-v2-prereg.md (battery complete 3/3).
// NOT RUN at build: parse-checked constructed-only. Fires only on separate owner fire order after countersign.
// SCAN2 REPORT-ONLY: records W/L/T + v2 sign diagnostic (n'>=36 AND W>=ceil(0.85*n')), pooled gap, DP perm, rig totals.
// Asserts NO PASS/FAIL. Calib2 draft derives pooled bar = scan2 pooled - 5 (v2 prereg rule); calib2 driver gates then.
// DIFFS vs calib driver (only these): (1) seeds 108001-108040 scan2 block; (2) mode/scope strings;
// (3) gates block replaced by signV2 diagnostic + verdict SCAN2-REPORT-ONLY. DP perm + rig arm inherited unchanged.
// Stage 3A CALIB driver — derived from stage3-3A-driver-v02.js (scan, ledger 4a6118b5) per stage3-3A-calib-prereg.md.
// NOT RUN at build: parse-checked constructed-only. Fires only on owner countersign naming this hash + separate fire order.
// GATES (all must pass): pooled FULL-FROZEN changed gap >= +102 probes; sign >=34/40; exact perm p<.01 (DP, one-sided);
// retention FULL>=FROZEN-0.05; rig pooled nb+B13 > rand+B13 (changed+unchanged probes). Verdict CALIB-PASS/CALIB-FAIL in ledger.
// DIFFS vs scan driver (only these): (1) exactPermP overflow (1<<40) replaced by exact DP sign-flip over scaled-integer sums
// (counts <2^53 for n=40); (2) rig arm added: rand policy trace48 adj1 evidence + B13, pooled accuracy vs nb arm rigNb/rigRand;
// (3) seeds 106001-106040; (4) mode/scope/verdict+gates summary. Frozen components, arms, probes, metrics otherwise identical.
// Scan driver D2a door-list fix already present in the source file and inherited unchanged.
// Stage 3A driver v0.2 — SCAN mode (report-only). Bound to stage3-prereg-v0.2-DRAFT.md (battery-complete, countersign PENDING).
// NOT RUN by construction of this build step: parse-checked constructed-only (AsyncFunction compile, never invoked).
// FIRES only on separate explicit owner fire order after countersign naming this file hash.
// Frozen components embedded verbatim (documented diffs only): graph utils + spectral section extracted from
// stage1-driver-v4.0.js; buildModelFor(B13) + runArmWF + continuePolicy + evidence/score from stage1.5-driver-v09conf.js.
// Run as async function body with workspace fs; returns ledger object. Caller writes ledger file.
// DOCUMENTED DIFFS vs frozen components (Stage 3 additions, all in the Stage3Logic section at file end):
//  D1 rewiring generator (seed-deterministic, 6 removed + 6 added = 3 intra-cluster-A + 3 inter A-B each way;
//     probe truth mix 6 same-cluster / 6 different by construction — draft v0.2 'cluster pair' operationalised here).
//  D2 evidenceTimed: evidence() twin taking per-entry adjacency (first-entry doors frozen at entry-time graph).
//     FULL = timed evidence over full walk (adj1 steps0-24, adj2 steps25-48); FROZEN = timed evidence steps0-24 adj1;
//     RESET = timed evidence trace[24..] adj2. FULL vs RESET differ by pre-change evidence retention (battery-corrected).
//  D3 continuation semantics: continuePolicy replays door knowledge under adj2 (same convention as 1.5 H2 continuation).
//  D4 missing-endpoint prediction = 'different cluster' (predeclared); steps-to-flip diagnostic NOT recorded in scan v1
//     (report-only in draft; calib driver may add online refits). Twin check deferred to calib/conf driver versions.
//  D5 SCAN-REPORT-ONLY gates: this driver computes directions/means; it asserts NO PASS/FAIL. Calib gates derived per draft rule.
//  D2a CRASH FIX (2026-12-24, pre-scan, seeds still unscored): evidenceTimed stored adjOfIndex(idx) (whole adjacency)
//     instead of adjOfIndex(idx)[room] (the room door list) -> buildModel threw 'Unobserved frontier edge' on seed 105001
//     FULL arm. One-line fix in Stage3Logic only; frozen components, spec, seeds unchanged. Driver hash therefore differs
//     from the countersigned hash (see stage3-3A-countersign.md + RESULTS_INDEX row).
const N = 48, PER_CLUSTER = 16, P_IN = .22, P_OUT = .022, MASTER_BASE = 20261214, TWIN_SEED = 20261216;
const SIGMA_SALT = 12; // wfB salt frozen from 1.5 confirmatory (policies wfB salt 12)
function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function choiceIndex(seed, step, salt, len) {
  return Math.floor(mulberry32(seed * 1000003 + step * 131 + salt)() * len);
}
function startNode(seed) {
  return Math.floor(mulberry32(seed * 131 + 7)() * N);
}
function clusterOf(i) { return Math.floor(i / PER_CLUSTER); }
function buildGraph() {
  for (var attempt = 0; attempt < 1000; attempt++) {
    var seed = MASTER_BASE + attempt, rng = mulberry32(seed);
    var adj = []; for (var i = 0; i < N; i++) adj.push([]);
    var edges = 0;
    for (var a = 0; a < N; a++) for (var b = a + 1; b < N; b++) {
      var p = clusterOf(a) === clusterOf(b) ? P_IN : P_OUT;
      if (rng() < p) { adj[a].push(b); adj[b].push(a); edges++; }
    }
    var seen = [0], vis = {}; vis[0] = 1;
    for (var q = 0; q < seen.length; q++) {
      var nb = adj[seen[q]];
      for (var k = 0; k < nb.length; k++) if (!vis[nb[k]]) { vis[nb[k]] = 1; seen.push(nb[k]); }
    }
    if (seen.length === N) {
      var degs = adj.map(function (x) { return x.length; });
      return { adj: adj, clusterIds: adj.map(function (_, i) { return clusterOf(i); }),
        masterSeedUsed: seed, attempts: attempt + 1, edges: edges,
        degMean: +(degs.reduce(function (x, y) { return x + y; }, 0) / N).toFixed(6),
        degMin: Math.min.apply(null, degs), degMax: Math.max.apply(null, degs) };
    }
  }
  throw new Error("buildGraph: no connected candidate in 1000 attempts");
}
function djb2(str) {
  var h = 5381;
  for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
  return ("0000000" + h.toString(16)).slice(-8);
}
function buildTwin(G) {
  var perm = []; for (var i = 0; i < N; i++) perm.push(i);
  var rng = mulberry32(TWIN_SEED);
  for (var k = N - 1; k > 0; k--) { var j = Math.floor(rng() * (k + 1)); var t = perm[k]; perm[k] = perm[j]; perm[j] = t; }
  var adjP = []; for (var a = 0; a < N; a++) adjP.push([]);
  var clusP = new Array(N);
  for (var old = 0; old < N; old++) {
    adjP[perm[old]] = G.adj[old].map(function (x) { return perm[x]; });
    clusP[perm[old]] = G.clusterIds[old];
  }
  return { adj: adjP, clusterIds: clusP, perm: perm };
}
function runArm(seed, adj, arm, salt, start, steps) {
  var counts = new Array(N).fill(0), disc = new Array(N).fill(-1), dc = 0;
  var trace = [start]; counts[start] = 1;
  function discover(node) {
    if (disc[node] < 0) disc[node] = dc++;
    var nb = adj[node];
    for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
  }
  discover(start);
  var cur = start, prev = -1;
  for (var step = 0; step < steps; step++) {
    var nbrs = adj[cur], next;
    if (arm === "nav") {
      var mn = Infinity;
      for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
      var tied = nbrs.filter(function (x) { return counts[x] === mn; });
      tied.sort(function (a, b) { return disc[a] - disc[b]; });
      next = tied[choiceIndex(seed, step, salt, tied.length)];
    } else if (arm === "nb") {
      var cands = prev < 0 ? nbrs.slice() : nbrs.filter(function (x) { return x !== prev; });
      if (!cands.length) cands = nbrs.slice();
      next = cands[choiceIndex(seed, step, salt, cands.length)];
    } else {
      next = nbrs[choiceIndex(seed, step, salt, nbrs.length)];
    }
    counts[next]++; trace.push(next); prev = cur; cur = next; discover(cur);
  }
  return trace;
}

const spectral = "function jacobiEigen(Ain) {\n  var n = Ain.length;\n  var A = Ain.map(function (r) { return r.slice(); });\n  var V = [];\n  for (var i = 0; i < n; i++) { V.push(new Array(n).fill(0)); V[i][i] = 1; }\n  for (var sweep = 0; sweep < 200; sweep++) {\n    var off = 0;\n    for (var p = 0; p < n; p++) for (var q = p + 1; q < n; q++) off += A[p][q] * A[p][q];\n    if (off < 1e-20) break;\n    for (var pp = 0; pp < n - 1; pp++) for (var qq = pp + 1; qq < n; qq++) {\n      var apq = A[pp][qq]; if (Math.abs(apq) < 1e-13) continue;\n      var app = A[pp][pp], aqq = A[qq][qq];\n      var tau = (aqq - app) / (2 * apq);\n      var t = (tau >= 0 ? 1 : -1) / (Math.abs(tau) + Math.sqrt(1 + tau * tau));\n      var c = 1 / Math.sqrt(1 + t * t), s = t * c;\n      for (var k = 0; k < n; k++) { var akp = A[k][pp], akq = A[k][qq]; A[k][pp] = c * akp - s * akq; A[k][qq] = s * akp + c * akq; }\n      for (var k2 = 0; k2 < n; k2++) { var apk = A[pp][k2], aqk = A[qq][k2]; A[pp][k2] = c * apk - s * aqk; A[qq][k2] = s * apk + c * aqk; }\n      for (var k3 = 0; k3 < n; k3++) { var vkp = V[k3][pp], vkq = V[k3][qq]; V[k3][pp] = c * vkp - s * vkq; V[k3][qq] = s * vkp + c * vkq; }\n    }\n  }\n  var idx = []; for (var i2 = 0; i2 < n; i2++) idx.push(i2);\n  idx.sort(function (x, y) { return A[x][x] - A[y][y]; });\n  var vecs = idx.map(function (col) {\n    var v = []; for (var r = 0; r < n; r++) v.push(V[r][col]);\n    return v;\n  });\n  return { vals: idx.map(function (i) { return A[i][i]; }), vecs: vecs };\n}\nfunction dist2(a, b) { var d = 0; for (var j = 0; j < a.length; j++) { var df = a[j] - b[j]; d += df * df; } return d; }\nfunction farthestGreedy(pts, startIdx, K) {\n  var centers = [pts[startIdx].slice()];\n  while (centers.length < K) {\n    var bi = -1, bd = -1;\n    for (var i = 0; i < pts.length; i++) { var md = Infinity; for (var c = 0; c < centers.length; c++) { var d = dist2(pts[i], centers[c]); if (d < md) md = d; } if (md > bd) { bd = md; bi = i; } }\n    centers.push(pts[bi].slice());\n  }\n  return centers;\n}\nfunction kmeansRun(pts, centers0) {\n  var n = pts.length, dim = pts[0].length, K = centers0.length;\n  var centers = centers0.map(function (c) { return c.slice(); });\n  var lab = new Array(n).fill(-1);\n  for (var it = 0; it < 200; it++) {\n    var changed = false;\n    for (var i = 0; i < n; i++) { var bc = 0, bd = Infinity; for (var c = 0; c < K; c++) { var d = dist2(pts[i], centers[c]); if (d < bd) { bd = d; bc = c; } } if (lab[i] !== bc) { lab[i] = bc; changed = true; } }\n    var nc = centers.map(function () { return new Array(dim).fill(0); }), cnt = new Array(K).fill(0);\n    for (var i2 = 0; i2 < n; i2++) { cnt[lab[i2]]++; for (var j = 0; j < dim; j++) nc[lab[i2]][j] += pts[i2][j]; }\n    for (var c2 = 0; c2 < K; c2++) if (cnt[c2]) for (var j2 = 0; j2 < dim; j2++) centers[c2][j2] = nc[c2][j2] / cnt[c2];\n    if (!changed) break;\n  }\n  var inertia = 0; for (var i3 = 0; i3 < n; i3++) inertia += dist2(pts[i3], centers[lab[i3]]);\n  return { lab: lab, inertia: inertia };\n}\nfunction kmeansMulti(pts) {\n  var n = pts.length, dim = pts[0].length;\n  var cen = new Array(dim).fill(0);\n  pts.forEach(function (p) { for (var j = 0; j < dim; j++) cen[j] += p[j]; });\n  for (var j2 = 0; j2 < dim; j2++) cen[j2] /= n;\n  var farC = 0, nearC = 0, bdF = -1, bdN = Infinity;\n  for (var i = 0; i < n; i++) { var d = dist2(pts[i], cen); if (d > bdF) { bdF = d; farC = i; } if (d < bdN) { bdN = d; nearC = i; } }\n  var starts = [0, n - 1, Math.floor(n / 2), Math.floor(n / 3), Math.floor(2 * n / 3), farC, nearC];\n  var seenS = {}, best = null;\n  for (var si = 0; si < starts.length; si++) { var st = starts[si]; if (seenS[st]) continue; seenS[st] = 1; var r = kmeansRun(pts, farthestGreedy(pts, st, 3)); if (!best || r.inertia < best.inertia) best = r; }\n  return best.lab;\n}\nfunction spectralLabels(adj, nodes) {\n  var n = nodes.length;\n  if (n < 6) { var s = []; for (var i = 0; i < n; i++) s.push(i); return s; } // singleton convention, guard only\n  var pos = {}; nodes.forEach(function (v, i) { pos[v] = i; });\n  var L = [];\n  for (var i2 = 0; i2 < n; i2++) { L.push(new Array(n).fill(0)); }\n  for (var i3 = 0; i3 < n; i3++) {\n    var deg = 0;\n    var nbrs = adj[nodes[i3]];\n    for (var k = 0; k < nbrs.length; k++) if (pos[nbrs[k]] !== undefined) { L[i3][pos[nbrs[k]]] -= 1; deg++; }\n    L[i3][i3] = deg;\n  }\n  var vecs = jacobiEigen(L).vecs; // vecs[0]=constant; use next 3 nontrivial\n  var pts = nodes.map(function (v, i) {\n    var r = [vecs[1][i], vecs[2][i], vecs[3][i]];\n    var norm = Math.sqrt(r[0] * r[0] + r[1] * r[1] + r[2] * r[2]) || 1;\n    return r.map(function (x) { return x / norm; });\n  });\n  return kmeansMulti(pts, 3);\n}\n";
function buildModelFor(variant) {
  return new Function('"use strict";\n' + spectral + `
function adjacencyMatrix(adj, nodes) {
  const pos = new Map(nodes.map((v, i) => [v, i]));
  const A = Array.from({length: nodes.length}, () => new Array(nodes.length).fill(0));
  nodes.forEach((v, i) => { for (const nb of adj[v]) if (pos.has(nb)) A[i][pos.get(nb)] = 1; });
  return A;
}
function sbmModelFromA(A, labels) {
  const n = A.length, K = 3;
  const counts = [0, 0, 0];
  labels.forEach(l => { counts[l]++; });
  const pi = counts.map(c => Math.max(1e-12, c / n));
  const E = [[0,0,0],[0,0,0],[0,0,0]], D = [[0,0,0],[0,0,0],[0,0,0]];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) {
    D[labels[i]][labels[j]]++;
    if (A[i][j]) E[labels[i]][labels[j]]++;
  }
  const theta = Array.from({length: K}, () => new Array(K).fill(0));
  for (let k = 0; k < K; k++) for (let l = 0; l < K; l++) {
    theta[k][l] = Math.min(0.9999, Math.max(0.0001, (E[k][l] + 0.5) / (D[k][l] + 1)));
  }
  return {theta, pi};
}
function normalizedEmbedding(adj, nodes, dims) {
  const n = nodes.length;
  const A = adjacencyMatrix(adj, nodes);
  const deg = A.map(row => row.reduce((a, b) => a + b, 0));
  const L = Array.from({length: n}, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const di = deg[i] > 0 ? 1 / Math.sqrt(deg[i]) : 0;
    const dj = deg[j] > 0 ? 1 / Math.sqrt(deg[j]) : 0;
    L[i][j] = (i === j ? 1 : 0) - di * A[i][j] * dj;
  }
  const vecs = jacobiEigen(L).vecs;
  return nodes.map((v, i) => {
    const r = [];
    for (let d = 1; d <= dims; d++) r.push(vecs[d] ? vecs[d][i] : 0);
    const norm = Math.sqrt(r.reduce((a, b) => a + b * b, 0)) || 1;
    return r.map(x => x / norm);
  });
}
function normalizedSpectralLabels(adj, nodes, dims) {
  const n = nodes.length;
  if (n < 6) { const s = []; for (let i = 0; i < n; i++) s.push(i); return s; }
  return kmeansMulti(normalizedEmbedding(adj, nodes, dims), 3);
}
function normalizedTauEmbedding(adj, nodes, dims) {
  const n = nodes.length;
  const A = adjacencyMatrix(adj, nodes);
  const deg = A.map(row => row.reduce((a, b) => a + b, 0));
  const tau = n ? deg.reduce((a, b) => a + b, 0) / n : 0;
  const L = Array.from({length: n}, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const di = 1 / Math.sqrt(deg[i] + tau);
    const dj = 1 / Math.sqrt(deg[j] + tau);
    L[i][j] = (i === j ? 1 : 0) - di * A[i][j] * dj;
  }
  const vecs = jacobiEigen(L).vecs;
  return nodes.map((v, i) => {
    const r = [];
    for (let d = 1; d <= dims; d++) r.push(vecs[d] ? vecs[d][i] : 0);
    const norm = Math.sqrt(r.reduce((a, b) => a + b * b, 0)) || 1;
    return r.map(x => x / norm);
  });
}
function normalizedTauSpectralLabels(adj, nodes, dims) {
  const n = nodes.length;
  if (n < 6) { const s = []; for (let i = 0; i < n; i++) s.push(i); return s; }
  return kmeansMulti(normalizedTauEmbedding(adj, nodes, dims), 3);
}
function consensusFromPts(pts) {
  const n = pts.length;
  if (n < 6) { const s = []; for (let i = 0; i < n; i++) s.push(i); return s; }
  const dim = pts[0].length;
  const cen = new Array(dim).fill(0);
  pts.forEach(p => { for (let j = 0; j < dim; j++) cen[j] += p[j]; });
  for (let j = 0; j < dim; j++) cen[j] /= n;
  let farC = 0, nearC = 0, bdF = -1, bdN = Infinity;
  for (let i = 0; i < n; i++) {
    const d = dist2(pts[i], cen);
    if (d > bdF) { bdF = d; farC = i; }
    if (d < bdN) { bdN = d; nearC = i; }
  }
  const starts = [0, n - 1, Math.floor(n / 2), Math.floor(n / 3), Math.floor(2 * n / 3), farC, nearC];
  const seenS = {}, labs = [];
  for (const st of starts) {
    if (seenS[st]) continue;
    seenS[st] = 1;
    labs.push(kmeansRun(pts, farthestGreedy(pts, st, 3)).lab);
  }
  const C = Array.from({length: n}, () => new Array(n).fill(0));
  for (const lab of labs) for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) {
    if (lab[x] === lab[y]) C[x][y]++;
  }
  for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) C[x][y] /= labs.length;
  const clusters = [];
  for (let i = 0; i < n; i++) clusters.push([i]);
  const avgDist = (A, B) => {
    let s = 0;
    for (const i of A) for (const j of B) s += 1 - C[i][j];
    return s / (A.length * B.length);
  };
  const minIdx = (A) => Math.min(...A);
  while (clusters.length > 3) {
    let ba = -1, bb = -1, bd = Infinity, bt1 = Infinity, bt2 = Infinity;
    for (let a = 0; a < clusters.length; a++) for (let b = a + 1; b < clusters.length; b++) {
      const dd = avgDist(clusters[a], clusters[b]);
      const t1 = Math.min(minIdx(clusters[a]), minIdx(clusters[b]));
      const t2 = Math.max(minIdx(clusters[a]), minIdx(clusters[b]));
      if (dd < bd - 1e-12 || (Math.abs(dd - bd) <= 1e-12 && (t1 < bt1 || (t1 === bt1 && t2 < bt2)))) {
        bd = dd; bt1 = t1; bt2 = t2; ba = a; bb = b;
      }
    }
    clusters[ba] = clusters[ba].concat(clusters[bb]);
    clusters.splice(bb, 1);
  }
  clusters.sort((x, y) => Math.min(...x) - Math.min(...y));
  const out = new Array(n).fill(0);
  clusters.forEach((cl, ci) => cl.forEach(node => { out[node] = ci; }));
  return out;
}
return function buildModel(evidence) {
  if (!Object.isFrozen(evidence) || Object.keys(evidence).join(',') !== 'trace,counts,order,doors') {
    throw Error('Unexpected evidence');
  }
  const {trace, counts, order, doors} = evidence;
  const entered = new Set(trace);
  if (![trace, counts, order, doors].every(Object.isFrozen) ||
      order.length !== new Set(order).size ||
      Object.keys(doors).length !== entered.size || Object.keys(counts).length !== entered.size) {
    throw Error('Unexpected evidence support');
  }
  const discovered = new Set(order);
  const observed = new Set(entered);
  const sparse = Object.fromEntries(order.map(room => [room, new Set()]));
  for (const room of entered) {
    if (!Object.hasOwn(doors, room) || !Object.isFrozen(doors[room]) ||
        counts[room] !== trace.filter(v => v === room).length) throw Error('Invalid entered room');
    for (const other of doors[room]) {
      if (!discovered.has(other) || other === room) throw Error('Invalid observed door');
      observed.add(other);
      sparse[room].add(other);
      sparse[other].add(room);
    }
  }
  if (observed.size !== order.length || order.some(room => !observed.has(room))) throw Error('Unobserved room');
  const adjacency = Object.fromEntries(order.map(room => [room, [...sparse[room]]]));
  const visited = order.filter(room => entered.has(room));
  const frontier = order.filter(room => !entered.has(room));
  const groups = new Map();
  const VARIANT = ${JSON.stringify(variant)};
  let fit = null, useLikelihood = false;
  if (VARIANT === 'B1') {
    const labels = spectralLabels(adjacency, visited);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B8') {
    const labels = normalizedSpectralLabels(adjacency, visited, 3);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B9') {
    const labels = normalizedSpectralLabels(adjacency, visited, 3);
    visited.forEach((room, i) => groups.set(room, labels[i]));
    fit = sbmModelFromA(adjacencyMatrix(adjacency, visited), labels);
    useLikelihood = true;
  } else if (VARIANT === 'B10') {
    const labels = visited.length < 6
      ? visited.map((_, i) => i)
      : consensusFromPts(normalizedEmbedding(adjacency, visited, 3));
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B11') {
    const labels = normalizedSpectralLabels(adjacency, visited, 2);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B12') {
    const labels = normalizedSpectralLabels(adjacency, visited, 5);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B13') {
    const labels = normalizedTauSpectralLabels(adjacency, visited, 2);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B14') {
    const labelsAll = normalizedSpectralLabels(adjacency, order, 2);
    visited.forEach((room) => groups.set(room, labelsAll[order.indexOf(room)]));
  } else if (VARIANT === 'B15') {
    const labels = visited.length < 6
      ? visited.map((_, i) => i)
      : consensusFromPts(normalizedEmbedding(adjacency, visited, 2));
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else {
    throw Error('Unknown builder variant ' + VARIANT);
  }
  if (useLikelihood) {
    const totals = [0, 0, 0];
    visited.forEach(r => { totals[groups.get(r)]++; });
    const firstIdx = [Infinity, Infinity, Infinity];
    visited.forEach((r, i) => { const c = groups.get(r); if (i < firstIdx[c]) firstIdx[c] = i; });
    const candOrder = [0, 1, 2].sort((a, b) => (firstIdx[a] - firstIdx[b]) || (a - b));
    for (const room of frontier) {
      const eCounts = [0, 0, 0];
      for (const nb of sparse[room]) eCounts[groups.get(nb)]++;
      let bestC = candOrder[0], bestScore = -Infinity;
      for (const c of candOrder) {
        let score = Math.log(Math.max(fit.pi[c], 1e-12));
        for (let l = 0; l < 3; l++) {
          const th = Math.min(0.9999, Math.max(0.0001, fit.theta[c][l]));
          score += eCounts[l] * Math.log(th) + (totals[l] - eCounts[l]) * Math.log(1 - th);
        }
        if (score > bestScore) { bestScore = score; bestC = c; }
      }
      groups.set(room, bestC);
    }
    return {visited, frontier, groups};
  }
  const clusterOrder = [...new Set(groups.values())];
  for (const room of frontier) {
    const votes = new Map(clusterOrder.map(group => [group, 0]));
    for (const neighbor of sparse[room]) {
      const group = groups.get(neighbor);
      if (!entered.has(neighbor)) throw Error('Unobserved frontier edge');
      votes.set(group, votes.get(group) + 1);
    }
    const winner = clusterOrder.reduce((best, group) => votes.get(group) > votes.get(best) ? group : best);
    groups.set(room, winner);
  }
  return {visited, frontier, groups};
};`)();
}
const buildModel = buildModelFor('B13');
function runArmWF(seed, adj, arm, salt, start, steps) {
  // v0.9 draft section 2 verbatim: mouse-side counts/disc/doorsObserved only; discover() as runArm.
  var counts = new Array(48).fill(0), disc = new Array(48).fill(-1), dc = 0;
  var doorsObserved = {};
  var trace = [start]; counts[start] = 1;
  function discover(node) {
    if (disc[node] < 0) disc[node] = dc++;
    if (!doorsObserved[node]) doorsObserved[node] = adj[node].slice();
    var nb = adj[node];
    for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
  }
  discover(start);
  var cur = start, prev = -1;
  function navRule(nbrs, step) {
    var mn = Infinity;
    for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
    var tied = nbrs.filter(function (x) { return counts[x] === mn; });
    tied.sort(function (a, b) { return disc[a] - disc[b]; });
    return tied[choiceIndex(seed, step, salt, tied.length)];
  }
  for (var step = 0; step < steps; step++) {
    var nbrs = adj[cur], next;
    var unvisited = nbrs.filter(function (x) { return counts[x] === 0; });
    if (unvisited.length) {
      if (arm === 'wfB') {
        unvisited.sort(function (a, b) { return disc[a] - disc[b]; });
        next = unvisited[0];
      } else {
        unvisited.sort(function (a, b) { return (counts[a] - counts[b]) || (disc[a] - disc[b]); });
        var tiedA = unvisited.filter(function (x) { return counts[x] === counts[unvisited[0]] && disc[x] === disc[unvisited[0]]; });
        next = tiedA[choiceIndex(seed, step, salt, tiedA.length)];
      }
    } else {
      var entered = [];
      for (var r = 0; r < 48; r++) if (counts[r] > 0) entered.push(r);
      var sources = entered.filter(function (room) {
        return doorsObserved[room].some(function (x) { return counts[x] === 0; });
      });
      if (!sources.length) {
        next = navRule(nbrs, step);
      } else if (arm === 'wfA') {
        var td = new Array(48).fill(Infinity), queue = [];
        sources.forEach(function (s) { td[s] = 0; queue.push(s); });
        for (var qi = 0; qi < queue.length; qi++) {
          var roomQ = queue[qi];
          var dns = doorsObserved[roomQ];
          for (var di = 0; di < dns.length; di++) {
            var dn = dns[di];
            if (counts[dn] > 0 && td[dn] > td[roomQ] + 1) { td[dn] = td[roomQ] + 1; queue.push(dn); }
          }
        }
        var candsA = nbrs.filter(function (x) { return counts[x] > 0 && td[x] === td[cur] - 1; });
        if (!candsA.length) candsA = nbrs.filter(function (x) { return counts[x] > 0; });
        candsA.sort(function (a, b) { return (counts[a] - counts[b]) || (disc[a] - disc[b]); });
        var tiedA2 = candsA.filter(function (x) { return counts[x] === counts[candsA[0]] && disc[x] === disc[candsA[0]]; });
        next = tiedA2[choiceIndex(seed, step, salt, tiedA2.length)];
      } else {
        var distB = new Array(48).fill(Infinity), srcDisc = new Array(48).fill(-1);
        sources.forEach(function (s) { distB[s] = 0; srcDisc[s] = disc[s]; });
        var changed = true, passes = 0;
        while (changed && passes < 48) {
          changed = false; passes++;
          for (var pi = 0; pi < entered.length; pi++) {
            var roomP = entered[pi];
            if (distB[roomP] === Infinity) continue;
            var pns = doorsObserved[roomP];
            for (var pj = 0; pj < pns.length; pj++) {
              var pn = pns[pj];
              if (counts[pn] <= 0) continue;
              var candD = distB[roomP] + 1;
              if (candD < distB[pn] || (candD === distB[pn] && srcDisc[roomP] > srcDisc[pn])) {
                distB[pn] = candD; srcDisc[pn] = srcDisc[roomP]; changed = true;
              }
            }
          }
        }
        var candsB = nbrs.filter(function (x) { return counts[x] > 0; });
        candsB.sort(function (a, b) {
          return (distB[a] - distB[b]) || (srcDisc[b] - srcDisc[a]) || (counts[a] - counts[b]) || (disc[a] - disc[b]);
        });
        var k0 = candsB[0];
        var tiedB = candsB.filter(function (x) {
          return distB[x] === distB[k0] && srcDisc[x] === srcDisc[k0] && counts[x] === counts[k0] && disc[x] === disc[k0];
        });
        next = tiedB[choiceIndex(seed, step, salt, tiedB.length)];
      }
    }
    counts[next]++; trace.push(next); prev = cur; cur = next; discover(cur);
  }
  return trace;
}
function continuePolicy(traceIn, adj, arm, seed, salt, moves) {
  // v0.9conf H2 continuation (primary arm wfB): replay mouse-side state (counts/disc/
  // doorsObserved) from traceIn exactly as runArmWF maintained it, then continue with
  // the frozen wfB rule (v0.9 draft section 2) for `moves` steps.
  const trace = traceIn.slice();
  const counts = new Array(48).fill(0);
  const disc = new Array(48).fill(-1);
  let dc = 0;
  const doorsObserved = {};
  function discover(node) {
    if (disc[node] < 0) disc[node] = dc++;
    if (!doorsObserved[node]) doorsObserved[node] = adj[node].slice();
    for (const nb of adj[node]) if (disc[nb] < 0) disc[nb] = dc++;
  }
  for (const node of trace) { counts[node]++; discover(node); }
  let cur = trace[trace.length - 1];
  let prev = trace.length > 1 ? trace[trace.length - 2] : -1;
  for (let m = 0; m < moves; m++) {
    const step = trace.length - 1;
    const nbrs = adj[cur];
    let next;
    const unvisited = nbrs.filter(x => counts[x] === 0);
    if (!nbrs.length) {
      next = cur; // room isolated in adj2: no move exists, stay in place this step (crash fix, see header)
    } else if (unvisited.length) {
      unvisited.sort((a, b) => disc[a] - disc[b]);
      next = unvisited[0];
    } else {
      const entered = [];
      for (let r = 0; r < 48; r++) if (counts[r] > 0) entered.push(r);
      const sources = entered.filter(room => doorsObserved[room].some(x => counts[x] === 0));
      if (!sources.length) {
        let mn = Infinity;
        for (const x of nbrs) if (counts[x] < mn) mn = counts[x];
        const tied = nbrs.filter(x => counts[x] === mn);
        tied.sort((a, b) => disc[a] - disc[b]);
        next = tied[choiceIndex(seed, step, salt, tied.length)];
      } else {
        const distB = new Array(48).fill(Infinity), srcDisc = new Array(48).fill(-1);
        sources.forEach(s => { distB[s] = 0; srcDisc[s] = disc[s]; });
        let changed = true, passes = 0;
        while (changed && passes < 48) {
          changed = false; passes++;
          for (const roomP of entered) {
            if (distB[roomP] === Infinity) continue;
            for (const pn of doorsObserved[roomP]) {
              if (counts[pn] <= 0) continue;
              const candD = distB[roomP] + 1;
              if (candD < distB[pn] || (candD === distB[pn] && srcDisc[roomP] > srcDisc[pn])) {
                distB[pn] = candD; srcDisc[pn] = srcDisc[roomP]; changed = true;
              }
            }
          }
        }
        const candsB = nbrs.filter(x => counts[x] > 0);
        candsB.sort((a, b) => (distB[a] - distB[b]) || (srcDisc[b] - srcDisc[a]) || (counts[a] - counts[b]) || (disc[a] - disc[b]));
        const k0 = candsB[0];
        const tiedB = candsB.filter(x => distB[x] === distB[k0] && srcDisc[x] === srcDisc[k0] && counts[x] === counts[k0] && disc[x] === disc[k0]);
        next = tiedB[choiceIndex(seed, step, salt, tiedB.length)];
      }
    }
    trace.push(next);
    counts[next]++;
    prev = cur;
    cur = next;
    discover(cur);
  }
  return trace;
}
function evidence(trace, adj) {
  const counts = Object.create(null);
  const doors = Object.create(null);
  const seen = new Set();
  for (const room of trace) {
    counts[room] = (counts[room] ?? 0) + 1;
    if (counts[room] !== 1) continue;
    const list = Object.freeze(adj[room].slice());
    doors[room] = list;
    seen.add(room);
    for (const neighbor of list) seen.add(neighbor);
  }
  return Object.freeze({trace: Object.freeze(trace.slice()), counts: Object.freeze(counts),
    order: Object.freeze([...seen]), doors: Object.freeze(doors)});
}
function modelPairs(model) {
  return model.visited.flatMap(v => model.frontier.map(u => [v, u, model.groups.get(v) === model.groups.get(u)]));
}
function scorePairs(pairs, truth) {
  let correct = 0, positive = 0;
  for (const [v, u, prediction] of pairs) {
    const actual = truth[v] === truth[u];
    positive += Number(actual);
    correct += Number(actual === prediction);
  }
  return {pairs: pairs.length, positive, correct, accuracy: pairs.length ? correct / pairs.length : null,
    degenerate: positive === 0 || positive === pairs.length};
}
function exactPermP(diffs) {
  // Exact sign-flip perm p (one-sided) by DP over scaled-integer sums (scale 1e9).
  // Replaces scan-driver 1<<n enumeration, which overflowed 32-bit at n=40.
  const xs = diffs.map(x => Math.round(x * 1e9));
  const obs = xs.reduce((a, b) => a + b, 0);
  let dist = new Map([[0, 1]]);
  for (const x of xs) {
    const nx = new Map();
    for (const [s, c] of dist) {
      nx.set(s + x, (nx.get(s + x) || 0) + c);
      nx.set(s - x, (nx.get(s - x) || 0) + c);
    }
    dist = nx;
  }
  let ge = 0, tot = 0;
  for (const [s, c] of dist) { tot += c; if (s >= obs) ge += c; }
  return ge / tot;
}

function assert(condition, message) { if (!condition) throw Error(message); }
const mean = values => values.length ? values.reduce((sum, n) => sum + n, 0) / values.length : null;
const winsOf = diffs => diffs.filter(x => x > 0).length;
function pickK(rng, list, k) {
  const a = list.slice();
  for (let i = 0; i < k; i++) { const j = i + Math.floor(rng() * (a.length - i)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a.slice(0, k);
}
function rewiringFor(seed, adj1, clusterIds) {
  const rng = mulberry32(555000 + seed);
  const A = Math.floor(rng() * 3);
  const B = (A + 1 + Math.floor(rng() * 2)) % 3;
  const inA = [], crossAB = [], nonInA = [], nonCrossAB = [];
  for (let u = 0; u < 48; u++) for (let v = u + 1; v < 48; v++) {
    const sameA = clusterIds[u] === A && clusterIds[v] === A;
    const cross = (clusterIds[u] === A && clusterIds[v] === B) || (clusterIds[u] === B && clusterIds[v] === A);
    const isEdge = adj1[u].indexOf(v) >= 0;
    if (sameA && isEdge) inA.push([u, v]); else if (sameA && !isEdge) nonInA.push([u, v]);
    else if (cross && isEdge) crossAB.push([u, v]); else if (cross && !isEdge) nonCrossAB.push([u, v]);
  }
  const removed = pickK(rng, inA, 3).concat(pickK(rng, crossAB, 3));
  const added = pickK(rng, nonInA, 3).concat(pickK(rng, nonCrossAB, 3));
  const removedSet = new Set(removed.map(p => p[0] + '-' + p[1]));
  const adj2 = adj1.map(list => list.slice());
  for (const p of removed) { adj2[p[0]] = adj2[p[0]].filter(x => x !== p[1]); adj2[p[1]] = adj2[p[1]].filter(x => x !== p[0]); }
  for (const p of added) { adj2[p[0]].push(p[1]); adj2[p[1]].push(p[0]); }
  adj2.forEach(list => list.sort((x, y) => x - y));
  const unchanged = [];
  for (let u = 0; u < 48; u++) for (const v of adj1[u]) if (u < v && !removedSet.has(u + '-' + v)) unchanged.push([u, v]);
  return {A: A, B: B, removed: removed, added: added, adj2: adj2, unchanged: unchanged};
}
function evidenceTimed(traceSlice, adjOfIndex) {
  const counts = Object.create(null);
  const doors = Object.create(null);
  const seen = new Set();
  traceSlice.forEach(function (room, idx) {
    counts[room] = (counts[room] ?? 0) + 1;
    if (counts[room] !== 1) return;
    const list = Object.freeze(adjOfIndex(idx)[room].slice());
    doors[room] = list;
    seen.add(room);
    for (const neighbor of list) seen.add(neighbor);
  });
  return Object.freeze({trace: Object.freeze(traceSlice.slice()), counts: Object.freeze(counts),
    order: Object.freeze([...seen]), doors: Object.freeze(doors)});
}
function pairAcc(model, pairs, clusterIds) {
  let correct = 0;
  for (const p of pairs) {
    const a = p[0], b = p[1];
    const ga = model.groups.get(a), gb = model.groups.get(b);
    const pred = (ga !== undefined && gb !== undefined) ? (ga === gb) : false;
    const actual = clusterIds[a] === clusterIds[b];
    if (pred === actual) correct++;
  }
  return pairs.length ? correct / pairs.length : null;
}

// ===== Stage 3B v1 G1 additions (frozen 3A components above retained verbatim) =====
const N1 = 64, C1 = 4, PER_CLUSTER1 = 16, P_IN1 = .22, P_OUT1 = .022, MASTER_BASE1 = 20261215;
function clusterOf1(i) { return Math.floor(i / PER_CLUSTER1); }
function startNode1(seed) { return Math.floor(mulberry32(seed * 131 + 7)() * N1); }
function buildGraph1() {
  for (var attempt = 0; attempt < 1000; attempt++) {
    var seed = MASTER_BASE1 + attempt, rng = mulberry32(seed);
    var adj = []; for (var i = 0; i < N1; i++) adj.push([]);
    var edges = 0;
    for (var a = 0; a < N1; a++) for (var b = a + 1; b < N1; b++) {
      var p = clusterOf1(a) === clusterOf1(b) ? P_IN1 : P_OUT1;
      if (rng() < p) { adj[a].push(b); adj[b].push(a); edges++; }
    }
    var seen = [0], vis = {}; vis[0] = 1;
    for (var q = 0; q < seen.length; q++) {
      var nb = adj[seen[q]];
      for (var k = 0; k < nb.length; k++) if (!vis[nb[k]]) { vis[nb[k]] = 1; seen.push(nb[k]); }
    }
    if (seen.length === N1) {
      var degs = adj.map(function (x) { return x.length; });
      return { adj: adj, clusterIds: adj.map(function (_, i) { return clusterOf1(i); }),
        masterSeedUsed: seed, attempts: attempt + 1, edges: edges,
        degMean: +(degs.reduce(function (x, y) { return x + y; }, 0) / N1).toFixed(6),
        degMin: Math.min.apply(null, degs), degMax: Math.max.apply(null, degs) };
    }
  }
  throw new Error("buildGraph1: no connected candidate in 1000 attempts");
}
function runArm1(seed, adj, arm, salt, start, steps) {
  var counts = new Array(N1).fill(0), disc = new Array(N1).fill(-1), dc = 0;
  var trace = [start]; counts[start] = 1;
  function discover(node) {
    if (disc[node] < 0) disc[node] = dc++;
    var nb = adj[node];
    for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
  }
  discover(start);
  var cur = start, prev = -1;
  for (var step = 0; step < steps; step++) {
    var nbrs = adj[cur], next;
    if (!nbrs.length) { next = cur; } // stay-put crash fix inherited
    else if (arm === "nav") {
      var mn = Infinity;
      for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
      var tied = nbrs.filter(function (x) { return counts[x] === mn; });
      tied.sort(function (a, b) { return disc[a] - disc[b]; });
      next = tied[choiceIndex(seed, step, salt, tied.length)];
    } else if (arm === "nb") {
      var cands = prev < 0 ? nbrs.slice() : nbrs.filter(function (x) { return x !== prev; });
      if (!cands.length) cands = nbrs.slice();
      next = cands[choiceIndex(seed, step, salt, cands.length)];
    } else {
      next = nbrs[choiceIndex(seed, step, salt, nbrs.length)];
    }
    counts[next]++; trace.push(next); prev = cur; cur = next; discover(cur);
  }
  return trace;
}
function runArmWF1(seed, adj, salt, start, steps) {
  // frozen wfB branch of runArmWF / continuePolicy, with 48 replaced by N1 and relaxation bound N1.
  var counts = new Array(N1).fill(0), disc = new Array(N1).fill(-1), dc = 0;
  var doorsObserved = {};
  var trace = [start]; counts[start] = 1;
  function discover(node) {
    if (disc[node] < 0) disc[node] = dc++;
    if (!doorsObserved[node]) doorsObserved[node] = adj[node].slice();
    var nb = adj[node];
    for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
  }
  discover(start);
  var cur = start;
  for (var step = 0; step < steps; step++) {
    var nbrs = adj[cur], next;
    var unvisited = nbrs.filter(function (x) { return counts[x] === 0; });
    if (!nbrs.length) {
      next = cur; // stay-put crash fix inherited
    } else if (unvisited.length) {
      unvisited.sort(function (a, b) { return disc[a] - disc[b]; });
      next = unvisited[0];
    } else {
      var entered = [];
      for (var r = 0; r < N1; r++) if (counts[r] > 0) entered.push(r);
      var sources = entered.filter(function (room) {
        return doorsObserved[room].some(function (x) { return counts[x] === 0; });
      });
      if (!sources.length) {
        var mn = Infinity;
        for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
        var tied = nbrs.filter(function (x) { return counts[x] === mn; });
        tied.sort(function (a, b) { return disc[a] - disc[b]; });
        next = tied[choiceIndex(seed, step, salt, tied.length)];
      } else {
        var distB = new Array(N1).fill(Infinity), srcDisc = new Array(N1).fill(-1);
        sources.forEach(function (s) { distB[s] = 0; srcDisc[s] = disc[s]; });
        var changed = true, passes = 0;
        while (changed && passes < N1) {
          changed = false; passes++;
          for (var pi = 0; pi < entered.length; pi++) {
            var roomP = entered[pi];
            if (distB[roomP] === Infinity) continue;
            for (var pj = 0; pj < doorsObserved[roomP].length; pj++) {
              var pn = doorsObserved[roomP][pj];
              if (counts[pn] <= 0) continue;
              var candD = distB[roomP] + 1;
              if (candD < distB[pn] || (candD === distB[pn] && srcDisc[roomP] > srcDisc[pn])) {
                distB[pn] = candD; srcDisc[pn] = srcDisc[roomP]; changed = true;
              }
            }
          }
        }
        var candsB = nbrs.filter(function (x) { return counts[x] > 0; });
        candsB.sort(function (a, b) {
          return (distB[a] - distB[b]) || (srcDisc[b] - srcDisc[a]) || (counts[a] - counts[b]) || (disc[a] - disc[b]);
        });
        var k0 = candsB[0];
        var tiedB = candsB.filter(function (x) {
          return distB[x] === distB[k0] && srcDisc[x] === srcDisc[k0] && counts[x] === counts[k0] && disc[x] === disc[k0];
        });
        next = tiedB[choiceIndex(seed, step, salt, tiedB.length)];
      }
    }
    counts[next]++; trace.push(next); cur = next; discover(cur);
  }
  return trace;
}
const spectralExtra = "\n" +
"function kmeansMultiK(pts, K) {\n" +
"  var n = pts.length, dim = pts[0].length;\n" +
"  var cen = new Array(dim).fill(0);\n" +
"  pts.forEach(function (p) { for (var j = 0; j < dim; j++) cen[j] += p[j]; });\n" +
"  for (var j2 = 0; j2 < dim; j2++) cen[j2] /= n;\n" +
"  var farC = 0, nearC = 0, bdF = -1, bdN = Infinity;\n" +
"  for (var i = 0; i < n; i++) { var d = dist2(pts[i], cen); if (d > bdF) { bdF = d; farC = i; } if (d < bdN) { bdN = d; nearC = i; } }\n" +
"  var starts = [0, n - 1, Math.floor(n / 2), Math.floor(n / 3), Math.floor(2 * n / 3), farC, nearC];\n" +
"  var seenS = {}, best = null;\n" +
"  for (var si = 0; si < starts.length; si++) { var st = starts[si]; if (seenS[st]) continue; seenS[st] = 1; var r = kmeansRun(pts, farthestGreedy(pts, st, K)); if (!best || r.inertia < best.inertia) best = r; }\n" +
"  return best.lab;\n" +
"}\n" +
"function normalizedTauEmbeddingK(adj, nodes, dims) {\n" +
"  var n = nodes.length;\n" +
"  var A = adjacencyMatrix(adj, nodes);\n" +
"  var deg = A.map(function (row) { return row.reduce(function (a, b) { return a + b; }, 0); });\n" +
"  var tau = n ? deg.reduce(function (a, b) { return a + b; }, 0) / n : 0;\n" +
"  var L = Array.from({length: n}, () => new Array(n).fill(0));\n" +
"  for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {\n" +
"    var di = 1 / Math.sqrt(deg[i] + tau), dj = 1 / Math.sqrt(deg[j] + tau);\n" +
"    L[i][j] = (i === j ? 1 : 0) - di * A[i][j] * dj;\n" +
"  }\n" +
"  var vecs = jacobiEigen(L).vecs;\n" +
"  return nodes.map(function (v, i) {\n" +
"    var r = [];\n" +
"    for (var d = 1; d <= dims; d++) r.push(vecs[d] ? vecs[d][i] : 0);\n" +
"    var norm = Math.sqrt(r.reduce(function (a, b) { return a + b * b; }, 0)) || 1;\n" +
"    return r.map(function (x) { return x / norm; });\n" +
"  });\n" +
"}\n" +
"function normalizedTauSpectralLabelsK(adj, nodes, K) {\n" +
"  var n = nodes.length;\n" +
"  if (n < 6) { var s = []; for (var i = 0; i < n; i++) s.push(i); return s; }\n" +
"  return kmeansMultiK(normalizedTauEmbeddingK(adj, nodes, K - 1), K);\n" +
"}\n";
const spectralK = spectral + spectralExtra;
const buildModelForK = (function () {
  let src = buildModelFor.toString();
  src = src.replace('function buildModelFor(variant)', 'function buildModelForK(variant, Ksel)');
  src = src.replace('+ spectral +', '+ spectralK +');
  src = src.replace('const VARIANT = ${JSON.stringify(variant)};', 'const VARIANT = ${JSON.stringify(variant)}; const KUSE = ${JSON.stringify(Ksel)};');
  src = src.replace('const labels = normalizedTauSpectralLabels(adjacency, visited, 2);', 'const labels = normalizedTauSpectralLabelsK(adjacency, visited, KUSE);');
  return new Function('spectralK', 'return (' + src + ')')(spectralK);
})();
const specFns = new Function('"use strict";\n' + spectral + '\nreturn {jacobiEigen: jacobiEigen, kmeansMulti: kmeansMulti};')();
function pickKByEigengap(adj, visited) {
  // Draft v2 rule verbatim: normalized Laplacian on induced visited subgraph;
  // eigenvalues > 1e-9 sorted ascending, up to 5 (trivial zero discarded);
  // d(K) = mu_K - mu_(K-1) with synthetic mu_0 := 0;
  // strict ascending evaluation K in {3,4,5}, update iff d(K) - bestD > 1e-12; fallback K=3 if m<3.
  const pos = new Map(visited.map((v, i) => [v, i]));
  const n = visited.length;
  const A = Array.from({length: n}, () => new Array(n).fill(0));
  visited.forEach((v, i) => { for (const nb of adj[v]) if (pos.has(nb)) A[i][pos.get(nb)] = 1; });
  const deg = A.map(r => r.reduce((a, b) => a + b, 0));
  const L = Array.from({length: n}, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const di = deg[i] > 0 ? 1 / Math.sqrt(deg[i]) : 0;
    const dj = deg[j] > 0 ? 1 / Math.sqrt(deg[j]) : 0;
    L[i][j] = (i === j ? 1 : 0) - di * A[i][j] * dj;
  }
  const mu = specFns.jacobiEigen(L).vals.filter(x => x > 1e-9).slice(0, 5);
  const m = mu.length;
  if (m < 3) return {K: 3, fallback: true, mu: mu, ds: null};
  const ds = {};
  let bestK = 3, bestD = -Infinity;
  for (let K = 3; K <= 5 && K <= m; K++) {
    const d = mu[K - 1] - (K - 2 >= 0 ? mu[K - 2] : 0);
    ds[K] = d;
    if (d - bestD > 1e-12) { bestD = d; bestK = K; }
  }
  return {K: bestK, fallback: false, mu: mu, ds: ds};
}
function obsAdjacency(ev) {
  // Symmetric union of doors of visited rooms only (no unobserved edges).
  const m = new Map();
  for (const v of Object.keys(ev.doors)) {
    const vv = Number(v);
    if (!m.has(vv)) m.set(vv, []);
    for (const u of ev.doors[v]) {
      if (!m.has(u)) m.set(u, []);
      m.get(u).push(vv); m.get(vv).push(u);
    }
  }
  return m;
}
function smoothLabels(ev, model, R) {
  // Draft v2 R=2 synchronous majority refinement: read immutable lab_old, write lab_new.
  const A = obsAdjacency(ev);
  let lab = new Map(model.groups);
  const rooms = Object.keys(ev.doors).map(Number).concat(ev.order.filter(u => !ev.doors[u])).sort((x, y) => x - y);
  for (let it = 0; it < R; it++) {
    const next = new Map(lab);
    for (const u of rooms) {
      const votes = new Map();
      for (const nb of (A.get(u) || [])) {
        const g = lab.get(nb);
        if (g !== undefined) votes.set(g, (votes.get(g) || 0) + 1);
      }
      if (!votes.size) continue; // isolated in observed-edge adjacency: keep current label
      let bestV = -1;
      for (const c of votes.values()) if (c > bestV) bestV = c;
      const cur = lab.get(u);
      if (cur !== undefined && (votes.get(cur) || 0) === bestV) { next.set(u, cur); continue; }
      const sorted = [...votes.keys()].sort((a, b) => a - b);
      next.set(u, sorted.find(g => votes.get(g) === bestV));
    }
    lab = next;
  }
  return {groups: lab};
}
function probesFor(seed, clusterIds) {
  // lexicographic (u<v) candidate lists, sampled with frozen pickK; independent of walk.
  const rng = mulberry32(777000 + seed);
  const intra = Array.from({length: C1}, () => []), cross = {};
  for (let a = 0; a < C1; a++) for (let b = a + 1; b < C1; b++) cross[a + '-' + b] = [];
  for (let u = 0; u < N1; u++) for (let v = u + 1; v < N1; v++) {
    const cu = clusterIds[u], cv = clusterIds[v];
    if (cu === cv) intra[cu].push([u, v]);
    else cross[Math.min(cu, cv) + '-' + Math.max(cu, cv)].push([u, v]);
  }
  const pairs = [];
  for (let a = 0; a < C1; a++) pairs.push(...pickK(rng, intra[a], 3));
  for (let a = 0; a < C1; a++) for (let b = a + 1; b < C1; b++) pairs.push(...pickK(rng, cross[a + '-' + b], 2));
  return pairs;
}

// ===== Stage 3B v3 SCAN driver header (supersedes v2 header lines above) =====
// Derived from countersigned v2 scan driver (7eaefbc3...) by minimal diffs ONLY:
// (1) frozen prefix above (identity 120/120 + GM0 068a7f88) verbatim UNCHANGED;
// (2) v3SoftSbmEM (missing-data soft SBM EM over observed door rows of visited rooms,
// K=selected K, lambda=10, R=8) replaces v2 R=2 majority smoothing on FULL only;
// (3) seeds 125001-125040;
// (4) mode/scope/verdict strings + EM diagnostics. Everything else verbatim.
// Fires only after owner countersign naming this driver hash + separate fire order.
// ===== 3B v3 DIFF: missing-data soft SBM EM over observed door rows (FULL only) =====
function v3ObsPairs(ev) {
  const visited = new Set(Object.keys(ev.doors).map(Number));
  const rows = [];
  for (let u = 0; u < N1; u++) for (let v = u + 1; v < N1; v++) {
    if (!visited.has(u) && !visited.has(v)) continue;
    const y = (visited.has(u) && ev.doors[u].includes(v)) || (visited.has(v) && ev.doors[v].includes(u)) ? 1 : 0;
    rows.push([u, v, y]);
  }
  return rows;
}
function v3NormalizeLabels(groups, K) {
  const vals = [...new Set(groups.values())].sort((a, b) => a - b);
  let lab = new Map();
  const roomList = [...groups.keys()].sort((a, b) => a - b);
  vals.forEach((g, i) => { for (const u of roomList) if (groups.get(u) === g) lab.set(u, i); });
  for (let u = 0; u < N1; u++) if (!lab.has(u)) lab.set(u, 0);
  while (new Set(lab.values()).size > K) {
    const cnt = new Map();
    for (const c of lab.values()) cnt.set(c, (cnt.get(c) || 0) + 1);
    const sorted = [...cnt.entries()].sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    const small = sorted[0][0], big = sorted[sorted.length - 1][0];
    for (const [u, c] of lab) if (c === small) lab.set(u, big);
  }
  while (new Set(lab.values()).size < K) {
    const cnt = new Map();
    for (const c of lab.values()) cnt.set(c, (cnt.get(c) || 0) + 1);
    const big = [...cnt.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0][0];
    const members = [...lab.entries()].filter(([u, c]) => c === big).map(([u]) => u);
    const newC = Math.max(...lab.values()) + 1;
    members.filter((_, i) => i % 2 === 1).forEach(u => lab.set(u, newC));
  }
  const present = [...new Set(lab.values())].sort((a, b) => a - b);
  const remap = new Map(present.map((g, i) => [g, i]));
  for (const [u, c] of lab) lab.set(u, remap.get(c));
  return lab;
}
function v3SoftSbmEM(ev, initGroups, K, R, lam) {
  const rows = v3ObsPairs(ev);
  const inc = Array.from({length: N1}, () => []);
  for (const [u, v, y] of rows) { inc[u].push([v, y]); inc[v].push([u, y]); }
  const L0 = Array.from({length: K}, () => new Array(K).fill(0));
  const L1 = Array.from({length: K}, () => new Array(K).fill(0));
  const pbar = rows.reduce((s, r) => s + r[2], 0) / rows.length;
  const clamp = t => Math.min(1 - 1e-4, Math.max(1e-4, t));
  let lab = v3NormalizeLabels(initGroups, K);
  function fitTheta(z) {
    const num = Array.from({length: K}, () => new Array(K).fill(0));
    const den = Array.from({length: K}, () => new Array(K).fill(0));
    for (const [u, v, y] of rows) { const a = z.get(u), b = z.get(v); num[a][b] += y; num[b][a] += y; den[a][b] += 1; den[b][a] += 1; }
    const th = Array.from({length: K}, () => new Array(K).fill(0));
    for (let a = 0; a < K; a++) for (let b = a; b < K; b++) th[a][b] = th[b][a] = clamp((num[a][b] + lam * pbar) / (den[a][b] + lam));
    return th;
  }
  let th = fitTheta(lab);
  const fillLogs = () => { for (let a = 0; a < K; a++) for (let b = 0; b < K; b++) { L0[a][b] = Math.log(1 - th[a][b]); L1[a][b] = Math.log(th[a][b]); } };
  fillLogs();
  for (let it = 0; it < R; it++) {
    const post = new Array(N1);
    for (let u = 0; u < N1; u++) {
      const sc = new Array(K).fill(0);
      for (const [other, vy] of inc[u]) { const b = lab.get(other); for (let a = 0; a < K; a++) sc[a] += vy ? L1[a][b] : L0[a][b]; }
      const mx = Math.max(...sc);
      const w = sc.map(s => Math.exp(s - mx));
      const sw = w.reduce((a, b) => a + b, 0);
      post[u] = w.map(x => x / sw);
    }
    const num = Array.from({length: K}, () => new Array(K).fill(0));
    const den = Array.from({length: K}, () => new Array(K).fill(0));
    for (const [u, v, y] of rows) for (let a = 0; a < K; a++) {
      const pa = post[u][a];
      for (let b = 0; b < K; b++) { const w = pa * post[v][b]; num[a][b] += w * y; den[a][b] += w; }
    }
    for (let a = 0; a < K; a++) for (let b = a; b < K; b++)
      th[a][b] = th[b][a] = clamp((num[a][b] + num[b][a] + lam * pbar) / (den[a][b] + den[b][a] + lam));
    fillLogs();
    for (let u = 0; u < N1; u++) { let best = 0; for (let a = 1; a < K; a++) if (post[u][a] > post[u][best]) best = a; lab.set(u, best); }
  }
  return {groups: lab, observedPairs: rows.length};
}
// ===== Stage 3B v4 DIFF: BIC K selection + 4-start missing-data soft SBM EM (FULL only) =====
// Derived from countersigned v3 driver (8e7c2e9b...) per stage3-3B-v4-prereg-DRAFT.md.
// Only FULL's model construction changes; frozen GM0 prefix (identity 120/120 + GM0 068a7f88),
// G1, wfB explorer, probes, FROZEN-k3, nb+B13, rand+B13 and all bars are unchanged.
// No ground-truth adjacency, cluster IDs or room-ID prior; pairs with both endpoints
// unvisited are excluded entirely (never treated as absent).
function v4Dist2(a, b) { let s = 0; for (let j = 0; j < a.length; j++) { const d = a[j] - b[j]; s += d * d; } return s; }
function v4KmeansK(pts, K) {
  const n = pts.length, dim = pts[0].length;
  const run = (centers) => {
    let lab = new Array(n).fill(-1);
    for (let it = 0; it < 100; it++) {
      lab = new Array(n).fill(-1); let ch = false;
      for (let i = 0; i < n; i++) {
        let b = 0, bd = Infinity;
        for (let c = 0; c < K; c++) { const d = v4Dist2(pts[i], centers[c]); if (d < bd) { bd = d; b = c; } }
        if (lab[i] !== b) { lab[i] = b; ch = true; }
      }
      if (!ch) break;
      const nc = centers.map(() => new Array(dim).fill(0)), cnt = new Array(K).fill(0);
      for (let i = 0; i < n; i++) { cnt[lab[i]]++; for (let j = 0; j < dim; j++) nc[lab[i]][j] += pts[i][j]; }
      for (let c = 0; c < K; c++) if (cnt[c]) for (let j = 0; j < dim; j++) centers[c][j] = nc[c][j] / cnt[c];
    }
    let inertia = 0; for (let i = 0; i < n; i++) inertia += v4Dist2(pts[i], centers[lab[i]]);
    return {lab: lab, inertia: inertia};
  };
  let best = null;
  for (const st of [0, 1, 2, 3, 4, n - 1, Math.floor(n / 2), Math.floor(n / 3), Math.floor(2 * n / 3)]) {
    const centers = [pts[st].slice()];
    while (centers.length < K) {
      let bi = -1, bd = -1;
      for (let i = 0; i < n; i++) {
        let md = Infinity;
        for (const c of centers) md = Math.min(md, v4Dist2(pts[i], c));
        if (md > bd) { bd = md; bi = i; }
      }
      centers.push(pts[bi].slice());
    }
    const r = run(centers);
    if (!best || r.inertia < best.inertia) best = r;
  }
  return best.lab;
}
function v4ObsSpectralInit(ev, K) {
  const rows = v3ObsPairs(ev);
  const A = Array.from({length: N1}, () => new Array(N1).fill(0));
  for (const [u, v, y] of rows) if (y) { A[u][v] = 1; A[v][u] = 1; }
  const deg = A.map(r => r.reduce((a, b) => a + b, 0));
  const tau = deg.reduce((a, b) => a + b, 0) / N1;
  const L = Array.from({length: N1}, () => new Array(N1).fill(0));
  for (let i = 0; i < N1; i++) for (let j = 0; j < N1; j++) {
    const di = 1 / Math.sqrt(deg[i] + tau), dj = 1 / Math.sqrt(deg[j] + tau);
    L[i][j] = (i === j ? 1 : 0) - di * A[i][j] * dj;
  }
  const vecs = specFns.jacobiEigen(L).vecs;
  const pts = Array.from({length: N1}, (_, i) => {
    const r = []; for (let d = 1; d <= K - 1; d++) r.push(vecs[d] ? vecs[d][i] : 0);
    const norm = Math.sqrt(r.reduce((a, b) => a + b * b, 0)) || 1;
    return r.map(x => x / norm);
  });
  const lab = v4KmeansK(pts, K), m = new Map();
  for (let u = 0; u < N1; u++) m.set(u, lab[u]);
  return m;
}
function v4SbmLL(groups, K, lam, rows) {
  const pbar = rows.reduce((s, r) => s + r[2], 0) / rows.length;
  const num = Array.from({length: K}, () => new Array(K).fill(0));
  const den = Array.from({length: K}, () => new Array(K).fill(0));
  for (const [u, v, y] of rows) {
    const a = groups.get(u), b = groups.get(v);
    num[a][b] += y; num[b][a] += y; den[a][b]++; den[b][a]++;
  }
  const th = Array.from({length: K}, () => new Array(K).fill(0));
  for (let a = 0; a < K; a++) for (let b = a; b < K; b++)
    th[a][b] = th[b][a] = Math.min(1 - 1e-4, Math.max(1e-4, (num[a][b] + num[b][a] + lam * pbar) / (den[a][b] + den[b][a] + lam)));
  let ll = 0;
  for (const [u, v, y] of rows) {
    const t = th[groups.get(u)][groups.get(v)];
    ll += y ? Math.log(t) : Math.log(1 - t);
  }
  return {ll: ll, theta: th, nParams: K * (K + 1) / 2};
}
function v4FitForK(ev, K, rows, R, lam) {
  const spec = buildModelForK('B13', K)(ev).groups;
  const obsSpec = v4ObsSpectralInit(ev, K);
  const starts = [
    smoothLabels(ev, buildModelForK('B13', K)(ev), 2).groups, // S1: v3 init
    obsSpec,                                                  // S2: observed-adjacency spectral
    spec,                                                     // S3: raw induced spectral
    v3NormalizeLabels(obsSpec, K)                              // S4: compaction safeguard
  ];
  let best = null;
  for (const s of starts) {
    const m = v3SoftSbmEM(ev, s, K, R, lam);
    const ll = v4SbmLL(m.groups, K, lam, rows).ll;
    if (!best || ll > best.ll) best = {ll: ll, groups: m.groups, observedPairs: m.observedPairs};
  }
  return best;
}
function v4SelectBIC(ev, Ks, R, lam) {
  const rows = v3ObsPairs(ev);
  let best = null;
  for (const K of Ks) {
    const fit = v4FitForK(ev, K, rows, R, lam);
    const bic = -2 * fit.ll + (K * (K + 1) / 2) * Math.log(rows.length);
    assert(Number.isFinite(bic), 'Non-finite BIC');
    if (!best || bic < best.bic) best = {K: K, bic: bic, groups: fit.groups, ll: fit.ll, observedPairs: rows.length};
  }
  return best;
}
// ===== Stage3Logic (3B v4 scan, report-only) =====
const graph = buildGraph();
const hash = djb2(JSON.stringify(graph.adj));
assert(hash === '068a7f88', 'Primary graph hash mismatch');
const twin = buildTwin(graph);
const official = JSON.parse(await fs.readTextFile('src/evidence/stage1/stage1-wave1-v4.json'));
let identityMatched = 0;
for (const row of official.rows) {
  const policy = row.arm.replace('Prime', '');
  const salt = {nav: 1, nb: 2, rand: 3}[policy];
  assert(salt, 'Unknown historical policy');
  const isTwin = row.arm.endsWith('Prime');
  const start = isTwin ? twin.perm[startNode(row.seed)] : startNode(row.seed);
  const trace = runArm(row.seed, isTwin ? twin.adj : graph.adj, policy, salt, start, 48);
  assert(djb2(JSON.stringify(trace)) === row.traceHash, 'Historical identity mismatch ' + row.seed + ' ' + row.arm);
  identityMatched++;
}
const G1 = buildGraph1();
const g1Hash = djb2(JSON.stringify(G1.adj));
assert(g1Hash === '16762d35', 'G1 adjHash mismatch');
const seeds = Array.from({length: 40}, function (_, i) { return 130001 + i; }); // 3B v4 conf block
const EM_R = 8, EM_LAM = 10, K_CHOICES = [3, 4, 5];
function runBlock() {
const rows = [];
for (const seed of seeds) {
  const probes = probesFor(seed, G1.clusterIds);
  assert(probes.length === 24, 'probe count');
  const start = startNode1(seed);
  const traceFull = runArmWF1(seed, G1.adj, SIGMA_SALT, start, 48);
  assert(traceFull.length === 49, 'wfB trace length');
  const fullEv = evidence(traceFull, G1.adj);
  const sel = v4SelectBIC(fullEv, K_CHOICES, EM_R, EM_LAM);
  const modelFULL = sel;
  const modelF3 = buildModelForK('B13', 3)(fullEv);
  const traceNb = runArm1(seed, G1.adj, 'nb', 2, start, 48);
  const modelNb = buildModelForK('B13', 3)(evidence(traceNb, G1.adj));
  const traceRand = runArm1(seed, G1.adj, 'rand', 3, start, 48);
  const modelRand = buildModelForK('B13', 3)(evidence(traceRand, G1.adj));
  const fullAcc = pairAcc(modelFULL, probes, G1.clusterIds);
  const frozenAcc = pairAcc(modelF3, probes, G1.clusterIds);
  const nbAcc = pairAcc(modelNb, probes, G1.clusterIds);
  const randAcc = pairAcc(modelRand, probes, G1.clusterIds);
  rows.push({seed: seed, probes: probes, entered: new Set(traceFull).size,
    selectedK: sel.K, fittedBIC: sel.bic, observedPairs: sel.observedPairs,
    arms: {FULL: fullAcc, FROZEN_K3: frozenAcc, NB_B13: nbAcc, RAND_B13: randAcc},
    diffFullFrozen: fullAcc - frozenAcc, diffFullNb: fullAcc - nbAcc, diffNbRand: nbAcc - randAcc});
}
return rows;
}
const rows1 = runBlock();
const rows2 = runBlock();
assert(JSON.stringify(rows1) === JSON.stringify(rows2), 'x2 bit-identical mismatch');
const rows = rows1;
const dFF = rows.map(r => r.diffFullFrozen);
const dFN = rows.map(r => r.diffFullNb);
const signGate = diffs => {
  let W = 0, L = 0, T = 0;
  for (const x of diffs) { if (x > 1e-12) W++; else if (x < -1e-12) L++; else T++; }
  const nPrime = W + L;
  const alpha = 4598479 / Math.pow(2, 40);
  let comb = 1; for (let i = 1; i <= W; i++) comb = comb * (nPrime - i + 1) / i;
  let term = comb / Math.pow(2, nPrime), exactP = 0;
  for (let k = W; k <= nPrime; k++) { exactP += term; term *= (nPrime - k) / (k + 1); }
  return {W: W, L: L, T: T, nPrime: nPrime, exactP: exactP, alpha: alpha,
    pass: (exactP <= alpha && W >= 28)};
};
const kDist = {};
for (const r of rows) kDist[r.selectedK] = (kDist[r.selectedK] || 0) + 1;
const ledger = {
  scope: 'Stage 3B V4 CONF (fresh seeds 130001-130040; x2 bit-identical; fires only after countersign naming this driver hash + separate fire order)',
  mode: '3B-V4-CONF', seeds: seeds, adjHash: hash, g1Hash: g1Hash, g1MasterSeed: G1.masterSeedUsed,
  identityMatched: identityMatched,
  spec: 'G1 64 rooms 4x16 p_in .22 / p_out .022; wfB salt12 (stay-put fix inherited) 48 steps; FULL BIC K in {3,4,5} over missing-data soft SBM EM fits (4 deterministic starts, lambda=10, R=8, observed door rows of visited rooms only, both-unvisited pairs excluded); FROZEN B13 K=3 dims=2 R=0; nb+B13 vs rand+B13 rig; balanced 24-pair probes/seed = 960/block',
  selectedKDistribution: kDist,
  rows: rows,
  summary: {
    meanFull: mean(rows.map(r => r.arms.FULL)), meanFrozenK3: mean(rows.map(r => r.arms.FROZEN_K3)),
    meanNbB13: mean(rows.map(r => r.arms.NB_B13)), meanRandB13: mean(rows.map(r => r.arms.RAND_B13)),
    pooledFullFrozen: Math.round(rows.reduce((a, r) => a + r.diffFullFrozen, 0) * 24),
    pooledFullNb: Math.round(rows.reduce((a, r) => a + r.diffFullNb, 0) * 24),
    pooledNbRand: Math.round(rows.reduce((a, r) => a + r.diffNbRand, 0) * 24),
    permFullFrozen: exactPermP(dFF), permFullNb: exactPermP(dFN),
    signFullFrozen: signGate(dFF), signFullNb: signGate(dFN)
  },
  smoothingSweeps: 2, emMode: 'soft-SBM-EM-missing-data', emIterations: EM_R, emPriorStrength: EM_LAM,
  multiStarts: 4, modelSelection: 'BIC-on-observed-door-LL',
  replication: 'x2-bit-identical', bitIdentical: true
};
ledger.gates = {
  primaryFullNb: ledger.summary.pooledFullNb >= 40 && ledger.summary.signFullNb.pass && ledger.summary.permFullNb < 0.01,
  secondaryFullFrozen: ledger.summary.pooledFullFrozen >= 40 && ledger.summary.permFullFrozen < 0.01,
  rig: ledger.summary.pooledNbRand > 0,
  x2BitIdentical: true
};
ledger.verdict = (ledger.gates.primaryFullNb && ledger.gates.secondaryFullFrozen && ledger.gates.rig) ? '3B-V4-CONF-PASS' : '3B-V4-CONF-FAIL';
ledger.canonicalHash = djb2(JSON.stringify(ledger));
return ledger;
