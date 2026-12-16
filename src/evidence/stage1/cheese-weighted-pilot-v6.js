// Cheese pilot v6 — WEIGHTED EDGES + wander-then-drop (EXPLORATORY
// reconstruction 2026-12-16 from owner description: "dropping a cheese in
// after wandering, 900 rooms, 5000 steps, weights on the edges so they have
// different lengths (costs room to room), then putting 5 cheeses down, see
// how each mouse minimizes the route to the cheeses"; NOT gated, licenses
// no Stage-1/2 claim). Filed pilots v1 (900/5000/5cheese unit grid) and
// v4/v5 (learn-then-test) had NO weighted edges; weights are the new part.
// Protocol (frozen before running):
// - Grid 30x30 (900), N/E/S/W adjacency as v1. Undirected edge weights:
//   integer uniform 1..10, mulberry32(seed*104729+77), generated room-id
//   ascending, E edge then S edge. Same map+start+cheese placement for all
//   arms per seed (placement = v1 placement(seed), seeds 301-320 paired).
// - Phase 1 LEARN: 5000 moves wandering, cheese ABSENT. Books (visited
//   counts + discovery order) maintained for all arms as in v1 semantics.
// - DROP: 5 cheeses appear at placement rooms. If mouse stands on one at
//   the drop instant it is collected at test step 0 / cost 0.
// - Phase 2 TEST: continue from phase-1 final room, blind (cheese known
//   only on arrival), cap 5000 moves. Primary metric = total weighted
//   cost traversed to collect all 5; steps secondary.
// Arms: nav (least-visited, ignores weights — v1 policy verbatim),
//   navCost (least-visited primary, cheapest edge among min-count ties,
//   then discovery order), nb (non-backtracking), rand (uniform).
//   choiceIndex uses a continuous global step counter across phases.
// Oracle: exact min-cost tour from each arm-seed TEST START (Dijkstra
//   segment costs over the weighted graph, 5! permutations; full knowledge
//   reference). Writes cheese-weighted-pilot-v6.json.
async function __weighted6_main() {
  var R = 30, C = 30, N = R * C, NCHEESE = 5, CAP1 = 5000, CAP2 = 5000;
  var SEEDS = []; for (var s = 301; s <= 320; s++) SEEDS.push(s);
  var SALT = { nav: 1, nb: 2, rand: 3, navCost: 4 };
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function choiceIndex(seed, step, salt, len) {
    return Math.floor(mulberry32(seed * 1000003 + step * 131 + salt)() * len);
  }
  var RR = [], CC = [];
  for (var i0 = 0; i0 < N; i0++) { RR.push(Math.floor(i0 / C)); CC.push(i0 % C); }
  function neighbors(id) {
    var r = RR[id], c = CC[id], out = [];
    if (r > 0) out.push(id - C);
    if (c < C - 1) out.push(id + 1);
    if (r < R - 1) out.push(id + C);
    if (c > 0) out.push(id - 1);
    return out;
  }
  var ADJ = []; for (var i = 0; i < N; i++) ADJ.push(neighbors(i));
  function wKey(a, b) { return a < b ? a * 1000 + b : b * 1000 + a; }
  function makeWeights(seed) {
    var rng = mulberry32(seed * 104729 + 77);
    var W = new Map();
    for (var id = 0; id < N; id++) {
      var r = RR[id], c = CC[id];
      if (c < C - 1) W.set(wKey(id, id + 1), 1 + Math.floor(rng() * 10));
      if (r < R - 1) W.set(wKey(id, id + C), 1 + Math.floor(rng() * 10));
    }
    return W;
  }
  function placement(seed) {
    var rng = mulberry32(seed * 7919 + 13), start = Math.floor(rng() * N);
    var seen = {}, cheeses = [];
    seen[start] = 1;
    while (cheeses.length < NCHEESE) {
      var x = Math.floor(rng() * N);
      if (!seen[x]) { seen[x] = 1; cheeses.push(x); }
    }
    return { start: start, cheeses: cheeses };
  }
  function dijkstra(from, W) {
    var dist = new Array(N).fill(Infinity), prev = new Array(N).fill(-1), done = new Array(N).fill(false);
    dist[from] = 0;
    for (var it = 0; it < N; it++) {
      var u = -1, best = Infinity;
      for (var i = 0; i < N; i++) if (!done[i] && dist[i] < best) { best = dist[i]; u = i; }
      if (u < 0) break;
      done[u] = true;
      var nb = ADJ[u];
      for (var k = 0; k < nb.length; k++) {
        var nd = dist[u] + W.get(wKey(u, nb[k]));
        if (nd < dist[nb[k]]) { dist[nb[k]] = nd; prev[nb[k]] = u; }
      }
    }
    return { dist: dist, prev: prev };
  }
  function pathEdges(prev, from, to) {
    var n = 0, cur = to;
    while (cur !== from && cur >= 0) { n++; cur = prev[cur]; }
    return n;
  }
  function oracleTour(testStart, cheeses, W) {
    var pts = [testStart].concat(cheeses);
    var segs = [];
    for (var i = 0; i < pts.length; i++) {
      var d = dijkstra(pts[i], W);
      segs.push(pts.map(function (p) { return { cost: d.dist[p], edges: pathEdges(d.prev, pts[i], p) }; }));
    }
    var idx = [0, 1, 2, 3, 4], best = null;
    (function permute(arr, l) {
      if (l === arr.length) {
        var cost = 0, edges = 0, at = 0;
        for (var k = 0; k < arr.length; k++) { cost += segs[at][arr[k] + 1].cost; edges += segs[at][arr[k] + 1].edges; at = arr[k] + 1; }
        if (!best || cost < best.cost) best = { cost: cost, edges: edges };
        return;
      }
      for (var i2 = l; i2 < arr.length; i2++) {
        var t = arr[l]; arr[l] = arr[i2]; arr[i2] = t;
        permute(arr, l + 1);
        t = arr[l]; arr[l] = arr[i2]; arr[i2] = t;
      }
    })(idx, 0);
    return best;
  }
  function runMouse(seed, arm, start, cheeses, W) {
    var salt = SALT[arm];
    var isCheese = {}; cheeses.forEach(function (x) { isCheese[x] = 1; });
    var counts = new Array(N).fill(0), disc = new Array(N).fill(-1), dc = 0;
    counts[start] = 1;
    function discover(node) {
      if (disc[node] < 0) disc[node] = dc++;
      var nb = ADJ[node];
      for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
    }
    discover(start);
    var cur = start, prev = -1, gstep = 0;
    function pickNext() {
      var nbrs = ADJ[cur], next;
      if (arm === "nav" || arm === "navCost") {
        var mn = Infinity;
        for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
        var tied = nbrs.filter(function (x) { return counts[x] === mn; });
        if (arm === "navCost") {
          tied.sort(function (a, b) {
            var wa = W.get(wKey(cur, a)), wb = W.get(wKey(cur, b));
            if (wa !== wb) return wa - wb;
            return disc[a] - disc[b];
          });
        } else {
          tied.sort(function (a, b) { return disc[a] - disc[b]; });
        }
        next = tied[choiceIndex(seed, gstep, salt, tied.length)];
      } else if (arm === "nb") {
        var cands = prev < 0 ? nbrs.slice() : nbrs.filter(function (x) { return x !== prev; });
        if (!cands.length) cands = nbrs.slice();
        next = cands[choiceIndex(seed, gstep, salt, cands.length)];
      } else {
        next = nbrs[choiceIndex(seed, gstep, salt, nbrs.length)];
      }
      return next;
    }
    function move() {
      var next = pickNext();
      var w = W.get(wKey(cur, next));
      counts[next]++;
      prev = cur; cur = next; gstep++;
      discover(cur);
      return w;
    }
    var learnCost = 0;
    for (var s1 = 0; s1 < CAP1; s1++) learnCost += move();
    var learnDistinct = counts.filter(function (x) { return x > 0; }).length;
    var testStart = cur;
    var got = {}, gotCount = 0, gotAtStep = {}, gotAtCost = {};
    var testCost = 0, testSteps = null, testCostToAll = null;
    function tryCollect(stepNow) {
      if (isCheese[cur] && !got[cur]) {
        got[cur] = 1; gotCount++;
        gotAtStep[cur] = stepNow; gotAtCost[cur] = testCost;
      }
    }
    tryCollect(0);
    if (gotCount === NCHEESE) { testSteps = 0; testCostToAll = 0; }
    for (var s2 = 1; s2 <= CAP2 && testSteps === null; s2++) {
      testCost += move();
      tryCollect(s2);
      if (gotCount === NCHEESE) { testSteps = s2; testCostToAll = testCost; }
    }
    return {
      collected: gotCount, allCollected: testSteps !== null,
      testStartRoom: testStart, learnCost: learnCost, learnDistinct: learnDistinct,
      testStepsToAll: testSteps, testCostToAll: testCostToAll,
      gotAtStep: gotAtStep, gotAtCost: gotAtCost
    };
  }
  var t0 = Date.now();
  var rows = [];
  var ARMS = ["nav", "navCost", "nb", "rand"];
  SEEDS.forEach(function (sd) {
    var pl = placement(sd);
    var W = makeWeights(sd);
    ARMS.forEach(function (arm) {
      var r = runMouse(sd, arm, pl.start, pl.cheeses, W);
      var orc = oracleTour(r.testStartRoom, pl.cheeses, W);
      rows.push({
        seed: sd, arm: arm, start: pl.start, testStartRoom: r.testStartRoom,
        cheeses: pl.cheeses, collected: r.collected, allCollected: r.allCollected,
        learnCost: r.learnCost, learnDistinctRooms: r.learnDistinct,
        testStepsToAll: r.testStepsToAll, testCostToAll: r.testCostToAll,
        oracleCost: orc.cost, oracleSteps: orc.edges,
        costRatio: r.allCollected && orc.cost ? +(r.testCostToAll / orc.cost).toFixed(3) : null,
        gotAtStep: r.gotAtStep, gotAtCost: r.gotAtCost
      });
    });
  });
  function median(a) {
    if (!a.length) return null;
    var s = a.slice().sort(function (x, y) { return x - y; }), m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  function mean(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; }
  function pairedWin(aArm, bArm, key) {
    var w = 0, l = 0, t = 0;
    SEEDS.forEach(function (sd) {
      var a = rows.filter(function (r) { return r.seed === sd && r.arm === aArm; })[0];
      var b = rows.filter(function (r) { return r.seed === sd && r.arm === bArm; })[0];
      if (a.allCollected && b.allCollected) { if (a[key] < b[key]) w++; else if (a[key] > b[key]) l++; else t++; }
      else if (a.allCollected && !b.allCollected) w++;
      else if (!a.allCollected && b.allCollected) l++;
      else t++;
    });
    return { wins: w, losses: l, ties: t };
  }
  var byArm = {};
  ARMS.forEach(function (arm) {
    var rs = rows.filter(function (r) { return r.arm === arm; });
    var done = rs.filter(function (r) { return r.allCollected; });
    var costs = done.map(function (r) { return r.testCostToAll; });
    var steps = done.map(function (r) { return r.testStepsToAll; });
    var ratios = done.map(function (r) { return r.costRatio; });
    byArm[arm] = {
      completed: done.length + "/" + rs.length,
      medianCostToAll: median(costs), meanCostToAll: mean(costs) ? +mean(costs).toFixed(1) : null,
      minCostToAll: costs.length ? Math.min.apply(null, costs) : null,
      maxCostToAll: costs.length ? Math.max.apply(null, costs) : null,
      medianStepsToAll: median(steps), meanStepsToAll: mean(steps) ? +mean(steps).toFixed(1) : null,
      medianRatioVsOracleCost: median(ratios),
      meanCollected: +mean(rs.map(function (r) { return r.collected; })).toFixed(2),
      medianLearnDistinctRooms: median(rs.map(function (r) { return r.learnDistinctRooms; })),
      medianLearnCost: median(rs.map(function (r) { return r.learnCost; })),
      medianOracleCost: median(rs.map(function (r) { return r.oracleCost; }))
    };
  });
  var ledger = {
    pilot: "cheese-weighted-pilot-v6 EXPLORATORY (reconstruction 2026-12-16 from owner description, not a gated Stage-1 verdict)",
    protocol: "900 rooms 30x30; edge weights uniform int 1..10 seeded per seed; phase1 learn 5000 moves cheese absent; drop 5 cheeses; phase2 blind collect cap 5000 moves from phase1 final room; primary metric total weighted cost to all 5",
    grid: { rows: R, cols: C, nodes: N }, nCheese: NCHEESE, capLearnMoves: CAP1, capTestMoves: CAP2, seeds: SEEDS,
    arms: ["nav (least-visited, ignores weights)", "navCost (least-visited, cheapest-edge tie-break)", "nb (non-backtracking)", "rand (uniform)"],
    oracle: "exact min-cost tour from each arm-seed test-start room (Dijkstra segment costs, 5! permutations), full knowledge reference",
    rows: rows, byArm: byArm,
    pairedCost: { navVsNavCost: pairedWin("nav", "navCost", "testCostToAll"), navVsNb: pairedWin("nav", "nb", "testCostToAll"), navVsRand: pairedWin("nav", "rand", "testCostToAll"), navCostVsNb: pairedWin("navCost", "nb", "testCostToAll"), navCostVsRand: pairedWin("navCost", "rand", "testCostToAll"), nbVsRand: pairedWin("nb", "rand", "testCostToAll") },
    pairedSteps: { navVsNavCost: pairedWin("nav", "navCost", "testStepsToAll"), navVsNb: pairedWin("nav", "nb", "testStepsToAll"), navVsRand: pairedWin("nav", "rand", "testStepsToAll"), navCostVsNb: pairedWin("navCost", "nb", "testStepsToAll"), navCostVsRand: pairedWin("navCost", "rand", "testStepsToAll"), nbVsRand: pairedWin("nb", "rand", "testStepsToAll") },
    wallMs: Date.now() - t0
  };
  await fs.writeTextFile("src/evidence/stage1/cheese-weighted-pilot-v6.json", JSON.stringify(ledger, null, 1));
  return { byArm: byArm, pairedCost: ledger.pairedCost, pairedSteps: ledger.pairedSteps, wallMs: ledger.wallMs };
}
return await __weighted6_main();
