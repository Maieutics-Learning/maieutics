// Stage 1 calibration probe v1.3 (prereg v1.3 Step 0b, part of the license).
// FROZEN before running: seeds 2001-2010 (disjoint from wave 7-26, calib-1
// 1001-1005), graph core verbatim from stage1-calibration.js, nav/nb arm logic
// verbatim from stage1-driver-v1.2.js. T* = floor(0.5 x median NAV cover).
// STOP if median nav cover < 80. Writes stage1-calibration-v13.json.
async function __stage1_calib13_main() {
  var N = 48, PER_CLUSTER = 16, P_IN = 0.22, P_OUT = 0.022;
  var MASTER_BASE = 20261214;
  var PROBE_SEEDS = [2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010];
  var SALT_NAV = 1, SALT_NB = 2, SALT_RAND = 3, COVER_CAP = 100000;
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
  function runSteps(seed, adj, arm, salt, maxSteps, stopAtFull) {
    var start = startNode(seed);
    var counts = new Array(N).fill(0), disc = new Array(N).fill(-1), dc = 0;
    var distinct = {}, nd = 1; distinct[start] = 1; counts[start] = 1;
    function discover(node) {
      if (disc[node] < 0) disc[node] = dc++;
      var nb = adj[node];
      for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
    }
    discover(start);
    var cur = start, prev = -1;
    for (var step = 0; step < maxSteps; step++) {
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
      counts[next]++; if (!distinct[next]) { distinct[next] = 1; nd++; }
      prev = cur; cur = next; discover(cur);
      if (stopAtFull && nd === N) return { start: start, coverSteps: step + 1, distinctAtStop: nd };
    }
    return { start: start, coverSteps: stopAtFull ? null : maxSteps, distinctAtStop: nd };
  }
  function median10(sorted) { return (sorted[4] + sorted[5]) / 2; }
  var t0 = Date.now();
  var G = buildGraph();
  var adjHash = djb2(JSON.stringify(G.adj));
  var rows = PROBE_SEEDS.map(function (sd) {
    var nav = runSteps(sd, G.adj, "nav", SALT_NAV, COVER_CAP, true);
    var rand = runSteps(sd, G.adj, "rand", SALT_RAND, COVER_CAP, true);
    return { seed: sd, start: nav.start, navCover: nav.coverSteps, randCover: rand.coverSteps };
  });
  var navSorted = rows.map(function (r) { return r.navCover; }).slice().sort(function (x, y) { return x - y; });
  var randSorted = rows.map(function (r) { return r.randCover; }).slice().sort(function (x, y) { return x - y; });
  var medianNav = median10(navSorted), medianRand = median10(randSorted);
  var Tstar = Math.floor(0.5 * medianNav);
  // Descriptive only (not gated): coverage at T* on probe seeds, all arms.
  var covAtT = { nav: [], nb: [], rand: [] };
  PROBE_SEEDS.forEach(function (sd) {
    covAtT.nav.push(runSteps(sd, G.adj, "nav", SALT_NAV, Tstar, false).distinctAtStop / N);
    covAtT.nb.push(runSteps(sd, G.adj, "nb", SALT_NB, Tstar, false).distinctAtStop / N);
    covAtT.rand.push(runSteps(sd, G.adj, "rand", SALT_RAND, Tstar, false).distinctAtStop / N);
  });
  function mean(a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; }
  var ledger = {
    prereg: "stage1-mini-prereg-v1.3", step: "Step 0b calibration (pre-driver v1.3)",
    graphAdjHash: adjHash, masterSeedUsed: G.masterSeedUsed, degMean: G.degMean, edges: G.edges,
    probeSeeds: PROBE_SEEDS, rows: rows,
    medianNavCover: medianNav, medianRandCover: medianRand,
    TstarRule: "floor(0.5 * medianNavCover)", Tstar: Tstar,
    stopMedianNavLt80: medianNav < 80,
    descriptiveCoverageAtTstarProbeSeeds: {
      navMean: +mean(covAtT.nav).toFixed(6), nbMean: +mean(covAtT.nb).toFixed(6),
      randMean: +mean(covAtT.rand).toFixed(6), navAllFull: covAtT.nav.every(function (x) { return x === 1; }) },
    wallMs: Date.now() - t0
  };
  await fs.writeTextFile("src/evidence/stage1/stage1-calibration-v13.json", JSON.stringify(ledger, null, 1));
  return { medianNav: medianNav, medianRand: medianRand, Tstar: Tstar, stop: ledger.stopMedianNavLt80,
    adjHash: adjHash, covAtT: ledger.descriptiveCoverageAtTstarProbeSeeds, rows: rows };
}
return await __stage1_calib13_main();
