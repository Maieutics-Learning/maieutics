// Cheese pilot v12 - targeted erasures (EXPLORATORY, frozen from
// cheese-targeted-v12-rereq.md, owner order 2026-12-16; NOT gated).
// Weighted 900-room grid; shared nav learn 5000; branch conditions:
// full5 (untouched, 5 cheeses), near2 (erase 2 BFS-nearest rooms per
// cheese, seeded tie-break, union), full1 (untouched, 1 cheese), ring
// (1 cheese, erase BFS hop-distance 5..10 annulus). Erasure = count
// reset 0 (walkable, discovery retained). Arms x conditions (28): nav,
// wfrontier, neoRL chain x4. Identities: learn per seed; full5 vs v9a.
// Writes cheese-targeted-v12.json.
async function __dyn15_main() {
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
      var d = top[0], u = top[1];
      if (done[u] || d !== dist[u]) continue;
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
  // ---- shared learn snapshot (nav policy, salt=1, as v6/v7) ----
  function learnShared(seed, start, W) {
    var counts = new Array(N).fill(0), disc = new Array(N).fill(-1), dc = 0;
    counts[start] = 1;
    function discover(node) {
      if (disc[node] < 0) disc[node] = dc++;
      var nb = ADJ[node];
      for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
    }
    discover(start);
    var cur = start, learnCost = 0;
    for (var gstep = 0; gstep < CAP1; gstep++) {
      var nbrs = ADJ[cur];
      var mn = Infinity;
      for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
      var tied = nbrs.filter(function (x) { return counts[x] === mn; });
      tied.sort(function (a, b) { return disc[a] - disc[b]; });
      var next = tied[choiceIndex(seed, gstep, 1, tied.length)];
      learnCost += W.get(wKey(cur, next));
      counts[next]++;
      cur = next;
      discover(cur);
    }
    var learnDistinct = counts.filter(function (x) { return x > 0; }).length;
    return { counts: counts, disc: disc, dc: dc, cur: cur, learnCost: learnCost, learnDistinct: learnDistinct };
  }
  // ---- neoRL tile levels ----
  var LEVELS = [
    { cell: 1, dims: 30, lam: 1.0 },
    { cell: 2, dims: 15, lam: 0.5 },
    { cell: 5, dims: 6, lam: 0.25 },
    { cell: 10, dims: 3, lam: 0.1 }
  ];
  function tileId(room, li) {
    var L = LEVELS[li];
    var tr = Math.floor(RR[room] / L.cell), tc = Math.floor(CC[room] / L.cell);
    return tr * L.dims + tc;
  }
  function runBranch(seed, cfg, snap, cheeses, W, phantoms) {
    var isCheese = {}; cheeses.forEach(function (x) { isCheese[x] = 1; });
    var counts = snap.counts.slice(), disc = snap.disc.slice(), dc = snap.dc;
    var cur = snap.cur, gstep = CAP1;
    function discover(node) {
      if (disc[node] < 0) disc[node] = dc++;
      var nb = ADJ[node];
      for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
    }
    var deletedCount = 0, deletedRealCount = 0, deletedPhantomCount = 0, deletedOverlapCount = 0;
    // v13 zones (geographic, per seed): raw 1..4 BFS rings around real cheeses and phantom centers.
    // Protection: real cheese rooms always; phantom centers when phantoms are used. Centers never erased.
    var protectedSet = {}; cheeses.forEach(function (x) { protectedSet[x] = 1; });
    if (cfg.erase === "phantom14" || cfg.erase === "both14") phantoms.forEach(function (x) { protectedSet[x] = 1; });
    var phantomCenterSet = {}; phantoms.forEach(function (x) { phantomCenterSet[x] = 1; });
    var realZone = {}, phantomZone = {};
    function fillZone(center, zone) {
      var dist = new Array(N).fill(-1); var qq = [center]; dist[center] = 0;
      for (var qi = 0; qi < qq.length; qi++) {
        var uu = qq[qi]; var nn2 = ADJ[uu];
        for (var kk = 0; kk < nn2.length; kk++) { var vv = nn2[kk]; if (dist[vv] < 0) { dist[vv] = dist[uu] + 1; qq.push(vv); } }
      }
      for (var r0 = 0; r0 < N; r0++) if (dist[r0] >= 1 && dist[r0] <= 4) zone[r0] = 1;
    }
    cheeses.forEach(function (ch) { fillZone(ch, realZone); });
    phantoms.forEach(function (ph) { fillZone(ph, phantomZone); });
    if (cfg.erase !== "none") {
      var eraseSet = {};
      if (cfg.erase === "real14" || cfg.erase === "both14") Object.keys(realZone).forEach(function (x) { eraseSet[x] = 1; });
      if (cfg.erase === "phantom14" || cfg.erase === "both14") Object.keys(phantomZone).forEach(function (x) { eraseSet[x] = 1; });
      Object.keys(protectedSet).forEach(function (x) { delete eraseSet[x]; });
      var erasedRooms = Object.keys(eraseSet).map(function (x) { return Number(x); }).filter(function (r) { return counts[r] > 0; });
      deletedCount = erasedRooms.length;
      erasedRooms.forEach(function (r) {
        counts[r] = 0;
        var inR = !!realZone[r], inP = !!phantomZone[r];
        if (inR) deletedRealCount++;
        if (inP) deletedPhantomCount++;
        if (inR && inP) deletedOverlapCount++;
      });
    }
    // v13 zone diagnostics state (arrivals during test moves only)
    var stepsInRealZone = 0, stepsInPhantomZone = 0, phantomCenterVisits = 0, firstZoneEntry = null;
    var phantomCentersVisitedSet = {};
    // neoRL tile structures (built from branch book)
    var tileCount = null, tileUnknown = null;
    if (cfg.arm === "neoRL") {
      tileCount = []; tileUnknown = [];
      LEVELS.forEach(function (L) {
        tileCount.push(new Array(L.dims * L.dims).fill(0));
        tileUnknown.push(new Array(L.dims * L.dims).fill(L.cell * L.cell));
      });
      for (var room = 0; room < N; room++) {
        if (counts[room] > 0) {
          for (var li = 0; li < LEVELS.length; li++) {
            var tid = tileId(room, li);
            tileCount[li][tid] += counts[room];
            tileUnknown[li][tid] -= 1;
          }
        }
      }
    }
    // v9a variant state: softmax rng + test-phase last-visit (gstep units) + diagnostics
    var srng = mulberry32(seed * 104729 + 9100 + (cfg.armSalt || 0));
    var lastVisitG = new Array(N).fill(-100000);
    lastVisitG[cur] = gstep;
    var backtracks = 0, prevRoomCell = -1;
    var distinctTest = {}; distinctTest[cur] = 1;
    // v15 dynamic forgetting state (test-phase events every 250 steps; rereq Section 0)
    var dynEvents = 0, dynRoomDeletions = 0, dynDistinctDeleted = {};
    var dynRng = mulberry32(seed * 104729 + 77000 + (cfg.erase === "dynFixed" ? 1 : 0));
    function eraseDynRoom(room) {
      var c0 = counts[room]; if (c0 <= 0) return;
      if (cfg.arm === "neoRL") {
        for (var li = 0; li < LEVELS.length; li++) { var tid = tileId(room, li); tileCount[li][tid] -= c0; tileUnknown[li][tid] += 1; }
      }
      counts[room] = 0; dynRoomDeletions++; dynDistinctDeleted[room] = 1;
    }
    function pickNav(salt) {
      var nbrs = ADJ[cur];
      var mn = Infinity;
      for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
      var tied = nbrs.filter(function (x) { return counts[x] === mn; });
      tied.sort(function (a, b) { return disc[a] - disc[b]; });
      return tied[choiceIndex(seed, gstep, salt, tied.length)];
    }
    function firstStepToward(prevArr, targetKnownRoom) {
      var node = targetKnownRoom;
      if (node === cur) return cur;
      while (prevArr[node] !== cur && prevArr[node] >= 0) node = prevArr[node];
      return node;
    }
    function pickPlannerWeighted() { // v7 wfrontier verbatim
      var known = function (x) { return counts[x] > 0; };
      var dist = new Array(N).fill(Infinity), prev = new Array(N).fill(-1);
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
      function candCost(u, v) { return dist[u] + W.get(wKey(u, v)); }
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
      if (bestUnknown >= 0) {
        return { next: bestUnknownPred === cur ? bestUnknown : firstStepToward(prev, bestUnknownPred), target: bestUnknown };
      }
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
      if (bestKnown >= 0) return { next: firstStepToward(prev, bestKnown), target: bestKnown };
      return { next: pickNav(7), target: -999 };
    }
    function pickNeoRL() {
      var nbrs = ADJ[cur];
      var scores = [];
      var best = -1, bestScore = -Infinity;
      for (var i2 = 0; i2 < nbrs.length; i2++) {
        var s = nbrs[i2];
        var v1 = 0, v2 = 0;
        for (var li = 0; li < LEVELS.length; li++) {
          var L = LEVELS[li], tid = tileId(s, li), rooms = L.cell * L.cell;
          var avg = tileCount[li][tid] / rooms;
          v1 += L.lam * (cfg.v1Mode === "log" ? (-Math.log1p(avg) / 3) : (-avg / (1 + avg)));
          v2 += L.lam * (tileUnknown[li][tid] / rooms);
        }
        var v3 = -W.get(wKey(cur, s)) / 10;
        var score = v1 + v2 + 0.5 * v3;
        if (cfg.anti) { var age = gstep - lastVisitG[s]; if (age < 50) score -= 0.5 * (1 - age / 50); }
        scores.push(score);
        if (cfg.choice !== "softmax" && (score > bestScore || (score === bestScore && (disc[s] < disc[best] || (disc[s] === disc[best] && s < best))))) {
          bestScore = score; best = s;
        }
      }
      if (cfg.choice === "softmax") {
        var mx = -Infinity;
        for (var i4 = 0; i4 < scores.length; i4++) if (scores[i4] > mx) mx = scores[i4];
        var tot = 0, ws = [];
        for (var i5 = 0; i5 < scores.length; i5++) { var wgt = Math.exp(10 * (scores[i5] - mx)); ws.push(wgt); tot += wgt; }
        var draw = srng() * tot, acc = 0;
        for (var i6 = 0; i6 < nbrs.length; i6++) { acc += ws[i6]; if (draw <= acc) return nbrs[i6]; }
        return nbrs[nbrs.length - 1];
      }
      return best;
    }
    function moveTo(next) {
      var w = W.get(wKey(cur, next));
      var wasZero = counts[next] === 0;
      counts[next]++;
      if (cfg.arm === "neoRL") {
        for (var li = 0; li < LEVELS.length; li++) {
          var tid = tileId(next, li);
          tileCount[li][tid] += 1;
          if (wasZero) tileUnknown[li][tid] -= 1;
        }
      }
      cur = next; gstep++; lastVisitG[cur] = gstep; distinctTest[cur] = 1;
      if (realZone[cur]) stepsInRealZone++;
      if (phantomZone[cur]) stepsInPhantomZone++;
      if (phantomCenterSet[cur]) { phantomCenterVisits++; phantomCentersVisitedSet[cur] = 1; }
      if (!firstZoneEntry && (realZone[cur] || phantomZone[cur])) firstZoneEntry = { type: (realZone[cur] && phantomZone[cur]) ? "both" : (realZone[cur] ? "real" : "phantom"), step: gstep, room: cur };
      discover(cur);
      return w;
    }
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
    if (gotCount === cheeses.length) { testSteps = 0; testCostToAll = 0; }
    for (var s2 = 1; s2 <= CAP2 && testSteps === null; s2++) {
      var next;
      if (cfg.arm === "nav") {
        next = pickNav(1);
      } else if (cfg.arm === "wfrontier") {
        var pk = pickPlannerWeighted();
        next = pk.next;
        if (!firstTestStep && pk.target !== prevTarget) targetSwitches++;
        if (firstTestStep) firstTestStep = false;
        prevTarget = pk.target;
      } else {
        next = pickNeoRL();
      }
      if (next === prevRoomCell) backtracks++;
      prevRoomCell = cur;
      testCost += moveTo(next);
      tryCollect(s2);
      if (gotCount === cheeses.length) { testSteps = s2; testCostToAll = testCost; }
      if (testSteps === null && cfg.erase !== "none" && s2 % 250 === 0) {
        dynEvents++;
        var recN = 0; for (var rr0 = 0; rr0 < N; rr0++) if (counts[rr0] > 0) recN++;
        var batchK = cfg.erase === "dynFixed" ? 45 : Math.ceil(0.05 * recN);
        var chosenDyn = {}; var guardDyn = 0;
        while (Object.keys(chosenDyn).length < batchK && guardDyn < 10000) {
          guardDyn++;
          var candRoom = Math.floor(dynRng() * N);
          if (counts[candRoom] <= 0 || candRoom === cur || isCheese[candRoom] || chosenDyn[candRoom]) continue;
          chosenDyn[candRoom] = 1;
        }
        Object.keys(chosenDyn).forEach(function (x) { eraseDynRoom(Number(x)); });
      }
    }
    return {
      collected: gotCount, allCollected: testSteps !== null,
      testStepsToAll: testSteps, testCostToAll: testCostToAll,
      deletedCount: deletedCount, deletedRealCount: deletedRealCount, deletedPhantomCount: deletedPhantomCount, deletedOverlapCount: deletedOverlapCount,
      phantomRooms: phantoms.slice(),
      stepsInRealZone: stepsInRealZone, stepsInPhantomZone: stepsInPhantomZone,
      phantomCenterVisits: phantomCenterVisits, distinctPhantomCentersVisited: Object.keys(phantomCentersVisitedSet).length,
      firstZoneEntry: firstZoneEntry,
      firstCheeseStep: (Object.keys(gotAtStep).length ? Math.min.apply(null, Object.keys(gotAtStep).map(function (k) { return gotAtStep[k]; })) : null),
      firstCheeseCost: (Object.keys(gotAtCost).length ? Math.min.apply(null, Object.keys(gotAtCost).map(function (k) { return gotAtCost[k]; })) : null),
      dynEvents: dynEvents, dynRoomDeletions: dynRoomDeletions, dynDistinctDeletedRooms: Object.keys(dynDistinctDeleted).length,
      finalRecordedRooms: counts.filter(function (x) { return x > 0; }).length,
      targetSwitches: cfg.arm === "wfrontier" ? targetSwitches : null,
      backtracks: backtracks, distinctTestRooms: Object.keys(distinctTest).length,
      gotAtStep: gotAtStep, gotAtCost: gotAtCost
    };
  }
  var t0 = Date.now();
  var rows = [];
  var ARMDEFS = [
    { id: "nav", arm: "nav" },
    { id: "wfrontier", arm: "wfrontier" },
    { id: "neoRL-v8control", arm: "neoRL", v1Mode: "sat", choice: "argmax", anti: false, armSalt: 0 },
    { id: "neoRL-log", arm: "neoRL", v1Mode: "log", choice: "argmax", anti: false, armSalt: 0 },
    { id: "neoRL-soft", arm: "neoRL", v1Mode: "sat", choice: "softmax", anti: false, armSalt: 1 },
    { id: "neoRL-logsoft", arm: "neoRL", v1Mode: "log", choice: "softmax", anti: false, armSalt: 2 },
    { id: "neoRL-logsoftAnti", arm: "neoRL", v1Mode: "log", choice: "softmax", anti: true, armSalt: 3 }
  ];
  var CONFIGS = [];
  ARMDEFS.forEach(function (a) {
    [["full5", 5, "none"], ["dynPct", 5, "dynPct"], ["dynFixed", 5, "dynFixed"]].forEach(function (cd) {
      var c = {}; Object.keys(a).forEach(function (k) { c[k] = a[k]; });
      c.id = a.id + "-" + cd[0]; c.cond = cd[0]; c.cheeseMode = cd[1]; c.erase = cd[2]; c.half = false;
      CONFIGS.push(c);
    });
  });
  SEEDS.forEach(function (sd) {
    var pl = placement(sd);
    var W = makeWeights(sd);
    var snap = learnShared(sd, pl.start, W);
    // v13 phantom centers: seeded rejection sampling (rereq Section 0). Excludes real cheeses, learn start, test start.
    var phantomExcluded = {}; pl.cheeses.forEach(function (x) { phantomExcluded[x] = 1; }); phantomExcluded[pl.start] = 1; phantomExcluded[snap.cur] = 1;
    var prng = mulberry32(sd * 104729 + 31337);
    var phantoms = []; var seenP = {};
    while (phantoms.length < 10) { var pr = Math.floor(prng() * N); if (phantomExcluded[pr] || seenP[pr]) continue; seenP[pr] = 1; phantoms.push(pr); }
    var orc5 = oracleTour(snap.cur, pl.cheeses, W);
    var d1 = dijkstraFull(snap.cur, W);
    var orc1 = { cost: d1.dist[pl.cheeses[0]], edges: pathEdges(d1.prev, snap.cur, pl.cheeses[0]) };
    CONFIGS.forEach(function (cfg) {
      var orc = cfg.cheeseMode === 1 ? orc1 : orc5;
      var r = runBranch(sd, cfg, snap, cfg.cheeseMode === 1 ? [pl.cheeses[0]] : pl.cheeses, W, phantoms);
      rows.push({
        seed: sd, config: cfg.id, arm: cfg.arm, condition: cfg.cond, eraseMode: cfg.erase, cheeseMode: cfg.cheeseMode,
        start: pl.start, testStartRoom: snap.cur, cheeses: cfg.cheeseMode === 1 ? [pl.cheeses[0]] : pl.cheeses,
        learnCost: snap.learnCost, learnDistinctRooms: snap.learnDistinct,
        deletedCount: r.deletedCount, deletedRealCount: r.deletedRealCount, deletedPhantomCount: r.deletedPhantomCount, deletedOverlapCount: r.deletedOverlapCount,
        phantomRooms: r.phantomRooms, stepsInRealZone: r.stepsInRealZone, stepsInPhantomZone: r.stepsInPhantomZone,
        phantomCenterVisits: r.phantomCenterVisits, distinctPhantomCentersVisited: r.distinctPhantomCentersVisited,
        firstZoneEntry: r.firstZoneEntry, firstCheeseStep: r.firstCheeseStep, firstCheeseCost: r.firstCheeseCost,
        collected: r.collected, allCollected: r.allCollected,
        testStepsToAll: r.testStepsToAll, testCostToAll: r.testCostToAll,
        oracleCost: orc.cost, oracleSteps: orc.edges,
        costRatio: r.allCollected && orc.cost ? +(r.testCostToAll / orc.cost).toFixed(3) : null,
        dynEvents: r.dynEvents, dynRoomDeletions: r.dynRoomDeletions, dynDistinctDeletedRooms: r.dynDistinctDeletedRooms, finalRecordedRooms: r.finalRecordedRooms,
        targetSwitches: r.targetSwitches, backtracks: r.backtracks, distinctTestRooms: r.distinctTestRooms, gotAtStep: r.gotAtStep, gotAtCost: r.gotAtCost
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
  var navVsV7 = { checked: false, allMatch: null, mismatches: [] };
  var wfrontierVsV7 = { checked: false, allMatch: null, mismatches: [] };
  try {
    var v7 = JSON.parse(await fs.readTextFile("src/evidence/stage1/cheese-weighted-frontier-v7.json"));
    navVsV7.checked = true; navVsV7.allMatch = true;
    wfrontierVsV7.checked = true; wfrontierVsV7.allMatch = true;
    SEEDS.forEach(function (sd) {
      var pairs = [
        { mine: rows.filter(function (r) { return r.seed === sd && r.config === "nav-full5"; })[0], theirs: v7.rows.filter(function (r) { return r.seed === sd && r.arm === "nav"; })[0], into: navVsV7 },
        { mine: rows.filter(function (r) { return r.seed === sd && r.config === "wfrontier-full5"; })[0], theirs: v7.rows.filter(function (r) { return r.seed === sd && r.arm === "wfrontier"; })[0], into: wfrontierVsV7 }
      ];
      pairs.forEach(function (pr) {
        ["testStartRoom", "learnCost", "learnDistinctRooms", "collected", "allCollected", "testStepsToAll", "testCostToAll", "oracleCost"].forEach(function (f) {
          if (pr.mine[f] !== pr.theirs[f]) { pr.into.allMatch = false; pr.into.mismatches.push({ seed: sd, field: f, v9a: pr.mine[f], v7: pr.theirs[f] }); }
        });
      });
    });
  } catch (e) { navVsV7.error = String(e).slice(0, 200); }
  var controlVsV8 = { checked: false, allMatch: null, mismatches: [] };
  try {
    var v8 = JSON.parse(await fs.readTextFile("src/evidence/stage1/cheese-everything-v8.json"));
    controlVsV8.checked = true; controlVsV8.allMatch = true;
    SEEDS.forEach(function (sd) {
      var mine = rows.filter(function (r) { return r.seed === sd && r.config === "neoRL-v8control-full5"; })[0];
      var theirs = v8.rows.filter(function (r) { return r.seed === sd && r.config === "neoRL-full"; })[0];
      if (!theirs) { controlVsV8.allMatch = false; controlVsV8.mismatches.push({ seed: sd, field: "rowMissing" }); return; }
      ["testStartRoom", "learnCost", "collected", "allCollected", "testStepsToAll", "testCostToAll"].forEach(function (f) {
        if (mine[f] !== theirs[f]) { controlVsV8.allMatch = false; controlVsV8.mismatches.push({ seed: sd, field: f, v9a: mine[f], v8: theirs[f] }); }
      });
      if (JSON.stringify(mine.gotAtStep) !== JSON.stringify(theirs.gotAtStep)) { controlVsV8.allMatch = false; controlVsV8.mismatches.push({ seed: sd, field: "gotAtStep", v9a: mine.gotAtStep, v8: theirs.gotAtStep }); }
    });
  } catch (e) { controlVsV8.error = String(e).slice(0, 200); }
  var fullVsV9a = { checked: false, allMatch: null, mismatches: [] };
  try {
    var v9 = JSON.parse(await fs.readTextFile("src/evidence/stage1/cheese-weighted-neorl-v9a.json"));
    fullVsV9a.checked = true; fullVsV9a.allMatch = true;
    [["nav-full5", "nav"], ["wfrontier-full5", "wfrontier"], ["neoRL-v8control-full5", "neoRL-v8control"], ["neoRL-log-full5", "neoRL-log"], ["neoRL-soft-full5", "neoRL-soft"], ["neoRL-logsoft-full5", "neoRL-logsoft"], ["neoRL-logsoftAnti-full5", "neoRL-logsoftAnti"]].forEach(function (nm) {
      SEEDS.forEach(function (sd) {
        var mine = rows.filter(function (r) { return r.seed === sd && r.config === nm[0]; })[0];
        var theirs = v9.rows.filter(function (r) { return r.seed === sd && r.config === nm[1]; })[0];
        if (!theirs) { fullVsV9a.allMatch = false; fullVsV9a.mismatches.push({ seed: sd, config: nm[0], field: "rowMissing" }); return; }
        ["testStartRoom", "learnCost", "learnDistinctRooms", "deletedCount", "collected", "allCollected", "testStepsToAll", "testCostToAll", "oracleCost", "backtracks", "distinctTestRooms"].forEach(function (f) {
          if (mine[f] !== theirs[f]) { fullVsV9a.allMatch = false; fullVsV9a.mismatches.push({ seed: sd, config: nm[0], field: f, v11: mine[f], v9a: theirs[f] }); }
        });
        if (JSON.stringify(mine.gotAtStep) !== JSON.stringify(theirs.gotAtStep)) { fullVsV9a.allMatch = false; fullVsV9a.mismatches.push({ seed: sd, config: nm[0], field: "gotAtStep" }); }
      });
    });
  } catch (e) { fullVsV9a.error = String(e).slice(0, 200); }
  function median(a) {
    if (!a.length) return null;
    var s = a.slice().sort(function (x, y) { return x - y; }), m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  function mean(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; }
  function pairedWin(aCfg, bCfg, key) {
    var w = 0, l = 0, t = 0;
    SEEDS.forEach(function (sd) {
      var a = rows.filter(function (r) { return r.seed === sd && r.config === aCfg; })[0];
      var b = rows.filter(function (r) { return r.seed === sd && r.config === bCfg; })[0];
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
    var comb = function (nn, kk) {
      if (kk < 0 || kk > nn) return 0;
      var r = 1;
      for (var i = 1; i <= kk; i++) { r = r * (nn - kk + i) / i; }
      return r;
    };
    for (var x = k; x <= n; x++) sum += comb(n, x);
    return +Math.min(1, 2 * (sum / Math.pow(2, n))).toFixed(6);
  }
  var byConfig = {};
  CONFIGS.forEach(function (cfg) {
    var rs = rows.filter(function (r) { return r.config === cfg.id; });
    var done = rs.filter(function (r) { return r.allCollected; });
    var costs = done.map(function (r) { return r.testCostToAll; });
    var steps = done.map(function (r) { return r.testStepsToAll; });
    var ratios = done.map(function (r) { return r.costRatio; });
    byConfig[cfg.id] = {
      completed: done.length + "/" + rs.length,
      medianCostToAll: median(costs), meanCostToAll: mean(costs) ? +mean(costs).toFixed(1) : null,
      medianStepsToAll: median(steps), meanStepsToAll: mean(steps) ? +mean(steps).toFixed(1) : null,
      medianRatioVsOracleCost: median(ratios),
      meanCollected: +mean(rs.map(function (r) { return r.collected; })).toFixed(2),
      medianTargetSwitches: median(rs.map(function (r) { return r.targetSwitches; }).filter(function (x) { return x !== null; })),
      medianBacktracks: median(rs.map(function (r) { return r.backtracks; })),
      medianDistinctTestRooms: median(rs.map(function (r) { return r.distinctTestRooms; })),
      medianStepsInRealZone: median(rs.map(function (r) { return r.stepsInRealZone; })),
      medianStepsInPhantomZone: median(rs.map(function (r) { return r.stepsInPhantomZone; })),
      medianPhantomCenterVisits: median(rs.map(function (r) { return r.phantomCenterVisits; })),
      medianDistinctPhantomCentersVisited: median(rs.map(function (r) { return r.distinctPhantomCentersVisited; })),
      medianFirstCheeseStep: median(rs.map(function (r) { return r.firstCheeseStep; }).filter(function (x) { return x !== null; })),
      medianFirstCheeseCost: median(rs.map(function (r) { return r.firstCheeseCost; }).filter(function (x) { return x !== null; })),
      firstZoneEntryCounts: { real: rs.filter(function (r) { return r.firstZoneEntry && r.firstZoneEntry.type === "real"; }).length, both: rs.filter(function (r) { return r.firstZoneEntry && r.firstZoneEntry.type === "both"; }).length, phantom: rs.filter(function (r) { return r.firstZoneEntry && r.firstZoneEntry.type === "phantom"; }).length, none: rs.filter(function (r) { return !r.firstZoneEntry; }).length },
      medianDeletedCount: median(rs.map(function (r) { return r.deletedCount; })),
      medianDynEvents: median(rs.map(function (r) { return r.dynEvents; })),
      medianDynRoomDeletions: median(rs.map(function (r) { return r.dynRoomDeletions; })),
      medianDynDistinctDeletedRooms: median(rs.map(function (r) { return r.dynDistinctDeletedRooms; })),
      medianFinalRecordedRooms: median(rs.map(function (r) { return r.finalRecordedRooms; })),
      medianOracleCost: median(rs.map(function (r) { return r.oracleCost; }))
    };
  });
  var PAIRS = [];
  ARMDEFS.forEach(function (a) {
    PAIRS.push([a.id + "-full5", a.id + "-dynPct"]);
    PAIRS.push([a.id + "-full5", a.id + "-dynFixed"]);
    PAIRS.push([a.id + "-dynPct", a.id + "-dynFixed"]);
  });
  ["neoRL-v8control", "neoRL-log", "neoRL-soft", "neoRL-logsoft", "neoRL-logsoftAnti"].forEach(function (a) {
    PAIRS.push([a + "-dynFixed", "nav-dynFixed"]);
    PAIRS.push([a + "-dynFixed", "wfrontier-dynFixed"]);
    PAIRS.push([a + "-dynPct", "nav-dynPct"]);
    PAIRS.push([a + "-dynPct", "wfrontier-dynPct"]);
  });
  PAIRS.push(["neoRL-log-dynFixed", "neoRL-v8control-dynFixed"]);
  PAIRS.push(["neoRL-logsoftAnti-dynFixed", "neoRL-logsoft-dynFixed"]);
  PAIRS.push(["neoRL-logsoftAnti-dynFixed", "neoRL-log-dynFixed"]);
  PAIRS.push(["neoRL-logsoftAnti-full5", "nav-full5"]);
  PAIRS.push(["neoRL-logsoftAnti-full5", "wfrontier-full5"]);
  var pairedCost = {}, pairedSteps = {}, signP = {};
  PAIRS.forEach(function (pr) {
    var key = pr[0] + "Vs" + pr[1];
    pairedCost[key] = pairedWin(pr[0], pr[1], "testCostToAll");
    pairedSteps[key] = pairedWin(pr[0], pr[1], "testStepsToAll");
    signP[key] = signTestP(pairedCost[key]);
  });
  var ledger = {
    pilot: "cheese-dynamic-v15 EXPLORATORY (weighted map, shared learn 5000; 5 cheeses; DYNAMIC erasure during test: every 250 steps erase ceil(5% of recorded rooms) (dynPct) or fixed 45 rooms (dynFixed), seeded rejection excluding current room and cheese rooms; no static erasure; frozen from cheese-dynamic-v15-rereq.md; owner order 2026-12-17; NOT gated)",
    protocol: "900 rooms; weights uniform int 1..10 seeded (identical); shared nav learn 5000 cheese-absent (book complete 900/900); conditions full5/dynPct/dynFixed (5 cheeses dropped, no static erasure); dynamic events at test steps 250,500,... if unfinished: batch = ceil(5% recorded) or 45 rooms, rng mulberry32(seed*104729+77000+condSalt) rejection-sampled from count>0 rooms excluding current room and cheese rooms; erasure = count reset 0 (walkable, discovery retained, neoRL tiles updated, re-recorded on revisit); test cap 5000 blind; primary weighted cost + completion; zone + dynamic diagnostics per row",
    neoRLScope: "SIMPLIFIED instantiation as v8/v13: fixed OVF transforms of multi-resolution tile counts/unknown fractions + step cost, frozen priorities 1.0/1.0/0.5. Variants: V1 sat vs -ln(1+avg)/3; argmax vs softmax beta=10 (seeded); optional anti-oscillation penalty 0.5*(1-age/50). On untouched books (full5) V2==0 identically; dynamic erasures make deleted rooms tile-unknown so V2 activates there. NOT the paper TD-learned GVFs.",
    grid: { rows: R, cols: C, nodes: N }, nCheese: NCHEESE, capLearnMoves: CAP1, capTestMoves: CAP2, seeds: SEEDS,
    configs: CONFIGS.map(function (c) { return c.id; }),
    oracle: "exact min-cost tour from shared testStartRoom (Dijkstra segments, 5! perms), scale reference only",
    identityChecks: { learnIdentityAcrossConfigs: learnIdentity, navVsV7: navVsV7, wfrontierVsV7: wfrontierVsV7, neoRLControlVsV8: controlVsV8, fullVsV9a: fullVsV9a },
    rows: rows, byConfig: byConfig,
    pairedCost: pairedCost, pairedSteps: pairedSteps, signTestPdescriptive: signP,
    wallMs: Date.now() - t0
  };
  await fs.writeTextFile("src/evidence/stage1/cheese-dynamic-v15.json", JSON.stringify(ledger, null, 1));
  return { byConfig: byConfig, pairedCost: pairedCost, pairedSteps: pairedSteps, signP: signP, identityChecks: ledger.identityChecks, wallMs: ledger.wallMs };
}
return await __dyn15_main();
