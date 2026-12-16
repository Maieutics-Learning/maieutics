// Cheese pilot v7 — WEIGHTED FRONTIER PLANNER (EXPLORATORY, frozen from
// cheese-weighted-frontier-v7-rereq-v7.1.md, owner fire order 2026-12-16;
// NOT gated, licenses no Stage-1/2 claim). Battery: cheese-v7-battery-
// adjudication.md (round-2 PASS; Gemini/Groq legs owed/transport at fire).
// Protocol: 900 rooms 30x30; edge weights uniform int 1..10 seeded
// mulberry32(seed*104729+77) E-then-S (identical v6); placement =
// v1 placement(seed); seeds 301-320 paired.
// LEARN (all arms identical): 5000 moves of v6 nav policy (salt=1,
// continuous global step), cheese absent.
// DROP 5 cheeses at placement rooms (collect at step0 if standing on one).
// TEST (cap 5000 moves, blind): nav = v6 nav verbatim (IDENTITY: rows must
// reproduce v6 nav rows exactly else run is VOID driver bug, checked in
// ledger identityChecks); frontier = unit-BFS planner; wfrontier =
// Dijkstra-cost planner. Knowledge: room known iff count>0; edge weights
// known iff incident to a known room; paths through known rooms + one
// final edge into an unknown target. Replan every step. Targets:
// reachable unknown rooms first (min distance/cost, then discovery
// order, then room id); else least-visited reachable known room excl.
// current (frontier: count, steps, disc, id; wfrontier: count, cost,
// disc, id); fallback if none reachable: nav rule salt=6 (frontier) /
// salt=7 (wfrontier) that step. Deterministic otherwise (heap Dijkstra
// extraction ties by dist then room id; relax only on strictly smaller).
// Primary metric: total weighted test cost to collect all 5. Oracle:
// v6 min-cost tour from testStartRoom. Writes cheese-weighted-frontier-v7.json.
async function __weighted7_main() {
  var R = 30, C = 30, N = R * C, NCHEESE = 5, CAP1 = 5000, CAP2 = 5000;
  var SEEDS = []; for (var s = 301; s <= 320; s++) SEEDS.push(s);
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
  // Binary-heap Dijkstra over the FULL weighted graph (oracle use).
  function dijkstraFull(from, W) {
    var dist = new Array(N).fill(Infinity), prev = new Array(N).fill(-1), done = new Array(N).fill(false);
    dist[from] = 0;
    var heap = [[0, from]];
    function hpush(it) {
      heap.push(it);
      var i = heap.length - 1;
      while (i > 0) {
        var p = (i - 1) >> 1;
        if (heap[p][0] < heap[i][0] || (heap[p][0] === heap[i][0] && heap[p][1] <= heap[i][1])) break;
        var tmp = heap[p]; heap[p] = heap[i]; heap[i] = tmp; i = p;
      }
    }
    function hpop() {
      var top = heap[0], last = heap.pop();
      if (heap.length) {
        heap[0] = last;
        var i = 0;
        for (;;) {
          var l = 2 * i + 1, r = l + 1, m = i;
          if (l < heap.length && (heap[l][0] < heap[m][0] || (heap[l][0] === heap[m][0] && heap[l][1] < heap[m][1]))) m = l;
          if (r < heap.length && (heap[r][0] < heap[m][0] || (heap[r][0] === heap[m][0] && heap[r][1] < heap[m][1]))) m = r;
          if (m === i) break;
          var tmp = heap[m]; heap[m] = heap[i]; heap[i] = tmp; i = m;
        }
      }
      return top;
    }
    while (heap.length) {
      var cur = hpop(), d = cur[0], u = cur[1];
      if (done[u]) continue;
      if (d !== dist[u]) continue;
      done[u] = true;
      var nb = ADJ[u];
      for (var k = 0; k < nb.length; k++) {
        var nd = d + W.get(wKey(u, nb[k]));
        if (nd < dist[nb[k]]) { dist[nb[k]] = nd; prev[nb[k]] = u; hpush([nd, nb[k]]); }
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
      var d = dijkstraFull(pts[i], W);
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
    var isCheese = {}; cheeses.forEach(function (x) { isCheese[x] = 1; });
    var counts = new Array(N).fill(0), disc = new Array(N).fill(-1), dc = 0;
    counts[start] = 1;
    function discover(node) {
      if (disc[node] < 0) disc[node] = dc++;
      var nb = ADJ[node];
      for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
    }
    discover(start);
    var cur = start, gstep = 0;
    function pickNav(salt) {
      var nbrs = ADJ[cur];
      var mn = Infinity;
      for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
      var tied = nbrs.filter(function (x) { return counts[x] === mn; });
      tied.sort(function (a, b) { return disc[a] - disc[b]; });
      return tied[choiceIndex(seed, gstep, salt, tied.length)];
    }
    function firstStepToward(prevArr, targetKnownRoom) {
      // follow prev chain from targetKnownRoom back to cur; return node after cur
      var node = targetKnownRoom;
      if (node === cur) return cur;
      while (prevArr[node] !== cur && prevArr[node] >= 0) node = prevArr[node];
      return node;
    }
    function pickPlanner(weighted) {
      var salt = weighted ? 7 : 6;
      var known = function (x) { return counts[x] > 0; };
      var dist = new Array(N).fill(Infinity), prev = new Array(N).fill(-1);
      if (!weighted) {
        // BFS over known rooms
        dist[cur] = 0;
        var q = [cur];
        for (var qi = 0; qi < q.length; qi++) {
          var u = q[qi], nb = ADJ[u];
          for (var k = 0; k < nb.length; k++) {
            var v = nb[k];
            if (known(v) && dist[v] === Infinity) { dist[v] = dist[u] + 1; prev[v] = u; q.push(v); }
          }
        }
      } else {
        // Dijkstra over known rooms only (heap)
        dist[cur] = 0;
        var heap = [[0, cur]], done = new Array(N).fill(false);
        function hpush(it) {
          heap.push(it);
          var i = heap.length - 1;
          while (i > 0) {
            var p = (i - 1) >> 1;
            if (heap[p][0] < heap[i][0] || (heap[p][0] === heap[i][0] && heap[p][1] <= heap[i][1])) break;
            var tmp = heap[p]; heap[p] = heap[i]; heap[i] = tmp; i = p;
          }
        }
        while (heap.length) {
          var top = heap[0];
          var last = heap.pop();
          if (heap.length) {
            heap[0] = last;
            var ii = 0;
            for (;;) {
              var l = 2 * ii + 1, r = l + 1, m = ii;
              if (l < heap.length && (heap[l][0] < heap[m][0] || (heap[l][0] === heap[m][0] && heap[l][1] < heap[m][1]))) m = l;
              if (r < heap.length && (heap[r][0] < heap[m][0] || (heap[r][0] === heap[m][0] && heap[r][1] < heap[m][1]))) m = r;
              if (m === ii) break;
              var tmp2 = heap[m]; heap[m] = heap[ii]; heap[ii] = tmp2; ii = m;
            }
          }
          var d = top[0], u2 = top[1];
          if (done[u2] || d !== dist[u2]) continue;
          done[u2] = true;
          var nb2 = ADJ[u2];
          for (var k2 = 0; k2 < nb2.length; k2++) {
            var v2 = nb2[k2];
            if (!known(v2)) continue;
            var nd = d + W.get(wKey(u2, v2));
            if (nd < dist[v2]) { dist[v2] = nd; prev[v2] = u2; hpush([nd, v2]); }
          }
        }
      }
      function reachDist(x) { return dist[x]; }
      function candCost(u, v) { return weighted ? dist[u] + W.get(wKey(u, v)) : dist[u] + 1; }
      // unknown reachable candidates
      var bestUnknown = -1, bestUnknownKey = null, bestUnknownPred = -1;
      for (var v3 = 0; v3 < N; v3++) {
        if (known(v3) || counts[v3] > 0) continue;
        var nb3 = ADJ[v3];
        for (var k3 = 0; k3 < nb3.length; k3++) {
          var u3 = nb3[k3];
          if (!known(u3) || dist[u3] === Infinity) continue;
          var c3 = candCost(u3, v3);
          var better = false;
          if (bestUnknownKey === null) better = true;
          else if (v3 === bestUnknown) {
            // same target: better predecessor wins (dist, disc, id of pred)
            var pc = candCost(bestUnknownPred, v3);
            if (c3 < pc) better = true;
            else if (c3 === pc && (disc[u3] < disc[bestUnknownPred] || (disc[u3] === disc[bestUnknownPred] && u3 < bestUnknownPred))) better = true;
          } else {
            if (c3 < bestUnknownKey[0]) better = true;
            else if (c3 === bestUnknownKey[0] && (disc[v3] < disc[bestUnknown] || (disc[v3] === disc[bestUnknown] && v3 < bestUnknown))) better = true;
          }
          if (better) { bestUnknown = v3; bestUnknownPred = u3; bestUnknownKey = [c3]; }
        }
      }
      var target = -1;
      if (bestUnknown >= 0) {
        target = bestUnknown;
        return { next: bestUnknownPred === cur ? bestUnknown : firstStepToward(prev, bestUnknownPred), target: target };
      }
      // least-visited reachable known room excl current
      var bestKnown = -1, bCnt = 0, bDist = 0;
      for (var v4 = 0; v4 < N; v4++) {
        if (!known(v4) || v4 === cur || dist[v4] === Infinity) continue;
        var better2 = false;
        if (bestKnown < 0) better2 = true;
        else if (counts[v4] < bCnt) better2 = true;
        else if (counts[v4] === bCnt) {
          if (dist[v4] < bDist) better2 = true;
          else if (dist[v4] === bDist && (disc[v4] < disc[bestKnown] || (disc[v4] === disc[bestKnown] && v4 < bestKnown))) better2 = true;
        }
        if (better2) { bestKnown = v4; bCnt = counts[v4]; bDist = dist[v4]; }
      }
      if (bestKnown >= 0) {
        target = bestKnown;
        return { next: firstStepToward(prev, bestKnown), target: target };
      }
      return { next: pickNav(salt), target: -999 };
    }
    function moveTo(next) {
      var w = W.get(wKey(cur, next));
      counts[next]++;
      cur = next; gstep++;
      discover(cur);
      return w;
    }
    var learnCost = 0;
    for (var s1 = 0; s1 < CAP1; s1++) learnCost += moveTo(pickNav(1));
    var learnDistinct = counts.filter(function (x) { return x > 0; }).length;
    var testStart = cur;
    var got = {}, gotCount = 0, gotAtStep = {}, gotAtCost = {};
    var testCost = 0, testSteps = null, testCostToAll = null;
    var targetSwitches = 0, prevTarget = null, firstTestStep = true;
    function tryCollect(stepNow) {
      if (isCheese[cur] && !got[cur]) {
        got[cur] = 1; gotCount++;
        gotAtStep[cur] = stepNow; gotAtCost[cur] = testCost;
      }
    }
    tryCollect(0);
    if (gotCount === NCHEESE) { testSteps = 0; testCostToAll = 0; }
    for (var s2 = 1; s2 <= CAP2 && testSteps === null; s2++) {
      var next, tgt = null;
      if (arm === "nav") {
        next = pickNav(1);
      } else {
        var pk = pickPlanner(arm === "wfrontier");
        next = pk.next; tgt = pk.target;
        if (!firstTestStep && tgt !== prevTarget) targetSwitches++;
        if (firstTestStep) firstTestStep = false;
        prevTarget = tgt;
      }
      testCost += moveTo(next);
      tryCollect(s2);
      if (gotCount === NCHEESE) { testSteps = s2; testCostToAll = testCost; }
    }
    return {
      collected: gotCount, allCollected: testSteps !== null,
      testStartRoom: testStart, learnCost: learnCost, learnDistinct: learnDistinct,
      testStepsToAll: testSteps, testCostToAll: testCostToAll,
      targetSwitches: arm === "nav" ? null : targetSwitches,
      gotAtStep: gotAtStep, gotAtCost: gotAtCost
    };
  }
  var t0 = Date.now();
  var rows = [];
  var ARMS = ["nav", "frontier", "wfrontier"];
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
        targetSwitches: r.targetSwitches,
        gotAtStep: r.gotAtStep, gotAtCost: r.gotAtCost
      });
    });
  });
  // identity checks
  var learnIdentity = true;
  SEEDS.forEach(function (sd) {
    var rs = rows.filter(function (r) { return r.seed === sd; });
    var a = rs[0];
    rs.forEach(function (r) {
      if (r.learnCost !== a.learnCost || r.learnDistinctRooms !== a.learnDistinctRooms || r.testStartRoom !== a.testStartRoom) learnIdentity = false;
    });
  });
  var navVsV6 = { checked: false, allMatch: null, mismatches: [] };
  try {
    var v6 = JSON.parse(await fs.readTextFile("src/evidence/stage1/cheese-weighted-pilot-v6.json"));
    navVsV6.checked = true;
    navVsV6.allMatch = true;
    SEEDS.forEach(function (sd) {
      var a = rows.filter(function (r) { return r.seed === sd && r.arm === "nav"; })[0];
      var b = v6.rows.filter(function (r) { return r.seed === sd && r.arm === "nav"; })[0];
      var fields = ["testStartRoom", "learnCost", "learnDistinctRooms", "collected", "allCollected", "testStepsToAll", "testCostToAll", "oracleCost"];
      fields.forEach(function (f) {
        if (a[f] !== b[f]) { navVsV6.allMatch = false; navVsV6.mismatches.push({ seed: sd, field: f, v7: a[f], v6: b[f] }); }
      });
    });
  } catch (e) { navVsV6.error = String(e).slice(0, 200); }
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
  function signTestP(pw) {
    var w = pw.wins, l = pw.losses, n = w + l;
    if (!n) return null;
    var k = Math.max(w, l), sum = 0;
    // binomial tail P(X>=k | n, 0.5), two-sided capped at 1
    var comb = function (nn, kk) {
      if (kk < 0 || kk > nn) return 0;
      var r = 1;
      for (var i = 1; i <= kk; i++) { r = r * (nn - kk + i) / i; }
      return r;
    };
    for (var x = k; x <= n; x++) sum += comb(n, x);
    var p1 = sum / Math.pow(2, n);
    return +Math.min(1, 2 * p1).toFixed(6);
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
      medianTargetSwitches: median(rs.map(function (r) { return r.targetSwitches; }).filter(function (x) { return x !== null; })),
      medianOracleCost: median(rs.map(function (r) { return r.oracleCost; }))
    };
  });
  var pairedCost = {
    wfrontierVsNav: pairedWin("wfrontier", "nav", "testCostToAll"),
    frontierVsNav: pairedWin("frontier", "nav", "testCostToAll"),
    wfrontierVsFrontier: pairedWin("wfrontier", "frontier", "testCostToAll")
  };
  var pairedSteps = {
    wfrontierVsNav: pairedWin("wfrontier", "nav", "testStepsToAll"),
    frontierVsNav: pairedWin("frontier", "nav", "testStepsToAll"),
    wfrontierVsFrontier: pairedWin("wfrontier", "frontier", "testStepsToAll")
  };
  var signP = {
    wfrontierVsNavCost: signTestP(pairedCost.wfrontierVsNav),
    frontierVsNavCost: signTestP(pairedCost.frontierVsNav),
    wfrontierVsFrontierCost: signTestP(pairedCost.wfrontierVsFrontier)
  };
  var ledger = {
    pilot: "cheese-weighted-frontier-v7 EXPLORATORY (frozen from rereq v7.1, owner fire 2026-12-16, not a gated Stage-1 verdict)",
    protocol: "900 rooms 30x30; weights uniform int 1..10 seeded (v6-identical); shared nav learn 5000 moves cheese absent; drop 5; test cap 5000; primary total weighted cost; planners test-phase only, replan every step",
    rereq: "cheese-weighted-frontier-v7-rereq-v7.1.md",
    grid: { rows: R, cols: C, nodes: N }, nCheese: NCHEESE, capLearnMoves: CAP1, capTestMoves: CAP2, seeds: SEEDS,
    arms: ["nav (v6 policy verbatim)", "frontier (unit-BFS planner)", "wfrontier (Dijkstra-cost planner)"],
    oracle: "exact min-cost tour from testStartRoom (Dijkstra segments, 5! perms), scale reference only",
    batteryNote: "sealed battery round1+round2 PASS on v7.1 (generateText); Gemini leg owed quota, Groq transport-missing auth-403 at fire time (owner order to run given with legs owed)",
    identityChecks: { learnIdentityAcrossArms: learnIdentity, navVsV6: navVsV6 },
    rows: rows, byArm: byArm,
    pairedCost: pairedCost, pairedSteps: pairedSteps, signTestPdescriptive: signP,
    wallMs: Date.now() - t0
  };
  await fs.writeTextFile("src/evidence/stage1/cheese-weighted-frontier-v7.json", JSON.stringify(ledger, null, 1));
  return { byArm: byArm, pairedCost: pairedCost, pairedSteps: pairedSteps, signP: signP, identityChecks: ledger.identityChecks, wallMs: ledger.wallMs };
}
return await __weighted7_main();
