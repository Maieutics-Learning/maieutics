// Cheese pilot v9c — clean TD(GVF), both v9b traps fixed (EXPLORATORY,
// frozen from cheese-neorl-v9c-rereq.md, owner order 2026-12-17
// "solve both traps and run a clean unbroken version of 9b"; v9b
// result stands as filed; NOT gated, licenses no Stage-1/2 claim).
// TD training IDENTICAL to v9b (36 visitation GVFs, TD(lambda)
// gamma .99 lambda .8 alpha .01, tile features 1171d, background
// along shared learn trajectory, frozen at learn end) — per-seed
// TD diagnostics identity-checked vs the v9b ledger.
// Harvesting fixes: TRAP1 edge term REMOVED (v8 term swamped the TD
// field 10-100x in v9b); TRAP2 anti-pacing amplitude = per-seed
// fieldSD (weighted-sum arms) or SDk[g] (goal arm), age per room
// (v9a form); tdPureSoftAnti = softmax T=fieldSD salt 11;
// tdGoalAnti = single least-visited-tile GVF (ties lowest tile id).
// tdShuffleAnti = deranged rows (k+7)%36, same fieldSD amplitude
// (mechanism null at matched scale). Argmax ties discovery-then-id.
// Refs nav/wfrontier/neoRL-logsoftAnti verbatim from v9a,
// identity-checked vs v9a ledger. Writes cheese-weighted-neorl-v9c.json.
async function __neorl9c_main() {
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
    var seq = [cur]; // v9b: learn trajectory for background TD (recording changes no choice)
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
      seq.push(cur);
      discover(cur);
    }
    var learnDistinct = counts.filter(function (x) { return x > 0; }).length;
    return { counts: counts, disc: disc, dc: dc, cur: cur, learnCost: learnCost, learnDistinct: learnDistinct, seq: seq };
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
  // ---- v9b TD(GVF) machinery (frozen from cheese-neorl-v9b-rereq.md) ----
  // Features: bias + cell1/cell2/cell5/cell10 one-hots = 1171 dims, 5 active/room.
  var TD_D = 1 + 900 + 225 + 36 + 9, TD_K = 36, TD_GAMMA = 0.99, TD_LAM = 0.8, TD_ALPHA = 0.01;
  var PHI = [], TILE5 = [];
  for (var pi = 0; pi < N; pi++) {
    var pr = RR[pi], pc = CC[pi];
    PHI.push([0, 1 + pi, 1 + 900 + Math.floor(pr / 2) * 15 + Math.floor(pc / 2), 1 + 900 + 225 + Math.floor(pr / 5) * 6 + Math.floor(pc / 5), 1 + 900 + 225 + 36 + Math.floor(pr / 10) * 3 + Math.floor(pc / 10)]);
    TILE5.push(Math.floor(pr / 5) * 6 + Math.floor(pc / 5));
  }
  function trainTD(seq) {
    var w = [], e = [], k;
    for (k = 0; k < TD_K; k++) { w.push(new Float64Array(TD_D)); e.push(new Float64Array(TD_D)); }
    var gl = TD_GAMMA * TD_LAM, lastSum = 0, lastN = 0;
    var nSteps = seq.length - 1;
    for (var t = 0; t < nSteps; t++) {
      var ph = PHI[seq[t]], ph2 = PHI[seq[t + 1]], tile = TILE5[seq[t + 1]];
      for (k = 0; k < TD_K; k++) {
        var wk = w[k], ek = e[k], v = 0, v2 = 0, i;
        for (i = 0; i < 5; i++) { v += wk[ph[i]]; v2 += wk[ph2[i]]; }
        var delta = (tile === k ? 1 : 0) + TD_GAMMA * v2 - v;
        for (i = 0; i < TD_D; i++) ek[i] *= gl;
        for (i = 0; i < 5; i++) ek[ph[i]] += 1;
        var a = TD_ALPHA * delta;
        for (i = 0; i < TD_D; i++) if (ek[i] !== 0) w[k][i] += a * ek[i];
        if (t >= nSteps - 500) { lastSum += Math.abs(delta); lastN++; }
      }
    }
    // normalized value matrix VnRoom[room][k] = 36*(1-gamma)*V_k(room)
    var VnRoom = [];
    for (var s = 0; s < N; s++) {
      var row = new Float64Array(TD_K), phs = PHI[s];
      for (k = 0; k < TD_K; k++) { var vv = 0; for (var i2 = 0; i2 < 5; i2++) vv += w[k][phs[i2]]; row[k] = TD_K * (1 - TD_GAMMA) * vv; }
      VnRoom.push(row);
    }
    // learn-phase prediction corr: train-end weights vs empirical discounted
    // returns on steps 4000..5000 (same protocol as seed-999 calibration)
    var from = nSteps - 1000, to = nSteps;
    var back = [];
    for (k = 0; k < TD_K; k++) back.push(new Float64Array(to - from + 1));
    for (var t2 = to - 1; t2 >= from; t2--) {
      var tl = TILE5[seq[t2]];
      for (k = 0; k < TD_K; k++) back[k][t2 - from] = (tl === k ? 1 : 0) + TD_GAMMA * (t2 + 1 < to ? back[k][t2 - from + 1] : 0);
    }
    var preds = [], acts = [];
    for (var t3 = from; t3 < to; t3 += 7) {
      var pht = PHI[seq[t3]];
      for (k = 0; k < TD_K; k++) { var pv = 0; for (var i3 = 0; i3 < 5; i3++) pv += w[k][pht[i3]]; preds.push(pv); acts.push(back[k][t3 - from]); }
    }
    var mp = preds.reduce(function (a2, b2) { return a2 + b2; }, 0) / preds.length;
    var ma = acts.reduce(function (a2, b2) { return a2 + b2; }, 0) / acts.length;
    var cov = 0, vp = 0, va = 0;
    for (var i4 = 0; i4 < preds.length; i4++) { cov += (preds[i4] - mp) * (acts[i4] - ma); vp += (preds[i4] - mp) * (preds[i4] - mp); va += (acts[i4] - ma) * (acts[i4] - ma); }
    var corr = vp > 0 && va > 0 ? +(cov / Math.sqrt(vp * va)).toFixed(3) : null;
    var allVn = [];
    for (var s2 = 0; s2 < N; s2++) for (k = 0; k < TD_K; k++) allVn.push(VnRoom[s2][k]);
    allVn.sort(function (a3, b3) { return a3 - b3; });
    return {
      VnRoom: VnRoom,
      diag: {
        tdMeanAbsDeltaLast500: +(lastSum / lastN).toFixed(4),
        tdPredCorr: corr,
        tdVnMin: +allVn[0].toFixed(4), tdVnMedian: +allVn[Math.floor(allVn.length / 2)].toFixed(4), tdVnMax: +allVn[allVn.length - 1].toFixed(4)
      }
    };
  }
  function runBranch(seed, cfg, snap, cheeses, W, tdData) {
    var isCheese = {}; cheeses.forEach(function (x) { isCheese[x] = 1; });
    var counts = snap.counts.slice(), disc = snap.disc.slice(), dc = snap.dc;
    var cur = snap.cur, gstep = CAP1;
    function discover(node) {
      if (disc[node] < 0) disc[node] = dc++;
      var nb = ADJ[node];
      for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
    }
    var deletedCount = 0; // v9a weights-only: no ablation branch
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
    // v9b TD branch state: live cell-5 tile counts for harvesting priorities
    var tile5Live = null;
    if (cfg.arm === "td") {
      tile5Live = new Array(TD_K).fill(0);
      for (var room2 = 0; room2 < N; room2++) if (counts[room2] > 0) tile5Live[TILE5[room2]] += counts[room2];
    }
    // v9a variant state: softmax rng + test-phase last-visit (gstep units) + diagnostics
    var srng = mulberry32(seed * 104729 + 9100 + (cfg.armSalt || 0));
    var lastVisitG = new Array(N).fill(-100000);
    lastVisitG[cur] = gstep;
    var backtracks = 0, prevRoomCell = -1;
    var distinctTest = {}; distinctTest[cur] = 1;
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
    function pickTD() {
      // v9c: NO edge term (trap-1 fix); anti amplitude = field-scale SD (trap-2 fix)
      var nbrs = ADJ[cur], scores = [];
      var goalK = -1, amp = tdData.fieldSD, prio = null, psum = 0;
      if (cfg.goal) {
        goalK = 0;
        for (var kk = 1; kk < TD_K; kk++) if (tile5Live[kk] < tile5Live[goalK]) goalK = kk;
        amp = tdData.SDk[goalK];
      } else {
        prio = new Array(TD_K);
        for (var k = 0; k < TD_K; k++) { prio[k] = 1 / (1 + tile5Live[k]); psum += prio[k]; }
      }
      var best = -1, bestScore = -Infinity;
      for (var i2 = 0; i2 < nbrs.length; i2++) {
        var s = nbrs[i2], score;
        if (cfg.goal) {
          score = tdData.VnRoom[s][cfg.shuffle ? (goalK + 7) % TD_K : goalK];
        } else {
          var vn = tdData.VnRoom[s]; score = 0;
          for (var k2 = 0; k2 < TD_K; k2++) {
            var row = cfg.shuffle ? (k2 + 7) % TD_K : k2;
            score += (prio[k2] / psum) * vn[row];
          }
        }
        if (cfg.anti) { var age = gstep - lastVisitG[s]; if (age < 50) score -= amp * (1 - age / 50); }
        scores.push(score);
        if (cfg.choice !== "softmax" && (score > bestScore || (score === bestScore && best >= 0 && (disc[s] < disc[best] || (disc[s] === disc[best] && s < best))))) {
          bestScore = score; best = s;
        }
      }
      if (cfg.choice === "softmax") {
        var mx = -Infinity;
        for (var i4 = 0; i4 < scores.length; i4++) if (scores[i4] > mx) mx = scores[i4];
        var tot = 0, ws = [];
        for (var i5 = 0; i5 < scores.length; i5++) { var wgt = Math.exp((scores[i5] - mx) / tdData.fieldSD); ws.push(wgt); tot += wgt; }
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
      if (cfg.arm === "td") tile5Live[TILE5[next]]++;
      cur = next; gstep++; lastVisitG[cur] = gstep; distinctTest[cur] = 1;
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
    if (gotCount === NCHEESE) { testSteps = 0; testCostToAll = 0; }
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
      } else if (cfg.arm === "td") {
        next = pickTD();
      } else {
        next = pickNeoRL();
      }
      if (next === prevRoomCell) backtracks++;
      prevRoomCell = cur;
      testCost += moveTo(next);
      tryCollect(s2);
      if (gotCount === NCHEESE) { testSteps = s2; testCostToAll = testCost; }
    }
    return {
      collected: gotCount, allCollected: testSteps !== null,
      testStepsToAll: testSteps, testCostToAll: testCostToAll,
      deletedCount: deletedCount,
      targetSwitches: cfg.arm === "wfrontier" ? targetSwitches : null,
      backtracks: backtracks, distinctTestRooms: Object.keys(distinctTest).length,
      gotAtStep: gotAtStep, gotAtCost: gotAtCost
    };
  }
  var t0 = Date.now();
  var rows = [];
  var CONFIGS = [
    { id: "nav", arm: "nav", half: false },
    { id: "wfrontier", arm: "wfrontier", half: false },
    { id: "neoRL-logsoftAnti", arm: "neoRL", half: false, v1Mode: "log", choice: "softmax", anti: true, armSalt: 3 },
    { id: "tdPure", arm: "td", half: false, anti: false, shuffle: false, goal: false, choice: "argmax" },
    { id: "tdPureAnti", arm: "td", half: false, anti: true, shuffle: false, goal: false, choice: "argmax" },
    { id: "tdPureSoftAnti", arm: "td", half: false, anti: true, shuffle: false, goal: false, choice: "softmax", armSalt: 11 },
    { id: "tdGoalAnti", arm: "td", half: false, anti: true, shuffle: false, goal: true, choice: "argmax" },
    { id: "tdShuffleAnti", arm: "td", half: false, anti: true, shuffle: true, goal: false, choice: "argmax" }
  ];
  SEEDS.forEach(function (sd) {
    var pl = placement(sd);
    var W = makeWeights(sd);
    var snap = learnShared(sd, pl.start, W);
    var orc = oracleTour(snap.cur, pl.cheeses, W);
    var tdData = trainTD(snap.seq); // v9c: TD training identical to v9b
    // v9c harvesting scales (frozen formulas): fieldSD at test-start
    // priorities over all rooms; SDk per GVF over all rooms.
    var snapTile = new Array(TD_K).fill(0);
    for (var rm = 0; rm < N; rm++) if (snap.counts[rm] > 0) snapTile[TILE5[rm]] += snap.counts[rm];
    var pr0 = [], ps0 = 0, kk0;
    for (kk0 = 0; kk0 < TD_K; kk0++) { pr0.push(1 / (1 + snapTile[kk0])); ps0 += pr0[kk0]; }
    var fvals = [];
    for (var rs2 = 0; rs2 < N; rs2++) {
      var fv = 0;
      for (kk0 = 0; kk0 < TD_K; kk0++) fv += (pr0[kk0] / ps0) * tdData.VnRoom[rs2][kk0];
      fvals.push(fv);
    }
    tdData.fieldSD = sdOf(fvals);
    tdData.SDk = [];
    for (kk0 = 0; kk0 < TD_K; kk0++) {
      var col = [];
      for (var rs3 = 0; rs3 < N; rs3++) col.push(tdData.VnRoom[rs3][kk0]);
      tdData.SDk.push(sdOf(col));
    }
    CONFIGS.forEach(function (cfg) {
      var r = runBranch(sd, cfg, snap, pl.cheeses, W, tdData);
      rows.push({
        seed: sd, config: cfg.id, arm: cfg.arm, condition: cfg.half ? "half" : "full",
        start: pl.start, testStartRoom: snap.cur, cheeses: pl.cheeses,
        learnCost: snap.learnCost, learnDistinctRooms: snap.learnDistinct,
        deletedCount: r.deletedCount, collected: r.collected, allCollected: r.allCollected,
        testStepsToAll: r.testStepsToAll, testCostToAll: r.testCostToAll,
        oracleCost: orc.cost, oracleSteps: orc.edges,
        costRatio: r.allCollected && orc.cost ? +(r.testCostToAll / orc.cost).toFixed(3) : null,
        targetSwitches: r.targetSwitches, backtracks: r.backtracks, distinctTestRooms: r.distinctTestRooms, gotAtStep: r.gotAtStep, gotAtCost: r.gotAtCost,
        tdMeanAbsDeltaLast500: cfg.arm === "td" ? tdData.diag.tdMeanAbsDeltaLast500 : null,
        tdPredCorr: cfg.arm === "td" ? tdData.diag.tdPredCorr : null,
        tdVnMin: cfg.arm === "td" ? tdData.diag.tdVnMin : null,
        tdVnMedian: cfg.arm === "td" ? tdData.diag.tdVnMedian : null,
        tdVnMax: cfg.arm === "td" ? tdData.diag.tdVnMax : null,
        tdFieldSD: cfg.arm === "td" ? +tdData.fieldSD.toFixed(6) : null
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
  var refVsV9a = {
    nav: { checked: false, allMatch: null, mismatches: [] },
    wfrontier: { checked: false, allMatch: null, mismatches: [] },
    neoRLLogsoftAnti: { checked: false, allMatch: null, mismatches: [] }
  };
  try {
    var v9a = JSON.parse(await fs.readTextFile("src/evidence/stage1/cheese-weighted-neorl-v9a.json"));
    var refPairs = [
      { id: "nav", into: refVsV9a.nav },
      { id: "wfrontier", into: refVsV9a.wfrontier },
      { id: "neoRL-logsoftAnti", into: refVsV9a.neoRLLogsoftAnti }
    ];
    refPairs.forEach(function (pr) { pr.into.checked = true; pr.into.allMatch = true; });
    SEEDS.forEach(function (sd) {
      refPairs.forEach(function (pr) {
        var mine = rows.filter(function (r) { return r.seed === sd && r.config === pr.id; })[0];
        var theirs = v9a.rows.filter(function (r) { return r.seed === sd && r.config === pr.id; })[0];
        if (!theirs) { pr.into.allMatch = false; pr.into.mismatches.push({ seed: sd, field: "rowMissing" }); return; }
        ["testStartRoom", "learnCost", "learnDistinctRooms", "collected", "allCollected", "testStepsToAll", "testCostToAll", "oracleCost"].forEach(function (f) {
          if (mine[f] !== theirs[f]) { pr.into.allMatch = false; pr.into.mismatches.push({ seed: sd, field: f, v9b: mine[f], v9a: theirs[f] }); }
        });
        if (JSON.stringify(mine.gotAtStep) !== JSON.stringify(theirs.gotAtStep)) { pr.into.allMatch = false; pr.into.mismatches.push({ seed: sd, field: "gotAtStep", v9b: mine.gotAtStep, v9a: theirs.gotAtStep }); }
      });
    });
  } catch (e) { refVsV9a.error = String(e).slice(0, 200); }
  var tdDiagVsV9b = { checked: false, allMatch: null, mismatches: [] };
  try {
    var v9bLed = JSON.parse(await fs.readTextFile("src/evidence/stage1/cheese-weighted-neorl-v9b.json"));
    tdDiagVsV9b.checked = true; tdDiagVsV9b.allMatch = true;
    SEEDS.forEach(function (sd) {
      var mine = rows.filter(function (r) { return r.seed === sd && r.config === "tdPureAnti"; })[0];
      var theirs = v9bLed.rows.filter(function (r) { return r.seed === sd && r.config === "tdgvf"; })[0];
      if (!theirs) { tdDiagVsV9b.allMatch = false; tdDiagVsV9b.mismatches.push({ seed: sd, field: "rowMissing" }); return; }
      ["tdPredCorr", "tdVnMin", "tdVnMedian", "tdVnMax", "tdMeanAbsDeltaLast500"].forEach(function (f) {
        if (mine[f] !== theirs[f]) { tdDiagVsV9b.allMatch = false; tdDiagVsV9b.mismatches.push({ seed: sd, field: f, v9c: mine[f], v9b: theirs[f] }); }
      });
    });
  } catch (e) { tdDiagVsV9b.error = String(e).slice(0, 200); }
  function sdOf(arr) {
    var m = arr.reduce(function (a2, b2) { return a2 + b2; }, 0) / arr.length;
    return Math.sqrt(arr.reduce(function (a2, b2) { return a2 + (b2 - m) * (b2 - m); }, 0) / arr.length);
  }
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
      medianOracleCost: median(rs.map(function (r) { return r.oracleCost; })),
      medianTdPredCorr: median(rs.map(function (r) { return r.tdPredCorr; }).filter(function (x) { return x !== null; })),
      medianTdMeanAbsDeltaLast500: median(rs.map(function (r) { return r.tdMeanAbsDeltaLast500; }).filter(function (x) { return x !== null; })),
      medianTdVnMedian: median(rs.map(function (r) { return r.tdVnMedian; }).filter(function (x) { return x !== null; }))
    };
  });
  var PAIRS = [
    ["tdPureAnti", "tdShuffleAnti"], ["tdPureAnti", "tdPure"],
    ["tdPureSoftAnti", "tdPureAnti"], ["tdGoalAnti", "tdPureAnti"],
    ["tdPureAnti", "nav"], ["tdPureAnti", "wfrontier"], ["tdPureAnti", "neoRL-logsoftAnti"],
    ["wfrontier", "nav"]
  ];
  var pairedCost = {}, pairedSteps = {}, signP = {};
  PAIRS.forEach(function (pr) {
    var key = pr[0] + "Vs" + pr[1];
    pairedCost[key] = pairedWin(pr[0], pr[1], "testCostToAll");
    pairedSteps[key] = pairedWin(pr[0], pr[1], "testStepsToAll");
    signP[key] = signTestP(pairedCost[key]);
  });
  var ledger = {
    pilot: "cheese-neorl-v9c EXPLORATORY (clean TD(GVF): both v9b traps fixed — edge term removed, anti scaled to field SD; TD training identical to v9b; WEIGHTED ONLY, NO ablation; frozen from cheese-neorl-v9c-rereq.md; owner order 2026-12-17 solve-both-traps-clean-9b; NOT gated)",
    protocol: "900 rooms; weights uniform int 1..10 seeded (v6/v7/v8/v9a/v9b-identical); shared nav learn 5000 cheese-absent; FULL book every arm (no ablation); drop 5; test cap 5000 blind; primary total weighted cost, completion alongside",
    neoRLScope: "SIMPLIFIED TD(GVF) instantiation as v9b (linear tile features 1171d, 36 visitation GVFs TD(lambda) gamma=.99 lambda=.8 alpha=.01 background-trained, frozen at learn end) with harvesting traps fixed: NO edge term in TD arms; anti amplitude = per-seed fieldSD (weighted arms) / SDk[g] (goal arm), window 50 per-room age; tdPureSoftAnti softmax T=fieldSD salt 11; tdGoalAnti single least-visited-tile GVF (ties lowest tile id); tdShuffleAnti deranged rows (k+7)%36 at identical amplitude. Argmax ties discovery-then-id. NOT the paper WaterWorld agent (paper harvesting weights the told rewarding tile; tdGoalAnti is the blind analogue).",
    grid: { rows: R, cols: C, nodes: N }, nCheese: NCHEESE, capLearnMoves: CAP1, capTestMoves: CAP2, seeds: SEEDS,
    configs: CONFIGS.map(function (c) { return c.id; }),
    oracle: "exact min-cost tour from shared testStartRoom (Dijkstra segments, 5! perms), scale reference only",
    identityChecks: { learnIdentityAcrossConfigs: learnIdentity, refVsV9a: refVsV9a, tdDiagVsV9b: tdDiagVsV9b },
    rows: rows, byConfig: byConfig,
    pairedCost: pairedCost, pairedSteps: pairedSteps, signTestPdescriptive: signP,
    wallMs: Date.now() - t0
  };
  await fs.writeTextFile("src/evidence/stage1/cheese-weighted-neorl-v9c.json", JSON.stringify(ledger, null, 1));
  return { byConfig: byConfig, pairedCost: pairedCost, pairedSteps: pairedSteps, signP: signP, identityChecks: ledger.identityChecks, wallMs: ledger.wallMs };
}
return await __neorl9c_main();
