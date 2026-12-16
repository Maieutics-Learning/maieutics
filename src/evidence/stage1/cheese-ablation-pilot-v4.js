// Cheese ablation pilot v4 — LEARN, DELETE HALF, THEN TEST
// (EXPLORATORY reconstruction-3, owner-ordered 2026-12-16; NOT gated).
// Owner clarification: "Run through 5000 steps, then randomly delete half
// the book. Then test the mouse..." (one-shot amputation AFTER learning,
// not periodic purge during the test — purge was never the lost design).
// Protocol (frozen here before running):
//   Phase 1 (learn): mouse roams the 900-room grid 5000 moves with FULL book,
//     cheese absent. Policy = its own (nav least-visited / euclid frontier).
//   Deletion: recorded rooms (count>0) shuffled seeded, first half reset 0.
//     Full-book control arms skip deletion. One-shot only.
//   Phase 2 (test): 5 cheeses spawn at pilot-v1 placement(seed) rooms
//     (seeds 301-320); mouse continues from its phase-1 final room (cheese
//     on its room, if any, collected at test t0) and collects blind under
//     cap 5000 test steps. Discovery + surviving counts retained.
// Arms: navFull, navHalf, euclidFull, euclidHalf (both = nav + euclid mice).
// Writes cheese-ablation-pilot-v4.json.
async function __ablation4_main() {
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
  function placement(seed) { // identical to pilots v1-v3
    var rng = mulberry32(seed * 7919 + 13), start = Math.floor(rng() * N);
    var seen = {}, cheeses = [];
    seen[start] = 1;
    while (cheeses.length < NCHEESE) {
      var x = Math.floor(rng() * N);
      if (!seen[x]) { seen[x] = 1; cheeses.push(x); }
    }
    return { start: start, cheeses: cheeses };
  }
  function runLifecycle(seed, cfg) {
    var pl = placement(seed);
    var counts = new Array(N).fill(0), disc = new Array(N).fill(-1), dc = 0;
    function discover(node) {
      if (disc[node] < 0) disc[node] = dc++;
      var nb = ADJ[node];
      for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
    }
    var cur = pl.start;
    counts[cur]++; discover(cur);
    function distToNearestUnvisited(cand, unvisited) {
      var cr = RR[cand], cc = CC[cand], best = Infinity;
      for (var i = 0; i < unvisited.length; i++) {
        var u = unvisited[i], dr = RR[u] - cr, dcol = CC[u] - cc;
        var d = dr * dr + dcol * dcol;
        if (d < best) { best = d; if (best === 0) break; }
      }
      return best;
    }
    function oneMove(globalStep) {
      var nbrs = ADJ[cur];
      var mn = Infinity;
      for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
      var tied = nbrs.filter(function (x) { return counts[x] === mn; });
      tied.sort(function (a, b) { return disc[a] - disc[b]; });
      var next;
      if (cfg.euclid && tied.length > 1) {
        var unvisited = [];
        for (var u = 0; u < N; u++) if (counts[u] === 0) unvisited.push(u);
        var dmap = {}, bestD = Infinity;
        tied.forEach(function (x) { dmap[x] = distToNearestUnvisited(x, unvisited); if (dmap[x] < bestD) bestD = dmap[x]; });
        var front = tied.filter(function (x) { return dmap[x] === bestD; });
        next = front[choiceIndex(seed, globalStep, cfg.salt, front.length)];
      } else {
        next = tied[choiceIndex(seed, globalStep, cfg.salt, tied.length)];
      }
      counts[next]++; cur = next; discover(cur);
      return next;
    }
    // Phase 1: learn (cheese absent)
    var phys1 = {}, distinct1 = 1; phys1[cur] = 1;
    for (var g1 = 0; g1 < PHASE1_STEPS; g1++) {
      var nx = oneMove(g1);
      if (!phys1[nx]) { phys1[nx] = 1; distinct1++; }
    }
    var recordedBefore = 0;
    for (var u2 = 0; u2 < N; u2++) if (counts[u2] > 0) recordedBefore++;
    // One-shot random half deletion
    var deletedCount = 0;
    if (cfg.half) {
      var recorded = [];
      for (var u3 = 0; u3 < N; u3++) if (counts[u3] > 0) recorded.push(u3);
      var drng = mulberry32(seed * 31337 + 5000);
      for (var k = recorded.length - 1; k > 0; k--) { var j = Math.floor(drng() * (k + 1)); var t = recorded[k]; recorded[k] = recorded[j]; recorded[j] = t; }
      deletedCount = Math.floor(recorded.length / 2);
      for (var q = 0; q < deletedCount; q++) counts[recorded[q]] = 0;
    }
    // Phase 2: cheese drops at placement rooms; collect blind from current room
    var phase2Start = cur;
    var isCheese = {}; pl.cheeses.forEach(function (x) { isCheese[x] = 1; });
    var got = {}, gotCount = 0, gotSteps = [];
    if (isCheese[cur]) { got[cur] = 1; gotCount++; gotSteps.push(0); }
    var phys2 = {}, distinct2 = 1; phys2[cur] = 1;
    var stepsToAll = gotCount === NCHEESE ? 0 : null, stepsExecuted = 0;
    for (var s2 = 1; s2 <= CAP2 && stepsToAll === null; s2++) {
      stepsExecuted = s2;
      var nx2 = oneMove(PHASE1_STEPS + s2 - 1);
      if (!phys2[nx2]) { phys2[nx2] = 1; distinct2++; }
      if (isCheese[nx2] && !got[nx2]) { got[nx2] = 1; gotCount++; gotSteps.push(s2); }
      if (gotCount === NCHEESE) stepsToAll = s2;
    }
    var stallMax = 0, prevGot = 0;
    gotSteps.forEach(function (gs) { if (gs - prevGot > stallMax) stallMax = gs - prevGot; prevGot = gs; });
    if (stepsExecuted - prevGot > stallMax) stallMax = stepsExecuted - prevGot;
    return { start: pl.start, cheeses: pl.cheeses, phase1Distinct: distinct1,
      recordedBeforeDeletion: recordedBefore, deletedCount: deletedCount,
      phase2Start: phase2Start, collected: gotCount,
      allCollected: stepsToAll !== null, stepsToAll: stepsToAll,
      distinctPhase2: distinct2, revisitsPhase2: stepsExecuted - (distinct2 - 1), stallMaxPhase2: stallMax };
  }
  var ARMS = [
    { name: "navFull", salt: 1, euclid: false, half: false },
    { name: "navHalf", salt: 1, euclid: false, half: true },
    { name: "euclidFull", salt: 4, euclid: true, half: false },
    { name: "euclidHalf", salt: 4, euclid: true, half: true }
  ];
  var t0 = Date.now();
  var rows = [];
  SEEDS.forEach(function (sd) {
    ARMS.forEach(function (cfg) {
      var r = runLifecycle(sd, cfg);
      rows.push({ seed: sd, arm: cfg.name, halfDeleted: cfg.half, start: r.start, cheeses: r.cheeses,
        phase1Distinct: r.phase1Distinct, recordedBeforeDeletion: r.recordedBeforeDeletion,
        deletedCount: r.deletedCount, phase2Start: r.phase2Start, collected: r.collected,
        allCollected: r.allCollected, stepsToAllPhase2: r.stepsToAll,
        distinctPhase2: r.distinctPhase2, revisitsPhase2: r.revisitsPhase2, stallMaxPhase2: r.stallMaxPhase2 });
    });
  });
  function median(a) {
    if (!a.length) return null;
    var s = a.slice().sort(function (x, y) { return x - y; }), m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  function mean(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; }
  function pairedVs(refArm, arm) {
    var w = 0, l = 0, t = 0;
    SEEDS.forEach(function (sd) {
      var a = rows.filter(function (r) { return r.seed === sd && r.arm === arm; })[0];
      var b = rows.filter(function (r) { return r.seed === sd && r.arm === refArm; })[0];
      if (a.allCollected && b.allCollected) { if (a.stepsToAllPhase2 < b.stepsToAllPhase2) w++; else if (a.stepsToAllPhase2 > b.stepsToAllPhase2) l++; else t++; }
      else if (a.allCollected && !b.allCollected) w++;
      else if (!a.allCollected && b.allCollected) l++;
      else t++;
    });
    return { winsVsRef: w, lossesVsRef: l, tiesVsRef: t };
  }
  var byArm = {};
  ARMS.forEach(function (cfg) {
    var rs = rows.filter(function (r) { return r.arm === cfg.name; });
    var done = rs.filter(function (r) { return r.allCollected; });
    var steps = done.map(function (r) { return r.stepsToAllPhase2; });
    var ref = cfg.euclid ? "euclidFull" : "navFull";
    byArm[cfg.name] = { completedPhase2: done.length + "/" + rs.length,
      medianStepsPhase2: median(steps),
      meanStepsPhase2: mean(steps) ? +mean(steps).toFixed(1) : null,
      meanCollected: +mean(rs.map(function (r) { return r.collected; })).toFixed(2),
      medianRecordedBefore: median(rs.map(function (r) { return r.recordedBeforeDeletion; })),
      medianDeleted: median(rs.map(function (r) { return r.deletedCount; })),
      medianStallPhase2: median(rs.map(function (r) { return r.stallMaxPhase2; })),
      pairedVsOwnFull: cfg.half ? pairedVs(ref, cfg.name) : null };
  });
  var ledger = {
    pilot: "cheese-ablation-pilot-v4 EXPLORATORY (learn 5000 -> one-shot random half-book deletion -> test; owner clarification 2026-12-16; not gated)",
    protocol: "phase1 5000 moves full book cheese-absent; deletion shuffle mulberry32(seed*31337+5000), first half of recorded reset 0; phase2 cheese at placement(seed), mouse continues from phase1 final room, cap 5000, choiceIndex global step",
    grid: { rows: R, cols: C, nodes: N }, phase1Steps: PHASE1_STEPS, capPhase2: CAP2, seeds: SEEDS,
    rows: rows, byArm: byArm, wallMs: Date.now() - t0
  };
  await fs.writeTextFile("src/evidence/stage1/cheese-ablation-pilot-v4.json", JSON.stringify(ledger, null, 1));
  return { byArm: byArm, wallMs: ledger.wallMs };
}
return await __ablation4_main();
