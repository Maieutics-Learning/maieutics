// Stage 0 driver v1 (FROZEN at fire 2026-12-13 — do not edit after fire).
// Bound to: stage0-mini-prereg-v1.md. Env + hyperparams frozen below.
// Env: 2-state MDP, deterministic. s0: a0->(s0,r0); a1->(s1,r1). s1: a0->(s0,r1); a1->(s1,r0).
// Learner: tabular Q, Q(s,a)+= lr*(r + gamma*maxQ(s') - Q(s,a)), eps-greedy, Q init 0.
// lr=0.1 gamma=0.9 eps=0.2 steps=1000 seeds=7..26. Stat per seed: L1(softmax(Q_T)-uniform).
// Arms: td (learns), shuf (actions uniform-random, same env), zerolr (lr=0 instrument check).
// Runs inside execute_js (fs in scope). Writes stage0-wave1.json. Returns summary.
async function __stage0_main() {
  var LR = 0.1, GAMMA = 0.9, EPS = 0.2, STEPS = 1000;
  var SEEDS = []; for (var s = 7; s <= 26; s++) SEEDS.push(s);
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function step(s, a) { // frozen env matrix
    if (s === 0) return a === 0 ? { ns: 0, r: 0 } : { ns: 1, r: 1 };
    return a === 0 ? { ns: 0, r: 1 } : { ns: 1, r: 0 };
  }
  function softmax(q) {
    var e0 = Math.exp(q[0]), e1 = Math.exp(q[1]), z = e0 + e1;
    return [e0 / z, e1 / z];
  }
  function runSeed(seed, arm) {
    var rng = mulberry32(arm === 2 ? seed * 7919 + 13 : seed * 131 + 7);
    var lr = arm === 3 ? 0 : LR;
    var Q = [[0, 0], [0, 0]];
    var st = 0, trace = arm === 1 && seed === 7 ? [] : null;
    for (var t = 0; t < STEPS; t++) {
      var a;
      if (arm === 2) a = rng() < 0.5 ? 0 : 1;
      else a = rng() < EPS ? (rng() < 0.5 ? 0 : 1) : (Q[st][1] > Q[st][0] ? 1 : (Q[st][0] > Q[st][1] ? 0 : (rng() < 0.5 ? 0 : 1)));
      var o = step(st, a);
      var best = Math.max(Q[o.ns][0], Q[o.ns][1]);
      var old = Q[st][a];
      Q[st][a] = old + lr * (o.r + GAMMA * best - old);
      if (trace) trace.push([st, a, o.r, +Q[0][0].toFixed(6), +Q[0][1].toFixed(6), +Q[1][0].toFixed(6), +Q[1][1].toFixed(6)]);
      st = o.ns;
    }
    var stat = 0, margin = 0;
    for (var k = 0; k < 2; k++) {
      var p = softmax(Q[k]);
      stat += Math.abs(p[0] - 0.5) + Math.abs(p[1] - 0.5);
    }
    margin = (Q[0][1] - Q[0][0]) + (Q[1][0] - Q[1][1]);
    return { seed: seed, stat: +stat.toFixed(6), margin: +margin.toFixed(6),
      q: [Q[0][0], Q[0][1], Q[1][0], Q[1][1]].map(function (x) { return +x.toFixed(6); }),
      trace: trace };
  }
  function djb2(str) {
    var h = 5381;
    for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
    return ("0000000" + h.toString(16)).slice(-8);
  }
  var t0 = Date.now();
  var rows = [];
  for (var i = 0; i < SEEDS.length; i++) {
    for (var arm = 1; arm <= 3; arm++) {
      var r = runSeed(SEEDS[i], arm);
      rows.push({ seed: r.seed, arm: arm === 1 ? "td" : arm === 2 ? "shuf" : "zerolr",
        stat: r.stat, margin: r.margin, q: r.q, trace: r.trace });
    }
  }
  // Determinism: rerun seed-7 td in full, compare trace hash.
  var r7a = runSeed(7, 1), r7b = runSeed(7, 1);
  var h7a = djb2(JSON.stringify(r7a.trace)), h7b = djb2(JSON.stringify(r7b.trace));
  // Strip traces except seed-7 td for the ledger (size discipline); keep hashes of all.
  var ledgerRows = rows.map(function (r) {
    return { seed: r.seed, arm: r.arm, stat: r.stat, margin: r.margin, q: r.q,
      traceHash: r.trace ? djb2(JSON.stringify(r.trace)) : null };
  });
  var td = ledgerRows.filter(function (r) { return r.arm === "td"; }).map(function (r) { return r.stat; });
  var sh = ledgerRows.filter(function (r) { return r.arm === "shuf"; }).map(function (r) { return r.stat; });
  var zl = ledgerRows.filter(function (r) { return r.arm === "zerolr"; }).map(function (r) { return r.stat; });
  function mean(a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; }
  function sd(a, m) {
    m = m === undefined ? mean(a) : m;
    return Math.sqrt(a.reduce(function (x, y) { return x + (y - m) * (y - m); }, 0) / (a.length - 1));
  }
  // One-sided permutation test: TD mean > shuf mean. 10000 permutations.
  var obs = mean(td) - mean(sh);
  var pool = td.concat(sh), n1 = td.length, ge = 0, PRNG = mulberry32(20261313), P = 10000;
  for (var p = 0; p < P; p++) {
    var idx = pool.slice();
    for (var k = idx.length - 1; k > 0; k--) { var j = Math.floor(PRNG() * (k + 1)); var tmp = idx[k]; idx[k] = idx[j]; idx[j] = tmp; }
    var d = mean(idx.slice(0, n1)) - mean(idx.slice(n1));
    if (d >= obs) ge++;
  }
  var pval = (ge + 1) / (P + 1);
  var mSh = mean(sh), sSh = sd(sh, mSh), nSh = sh.length;
  var ciLo = mSh - 1.96 * sSh / Math.sqrt(nSh), ciHi = mSh + 1.96 * sSh / Math.sqrt(nSh);
  var zlFlat = zl.every(function (x) { return x === 0; });
  var ledger = {
    driver: "stage0-driver-v1", frozen: "2026-12-13",
    env: "det2state: s0{a0->s0/r0,a1->s1/r1} s1{a0->s0/r1,a1->s1/r0}",
    hyper: { lr: LR, gamma: GAMMA, eps: EPS, steps: STEPS, seeds: SEEDS },
    wallMs: Date.now() - t0,
    rows: ledgerRows,
    seed7trace: rows.filter(function (r) { return r.seed === 7 && r.arm === "td"; })[0].trace,
    rerun: { hashA: h7a, hashB: h7b, identical: h7a === h7b },
    summary: {
      tdMean: +mean(td).toFixed(6), shufMean: +mSh.toFixed(6),
      permP: +pval.toFixed(6), shufCI: [+ciLo.toFixed(6), +ciHi.toFixed(6)],
      zeroLRflat: zlFlat
    },
    bars: {
      b1_td_vs_shuf_p_lt_01: pval < 0.01,
      b2_shuf_ci_covers_0: ciLo <= 0 && 0 <= ciHi,
      b3_zerolr_exact_0: zlFlat,
      b4_seed7_bit_identical: h7a === h7b
    }
  };
  await fs.writeTextFile("src/evidence/stage0/stage0-wave1.json", JSON.stringify(ledger, null, 1));
  return { bars: ledger.bars, summary: ledger.summary, rerun: ledger.rerun, rows: ledgerRows.length };
}
return await __stage0_main();
