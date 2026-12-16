// Cheese pilot v1 (EXPLORATORY, owner-ordered 2026-12-16 — not a gated
// Stage-1 verdict, no prereg claim). Question: on a 900-room grid with 5
// cheeses, which mouse collects all cheeses in the fewest steps?
// Grid 30x30 (900), cap 5000 moves, seeds 301-320 paired (same start+cheese
// placement per seed for all arms). Arms: nav (least-visited map, Stage-1
// logic), nb (non-backtracking), rand (uniform). Mice do NOT know cheese
// locations. Oracle reference: exact shortest tour (BFS distances + 5! TSP).
// Writes cheese-pilot-v1.json.
async function __cheese_pilot_main() {
  var R = 30, C = 30, N = R * C, NCHEESE = 5, CAP = 5000;
  var SEEDS = []; for (var s = 301; s <= 320; s++) SEEDS.push(s);
  var SALT = { nav: 1, nb: 2, rand: 3 };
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
  function neighbors(id) { // fixed order N,E,S,W; in-bounds only
    var r = Math.floor(id / C), c = id % C, out = [];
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
  function bfsDist(from) {
    var dist = new Array(N).fill(-1), q = [from]; dist[from] = 0;
    for (var qi = 0; qi < q.length; qi++) {
      var cur = q[qi], nb = ADJ[cur];
      for (var k = 0; k < nb.length; k++) if (dist[nb[k]] < 0) { dist[nb[k]] = dist[cur] + 1; q.push(nb[k]); }
    }
    return dist;
  }
  function oracleTour(start, cheeses) {
    var pts = [start].concat(cheeses);
    var D = pts.map(function (p) { return bfsDist(p); });
    function d(a, b) { return D[a][pts[b]]; }
    var idx = [1, 2, 3, 4, 5], best = Infinity;
    (function permute(arr, l) {
      if (l === arr.length) {
        var tot = d(0, arr[0]);
        for (var i = 0; i + 1 < arr.length; i++) tot += d(arr[i], arr[i + 1]);
        if (tot < best) best = tot;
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
  function runMouse(seed, arm, start, cheeses) {
    var salt = SALT[arm];
    var isCheese = {}; cheeses.forEach(function (x) { isCheese[x] = 1; });
    var got = {}, gotCount = 0, gotAtStep = {};
    var counts = new Array(N).fill(0), disc = new Array(N).fill(-1), dc = 0;
    counts[start] = 1;
    function discover(node) {
      if (disc[node] < 0) disc[node] = dc++;
      var nb = ADJ[node];
      for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
    }
    discover(start);
    var cur = start, prev = -1, stepsToAll = null;
    for (var step = 1; step <= CAP; step++) {
      var nbrs = ADJ[cur], next;
      if (arm === "nav") {
        var mn = Infinity;
        for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
        var tied = nbrs.filter(function (x) { return counts[x] === mn; });
        tied.sort(function (a, b) { return disc[a] - disc[b]; });
        next = tied[choiceIndex(seed, step - 1, salt, tied.length)];
      } else if (arm === "nb") {
        var cands = prev < 0 ? nbrs.slice() : nbrs.filter(function (x) { return x !== prev; });
        if (!cands.length) cands = nbrs.slice();
        next = cands[choiceIndex(seed, step - 1, salt, cands.length)];
      } else {
        next = nbrs[choiceIndex(seed, step - 1, salt, nbrs.length)];
      }
      counts[next]++;
      if (isCheese[next] && !got[next]) { got[next] = 1; gotCount++; gotAtStep[next] = step; }
      prev = cur; cur = next; discover(cur);
      if (gotCount === NCHEESE) { stepsToAll = step; break; }
    }
    return { collected: gotCount, allCollected: stepsToAll !== null, stepsToAll: stepsToAll, gotAtStep: gotAtStep };
  }
  var t0 = Date.now();
  var rows = [], oracles = {};
  SEEDS.forEach(function (sd) {
    var pl = placement(sd);
    oracles[sd] = oracleTour(pl.start, pl.cheeses);
    ["nav", "nb", "rand"].forEach(function (arm) {
      var r = runMouse(sd, arm, pl.start, pl.cheeses);
      rows.push({ seed: sd, arm: arm, start: pl.start, cheeses: pl.cheeses,
        oracleSteps: oracles[sd], collected: r.collected, allCollected: r.allCollected,
        stepsToAll: r.stepsToAll, gotAtStep: r.gotAtStep });
    });
  });
  function median(a) {
    if (!a.length) return null;
    var s = a.slice().sort(function (x, y) { return x - y; }), m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  function mean(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; }
  function pairedWin(aArm, bArm) {
    var w = 0, l = 0, t = 0;
    SEEDS.forEach(function (sd) {
      var a = rows.filter(function (r) { return r.seed === sd && r.arm === aArm; })[0];
      var b = rows.filter(function (r) { return r.seed === sd && r.arm === bArm; })[0];
      if (a.allCollected && b.allCollected) { if (a.stepsToAll < b.stepsToAll) w++; else if (a.stepsToAll > b.stepsToAll) l++; else t++; }
      else if (a.allCollected && !b.allCollected) w++;
      else if (!a.allCollected && b.allCollected) l++;
      else t++;
    });
    return { wins: w, losses: l, ties: t };
  }
  var byArm = {};
  ["nav", "nb", "rand"].forEach(function (arm) {
    var rs = rows.filter(function (r) { return r.arm === arm; });
    var done = rs.filter(function (r) { return r.allCollected; });
    var steps = done.map(function (r) { return r.stepsToAll; });
    var ratios = done.map(function (r) { return r.stepsToAll / r.oracleSteps; });
    byArm[arm] = { completed: done.length + "/" + rs.length,
      medianStepsToAll: median(steps), meanStepsToAll: mean(steps) ? +mean(steps).toFixed(1) : null,
      minStepsToAll: steps.length ? Math.min.apply(null, steps) : null,
      maxStepsToAll: steps.length ? Math.max.apply(null, steps) : null,
      medianRatioVsOracle: median(ratios) ? +median(ratios).toFixed(3) : null,
      meanCollected: +mean(rs.map(function (r) { return r.collected; })).toFixed(2) };
  });
  var ledger = {
    pilot: "cheese-pilot-v1 EXPLORATORY (owner-ordered 2026-12-16, not a gated Stage-1 verdict)",
    grid: { rows: R, cols: C, nodes: N }, nCheese: NCHEESE, capSteps: CAP, seeds: SEEDS,
    arms: ["nav (least-visited map)", "nb (non-backtracking)", "rand (uniform)"],
    oracle: "exact shortest tour start->all cheeses (BFS distances, 5! permutations), full knowledge reference",
    rows: rows, byArm: byArm,
    paired: { navVsNb: pairedWin("nav", "nb"), navVsRand: pairedWin("nav", "rand"), nbVsRand: pairedWin("nb", "rand") },
    wallMs: Date.now() - t0
  };
  await fs.writeTextFile("src/evidence/stage1/cheese-pilot-v1.json", JSON.stringify(ledger, null, 1));
  return { byArm: byArm, paired: ledger.paired, wallMs: ledger.wallMs };
}
return await __cheese_pilot_main();
