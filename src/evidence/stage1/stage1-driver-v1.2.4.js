// Stage 1 driver v1.2.4 (FROZEN 2026-12-16 at countersign+fire — do not edit after fire).
// Bound to: stage1-mini-prereg-v1.2.4.md + stage1-v124-countersign.md (owner
// countersign+fire order 2026-12-16).
// v1.2.3 spec + item 12 erratum (prefix = first moves+1 entries incl start;
// v1.2.3 sliced moves entries -> gated at 47 moves, b4 length fail, closeout
// stage1-v123-closeout.md).
// v1.2.2 (v1.2.1 items 1-9 + item 10 nav-calibration) + item 11 multi-horizon
// REPORT-ONLY sweep: arms walked to TMAX=768, metrics on prefixes at
// H={12,24,48,96,192,768}; gate reads only the T*=48 prefix (bit-identical:
// per-step RNG is step-indexed). Calibration filed: stage1-calibration-v13.json
// (medianNavCover=97, medianRandCover=564.5 -> T*=48). Graph/start/RNG core
// verbatim from v1.2/v1.3; adjHash asserted below.
// Arms: nav (tabular map, greedy least-visited) / nb (non-backtracking) / rand,
// each on G and on twin G' (node-relabeled isomorphism). Bars b1-b4 + rig/twin
// VOID per prereg. Runs inside execute_js (fs in scope). Writes
// stage1-wave1-v123.json (new name; filed wave1/wave2 ledgers preserved).
async function __stage1_driver_main() {
  var N = 48, PER_CLUSTER = 16, P_IN = 0.22, P_OUT = 0.022;
  var MASTER_BASE = 20261214, TSTAR = 48, EXPECTED_ADJ_HASH = "068a7f88";
  var TMAX = 768, HORIZONS = [12, 24, 48, 96, 192, 768]; // item 11 report-only sweep
  var TWIN_SEED = 20261216;
  var WAVE_SEEDS = []; for (var s = 7; s <= 26; s++) WAVE_SEEDS.push(s);
  var SALT_NAV = 1, SALT_NB = 2, SALT_RAND = 3;
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function choiceIndex(seed, step, salt, len) {
    // per-(seed,step,arm) RNG first draw -> index in [0,len). Twin-safe:
    // same seed/step/salt on the relabeled graph picks the isomorphic neighbor.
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
    // perm[old]=new, Fisher-Yates descending from mulberry32(TWIN_SEED).
    var perm = []; for (var i = 0; i < N; i++) perm.push(i);
    var rng = mulberry32(TWIN_SEED);
    for (var k = N - 1; k > 0; k--) { var j = Math.floor(rng() * (k + 1)); var t = perm[k]; perm[k] = perm[j]; perm[j] = t; }
    var adjP = []; for (var a = 0; a < N; a++) adjP.push([]);
    var clusP = new Array(N);
    for (var old = 0; old < N; old++) {
      adjP[perm[old]] = G.adj[old].map(function (x) { return perm[x]; }); // order preserved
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
        tied.sort(function (a, b) { return disc[a] - disc[b]; }); // LOCAL discovery order, never global id
        next = tied[choiceIndex(seed, step, salt, tied.length)];
      } else if (arm === "nb") {
        var cands = prev < 0 ? nbrs.slice() : nbrs.filter(function (x) { return x !== prev; });
        if (!cands.length) cands = nbrs.slice(); // degree-1 trap: must go back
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
  function clusteringARI(trace, adj, clusterIds, seed, salt) {
    // V_vis in first-arrival order; LPA on unweighted induced subgraph (prereg v1.2 §2).
    var inVis = {}, visited = [];
    for (var i = 0; i < trace.length; i++) if (!inVis[trace[i]]) { inVis[trace[i]] = 1; visited.push(trace[i]); }
    var label = {}; visited.forEach(function (v) { label[v] = v; });
    var rankOf = {}; visited.forEach(function (v, i) { rankOf[v] = i; }); // first-arrival rank (v1.3 label-free LPA tie)
    var rng = mulberry32(seed * 7919 + 13 + salt * 101);
    var order = visited.slice();
    for (var k = order.length - 1; k > 0; k--) { var j = Math.floor(rng() * (k + 1)); var t = order[k]; order[k] = order[j]; order[j] = t; }
    for (var sweep = 0; sweep < 50; sweep++) {
      var changed = false;
      for (var oi = 0; oi < order.length; oi++) {
        var v = order[oi], ns = adj[v].filter(function (x) { return inVis[x]; });
        if (!ns.length) continue;
        var cnt = {}, bestLab = null, bestCt = -1;
        for (var j2 = 0; j2 < ns.length; j2++) { var lb = label[ns[j2]]; cnt[lb] = (cnt[lb] || 0) + 1; }
        for (var lb2 in cnt) {
          var c2 = +lb2;
          if (cnt[lb2] > bestCt || (cnt[lb2] === bestCt && rankOf[c2] < rankOf[bestLab])) { bestCt = cnt[lb2]; bestLab = c2; } // label-free: earliest origin rank wins tie
        }
        if (bestLab !== label[v]) { label[v] = bestLab; changed = true; }
      }
      if (!changed) break;
    }
    return ari(visited.map(function (v) { return clusterIds[v]; }),
      visited.map(function (v) { return label[v]; }));
  }
  function pairedPermP(diffs) {
    // Exact one-sided sign-permutation over all 2^20 flips, H1 mean(diff)>0.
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
  var t0 = Date.now();
  var G = buildGraph();
  var adjHash = djb2(JSON.stringify(G.adj));
  if (adjHash !== EXPECTED_ADJ_HASH) throw new Error("graph hash mismatch vs calibration: " + adjHash);
  var T = buildTwin(G);
  var arms = [
    { name: "nav", salt: SALT_NAV, adj: G.adj, clus: G.clusterIds, g: "G" },
    { name: "nb", salt: SALT_NB, adj: G.adj, clus: G.clusterIds, g: "G" },
    { name: "rand", salt: SALT_RAND, adj: G.adj, clus: G.clusterIds, g: "G" },
    { name: "navPrime", salt: SALT_NAV, adj: T.adj, clus: T.clusterIds, g: "Gprime", twin: true },
    { name: "nbPrime", salt: SALT_NB, adj: T.adj, clus: T.clusterIds, g: "Gprime", twin: true },
    { name: "randPrime", salt: SALT_RAND, adj: T.adj, clus: T.clusterIds, g: "Gprime", twin: true }
  ];
  function metric(trace, adj, clus, seed, salt) {
    var distinct = {}, nd = 0, byClus = [0, 0, 0];
    for (var i = 0; i < trace.length; i++) if (!distinct[trace[i]]) { distinct[trace[i]] = 1; nd++; byClus[clus[trace[i]]]++; }
    return { distinct: nd, coverage: +(nd / N).toFixed(6), vvisByCluster: byClus,
      ari: +clusteringARI(trace, adj, clus, seed, salt).toFixed(6) };
  }
  var rows = [], sensRows = [], traces7 = {};
  for (var si = 0; si < WAVE_SEEDS.length; si++) {
    var sd = WAVE_SEEDS[si], st0 = startNode(sd);
    for (var ai = 0; ai < arms.length; ai++) {
      var A = arms[ai], start = A.twin ? T.perm[st0] : st0;
      var trFull = runArm(sd, A.adj, A.name.replace("Prime", ""), A.salt, start, TMAX);
      var tr = trFull.slice(0, TSTAR + 1); // gated trace = T* moves (start + T* steps)
      var m = metric(tr, A.adj, A.clus, sd, A.salt);
      for (var hi = 0; hi < HORIZONS.length; hi++) {
        var hh = HORIZONS[hi], pm = metric(trFull.slice(0, hh + 1), A.adj, A.clus, sd, A.salt);
        sensRows.push({ seed: sd, arm: A.name, graph: A.g, horizon: hh, vvis: pm.distinct, vvisByCluster: pm.vvisByCluster, coverage: pm.coverage, ari: pm.ari });
      }
      rows.push({ seed: sd, arm: A.name, graph: A.g, start: start, distinct: m.distinct, vvis: m.distinct, vvisByCluster: m.vvisByCluster,
        coverage: m.coverage, ari: m.ari, steps: TSTAR,
        traceHash: djb2(JSON.stringify(tr)) });
      if (sd === 7) traces7[A.name] = tr;
    }
  }
  // b4: seed-7 rerun bit-identical (all six traces, full hash + metrics).
  var rerunOk = true, rerun = {};
  for (var ai2 = 0; ai2 < arms.length; ai2++) {
    var A2 = arms[ai2], st7 = A2.twin ? T.perm[startNode(7)] : startNode(7);
    var tr2 = runArm(7, A2.adj, A2.name.replace("Prime", ""), A2.salt, st7, TSTAR);
    var h1 = djb2(JSON.stringify(traces7[A2.name])), h2 = djb2(JSON.stringify(tr2));
    rerun[A2.name] = { hashA: h1, hashB: h2, identical: h1 === h2 };
    if (h1 !== h2) rerunOk = false;
  }
  function col(arm, f) { return rows.filter(function (r) { return r.arm === arm; }).map(function (r) { return r[f]; }); }
  function diffs(a, b) { var o = []; for (var i = 0; i < a.length; i++) o.push(a[i] - b[i]); return o; }
  function mean(a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; }
  var covNav = col("nav", "coverage"), covNb = col("nb", "coverage"), covRand = col("rand", "coverage");
  var covNavP = col("navPrime", "coverage"), covNbP = col("nbPrime", "coverage"), covRandP = col("randPrime", "coverage");
  var ariNav = col("nav", "ari"), ariNb = col("nb", "ari"), ariRand = col("rand", "ari"), ariNavP = col("navPrime", "ari"), ariNbP = col("nbPrime", "ari"), ariRandP = col("randPrime", "ari");
  var b1 = pairedPermP(diffs(covNav, covNb)), b3 = pairedPermP(diffs(ariNav, ariNb));
  var b1p = pairedPermP(diffs(covNavP, covNbP)), b3p = pairedPermP(diffs(ariNavP, ariNbP));
  // REPORT-ONLY (gate-invisible, item 8): ARI nav vs rand perm — measured, never gated.
  var repAriVsRand = pairedPermP(diffs(ariNav, ariRand)), repAriVsRandTwin = pairedPermP(diffs(ariNavP, ariRandP));
  var signs = { navGtNb: signWins(covNav, covNb), navGtRand: signWins(covNav, covRand),
    nbGtRand: signWins(covNb, covRand), navPrimeGtNbPrime: signWins(covNavP, covNbP),
    navPrimeGtRandPrime: signWins(covNavP, covRandP), nbPrimeGtRandPrime: signWins(covNbP, covRandP) };
  var bars = {
    b1_cov_perm_p_lt_01_nav_vs_nb: b1.p < 0.01,
    b2_sign_navGtNb_gte16: signs.navGtNb >= 16,
    b2_sign_navGtRand_gte16: signs.navGtRand >= 16,
    b3_ari_perm_p_lt_01_nav_vs_nb: b3.p < 0.01,
    b4_seed7_bit_identical: rerunOk
  };
  var rigVoid = signs.nbGtRand < 16;
  var twinPass = b1p.p < 0.01 && signs.navPrimeGtNbPrime >= 16 && signs.navPrimeGtRandPrime >= 16 && b3p.p < 0.01;
  var twinVoid = !twinPass;
  var allBars = bars.b1_cov_perm_p_lt_01_nav_vs_nb && bars.b2_sign_navGtNb_gte16 &&
    bars.b2_sign_navGtRand_gte16 && bars.b3_ari_perm_p_lt_01_nav_vs_nb && bars.b4_seed7_bit_identical;
  function scol(arm, h, f) { return sensRows.filter(function (r) { return r.arm === arm && r.horizon === h; }).map(function (r) { return r[f]; }); }
  var sensSummary = {}; // REPORT-ONLY (item 11): never read by bars/verdict above or below
  for (var hi2 = 0; hi2 < HORIZONS.length; hi2++) {
    var hh2 = HORIZONS[hi2];
    var sCovN = scol("nav", hh2, "coverage"), sCovNb = scol("nb", hh2, "coverage"), sCovR = scol("rand", hh2, "coverage");
    var sAriN = scol("nav", hh2, "ari"), sAriNb = scol("nb", hh2, "ari"), sAriR = scol("rand", hh2, "ari");
    sensSummary["T" + hh2] = {
      covMean: { nav: +mean(sCovN).toFixed(6), nb: +mean(sCovNb).toFixed(6), rand: +mean(sCovR).toFixed(6) },
      ariMean: { nav: +mean(sAriN).toFixed(6), nb: +mean(sAriNb).toFixed(6), rand: +mean(sAriR).toFixed(6) },
      signs: { navGtNb: signWins(sCovN, sCovNb), navGtRand: signWins(sCovN, sCovR),
        twinNavGtNb: signWins(scol("navPrime", hh2, "coverage"), scol("nbPrime", hh2, "coverage")) },
      permP_reportOnly: { covNavVsNb: pairedPermP(diffs(sCovN, sCovNb)).p, ariNavVsNb: pairedPermP(diffs(sAriN, sAriNb)).p }
    };
  }
  var verdict = (rigVoid || twinVoid || !rerunOk) ? "VOID" : (allBars ? "PASS" : "FAIL");
  var ledger = {
    driver: "stage1-driver-v1.2.4", frozen: "2026-12-16",
    prereg: "stage1-mini-prereg-v1.2.4", countersign: "stage1-v124-countersign.md (owner countersign+fire 2026-12-16)",
    calibration: { file: "stage1-calibration-v13.json", medianNavCover: 97, medianRandCover: 564.5, Tstar: TSTAR, stopMedianNavLt80: false, capSteps: 20000 },
    graph: { n: N, clusters: 3, perCluster: PER_CLUSTER, pIn: P_IN, pOut: P_OUT,
      masterBase: MASTER_BASE, masterSeedUsed: G.masterSeedUsed, attempts: G.attempts,
      edges: G.edges, degMean: G.degMean, degMin: G.degMin, degMax: G.degMax,
      adjHash: adjHash, adjacency: G.adj, clusterIds: G.clusterIds,
      twinSeed: TWIN_SEED, permOldToNew: T.perm, adjacencyPrime: T.adj, clusterIdsPrime: T.clusterIds },
    hyper: { Tstar: TSTAR, waveSeeds: WAVE_SEEDS, salts: { nav: SALT_NAV, nb: SALT_NB, rand: SALT_RAND } },
    streams: { start: "mulberry32(seed*131+7) first draw *48 (twin start = perm[start])",
      choice: "choiceIndex(seed,step,salt,len) per-(seed,step) mulberry32(seed*1000003+step*131+salt)",
      lpaOrder: "mulberry32(seed*7919+13+salt*101) Fisher-Yates on V_vis first-arrival list; modal tie -> earliest origin first-arrival rank (label-free, v1.2.1 item 6)",
      navTie: "min visit-count, tie slice sorted by LOCAL discovery index, choiceIndex draw" },
    wallMs: Date.now() - t0,
    rows: rows,
    sensitivity_reportOnly: { gateInvisible: true, horizons: HORIZONS, tmax: TMAX, rows: sensRows, summary: sensSummary },
    seed7trace: traces7,
    rerun: rerun,
    summary: {
      covMean: { nav: +mean(covNav).toFixed(6), nb: +mean(covNb).toFixed(6), rand: +mean(covRand).toFixed(6),
        navPrime: +mean(covNavP).toFixed(6), nbPrime: +mean(covNbP).toFixed(6), randPrime: +mean(covRandP).toFixed(6) },
      ariMean: { nav: +mean(ariNav).toFixed(6), nb: +mean(ariNb).toFixed(6),
        navPrime: +mean(ariNavP).toFixed(6), nbPrime: +mean(ariNbP).toFixed(6) },
      signs: signs,
      perm: { b1: b1, b3: b3, b1twin: b1p, b3twin: b3p },
        reportOnly_gateInvisible: { ariNavVsRand: repAriVsRand, ariNavVsRandTwin: repAriVsRandTwin }
    },
    bars: bars,
    voids: { rig_nbGtRand_lt16: rigVoid, twin_not_passing_b1_b3: twinVoid },
    verdict: verdict
  };
  await fs.writeTextFile("src/evidence/stage1/stage1-wave1-v124.json", JSON.stringify(ledger, null, 1));
  return { verdict: verdict, bars: bars, voids: ledger.voids, signs: signs,
    permP: { b1: b1.p, b3: b3.p, b1twin: b1p.p, b3twin: b3p.p, reportOnly_ariNavVsRand: repAriVsRand.p },
    covMean: ledger.summary.covMean, ariMean: ledger.summary.ariMean, wallMs: ledger.wallMs, sensitivity: sensSummary };
}
return await __stage1_driver_main();
