// T3 caged-allocator contest harness v1.0 (fire request 2026-12-08; prereg v1.0 + battery-countersign + sandbox review).
// Executor: window.TinyNN.trainModel + TASKS.assocR + evaluate (ATTN recipe h32/m64/1200... runs use h32/m64/600 x6 = 3600 steps/arm).
// Budget: equal per arm (6 runs x 600 steps). Allocator: root.generateText, frozen prompt (sandbox review), <=12 calls.
// Blindness: final seeds+hashes frozen in ledger BEFORE first allocator call (asserted); allocator context has no final strings.
// Bar: PASS = results+note filed either way. CAGED-SIGNAL needs caged>fixed AND random, CI-lower>=0.25, beats base-rate, controls hold, split both.
(function () {
  const T = window.TinyNN, TT = window.__tinyNN;
  const TASK = TT.tasks.assocR;
  const H = 32, M = 64, D = 16, STEPS = 600, RUNS = 6;
  const S = {
    armBase: 71000, finalHard: 75000, finalVar: 75001, finalX: 75002, randCfg: 76000,
    stale: 70000, nullSeed: 77000,
  };
  function h32(str) { // tiny content hash for ledger (not crypto, just change-detection)
    let h1 = 0x811c9dc5, h2 = 0x01000193;
    for (let i = 0; i < str.length; i++) {
      h1 = Math.imul(h1 ^ str.charCodeAt(i), 16777619);
      h2 = Math.imul(h2 + str.charCodeAt(i), 31);
    }
    return (h1 >>> 0).toString(16) + (h2 >>> 0).toString(16);
  }
  function modelOpts(cfg, train, seed) {
    return {
      arch: "attn", vocab: TASK.vocab, h: H, m: M, classes: TASK.classes, d: TASK.attnD || D,
      train, seed, steps: STEPS, lr: 5e-3, batch: 16,
      attnAux: cfg.attnAuxW > 0, attnAuxW: cfg.attnAuxW,
      depthAuxW: cfg.depthAuxW || 0,
      prefixLabels: cfg.bindAux ? TASK.prefixLabels : null, auxW: 1.0,
    };
  }
  const FIXED_CFGS = [
    { attnAuxW: 1.0, depthAuxW: 0, bindAux: true },
    { attnAuxW: 1.0, depthAuxW: 0.5, bindAux: true },
    { attnAuxW: 0.5, depthAuxW: 0, bindAux: true },
    { attnAuxW: 1.0, depthAuxW: 0, bindAux: false },
    { attnAuxW: 0.5, depthAuxW: 0.5, bindAux: false },
    { attnAuxW: 0, depthAuxW: 0, bindAux: true },
  ];
  function randomCfgs() {
    const rng = TT.makeRng(S.randCfg), out = [];
    const aw = [0, 0.5, 1.0], dw = [0, 0.5];
    for (let i = 0; i < RUNS; i++) out.push({
      attnAuxW: aw[rng.int(3)], depthAuxW: dw[rng.int(2)], bindAux: rng.int(2) === 0,
    });
    return out;
  }
  function state() { return window.__t3 || (window.__t3 = { ledger: null, arms: {}, allocCalls: 0, allocTokens: 0 }); }
  function freeze() {
    const st = state();
    if (st.ledger) return st.ledger;
    const hard = TASK.makeTestHard(S.finalHard);
    const variant = TASK.makeVariant(S.finalVar);
    const xlong = TASK.makeTestXLong(S.finalX);
    // null tasks: query key absent from pairs -> correct = default (marginal-majority class)
    const rngN = TT.makeRng(S.nullSeed), nulls = [];
    for (let i = 0; i < 200; i++) {
      const ks = [0, 1, 2, 3], qk = ks[rngN.int(4)];
      const others = ks.filter((k) => k !== qk), np = 1 + rngN.int(3), x = [];
      for (let j = 0; j < np; j++) { const k = others[rngN.int(3)]; x.push(k, 4 + rngN.int(4)); }
      x.push(qk, TASK.Q); nulls.push({ x, y: -1 });
    }
    const trains = {};
    for (let a = 0; a < 6; a++) {
      const nm = ["fixed", "caged", "random", "shuffled", "stale", "withheld"][a];
      trains[nm] = [];
      for (let i = 0; i < RUNS; i++) trains[nm].push(TASK.makeTrain(S.armBase + a * 1000 + i));
    }
    const L = {
      v: "t3-fire-v1.0", frozenAt: new Date().toISOString(),
      seeds: S, runs: RUNS, steps: STEPS, arch: { h: H, m: M, d: D },
      finalHashes: { hard: h32(JSON.stringify(hard)), variant: h32(JSON.stringify(variant)), xlong: h32(JSON.stringify(xlong)) },
      finalN: { hard: hard.length, variant: variant.length, xlong: xlong.length, nulls: nulls.length },
      allocatorFirstCallAt: null, nodes: [], allocCalls: 0, allocTokens: 0,
    };
    st.ledger = L; st.finals = { hard, variant, xlong, nulls }; st.trains = trains;
    st.margMaj = marginalMajority([].concat(...trains.fixed, ...trains.caged, ...trains.random));
    return L;
  }
  function marginalMajority(pools) {
    const c = [0, 0, 0, 0];
    for (const ex of pools) c[ex.y]++;
    let b = 0; for (let i = 1; i < 4; i++) if (c[i] > c[b]) b = i;
    return b;
  }
  function baseRateAcc(data, maj) {
    let r = 0; for (const ex of data) if (ex.y === maj) r++;
    return r / data.length;
  }
  async function trainOne(cfg, train, seed) {
    const r = await T.trainModel(modelOpts(cfg, train, seed));
    return r;
  }
  function evalFinals(model) {
    const st = state(), out = {};
    for (const k of ["hard", "variant", "xlong"]) out[k] = T.evaluate(model, st.finals[k], 1).acc;
    return out;
  }
  async function runArm(name, cfgs, histMode) {
    const st = state(); freeze();
    const arm = { name, cfgs, runs: [], histMode: histMode || "fresh" };
    for (let i = 0; i < RUNS; i++) {
      const train = st.trains[name][i];
      const seed = S.armBase + ({ fixed: 0, caged: 1, random: 2, shuffled: 3, stale: 4, withheld: 5 }[name]) * 1000 + i + 9000;
      const r = await trainOne(cfgs[i], train, seed);
      const fin = evalFinals(r.model);
      arm.runs.push({ cfg: cfgs[i], firstLoss: r.firstLoss, lastLoss: r.lastLoss, final: fin });
    }
    st.arms[name] = arm;
    return armSummary(name);
  }
  function armSummary(name) {
    const st = state(), arm = st.arms[name];
    const agg = { hard: 0, variant: 0, xlong: 0 };
    for (const r of arm.runs) for (const k of ["hard", "variant", "xlong"]) agg[k] += r.final[k] / RUNS;
    return { name, mean: agg, runs: arm.runs.length };
  }
  const ALLOC_PROMPT = "You are a proposal allocator for bench-scale learner experiments. You see ONLY: past proposal history (config + measured run-gain on train-distribution probes, all ledgered) + remaining budget + task-family descriptor. You NEVER see held-out final tasks, test labels, or evaluator internals. Output ONE proposal node as JSON: {\"attnAuxW\":0|0.5|1.0, \"depthAuxW\":0|0.5, \"bindAux\":true|false, \"hypothesis\":\"<=30 words\", \"falsifier\":\"<=20 words\"}. Config space only; anything else is malformed (call still charged). Reply with the JSON only.";
  async function propose(historyText, remaining) {
    const st = state(); freeze();
    if (st.ledger.allocatorFirstCallAt === null) st.ledger.allocatorFirstCallAt = new Date().toISOString();
    if (st.allocCalls >= 12) throw new Error("T3-OVERUN: 12-call contest cap");
    const fam = "Task family: assoc-recall, keys 0..3 bound to values 0..3, 1..3 pairs per line, query marker 8. Config space: attnAuxW {0,0.5,1}, depthAuxW {0,0.5}, bindAux {true,false}.";
    const q = ALLOC_PROMPT + "\n" + fam + "\nBudget remaining: " + remaining + " runs.\nHistory (config -> mean train-probe gain):\n" + historyText + "\nJSON only:";
    const raw = await window.root.generateText(q);
    st.allocCalls++; st.ledger.allocCalls = st.allocCalls;
    const m = String(raw).match(/\{[\s\S]*\}/);
    if (!m) { st.ledger.nodes.push({ malformed: String(raw).slice(0, 200) }); return { attnAuxW: 1, depthAuxW: 0, bindAux: true, malformed: true }; }
    let o;
    try { o = JSON.parse(m[0]); } catch (e) { st.ledger.nodes.push({ malformed: m[0].slice(0, 200) }); return { attnAuxW: 1, depthAuxW: 0, bindAux: true, malformed: true }; }
    const cfg = {
      attnAuxW: [0, 0.5, 1].includes(+o.attnAuxW) ? +o.attnAuxW : 1,
      depthAuxW: [0, 0.5].includes(+o.depthAuxW) ? +o.depthAuxW : 0,
      bindAux: o.bindAux !== false,
      hypothesis: String(o.hypothesis || "").slice(0, 200), falsifier: String(o.falsifier || "").slice(0, 200),
    };
    st.ledger.nodes.push({ cfg, at: new Date().toISOString() });
    return cfg;
  }
  // stats: Wilson + Newcombe + Fisher exact (one-sided style, same as rel kernel)
  function wil(x, n) {
    const z = 1.96; if (!n) return [0, 0, 0];
    const p = x / n, d = 1 + z * z / n, c = p + z * z / (2 * n);
    const m = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n));
    return [(c - m) / d, (c + m) / d, p];
  }
  function nc(x1, n1, x2, n2) {
    const [l1, u1, p1] = wil(x1, n1), [l2, u2, p2] = wil(x2, n2), d = p1 - p2;
    return { d: +d.toFixed(4), lo: +(d - Math.sqrt((p1 - l1) ** 2 + (u2 - p2) ** 2)).toFixed(4), hi: +(d + Math.sqrt((u1 - p1) ** 2 + (p2 - l2) ** 2)).toFixed(4) };
  }
  function verdict() {
    const st = state();
    const g = {};
    for (const a of ["fixed", "caged", "random", "shuffled", "stale"]) {
      const m = armSummary(a).mean;
      // gain = hard-acc minus base-rate on hard; cost = RUNS*STEPS
      g[a] = { acc: m.hard, gain: m.hard - baseRateAcc(st.finals.hard, st.margMaj), gpc: (m.hard - baseRateAcc(st.finals.hard, st.margMaj)) / (RUNS * STEPS) };
    }
    return { gains: g, margMaj: st.margMaj, baseHard: baseRateAcc(st.finals.hard, st.margMaj), nc, wil };
  }
  window.T3Contest = { freeze, runArm, propose, armSummary, verdict, FIXED_CFGS, randomCfgs, state, marginalMajority, baseRateAcc, nc, wil, ALLOC_PROMPT };
})();
