// Stage 1 calibration probe (prereg v1.2 Step 0, part of the license).
// FROZEN before running: graph generation, seed table, stream derivations.
// buildGraph + choiceIndex below are copied VERBATIM into stage1-driver-v1.2.js.
// Writes stage1-calibration.json. Returns {M, Tstar, stop}.
async function __stage1_calib_main() {
  var N = 48, PER_CLUSTER = 16, P_IN = 0.22, P_OUT = 0.022;
  var MASTER_BASE = 20261214;
  var CALIB_SEEDS = [1001, 1002, 1003, 1004, 1005]; // disjoint from wave 7..26
  var SALT_RAND = 3, COVER_CAP = 100000;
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
      // connected? (BFS from node 0)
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
  function randCover(seed, adj) {
    var cur = startNode(seed), distinct = {}, nd = 1; distinct[cur] = 1;
    for (var step = 0; step < COVER_CAP; step++) {
      cur = adj[cur][choiceIndex(seed, step, SALT_RAND, adj[cur].length)];
      if (!distinct[cur]) { distinct[cur] = 1; nd++; if (nd === N) return { start: startNode(seed), coverSteps: step + 1, capped: false }; }
    }
    return { start: startNode(seed), coverSteps: null, capped: true, distinct: nd };
  }
  var t0 = Date.now();
  var G = buildGraph();
  var rows = CALIB_SEEDS.map(function (sd) {
    var r = randCover(sd, G.adj);
    return { seed: sd, start: r.start, coverSteps: r.coverSteps, capped: r.capped };
  });
  var sorted = rows.map(function (r) { return r.coverSteps; }).slice().sort(function (x, y) { return x - y; });
  var M = sorted[2]; // median of 5
  var ledger = {
    prereg: "stage1-mini-prereg-v1.2", step: "Step 0 calibration (pre-driver)",
    graph: { n: N, clusters: 3, perCluster: PER_CLUSTER, pIn: P_IN, pOut: P_OUT,
      masterBase: MASTER_BASE, masterSeedUsed: G.masterSeedUsed, attempts: G.attempts,
      edges: G.edges, degMean: G.degMean, degMin: G.degMin, degMax: G.degMax,
      adjacency: G.adj, clusterIds: G.clusterIds,
      adjHash: djb2(JSON.stringify(G.adj)) },
    streams: { start: "mulberry32(seed*131+7) first draw *48",
      randChoice: "choiceIndex(seed,step,salt=3,len), per-(seed,step) mulberry32(seed*1000003+step*131+salt)" },
    calibSeeds: CALIB_SEEDS, rows: rows,
    medianCoverM: M, Tstar: Math.floor(0.5 * M), stopMlt40: M < 40,
    wallMs: Date.now() - t0
  };
  await fs.writeTextFile("src/evidence/stage1/stage1-calibration.json", JSON.stringify(ledger, null, 1));
  return { M: M, Tstar: ledger.Tstar, stop: ledger.stopMlt40, adjHash: ledger.graph.adjHash,
    masterSeedUsed: G.masterSeedUsed, attempts: G.attempts, degMean: G.degMean, edges: G.edges, rows: rows };
}
return await __stage1_calib_main();
