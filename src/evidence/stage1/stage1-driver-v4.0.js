// Stage 1 driver v4.0 DISCOVERY detector-repair (FROZEN 2026-12-17 at countersign+fire - do not edit after fire).
// Bound to: stage1-mini-prereg-v4-DRAFT.md + stage1-v4-countersign.md
// (owner countersign+fire order 2026-12-17: another Stage 1 run, new prereg).
// Arm/graph/RNG core VERBATIM from frozen stage1-driver-v3.0.js (= v1.2.4 core;
// adjHash + coverage-parity asserts retained). ONLY change vs v3.0: detector
// k-means single farthest start -> D2 multi-restart (arm-blind calibration
// stage1-v4-detector-calibration.js; winner D2 subsets mean .258124 vs D1
// .253198, full-graph .936809 both). Bars/graph/seeds/T* identical to v3.0.
// Runs inside execute_js (fs passed in scope by wrapper). Writes
// stage1-wave1-v4.json. Two invocations must give identical canonical hash.
async function __stage1_v4_main() {
  var N = 48, PER_CLUSTER = 16, P_IN = 0.22, P_OUT = 0.022;
  var MASTER_BASE = 20261214, TSTAR = 48, EXPECTED_ADJ_HASH = "068a7f88";
  var TMAX = 768, HORIZONS = [12, 24, 48, 96, 192, 768];
  var TWIN_SEED = 20261216;
  var WAVE_SEEDS = []; for (var s = 7; s <= 26; s++) WAVE_SEEDS.push(s);
  var SALT_NAV = 1, SALT_NB = 2, SALT_RAND = 3;
  var EXPECTED_COV_MEANS = { nav: 0.820833, nb: 0.609375, rand: 0.479167 };
  var EXPECTED_FULL_SPECTRAL_ARI = 0.936809;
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
  function comb2(x) { return x * (x - 1) / 2; }
  function ari(labelsA, labelsB) {
    var n = labelsA.length; if (n < 2) return 1;
    var ca = {}, cb = {}, cab = {}, i, ka, kb;
    for (i = 0; i < n; i++) {
      ka = labelsA[i]; kb = labelsB[i];
      ca[ka] = (ca[ka] || 0) + 1; cb[kb] = (cb[kb] || 0) + 1;
      var key = ka + "|" + kb; cab[key] = (cab[key] || 0) + 1;
    }
    var sumComb = 0, k1, k2;
    for (k1 in cab) sumComb += comb2(cab[k1]);
    var sa = 0, sb = 0;
    for (k1 in ca) sa += comb2(ca[k1]);
    for (k2 in cb) sb += comb2(cb[k2]);
    var total = comb2(n), expected = sa * sb / total;
    var maxIdx = 0.5 * (sa + sb), denom = maxIdx - expected;
    if (denom === 0) return 1;
    return (sumComb - expected) / denom;
  }
  // --- Spectral detector (frozen, exactly as calibration) ---
  function jacobiEigen(Ain) {
    var n = Ain.length;
    var A = Ain.map(function (r) { return r.slice(); });
    var V = [];
    for (var i = 0; i < n; i++) { V.push(new Array(n).fill(0)); V[i][i] = 1; }
    for (var sweep = 0; sweep < 200; sweep++) {
      var off = 0;
      for (var p = 0; p < n; p++) for (var q = p + 1; q < n; q++) off += A[p][q] * A[p][q];
      if (off < 1e-20) break;
      for (var pp = 0; pp < n - 1; pp++) for (var qq = pp + 1; qq < n; qq++) {
        var apq = A[pp][qq]; if (Math.abs(apq) < 1e-13) continue;
        var app = A[pp][pp], aqq = A[qq][qq];
        var tau = (aqq - app) / (2 * apq);
        var t = (tau >= 0 ? 1 : -1) / (Math.abs(tau) + Math.sqrt(1 + tau * tau));
        var c = 1 / Math.sqrt(1 + t * t), s = t * c;
        for (var k = 0; k < n; k++) { var akp = A[k][pp], akq = A[k][qq]; A[k][pp] = c * akp - s * akq; A[k][qq] = s * akp + c * akq; }
        for (var k2 = 0; k2 < n; k2++) { var apk = A[pp][k2], aqk = A[qq][k2]; A[pp][k2] = c * apk - s * aqk; A[qq][k2] = s * apk + c * aqk; }
        for (var k3 = 0; k3 < n; k3++) { var vkp = V[k3][pp], vkq = V[k3][qq]; V[k3][pp] = c * vkp - s * vkq; V[k3][qq] = s * vkp + c * vkq; }
      }
    }
    var idx = []; for (var i2 = 0; i2 < n; i2++) idx.push(i2);
    idx.sort(function (x, y) { return A[x][x] - A[y][y]; });
    var vecs = idx.map(function (col) {
      var v = []; for (var r = 0; r < n; r++) v.push(V[r][col]);
      return v;
    });
    return { vals: idx.map(function (i) { return A[i][i]; }), vecs: vecs };
  }
  function dist2(a, b) { var d = 0; for (var j = 0; j < a.length; j++) { var df = a[j] - b[j]; d += df * df; } return d; }
  function farthestGreedy(pts, startIdx, K) {
    var centers = [pts[startIdx].slice()];
    while (centers.length < K) {
      var bi = -1, bd = -1;
      for (var i = 0; i < pts.length; i++) { var md = Infinity; for (var c = 0; c < centers.length; c++) { var d = dist2(pts[i], centers[c]); if (d < md) md = d; } if (md > bd) { bd = md; bi = i; } }
      centers.push(pts[bi].slice());
    }
    return centers;
  }
  function kmeansRun(pts, centers0) {
    var n = pts.length, dim = pts[0].length, K = centers0.length;
    var centers = centers0.map(function (c) { return c.slice(); });
    var lab = new Array(n).fill(-1);
    for (var it = 0; it < 200; it++) {
      var changed = false;
      for (var i = 0; i < n; i++) { var bc = 0, bd = Infinity; for (var c = 0; c < K; c++) { var d = dist2(pts[i], centers[c]); if (d < bd) { bd = d; bc = c; } } if (lab[i] !== bc) { lab[i] = bc; changed = true; } }
      var nc = centers.map(function () { return new Array(dim).fill(0); }), cnt = new Array(K).fill(0);
      for (var i2 = 0; i2 < n; i2++) { cnt[lab[i2]]++; for (var j = 0; j < dim; j++) nc[lab[i2]][j] += pts[i2][j]; }
      for (var c2 = 0; c2 < K; c2++) if (cnt[c2]) for (var j2 = 0; j2 < dim; j2++) centers[c2][j2] = nc[c2][j2] / cnt[c2];
      if (!changed) break;
    }
    var inertia = 0; for (var i3 = 0; i3 < n; i3++) inertia += dist2(pts[i3], centers[lab[i3]]);
    return { lab: lab, inertia: inertia };
  }
  function kmeansMulti(pts) {
    var n = pts.length, dim = pts[0].length;
    var cen = new Array(dim).fill(0);
    pts.forEach(function (p) { for (var j = 0; j < dim; j++) cen[j] += p[j]; });
    for (var j2 = 0; j2 < dim; j2++) cen[j2] /= n;
    var farC = 0, nearC = 0, bdF = -1, bdN = Infinity;
    for (var i = 0; i < n; i++) { var d = dist2(pts[i], cen); if (d > bdF) { bdF = d; farC = i; } if (d < bdN) { bdN = d; nearC = i; } }
    var starts = [0, n - 1, Math.floor(n / 2), Math.floor(n / 3), Math.floor(2 * n / 3), farC, nearC];
    var seenS = {}, best = null;
    for (var si = 0; si < starts.length; si++) { var st = starts[si]; if (seenS[st]) continue; seenS[st] = 1; var r = kmeansRun(pts, farthestGreedy(pts, st, 3)); if (!best || r.inertia < best.inertia) best = r; }
    return best.lab;
  }
  function spectralLabels(adj, nodes) {
    var n = nodes.length;
    if (n < 6) { var s = []; for (var i = 0; i < n; i++) s.push(i); return s; } // singleton convention, guard only
    var pos = {}; nodes.forEach(function (v, i) { pos[v] = i; });
    var L = [];
    for (var i2 = 0; i2 < n; i2++) { L.push(new Array(n).fill(0)); }
    for (var i3 = 0; i3 < n; i3++) {
      var deg = 0;
      var nbrs = adj[nodes[i3]];
      for (var k = 0; k < nbrs.length; k++) if (pos[nbrs[k]] !== undefined) { L[i3][pos[nbrs[k]]] -= 1; deg++; }
      L[i3][i3] = deg;
    }
    var vecs = jacobiEigen(L).vecs; // vecs[0]=constant; use next 3 nontrivial
    var pts = nodes.map(function (v, i) {
      var r = [vecs[1][i], vecs[2][i], vecs[3][i]];
      var norm = Math.sqrt(r[0] * r[0] + r[1] * r[1] + r[2] * r[2]) || 1;
      return r.map(function (x) { return x / norm; });
    });
    return kmeansMulti(pts, 3);
  }
  function pairedPermP(diffs) {
    var obs = diffs.reduce(function (x, y) { return x + y; }, 0) / diffs.length;
    var sums = [0];
    for (var i = 0; i < diffs.length; i++) {
      var m = sums.length, nd = new Array(m * 2);
      for (var j = 0; j < m; j++) { nd[j] = sums[j] + diffs[i]; nd[m + j] = sums[j] - diffs[i]; }
      sums = nd;
    }
    var ge = 0, thr = obs * diffs.length - 1e-9;
    for (var q = 0; q < sums.length; q++) if (sums[q] >= thr) ge++;
    return { p: ge / sums.length, obsMean: obs, ge: ge, total: sums.length };
  }
  function signWins(a, b) { var w = 0; for (var i = 0; i < a.length; i++) if (a[i] > b[i]) w++; return w; }
  function mean(a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; }
  var t0 = Date.now();
  var G = buildGraph();
  var adjHash = djb2(JSON.stringify(G.adj));
  if (adjHash !== EXPECTED_ADJ_HASH) throw new Error("graph hash mismatch vs calibration: " + adjHash);
  // Detector self-assert on full graph (calibration value must reproduce exactly).
  var fullNodes = []; for (var fi = 0; fi < N; fi++) fullNodes.push(fi);
  var fullSpectral = +ari(G.clusterIds, spectralLabels(G.adj, fullNodes)).toFixed(6);
  if (fullSpectral !== EXPECTED_FULL_SPECTRAL_ARI)
    throw new Error("detector self-assert failed: full-graph spectral ARI " + fullSpectral + " !== " + EXPECTED_FULL_SPECTRAL_ARI);
  var T = buildTwin(G);
  var arms = [
    { name: "nav", salt: SALT_NAV, adj: G.adj, clus: G.clusterIds, g: "G" },
    { name: "nb", salt: SALT_NB, adj: G.adj, clus: G.clusterIds, g: "G" },
    { name: "rand", salt: SALT_RAND, adj: G.adj, clus: G.clusterIds, g: "G" },
    { name: "navPrime", salt: SALT_NAV, adj: T.adj, clus: T.clusterIds, g: "Gprime", twin: true },
    { name: "nbPrime", salt: SALT_NB, adj: T.adj, clus: T.clusterIds, g: "Gprime", twin: true },
    { name: "randPrime", salt: SALT_RAND, adj: T.adj, clus: T.clusterIds, g: "Gprime", twin: true }
  ];
  function metric(trace, adj, clus) {
    var seen = {}, visited = [], byClus = [0, 0, 0];
    for (var i = 0; i < trace.length; i++) {
      var nod = trace[i];
      if (!seen[nod]) { seen[nod] = 1; visited.push(nod); byClus[clus[nod]]++; }
    }
    var labels = spectralLabels(adj, visited);
    var ariSubset = +ari(visited.map(function (v) { return clus[v]; }), labels).toFixed(6);
    var labAll = new Array(N), pos = {};
    visited.forEach(function (v, i) { pos[v] = labels[i]; });
    var sg = 0;
    for (var v2 = 0; v2 < N; v2++) labAll[v2] = (pos[v2] !== undefined) ? ("c" + pos[v2]) : ("u" + (sg++));
    var ariAll48 = +ari(labAll, clus).toFixed(6);
    return { distinct: visited.length, coverage: +(visited.length / N).toFixed(6),
      vvisByCluster: byClus, ariSubset: ariSubset, ariAll48: ariAll48 };
  }
  // Precompute traces; assert coverage means reproduce v1.2.4 EXACTLY (arm-core parity).
  var traces = {}; // key armName+"|"+seed -> full trace to TMAX
  var covByArm = {};
  arms.forEach(function (A) { covByArm[A.name] = []; });
  for (var si = 0; si < WAVE_SEEDS.length; si++) {
    var sd = WAVE_SEEDS[si], st0 = startNode(sd);
    for (var ai = 0; ai < arms.length; ai++) {
      var A = arms[ai], start = A.twin ? T.perm[st0] : st0;
      var trFull = runArm(sd, A.adj, A.name.replace("Prime", ""), A.salt, start, TMAX);
      traces[A.name + "|" + sd] = trFull;
      var seenC = {}, ndC = 0, tr48 = trFull.slice(0, TSTAR + 1);
      for (var ci = 0; ci < tr48.length; ci++) if (!seenC[tr48[ci]]) { seenC[tr48[ci]] = 1; ndC++; }
      covByArm[A.name].push(+(ndC / N).toFixed(6));
    }
  }
  var covMeanNow = { nav: +mean(covByArm.nav).toFixed(6), nb: +mean(covByArm.nb).toFixed(6), rand: +mean(covByArm.rand).toFixed(6) };
  if (covMeanNow.nav !== EXPECTED_COV_MEANS.nav || covMeanNow.nb !== EXPECTED_COV_MEANS.nb || covMeanNow.rand !== EXPECTED_COV_MEANS.rand)
    throw new Error("arm-core parity failed: covMeans " + JSON.stringify(covMeanNow) + " !== v1.2.4 " + JSON.stringify(EXPECTED_COV_MEANS));
  var rows = [], sensRows = [], traces7 = {};
  for (var si2 = 0; si2 < WAVE_SEEDS.length; si2++) {
    var sd2 = WAVE_SEEDS[si2];
    for (var ai2 = 0; ai2 < arms.length; ai2++) {
      var A2 = arms[ai2];
      var trFull2 = traces[A2.name + "|" + sd2];
      var tr = trFull2.slice(0, TSTAR + 1);
      var m2 = metric(tr, A2.adj, A2.clus);
      for (var hi = 0; hi < HORIZONS.length; hi++) {
        var hh = HORIZONS[hi], pm = metric(trFull2.slice(0, hh + 1), A2.adj, A2.clus);
        sensRows.push({ seed: sd2, arm: A2.name, graph: A2.g, horizon: hh, vvis: pm.distinct, vvisByCluster: pm.vvisByCluster,
          coverage: pm.coverage, ariSubset: pm.ariSubset, ariAll48: pm.ariAll48 });
      }
      var st2 = A2.twin ? T.perm[startNode(sd2)] : startNode(sd2);
      rows.push({ seed: sd2, arm: A2.name, graph: A2.g, start: st2, distinct: m2.distinct, vvis: m2.distinct,
        vvisByCluster: m2.vvisByCluster, coverage: m2.coverage, ariSubset: m2.ariSubset, ariAll48: m2.ariAll48,
        steps: TSTAR, traceHash: djb2(JSON.stringify(tr)) });
      if (sd2 === 7) traces7[A2.name] = tr;
    }
  }
  // b3/b4: seed-7 rerun — trace hash AND gated metrics must reproduce bit-identically.
  var rerunOk = true, rerun = {};
  for (var ai3 = 0; ai3 < arms.length; ai3++) {
    var A3 = arms[ai3], st7 = A3.twin ? T.perm[startNode(7)] : startNode(7);
    var tr7 = runArm(7, A3.adj, A3.name.replace("Prime", ""), A3.salt, st7, TSTAR);
    var h1 = djb2(JSON.stringify(traces7[A3.name])), h2 = djb2(JSON.stringify(tr7));
    var m7a = rows.filter(function (r) { return r.arm === A3.name && r.seed === 7; })[0];
    var m7 = metric(tr7, A3.adj, A3.clus);
    var metricsIdentical = (m7.coverage === m7a.coverage && m7.ariAll48 === m7a.ariAll48 && m7.ariSubset === m7a.ariSubset);
    rerun[A3.name] = { hashA: h1, hashB: h2, identical: (h1 === h2 && metricsIdentical) };
    if (!(h1 === h2 && metricsIdentical)) rerunOk = false;
  }
  function col(arm, f) { return rows.filter(function (r) { return r.arm === arm; }).map(function (r) { return r[f]; }); }
  function diffs(a, b) { var o = []; for (var i = 0; i < a.length; i++) o.push(a[i] - b[i]); return o; }
  var covNav = col("nav", "coverage"), covNb = col("nb", "coverage"), covRand = col("rand", "coverage");
  var covNavP = col("navPrime", "coverage"), covNbP = col("nbPrime", "coverage"), covRandP = col("randPrime", "coverage");
  var dNav = col("nav", "ariAll48"), dNb = col("nb", "ariAll48"), dRand = col("rand", "ariAll48");
  var dNavP = col("navPrime", "ariAll48"), dNbP = col("nbPrime", "ariAll48"), dRandP = col("randPrime", "ariAll48");
  var b1 = pairedPermP(diffs(covNav, covNb)), b2d = pairedPermP(diffs(dNav, dNb));
  var b1p = pairedPermP(diffs(covNavP, covNbP)), b2dp = pairedPermP(diffs(dNavP, dNbP));
  var repDiscVsRand = pairedPermP(diffs(dNav, dRand)), repDiscVsRandTwin = pairedPermP(diffs(dNavP, dRandP));
  var signs = {
    covNavGtNb: signWins(covNav, covNb), covNavGtRand: signWins(covNav, covRand),
    covNbGtRand: signWins(covNb, covRand),
    discNavGtNb: signWins(dNav, dNb), discNavGtRand: signWins(dNav, dRand),
    discNbGtRand: signWins(dNb, dRand),
    covNavPrimeGtNbPrime: signWins(covNavP, covNbP), covNavPrimeGtRandPrime: signWins(covNavP, covRandP),
    covNbPrimeGtRandPrime: signWins(covNbP, covRandP),
    discNavPrimeGtNbPrime: signWins(dNavP, dNbP), discNavPrimeGtRandPrime: signWins(dNavP, dRandP),
    discNbPrimeGtRandPrime: signWins(dNbP, dRandP)
  };
  var bars = {
    b1_cov_perm_p_lt_01_nav_vs_nb: b1.p < 0.01,
    b1_sign_covNavGtNb_gte16: signs.covNavGtNb >= 16,
    b1_sign_covNavGtRand_gte16: signs.covNavGtRand >= 16,
    b2_disc_perm_p_lt_01_nav_vs_nb: b2d.p < 0.01,
    b2_sign_discNavGtNb_gte16: signs.discNavGtNb >= 16,
    b3_seed7_rerun_bit_identical: rerunOk
  };
  var rigVoid = signs.discNbGtRand < 16;
  var twinPass = b1p.p < 0.01 && signs.covNavPrimeGtNbPrime >= 16 && signs.covNavPrimeGtRandPrime >= 16 &&
    b2dp.p < 0.01 && signs.discNavPrimeGtNbPrime >= 16;
  var twinVoid = !twinPass;
  var allBars = bars.b1_cov_perm_p_lt_01_nav_vs_nb && bars.b1_sign_covNavGtNb_gte16 &&
    bars.b1_sign_covNavGtRand_gte16 && bars.b2_disc_perm_p_lt_01_nav_vs_nb &&
    bars.b2_sign_discNavGtNb_gte16 && bars.b3_seed7_rerun_bit_identical;
  function scol(arm, h, f) { return sensRows.filter(function (r) { return r.arm === arm && r.horizon === h; }).map(function (r) { return r[f]; }); }
  var sensSummary = {};
  for (var hi2 = 0; hi2 < HORIZONS.length; hi2++) {
    var hh2 = HORIZONS[hi2];
    var sCovN = scol("nav", hh2, "coverage"), sCovNb = scol("nb", hh2, "coverage"), sCovR = scol("rand", hh2, "coverage");
    var sD_N = scol("nav", hh2, "ariAll48"), sD_Nb = scol("nb", hh2, "ariAll48"), sD_R = scol("rand", hh2, "ariAll48");
    var sS_N = scol("nav", hh2, "ariSubset"), sS_Nb = scol("nb", hh2, "ariSubset"), sS_R = scol("rand", hh2, "ariSubset");
    sensSummary["T" + hh2] = {
      covMean: { nav: +mean(sCovN).toFixed(6), nb: +mean(sCovNb).toFixed(6), rand: +mean(sCovR).toFixed(6) },
      ariAll48Mean: { nav: +mean(sD_N).toFixed(6), nb: +mean(sD_Nb).toFixed(6), rand: +mean(sD_R).toFixed(6) },
      ariSubsetMean_reportOnly: { nav: +mean(sS_N).toFixed(6), nb: +mean(sS_Nb).toFixed(6), rand: +mean(sS_R).toFixed(6) },
      signs: { covNavGtNb: signWins(sCovN, sCovNb), covNavGtRand: signWins(sCovN, sCovR),
        discNavGtNb: signWins(sD_N, sD_Nb), discNavGtRand: signWins(sD_N, sD_R),
        twinCovNavGtNb: signWins(scol("navPrime", hh2, "coverage"), scol("nbPrime", hh2, "coverage")),
        twinDiscNavGtNb: signWins(scol("navPrime", hh2, "ariAll48"), scol("nbPrime", hh2, "ariAll48")) },
      permP_reportOnly: { covNavVsNb: pairedPermP(diffs(sCovN, sCovNb)).p, discNavVsNb: pairedPermP(diffs(sD_N, sD_Nb)).p }
    };
  }
  var verdict = (rigVoid || twinVoid || !rerunOk) ? "VOID" : (allBars ? "PASS" : "FAIL");
  var ledger = {
    driver: "stage1-driver-v4.0", frozen: "2026-12-17",
    prereg: "stage1-mini-prereg-v4-DRAFT.md",
    countersign: "stage1-v4-countersign.md (owner countersign+fire 2026-12-17)",
    battery: "stage1-v4-battery-raw.md + stage1-v4-battery-adjudication.md (Gemini leg owed)",
    calibration: { file: "stage1-v4-detector-calibration.json", fullGraphSpectralARI: fullSpectral,
      expectedFullGraphSpectralARI: EXPECTED_FULL_SPECTRAL_ARI, Tstar: TSTAR },
    graph: { n: N, clusters: 3, perCluster: PER_CLUSTER, pIn: P_IN, pOut: P_OUT,
      masterBase: MASTER_BASE, masterSeedUsed: G.masterSeedUsed, attempts: G.attempts,
      edges: G.edges, degMean: G.degMean, degMin: G.degMin, degMax: G.degMax,
      adjHash: adjHash, adjacency: G.adj, clusterIds: G.clusterIds,
      twinSeed: TWIN_SEED, permOldToNew: T.perm, adjacencyPrime: T.adj, clusterIdsPrime: T.clusterIds },
    hyper: { Tstar: TSTAR, waveSeeds: WAVE_SEEDS, salts: { nav: SALT_NAV, nb: SALT_NB, rand: SALT_RAND } },
    detector: "spectral NJW: unweighted Laplacian of induced visited subgraph, Jacobi eigensolve ascending, rows=visited first-arrival order, coords eigenvectors 1..3 (skip constant), row-normalized, D2 multi-restart deterministic k-means: starts {0,n-1,n/2,n/3,2n/3,farthest-from-centroid,nearest-to-centroid} deduped in visited first-arrival order, farthest-greedy seeding per start, <=200 iters, best inertia wins tie->earliest start; n<6 guard=singletons",
    metricPrimary: "ARI_all48: visited nodes detector labels, unvisited unique singletons, ARI vs planted over all 48",
    streams: { start: "mulberry32(seed*131+7) first draw *48 (twin start = perm[start])",
      choice: "choiceIndex(seed,step,salt,len) per-(seed,step) mulberry32(seed*1000003+step*131+salt)",
      navTie: "min visit-count, tie slice sorted by LOCAL discovery index, choiceIndex draw" },
    wallMs: Date.now() - t0,
    rows: rows,
    sensitivity_reportOnly: { gateInvisible: true, horizons: HORIZONS, tmax: TMAX, rows: sensRows, summary: sensSummary },
    seed7trace: traces7,
    rerun: rerun,
    summary: {
      covMean: { nav: +mean(covNav).toFixed(6), nb: +mean(covNb).toFixed(6), rand: +mean(covRand).toFixed(6),
        navPrime: +mean(covNavP).toFixed(6), nbPrime: +mean(covNbP).toFixed(6), randPrime: +mean(covRandP).toFixed(6) },
      ariAll48Mean: { nav: +mean(dNav).toFixed(6), nb: +mean(dNb).toFixed(6), rand: +mean(dRand).toFixed(6),
        navPrime: +mean(dNavP).toFixed(6), nbPrime: +mean(dNbP).toFixed(6), randPrime: +mean(dRandP).toFixed(6) },
      ariSubsetMean_reportOnly: { nav: +mean(col("nav", "ariSubset")).toFixed(6), nb: +mean(col("nb", "ariSubset")).toFixed(6),
        rand: +mean(col("rand", "ariSubset")).toFixed(6) },
      signs: signs,
      perm: { b1: b1, b2disc: b2d, b1twin: b1p, b2disctwin: b2dp },
      reportOnly_gateInvisible: { discNavVsRand: repDiscVsRand, discNavVsRandTwin: repDiscVsRandTwin }
    },
    bars: bars,
    voids: { rig_discNbGtRand_lt16: rigVoid, twin_not_passing_b1_b2: twinVoid },
    verdict: verdict
  };
  var canonicalHash = djb2(JSON.stringify({ rows: rows, sensitivityRows: sensRows, summary: ledger.summary, bars: bars, verdict: verdict }));
  await fs.writeTextFile("src/evidence/stage1/stage1-wave1-v4.json", JSON.stringify(ledger, null, 1));
  return { verdict: verdict, canonicalHash: canonicalHash, bars: bars, voids: ledger.voids, signs: signs,
    permP: { b1: b1.p, b2disc: b2d.p, b1twin: b1p.p, b2disctwin: b2dp.p, reportOnly_discNavVsRand: repDiscVsRand.p },
    covMean: ledger.summary.covMean, ariAll48Mean: ledger.summary.ariAll48Mean,
    ariSubsetMean_reportOnly: ledger.summary.ariSubsetMean_reportOnly,
    fullGraphSpectralARI: fullSpectral, wallMs: ledger.wallMs, sensitivity: sensSummary };
}
return await __stage1_v4_main();
