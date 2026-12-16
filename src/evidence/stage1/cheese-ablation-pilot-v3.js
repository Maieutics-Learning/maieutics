// Cheese ablation pilot v3 — RANDOM + TARGETED half-book deletion
// (EXPLORATORY reconstruction v2, owner-ordered 2026-12-16; NOT gated).
// Owner fragments: "deleting half the book was the point. Both randomly and
// targeted deletion, like any memory of rooms within 2 of the cheeses, or
// put 1 cheese down and deleting the memory of a large ring of rooms around
// it, so it is on its own isolated island."
// Same cheese task (900 grid, cap 5000, seeds 301-320 paired placements).
// Book = visited-count map; deletion = counts never stored (reads 0) for
// excluded rooms (static variants) or reset (purge variant).
// Arms (both mice where applicable):
//   nav, euclid            full book (euclid salt4 frontier tie-break, as v2)
//   navRandStatic          RANDOM static half: per-seed seeded shuffle of
//   euclidRandStatic       room ids, book holds first 450 only
//   navTarget2             TARGETED static: rooms with Chebyshev dist <=2 of
//   euclidTarget2          ANY cheese never stored in book
//   navIsland              ISLAND static: rooms with Chebyshev dist 4..8 of
//   euclidIsland           cheese[0] never stored (forgotten ring; cheese
//                          interior dist<=3 and exterior book intact)
//   navPurge               RANDOM periodic: every 250 steps seeded-shuffled
//   euclidPurge            half of recorded rooms reset to 0 (as v2 navPurge)
// Extra descriptive metrics per row: distinctVisited (physical, book-blind),
// revisits, stallMax (longest gap between cheese collections, incl. tail).
// Writes cheese-ablation-pilot-v3.json.
async function __ablation3_main() {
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
  function cheb(a, b) {
    var dr = Math.abs(RR[a] - RR[b]), dc = Math.abs(CC[a] - CC[b]);
    return dr > dc ? dr : dc;
  }
  function bookSetFor(mode, seed, cheeses) {
    // returns null (full book) or a boolean array stored[room]
    if (mode === "full" || mode === "purge") return null;
    var stored = new Array(N).fill(true);
    if (mode === "randStatic") {
      var ids = []; for (var i = 0; i < N; i++) ids.push(i);
      var rng = mulberry32(seed * 5557 + 71);
      for (var k = N - 1; k > 0; k--) { var j = Math.floor(rng() * (k + 1)); var t = ids[k]; ids[k] = ids[j]; ids[j] = t; }
      stored = new Array(N).fill(false);
      for (var q = 0; q < 450; q++) stored[ids[q]] = true;
    } else if (mode === "target2") {
      for (var u = 0; u < N; u++) {
        for (var ci = 0; ci < cheeses.length; ci++) if (cheb(u, cheeses[ci]) <= 2) { stored[u] = false; break; }
      }
    } else if (mode === "island") {
      var centre = cheeses[0];
      for (var u2 = 0; u2 < N; u2++) { var d = cheb(u2, centre); if (d >= 4 && d <= 8) stored[u2] = false; }
    }
    return stored;
  }
  function runMouse(seed, cfg, start, cheeses) {
    var stored = bookSetFor(cfg.mode, seed, cheeses);
    function canStore(id) { return !stored || stored[id]; }
    var isCheese = {}; cheeses.forEach(function (x) { isCheese[x] = 1; });
    var got = {}, gotCount = 0, gotSteps = [];
    var counts = new Array(N).fill(0), disc = new Array(N).fill(-1), dc = 0;
    var physSeen = {}, distinctVisited = 1; physSeen[start] = 1;
    if (canStore(start)) counts[start]++;
    function discover(node) {
      if (disc[node] < 0) disc[node] = dc++;
      var nb = ADJ[node];
      for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
    }
    discover(start);
    function distToNearestUnvisited(cand) {
      var cr = RR[cand], cc = CC[cand], best = Infinity;
      for (var u = 0; u < N; u++) {
        if (counts[u] !== 0) continue;
        var dr = RR[u] - cr, dcol = CC[u] - cc;
        var d = dr * dr + dcol * dcol;
        if (d < best) { best = d; if (best === 0) break; }
      }
      return best;
    }
    var cur = start, stepsToAll = null, stepsExecuted = 0;
    for (var step = 1; step <= CAP; step++) {
      stepsExecuted = step;
      var moveIdx = step - 1;
      var nbrs = ADJ[cur];
      var mn = Infinity;
      for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
      var tied = nbrs.filter(function (x) { return counts[x] === mn; });
      tied.sort(function (a, b) { return disc[a] - disc[b]; });
      var next;
      if (cfg.euclid && tied.length > 1) {
        var dmap = {}, bestD = Infinity;
        tied.forEach(function (x) { dmap[x] = distToNearestUnvisited(x); if (dmap[x] < bestD) bestD = dmap[x]; });
        var front = tied.filter(function (x) { return dmap[x] === bestD; });
        next = front[choiceIndex(seed, moveIdx, cfg.salt, front.length)];
      } else {
        next = tied[choiceIndex(seed, moveIdx, cfg.salt, tied.length)];
      }
      if (canStore(next)) counts[next]++;
      if (!physSeen[next]) { physSeen[next] = 1; distinctVisited++; }
      if (isCheese[next] && !got[next]) { got[next] = 1; gotCount++; gotSteps.push(step); }
      cur = next; discover(cur);
      if (cfg.mode === "purge" && step % PURGE_EVERY === 0 && step < CAP) {
        var recorded = [];
        for (var u3 = 0; u3 < N; u3++) if (counts[u3] > 0) recorded.push(u3);
        var prng = mulberry32(seed * 1009 + step);
        for (var k2 = recorded.length - 1; k2 > 0; k2--) { var j2 = Math.floor(prng() * (k2 + 1)); var t2 = recorded[k2]; recorded[k2] = recorded[j2]; recorded[j2] = t2; }
        var nhalf = Math.floor(recorded.length / 2);
        for (var q2 = 0; q2 < nhalf; q2++) counts[recorded[q2]] = 0;
      }
      if (gotCount === NCHEESE) { stepsToAll = step; break; }
    }
    var stallMax = 0, prevGot = 0;
    gotSteps.forEach(function (gs) { if (gs - prevGot > stallMax) stallMax = gs - prevGot; prevGot = gs; });
    if (stepsExecuted - prevGot > stallMax) stallMax = stepsExecuted - prevGot;
    return { collected: gotCount, allCollected: stepsToAll !== null, stepsToAll: stepsToAll,
      distinctVisited: distinctVisited, revisits: stepsExecuted - (distinctVisited - 1), stallMax: stallMax };
  }
  var ARMS = [
    { name: "nav", salt: 1, euclid: false, mode: "full" },
    { name: "euclid", salt: 4, euclid: true, mode: "full" },
    { name: "navRandStatic", salt: 1, euclid: false, mode: "randStatic" },
    { name: "euclidRandStatic", salt: 4, euclid: true, mode: "randStatic" },
    { name: "navTarget2", salt: 1, euclid: false, mode: "target2" },
    { name: "euclidTarget2", salt: 4, euclid: true, mode: "target2" },
    { name: "navIsland", salt: 1, euclid: false, mode: "island" },
    { name: "euclidIsland", salt: 4, euclid: true, mode: "island" },
    { name: "navPurge", salt: 1, euclid: false, mode: "purge" },
    { name: "euclidPurge", salt: 4, euclid: true, mode: "purge" }
  ];
  var t0 = Date.now();
  var rows = [];
  SEEDS.forEach(function (sd) {
    var pl = placement(sd);
    ARMS.forEach(function (cfg) {
      var r = runMouse(sd, cfg, pl.start, pl.cheeses);
      rows.push({ seed: sd, arm: cfg.name, mode: cfg.mode, start: pl.start, cheeses: pl.cheeses,
        collected: r.collected, allCollected: r.allCollected, stepsToAll: r.stepsToAll,
        distinctVisited: r.distinctVisited, revisits: r.revisits, stallMax: r.stallMax });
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
      medianStallMax: median(rs.map(function (r) { return r.stallMax; })),
      meanRevisits: +mean(rs.map(function (r) { return r.revisits; })).toFixed(1),
      pairedVsNavFull: cfg.name === "nav" ? null : pairedVs("nav", cfg.name) };
  });
  var ledger = {
    pilot: "cheese-ablation-pilot-v3 EXPLORATORY reconstruction-2 (random+targeted half-book; owner fragments 2026-12-16; not gated)",
    grid: { rows: R, cols: C, nodes: N }, nCheese: NCHEESE, capSteps: CAP, seeds: SEEDS,
    deletionRules: {
      randStatic: "per-seed seeded shuffle (mulberry32(seed*5557+71)), book stores first 450 rooms only",
      target2: "rooms with Chebyshev distance <=2 of ANY cheese never stored",
      island: "cheese[0] island: rooms Chebyshev 4..8 of cheese[0] never stored (ring); interior <=3 + exterior stored",
      purge: "every 250 steps reset seeded-shuffled half of recorded rooms (as v2)" },
    rows: rows, byArm: byArm, wallMs: Date.now() - t0
  };
  await fs.writeTextFile("src/evidence/stage1/cheese-ablation-pilot-v3.json", JSON.stringify(ledger, null, 1));
  return { byArm: byArm, wallMs: ledger.wallMs };
}
return await __ablation3_main();
