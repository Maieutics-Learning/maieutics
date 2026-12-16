// Cheese pilot v5 — FRONTIER-FACING MICE (EXPLORATORY reconstruction,
// owner-ordered 2026-12-16; NOT gated). Owner logic: "If there doesn't seem
// to be a direct known path to the cheese, then the path to the cheese MUST
// be found in the unknown regions. If you don't know where the cheese is
// (memory of the cheese room deleted) then the cheese MUST be in one of the
// unknown regions." Exploration policy must not change at test start:
// deleted book entries become unexplored territory again.
// Protocol: Phase1 learn 5000 moves, cheese PRESENT but only observed
// (cheese flags recorded on visit, collection deferred to test); deletion
// conditions applied to a snapshot; Phase2 collect blind-capped 5000.
// Mouse types: nav (v4 baseline), euclidLocal (v4 local tie-break),
//   euclidFrontier: remembered-cheese known-path first (BFS over known
//     rooms); else target unknown room by Euclidean distance, step greedily
//     toward it; no unknowns -> least-visited fallback.
//   chainFrontier: remembered-cheese known-path first (BFS parent chain
//     over known rooms); else nearest unknown reachable by a known-room
//     chain (BFS layers), follow chain; if known region fragmented, BFS
//     over all rooms to nearest unknown; no unknowns -> least-visited.
// Conditions: full | halfRandom (one-shot half recorded reset + flags of
//   deleted rooms wiped, as v4) | cheeseWiped (ONLY the 5 cheese rooms'
//   counts reset + flags wiped; rest of book intact).
// Writes cheese-frontier-pilot-v5.json. Nav/euclidLocal arms should
// reproduce v4 rows exactly (identity check in summary).
async function __frontier5_main() {
  var R = 30, C = 30, N = R * C, NCHEESE = 5;
  var PHASE1_STEPS = 5000, CAP2 = 5000;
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
  function sqDist(a, b) { var dr = RR[a] - RR[b], dc = CC[a] - CC[b]; return dr * dr + dc * dc; }
  function bfs(root, counts, knownOnly) {
    // dist/parent over rooms reachable from root; knownOnly restricts to
    // counts>0 (root always allowed). Returns {dist,parent}.
    var dist = new Array(N).fill(-1), parent = new Array(N).fill(-1);
    var q = [root]; dist[root] = 0;
    for (var qi = 0; qi < q.length; qi++) {
      var cur = q[qi], nb = ADJ[cur];
      for (var k = 0; k < nb.length; k++) {
        var x = nb[k];
        if (dist[x] >= 0) continue;
        if (knownOnly && counts[x] === 0) continue;
        dist[x] = dist[cur] + 1; parent[x] = cur; q.push(x);
      }
    }
    return { dist: dist, parent: parent };
  }
  function firstStepToward(parent, root, target) {
    var x = target;
    while (parent[x] !== root) { x = parent[x]; if (x < 0) return -1; }
    return x;
  }
  function leastVisitedMove(st, seed, gstep, salt) {
    var nbrs = ADJ[st.cur], mn = Infinity;
    for (var i = 0; i < nbrs.length; i++) if (st.counts[nbrs[i]] < mn) mn = st.counts[nbrs[i]];
    var tied = nbrs.filter(function (x) { return st.counts[x] === mn; });
    tied.sort(function (a, b) { return st.disc[a] - st.disc[b]; });
    return tied[choiceIndex(seed, gstep, salt, tied.length)];
  }
  function euclidLocalMove(st, seed, gstep) { // v4 euclid, verbatim logic
    var nbrs = ADJ[st.cur], mn = Infinity;
    for (var i = 0; i < nbrs.length; i++) if (st.counts[nbrs[i]] < mn) mn = st.counts[nbrs[i]];
    var tied = nbrs.filter(function (x) { return st.counts[x] === mn; });
    tied.sort(function (a, b) { return st.disc[a] - st.disc[b]; });
    if (tied.length <= 1) return tied[choiceIndex(seed, gstep, 4, tied.length)];
    var unvisited = [];
    for (var u = 0; u < N; u++) if (st.counts[u] === 0) unvisited.push(u);
    function dNear(cand) {
      var best = Infinity;
      for (var j = 0; j < unvisited.length; j++) { var d = sqDist(cand, unvisited[j]); if (d < best) { best = d; if (!best) break; } }
      return best;
    }
    var dmap = {}, bestD = Infinity;
    tied.forEach(function (x) { dmap[x] = dNear(x); if (dmap[x] < bestD) bestD = dmap[x]; });
    var front = tied.filter(function (x) { return dmap[x] === bestD; });
    return front[choiceIndex(seed, gstep, 4, front.length)];
  }
  function frontierMove(st, seed, gstep, cfg, learnMode) {
    var flags = Object.keys(st.flags).map(Number);
    // 1) direct known path to a remembered cheese (test phase only)
    if (!learnMode && flags.length) {
      if (cfg.type === "chainFrontier") {
        var b = bfs(st.cur, st.counts, true);
        var bestT = -1, bestD = Infinity;
        flags.forEach(function (ch) {
          if (b.dist[ch] > 0 && (b.dist[ch] < bestD || (b.dist[ch] === bestD && st.disc[ch] < st.disc[bestT]))) { bestD = b.dist[ch]; bestT = ch; }
        });
        if (bestT >= 0) return firstStepToward(b.parent, st.cur, bestT);
      } else { // euclidFrontier: nearest remembered cheese by known-BFS distance
        var bestC = -1, bestCD = Infinity, bestBfs = null;
        flags.forEach(function (ch) {
          var bb = bfs(ch, st.counts, true);
          var d = bb.dist[st.cur];
          if (d > 0 && (d < bestCD || (d === bestCD && st.disc[ch] < st.disc[bestC]))) { bestCD = d; bestC = ch; bestBfs = bb; }
        });
        if (bestC >= 0) {
          var nbrs = ADJ[st.cur], cand = nbrs.filter(function (x) { return bestBfs.dist[x] === bestCD - 1; });
          cand.sort(function (a, b2) { return (st.counts[a] - st.counts[b2]) || (st.disc[a] - st.disc[b2]); });
          return cand[0];
        }
      }
    }
    // 2) frontier: unknown regions (count==0 in book view, incl. deleted)
    var unknowns = [];
    for (var u2 = 0; u2 < N; u2++) if (st.counts[u2] === 0) unknowns.push(u2);
    if (unknowns.length) {
      if (cfg.type === "euclidFrontier") {
        var target = unknowns[0], bestSq = Infinity;
        unknowns.forEach(function (x) {
          var d = sqDist(st.cur, x);
          if (d < bestSq || (d === bestSq && st.disc[x] < st.disc[target])) { bestSq = d; target = x; }
        });
        var nbrs2 = ADJ[st.cur], bestN = nbrs2[0];
        nbrs2.forEach(function (x) {
          var d1 = sqDist(x, target), d0 = sqDist(bestN, target);
          if (d1 < d0 || (d1 === d0 && (st.counts[x] < st.counts[bestN] || (st.counts[x] === st.counts[bestN] && st.disc[x] < st.disc[bestN])))) bestN = x;
        });
        return bestN;
      } else { // chainFrontier: shortest known-room chain to an unknown room
        var bk = bfs(st.cur, st.counts, true);
        var bestCand = -1, bestLen = Infinity, bestAdjRoom = -1;
        for (var qi = 0; qi < N; qi++) {
          if (bk.dist[qi] < 0 || st.counts[qi] === 0) continue;
          var nb = ADJ[qi];
          for (var k2 = 0; k2 < nb.length; k2++) {
            var x2 = nb[k2];
            if (st.counts[x2] !== 0) continue;
            var len = bk.dist[qi] + 1;
            if (len < bestLen || (len === bestLen && (st.disc[x2] < st.disc[bestCand] || (st.disc[x2] === st.disc[bestCand] && x2 < bestCand)))) { bestLen = len; bestCand = x2; bestAdjRoom = qi; }
          }
        }
        if (bestCand >= 0 && bestAdjRoom === st.cur) return bestCand;
        if (bestCand >= 0) { var fs = firstStepToward(bk.parent, st.cur, bestAdjRoom); if (fs >= 0) return fs; }
        // known region fragmented / cur isolated: BFS over all rooms to nearest unknown
        var ba = bfs(st.cur, st.counts, false);
        var bt = -1, bd = Infinity;
        unknowns.forEach(function (x3) { if (ba.dist[x3] > 0 && (ba.dist[x3] < bd || (ba.dist[x3] === bd && st.disc[x3] < st.disc[bt]))) { bd = ba.dist[x3]; bt = x3; } });
        if (bt >= 0) return firstStepToward(ba.parent, st.cur, bt);
      }
    }
    // 3) no unknowns (and no known-cheese path): least-visited fallback
    return leastVisitedMove(st, seed, gstep, cfg.salt);
  }
  function moveFor(st, seed, gstep, cfg, learnMode) {
    if (cfg.type === "nav") return leastVisitedMove(st, seed, gstep, 1);
    if (cfg.type === "euclidLocal") return euclidLocalMove(st, seed, gstep);
    return frontierMove(st, seed, gstep, cfg, learnMode);
  }
  function applyMove(st, next, pl, collect, got, gotSteps, stepRel) {
    st.counts[next]++;
    if (st.disc[next] < 0) { /* discover below assigns in arrival scan order */ }
    st.cur = next;
    if (st.disc[next] < 0) st.disc[next] = st.dc++;
    var nb = ADJ[next];
    for (var i = 0; i < nb.length; i++) if (st.disc[nb[i]] < 0) st.disc[nb[i]] = st.dc++;
    if (pl.cheeseSet[next]) {
      if (collect) {
        if (!got[next]) { got[next] = 1; gotSteps.push(stepRel); }
        delete st.flags[next]; // v5.1 fix: collected cheese is no longer a target (was: oscillate back to it)
      } else {
        st.flags[next] = 1; // observed during learning, collection deferred
      }
    }
  }
  function runLearning(seed, cfg) {
    var pl = placement(seed);
    var cheeseSet = {}; pl.cheeses.forEach(function (x) { cheeseSet[x] = 1; });
    pl.cheeseSet = cheeseSet;
    var st = { counts: new Array(N).fill(0), disc: new Array(N).fill(-1), dc: 0, cur: pl.start, flags: {} };
    st.counts[st.cur]++;
    st.disc[st.cur] = st.dc++;
    var nb0 = ADJ[st.cur];
    for (var i = 0; i < nb0.length; i++) if (st.disc[nb0[i]] < 0) st.disc[nb0[i]] = st.dc++;
    if (cheeseSet[st.cur]) st.flags[st.cur] = 1;
    var phys = {}, distinct = 1; phys[st.cur] = 1;
    for (var g = 0; g < PHASE1_STEPS; g++) {
      var nxt = moveFor(st, seed, g, cfg, true);
      applyMove(st, nxt, pl, false, null, null, g);
      if (!phys[nxt]) { phys[nxt] = 1; distinct++; }
    }
    return { pl: pl, st: st, distinct1: distinct };
  }
  function cloneState(st) {
    return { counts: st.counts.slice(), disc: st.disc.slice(), dc: st.dc, cur: st.cur,
      flags: Object.assign({}, st.flags) };
  }
  function runTest(seed, cfg, baseSt, cond, pl) {
    var st = cloneState(baseSt);
    var recordedBefore = 0;
    for (var u = 0; u < N; u++) if (st.counts[u] > 0) recordedBefore++;
    var deletedCount = 0;
    if (cond === "halfRandom") {
      var recorded = [];
      for (var u2 = 0; u2 < N; u2++) if (st.counts[u2] > 0) recorded.push(u2);
      var drng = mulberry32(seed * 31337 + 5000);
      for (var k = recorded.length - 1; k > 0; k--) { var j = Math.floor(drng() * (k + 1)); var t = recorded[k]; recorded[k] = recorded[j]; recorded[j] = t; }
      deletedCount = Math.floor(recorded.length / 2);
      for (var q = 0; q < deletedCount; q++) { st.counts[recorded[q]] = 0; delete st.flags[recorded[q]]; }
    } else if (cond === "cheeseWiped") {
      pl.cheeses.forEach(function (ch) { if (st.counts[ch] > 0) deletedCount++; st.counts[ch] = 0; delete st.flags[ch]; });
    }
    var flagsAtStart = Object.keys(st.flags).length;
    var knownPathAtStart = false;
    if (flagsAtStart) {
      var bk = bfs(st.cur, st.counts, true);
      knownPathAtStart = Object.keys(st.flags).some(function (k) { return bk.dist[+k] > 0; });
    }
    var got = {}, gotCount = 0, gotSteps = [];
    if (pl.cheeseSet[st.cur]) { got[st.cur] = 1; gotCount++; gotSteps.push(0); }
    var phys = {}, distinct = 1; phys[st.cur] = 1;
    var stepsToAll = gotCount === NCHEESE ? 0 : null, executed = 0;
    for (var s2 = 1; s2 <= CAP2 && stepsToAll === null; s2++) {
      executed = s2;
      var nxt = moveFor(st, seed, PHASE1_STEPS + s2 - 1, cfg, false);
      applyMove(st, nxt, pl, true, got, gotSteps, s2);
      if (pl.cheeseSet[nxt] && got[nxt] && gotSteps[gotSteps.length - 1] !== s2 && !st.flags[nxt]) { /* flags unused in test */ }
      if (!phys[nxt]) { phys[nxt] = 1; distinct++; }
      gotCount = gotSteps.length;
      if (gotCount === NCHEESE) stepsToAll = s2;
    }
    var stallMax = 0, prev = 0;
    gotSteps.forEach(function (gs) { if (gs - prev > stallMax) stallMax = gs - prev; prev = gs; });
    if (executed - prev > stallMax) stallMax = executed - prev;
    return { recordedBefore: recordedBefore, deletedCount: deletedCount, flagsAtStart: flagsAtStart,
      knownPathAtStart: knownPathAtStart, start: pl.start, cheeses: pl.cheeses, phase2Start: baseSt.cur,
      collected: gotSteps.length, allCollected: stepsToAll !== null, stepsToAll: stepsToAll,
      distinctPhase2: distinct, revisitsPhase2: executed - (distinct - 1), stallMaxPhase2: stallMax };
  }
  var TYPES = [
    { type: "nav", salt: 1 },
    { type: "euclidLocal", salt: 4 },
    { type: "euclidFrontier", salt: 5 },
    { type: "chainFrontier", salt: 6 }
  ];
  var CONDS = ["full", "halfRandom", "cheeseWiped"];
  var t0 = Date.now();
  var rows = [];
  SEEDS.forEach(function (sd) {
    TYPES.forEach(function (cfg) {
      var learned = runLearning(sd, cfg);
      CONDS.forEach(function (cond) {
        var r = runTest(sd, cfg, learned.st, cond, learned.pl);
        rows.push({ seed: sd, mouse: cfg.type, cond: cond, start: r.start, cheeses: r.cheeses,
          recordedBefore: r.recordedBefore, deletedCount: r.deletedCount,
          flagsAtStart: r.flagsAtStart, knownPathAtStart: r.knownPathAtStart,
          collected: r.collected, allCollected: r.allCollected, stepsToAll: r.stepsToAll,
          distinctPhase2: r.distinctPhase2, revisitsPhase2: r.revisitsPhase2, stallMaxPhase2: r.stallMaxPhase2 });
      });
    });
  });
  function median(a) {
    if (!a.length) return null;
    var s = a.slice().sort(function (x, y) { return x - y; }), m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  function mean(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; }
  function pairedVs(mouseA, condA, mouseB, condB) {
    var w = 0, l = 0, t = 0;
    SEEDS.forEach(function (sd) {
      var a = rows.filter(function (r) { return r.seed === sd && r.mouse === mouseA && r.cond === condA; })[0];
      var b = rows.filter(function (r) { return r.seed === sd && r.mouse === mouseB && r.cond === condB; })[0];
      if (a.allCollected && b.allCollected) { if (a.stepsToAll < b.stepsToAll) w++; else if (a.stepsToAll > b.stepsToAll) l++; else t++; }
      else if (a.allCollected && !b.allCollected) w++;
      else if (!a.allCollected && b.allCollected) l++;
      else t++;
    });
    return { wins: w, losses: l, ties: t };
  }
  var byArm = {};
  TYPES.forEach(function (cfg) {
    CONDS.forEach(function (cond) {
      var rs = rows.filter(function (r) { return r.mouse === cfg.type && r.cond === cond; });
      var done = rs.filter(function (r) { return r.allCollected; });
      var steps = done.map(function (r) { return r.stepsToAll; });
      var key = cfg.type + ":" + cond;
      byArm[key] = { completed: done.length + "/" + rs.length,
        medianSteps: median(steps),
        meanSteps: mean(steps) ? +mean(steps).toFixed(1) : null,
        meanCollected: +mean(rs.map(function (r) { return r.collected; })).toFixed(2),
        medianFlagsAtStart: median(rs.map(function (r) { return r.flagsAtStart; })),
        knownPathSeeds: rs.filter(function (r) { return r.knownPathAtStart; }).length,
        medianStall: median(rs.map(function (r) { return r.stallMaxPhase2; })),
        pairedVsNavHalf: (cfg.type === "nav" && cond === "halfRandom") ? null : pairedVs(cfg.type, cond, "nav", "halfRandom") };
    });
  });
  var ledger = {
    pilot: "cheese-frontier-pilot-v5 EXPLORATORY (frontier-facing mice; learn5000 cheese-observed -> delete -> test; not gated)",
    protocol: "phase1 5000 moves, cheese observed->flags, collection deferred; conds full|halfRandom(one-shot half counts+flags)|cheeseWiped(only cheese rooms counts+flags); phase2 cap5000 from phase1 final room",
    frontierRules: "euclidFrontier: known-BFS cheese path else min-Euclidean unknown target, greedy step; chainFrontier: known-cheese BFS chain else shortest known-room chain to unknown (all-room BFS fallback); no unknowns -> least-visited. Deleted rooms count==0 => unknown by construction.",
    grid: { rows: R, cols: C, nodes: N }, phase1Steps: PHASE1_STEPS, capPhase2: CAP2, seeds: SEEDS,
    rows: rows, byArm: byArm, wallMs: Date.now() - t0
  };
  await fs.writeTextFile("src/evidence/stage1/cheese-frontier-pilot-v5.json", JSON.stringify(ledger, null, 1));
  return { byArm: byArm, wallMs: ledger.wallMs };
}
return await __frontier5_main();
