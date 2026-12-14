// Stage 0 driver v3 (FROZEN at fire — do not edit after fire).
// Bound to: stage0-mini-prereg-v3.md (bars b1, sign-test b2, b3, b4).
// Env matrix + hyperparams + stream derivations copied verbatim from the prereg.
// Arms: td / rewshuf (two-pass reward-shuffle null) / randbeh (diagnostic, no bar) / zerolr.
// Runs inside execute_js (fs in scope). Writes stage0-wave3.json. Returns summary.
async function __stage0_v2_main() {
  var LR = 0.1, GAMMA = 0.9, EPS = 0.2, STEPS = 1000, PERM_SEED = 20261414;
  var SEEDS = []; for (var s = 7; s <= 26; s++) SEEDS.push(s);
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function step(s, a) { // frozen env matrix (verbatim v1/v2 prereg)
    if (s === 0) return a === 0 ? { ns: 0, r: 0 } : { ns: 1, r: 1 };
    return a === 0 ? { ns: 0, r: 1 } : { ns: 1, r: 0 };
  }
  function softmax(q) {
    var e0 = Math.exp(q[0]), e1 = Math.exp(q[1]), z = e0 + e1;
    return [e0 / z, e1 / z];
  }
  function select(Q, st, rng) {
    if (rng() < EPS) return rng() < 0.5 ? 0 : 1;
    if (Q[st][1] > Q[st][0]) return 1;
    if (Q[st][0] > Q[st][1]) return 0;
    return rng() < 0.5 ? 0 : 1;
  }
  function statsOf(Q) {
    var stat = 0;
    for (var k = 0; k < 2; k++) {
      var p = softmax(Q[k]);
      stat += Math.abs(p[0] - 0.5) + Math.abs(p[1] - 0.5);
    }
    return { stat: +stat.toFixed(6),
      margin: +((Q[0][1] - Q[0][0]) + (Q[1][0] - Q[1][1])).toFixed(6) };
  }
  function runTD(seed, lr, wantTrace) {
    var rng = mulberry32(seed * 131 + 7); // behavior stream (prereg derivation)
    var Q = [[0, 0], [0, 0]];
    var st = 0, trace = wantTrace ? [] : null;
    for (var t = 0; t < STEPS; t++) {
      var a = select(Q, st, rng);
      var o = step(st, a);
      Q[st][a] = Q[st][a] + lr * (o.r + GAMMA * Math.max(Q[o.ns][0], Q[o.ns][1]) - Q[st][a]);
      if (trace) trace.push([st, a, o.r, +Q[0][0].toFixed(6), +Q[0][1].toFixed(6), +Q[1][0].toFixed(6), +Q[1][1].toFixed(6)]);
      st = o.ns;
    }
    var m = statsOf(Q);
    return { stat: m.stat, margin: m.margin,
      q: [Q[0][0], Q[0][1], Q[1][0], Q[1][1]].map(function (x) { return +x.toFixed(6); }),
      trace: trace };
  }
  function runRandBeh(seed) { // diagnostic only (v1 control, no bar)
    var rng = mulberry32(seed * 7919 + 13);
    var Q = [[0, 0], [0, 0]];
    var st = 0;
    for (var t = 0; t < STEPS; t++) {
      var a = rng() < 0.5 ? 0 : 1;
      var o = step(st, a);
      Q[st][a] = Q[st][a] + LR * (o.r + GAMMA * Math.max(Q[o.ns][0], Q[o.ns][1]) - Q[st][a]);
      st = o.ns;
    }
    var m = statsOf(Q);
    return { stat: m.stat, margin: m.margin,
      q: [Q[0][0], Q[0][1], Q[1][0], Q[1][1]].map(function (x) { return +x.toFixed(6); }) };
  }
  function runRewShuf(seed, wantTrace) {
    // Pass 1: real TD trajectory with the arm's behavior stream (visitation = real run).
    var rngB = mulberry32(seed * 131 + 7);
    var Qb = [[0, 0], [0, 0]];
    var st = 0, traj = [];
    for (var t = 0; t < STEPS; t++) {
      var a = select(Qb, st, rngB);
      var o = step(st, a);
      Qb[st][a] = Qb[st][a] + LR * (o.r + GAMMA * Math.max(Qb[o.ns][0], Qb[o.ns][1]) - Qb[st][a]);
      traj.push([st, a, o.r, o.ns]);
      st = o.ns;
    }
    // Pass 2: Fisher-Yates permute rewards (dedicated permutation stream), replay updates.
    var rw = traj.map(function (e) { return e[2]; });
    var rngP = mulberry32(seed * 104729 + 11); // permutation stream (prereg derivation)
    for (var k = rw.length - 1; k > 0; k--) {
      var j = Math.floor(rngP() * (k + 1));
      var tmp = rw[k]; rw[k] = rw[j]; rw[j] = tmp;
    }
    var Q = [[0, 0], [0, 0]];
    var trace = wantTrace ? [] : null;
    for (var u = 0; u < traj.length; u++) {
      var s2 = traj[u][0], a2 = traj[u][1], ns2 = traj[u][3];
      Q[s2][a2] = Q[s2][a2] + LR * (rw[u] + GAMMA * Math.max(Q[ns2][0], Q[ns2][1]) - Q[s2][a2]);
      if (trace) trace.push([s2, a2, rw[u], +Q[0][0].toFixed(6), +Q[0][1].toFixed(6), +Q[1][0].toFixed(6), +Q[1][1].toFixed(6)]);
    }
    var m = statsOf(Q);
    return { stat: m.stat, margin: m.margin,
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
    var sd = SEEDS[i], want = sd === 7;
    var rTD = runTD(sd, LR, want);
    var rRS = runRewShuf(sd, false);
    var rRB = runRandBeh(sd);
    var rZR = runTD(sd, 0, false);
    rows.push({ seed: sd, arm: "td", stat: rTD.stat, margin: rTD.margin, q: rTD.q,
      traceHash: rTD.trace ? djb2(JSON.stringify(rTD.trace)) : djb2(JSON.stringify([rTD.stat, rTD.margin, rTD.q])),
      trace: rTD.trace });
    rows.push({ seed: sd, arm: "rewshuf", stat: rRS.stat, margin: rRS.margin, q: rRS.q,
      traceHash: djb2(JSON.stringify([rRS.stat, rRS.margin, rRS.q])) });
    rows.push({ seed: sd, arm: "randbeh", stat: rRB.stat, margin: rRB.margin, q: rRB.q,
      traceHash: djb2(JSON.stringify([rRB.stat, rRB.margin, rRB.q])) });
    rows.push({ seed: sd, arm: "zerolr", stat: rZR.stat, margin: rZR.margin, q: rZR.q,
      traceHash: djb2(JSON.stringify([rZR.stat, rZR.margin, rZR.q])) });
  }
  // Determinism: rerun seed-7 td (full trace) + seed-7 rewshuf, compare hashes.
  var r7a = runTD(7, LR, true), r7b = runTD(7, LR, true);
  var r7c = runRewShuf(7, false), r7d = runRewShuf(7, false);
  var h7a = djb2(JSON.stringify(r7a.trace)), h7b = djb2(JSON.stringify(r7b.trace));
  var h7c = djb2(JSON.stringify([r7c.stat, r7c.margin, r7c.q]));
  var h7d = djb2(JSON.stringify([r7d.stat, r7d.margin, r7d.q]));
  var td = rows.filter(function (r) { return r.arm === "td"; }).map(function (r) { return r.stat; });
  var rs = rows.filter(function (r) { return r.arm === "rewshuf"; }).map(function (r) { return r.stat; });
  var zl = rows.filter(function (r) { return r.arm === "zerolr"; }).map(function (r) { return r.stat; });
  function mean(a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; }
  var obs = mean(td) - mean(rs);
  var pool = td.concat(rs), n1 = td.length, ge = 0, PRNG = mulberry32(PERM_SEED), P = 10000;
  for (var p = 0; p < P; p++) {
    var idx = pool.slice();
    for (var k = idx.length - 1; k > 0; k--) { var j = Math.floor(PRNG() * (k + 1)); var tp = idx[k]; idx[k] = idx[j]; idx[j] = tp; }
    if (mean(idx.slice(0, n1)) - mean(idx.slice(n1)) >= obs) ge++;
  }
  var pval = (ge + 1) / (P + 1);
  var mTD = mean(td), mRS = mean(rs);
  var wins = 0; for (var w = 0; w < td.length; w++) if (td[w] > rs[w]) wins++;
  var zlFlat = zl.every(function (x) { return x === 0; });
  var ledgerRows = rows.map(function (r) {
    return { seed: r.seed, arm: r.arm, stat: r.stat, margin: r.margin, q: r.q, traceHash: r.traceHash };
  });
  var ledger = {
    driver: "stage0-driver-v3", frozen: "2026-12-14",
    env: "det2state: s0{a0->s0/r0,a1->s1/r1} s1{a0->s0/r1,a1->s1/r0}",
    hyper: { lr: LR, gamma: GAMMA, eps: EPS, steps: STEPS, seeds: SEEDS, permSeed: PERM_SEED },
    streams: { behavior: "mulberry32(seed*131+7)", permutation: "mulberry32(seed*104729+11)",
      randbeh: "mulberry32(seed*7919+13) [diagnostic]" },
    wallMs: Date.now() - t0,
    rows: ledgerRows,
    seed7trace: rows.filter(function (r) { return r.seed === 7 && r.arm === "td"; })[0].trace,
    rerun: { tdHashA: h7a, tdHashB: h7b, rsHashA: h7c, rsHashB: h7d,
      identical: h7a === h7b && h7c === h7d },
    summary: {
      tdMean: +mTD.toFixed(6), rewshufMean: +mRS.toFixed(6),
      separation: +(mRS / mTD).toFixed(6), wins: wins,
      permP: +pval.toFixed(6), zeroLRflat: zlFlat
    },
    bars: {
      b1_td_vs_rewshuf_p_lt_01: pval < 0.01,
      b2_signtest_gte_16_of_20: wins >= 16,
      b3_zerolr_exact_0: zlFlat,
      b4_seed7_bit_identical: h7a === h7b && h7c === h7d
    }
  };
  await fs.writeTextFile("src/evidence/stage0/stage0-wave3.json", JSON.stringify(ledger, null, 1));
  return { bars: ledger.bars, summary: ledger.summary, rerunIdentical: ledger.rerun.identical,
    rows: ledgerRows.length, wins: wins };
}
return await __stage0_v2_main();
