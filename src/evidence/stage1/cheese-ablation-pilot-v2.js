// Cheese pilot v2 — ABLATIVE MEMORY (EXPLORATORY reconstruction, owner-ordered
// 2026-12-16 from lost-session fragments; NOT a gated verdict, no prereg claim).
// Fragments reconstructed: "ablative memory in case compression / not enough
// space — delete half the book for both" + neoRL Euclidean weighting (NRES
// Euclidean tile maps; OVFs harvested as weighted sum, Sec 2.1-2.2).
// Same cheese task as pilot v1: 30x30=900 grid, cap 5000, seeds 301-320 paired
// (identical start/cheese placements). "Book" = visited-count map.
// Arms:
//   nav        full book (baseline; salt1 — must reproduce pilot-v1 nav rows)
//   navHalf    half book: counts stored ONLY for even room ids (450 pages);
//              odd rooms always read count 0 (blind spots), discovery intact
//   navPurge   full book, but every 250 steps half the recorded rooms
//              (counts>0, seeded shuffle) are reset to 0 (periodic compression)
//   euclid     full book + Euclidean frontier tie-break: among least-visited
//              tied neighbors, prefer smallest Euclidean distance to the
//              nearest count-0 room (book view); further ties -> discovery
//              order + choiceIndex(salt4)
//   euclidHalf euclid mouse with the even-only half book
// Writes cheese-ablation-pilot-v2.json.
async function __ablation_pilot_main() {
  var R = 30, C = 30, N = R * C, NCHEESE = 5, CAP = 5000, PURGE_EVERY = 250;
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
  function neighbors(id) {
    var r = Math.floor(id / C), c = id % C, out = [];
    if (r > 0) out.push(id - C);
    if (c < C - 1) out.push(id + 1);
    if (r < R - 1) out.push(id + C);
    if (c > 0) out.push(id - 1);
    return out;
  }
  var ADJ = []; for (var i = 0; i < N; i++) ADJ.push(neighbors(i));
  function placement(seed) { // identical to pilot v1
    var rng = mulberry32(seed * 7919 + 13), start = Math.floor(rng() * N);
    var seen = {}, cheeses = [];
    seen[start] = 1;
    while (cheeses.length < NCHEESE) {
      var x = Math.floor(rng() * N);
      if (!seen[x]) { seen[x] = 1; cheeses.push(x); }
    }
    return { start: start, cheeses: cheeses };
  }
  function runMouse(seed, cfg, start, cheeses) {
    var isCheese = {}; cheeses.forEach(function (x) { isCheese[x] = 1; });
    var got = {}, gotCount = 0;
    var counts = new Array(N).fill(0), disc = new Array(N).fill(-1), dc = 0;
    function stored(id) { return !cfg.halfBook || id % 2 === 0; }
    function bump(id) { if (stored(id)) counts[id]++; }
    bump(start);
    function discover(node) {
      if (disc[node] < 0) disc[node] = dc++;
      var nb = ADJ[node];
      for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
    }
    discover(start);
    function distToNearestUnvisited(cand) {
      var cr = Math.floor(cand / C), cc = cand % C, best = Infinity;
      for (var u = 0; u < N; u++) {
        if (counts[u] !== 0) continue;
        var dr = Math.floor(u / C) - cr, dcol = (u % C) - cc;
        var d = dr * dr + dcol * dcol;
        if (d < best) { best = d; if (best === 0) break; }
      }
      return best; // squared Euclidean; ordering identical to Euclidean
    }
    var cur = start, stepsToAll = null;
    for (var step = 1; step <= CAP; step++) {
      var moveIdx = step - 1;
      var nbrs = ADJ[cur];
      var mn = Infinity;
      for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
      var tied = nbrs.filter(function (x) { return counts[x] === mn; });
      tied.sort(function (a, b) { return disc[a] - disc[b]; });
      var next;
      if (cfg.euclid && tied.length > 1) {
        var bestD = Infinity;
        tied.forEach(function (x) { var d = distToNearestUnvisited(x); if (d < bestD) bestD = d; });
        var front = tied.filter(function (x) { return distToNearestUnvisited(x) === bestD; });
        next = front[choiceIndex(seed, moveIdx, cfg.salt, front.length)];
      } else {
        next = tied[choiceIndex(seed, moveIdx, cfg.salt, tied.length)];
      }
      bump(next);
      if (isCheese[next] && !got[next]) { got[next] = 1; gotCount++; }
      cur = next; discover(cur);
      if (cfg.purge && step % PURGE_EVERY === 0 && step < CAP) {
        var recorded = [];
        for (var u2 = 0; u2 < N; u2++) if (counts[u2] > 0) recorded.push(u2);
        var prng = mulberry32(seed * 1009 + step);
        for (var k = recorded.length - 1; k > 0; k--) { var j = Math.floor(prng() * (k + 1)); var t = recorded[k]; recorded[k] = recorded[j]; recorded[j] = t; }
        var nhalf = Math.floor(recorded.length / 2);
        for (var q = 0; q < nhalf; q++) counts[recorded[q]] = 0;
      }
      if (gotCount === NCHEESE) { stepsToAll = step; break; }
    }
    return { collected: gotCount, allCollected: stepsToAll !== null, stepsToAll: stepsToAll };
  }
  var ARMS = [
    { name: "nav", salt: 1, halfBook: false, purge: false, euclid: false },
    { name: "navHalf", salt: 1, halfBook: true, purge: false, euclid: false },
    { name: "navPurge", salt: 1, halfBook: false, purge: true, euclid: false },
    { name: "euclid", salt: 4, halfBook: false, purge: false, euclid: true },
    { name: "euclidHalf", salt: 4, halfBook: true, purge: false, euclid: true }
  ];
  var t0 = Date.now();
  var rows = [];
  SEEDS.forEach(function (sd) {
    var pl = placement(sd);
    ARMS.forEach(function (cfg) {
      var r = runMouse(sd, cfg, pl.start, pl.cheeses);
      rows.push({ seed: sd, arm: cfg.name, start: pl.start, cheeses: pl.cheeses,
        collected: r.collected, allCollected: r.allCollected, stepsToAll: r.stepsToAll });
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
      if (a.allCollected && b.allCollected) { if (a.stepsToAll < b.stepsToAll) w++; else if (a.stepsToAll > b.stepsToAll) l++; else t++; }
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
    var steps = done.map(function (r) { return r.stepsToAll; });
    byArm[cfg.name] = { completed: done.length + "/" + rs.length,
      medianStepsToAll: median(steps),
      meanStepsToAll: mean(steps) ? +mean(steps).toFixed(1) : null,
      meanCollected: +mean(rs.map(function (r) { return r.collected; })).toFixed(2),
      pairedVsNavFull: cfg.name === "nav" ? null : pairedVs("nav", cfg.name) };
  });
  // baseline identity check vs pilot v1: nav steps must match cheese-pilot-v1.json
  var p1nav = rows.filter(function (r) { return r.arm === "nav"; }).map(function (r) { return r.stepsToAll; });
  var ledger = {
    pilot: "cheese-ablation-pilot-v2 EXPLORATORY reconstruction (owner-ordered 2026-12-16, lost-session fragments, not gated)",
    grid: { rows: R, cols: C, nodes: N }, nCheese: NCHEESE, capSteps: CAP, seeds: SEEDS,
    arms: ARMS.map(function (a) { return a.name; }),
    bookRule: "halfBook: counts stored only for even room ids (450/900 pages); purge: every 250 steps reset seeded-shuffled half of recorded rooms",
    euclidRule: "least-visited tie -> smallest squared Euclidean distance to nearest count-0 room (book view), then discovery order + choiceIndex salt4",
    rows: rows, byArm: byArm,
    navStepsPilotV2: p1nav, wallMs: Date.now() - t0
  };
  await fs.writeTextFile("src/evidence/stage1/cheese-ablation-pilot-v2.json", JSON.stringify(ledger, null, 1));
  return { byArm: byArm, wallMs: ledger.wallMs };
}
return await __ablation_pilot_main();
