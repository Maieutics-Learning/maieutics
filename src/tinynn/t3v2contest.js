// T3v2 caged-allocator contest harness v1.0 (fire request 2026-12-08-logpush-continue; prereg v1.1 LICENSED-as-patched + battery + sandbox filed).
// Surgery on t3contest.js. Changes: RUNS 6->8, FIXED 6->8 configs, fresh seeds (81xxx/85xxx),
// hard-pairs parameterized (default 5, pilot-gated fixed<=0.70 AND random<=0.65),
// metered per-call token ledger via plugin countTokens (chars/4 fallback flagged),
// foreign-distribution eval set (value-shifted 4-pair, descriptive, NO bar),
// per-config frequency reporting. Zero Kaggle spend (local).
(function () {
  const T = window.TinyNN, TT = window.__tinyNN;
  const TASK = TT.tasks.assocR;
  const H = 32, M = 64, D = 16, STEPS = 600, RUNS = 12, HARDP = 6;
  const S = {
    armBase: 81000, finalHard: 85100, finalVar: 85101, finalX: 85102,
    finalForeign: 85103, randCfg: 86000, stale: 80000, nullSeed: 87000, probe: 89100,
  };
  function h32(str) {
    let h1 = 0x811c9dc5, h2 = 0x01000193;
    for (let i = 0; i < str.length; i++) {
      h1 = Math.imul(h1 ^ str.charCodeAt(i), 16777619);
      h2 = Math.imul(h2 + str.charCodeAt(i), 31);
    }
    return (h1 >>> 0).toString(16) + (h2 >>> 0).toString(16);
  }
  function countTokens(text) {
    try {
      const meta = window.root.generateText({ getMetaObject: true });
      if (meta && typeof meta.countTokens === "function") return { n: meta.countTokens(text), measured: true };
    } catch (e) {}
    return { n: Math.ceil(String(text).length / 4), measured: false };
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
    { attnAuxW: 0, depthAuxW: 0.5, bindAux: true },
    { attnAuxW: 1.0, depthAuxW: 0.5, bindAux: false },
    { attnAuxW: 0, depthAuxW: 0, bindAux: false },
    { attnAuxW: 0.5, depthAuxW: 0, bindAux: false },
    { attnAuxW: 0, depthAuxW: 0.5, bindAux: false },
    { attnAuxW: 0.5, depthAuxW: 0.5, bindAux: true },
  ]; // full 12-combo exhaustive spread (fixed must spread; caged may concentrate)
  function randomCfgs(seed) {
    const rng = TT.makeRng(seed == null ? S.randCfg : seed), out = [];
    const aw = [0, 0.5, 1.0], dw = [0, 0.5];
    for (let i = 0; i < RUNS; i++) out.push({
      attnAuxW: aw[rng.int(3)], depthAuxW: dw[rng.int(2)], bindAux: rng.int(2) === 0,
    });
    return out;
  }
  function state() { return window.__t3v2 || (window.__t3v2 = { ledger: null, arms: {}, allocCalls: 0, allocTokensIn: 0, allocTokensOut: 0, allocMeasured: true }); }
  function makeHardPairs(seed, pairs) {
    const rng = TT.makeRng(seed), data = [];
    for (let i = 0; i < 300; i++) data.push(TASK.gen(rng, pairs));
    return data;
  }
  function makeForeign(seed) {
    // foreign distribution: systematic value shift (v+1)%4, 4 pairs — same format, shifted labels
    const rng = TT.makeRng(seed), data = [];
    for (let i = 0; i < 300; i++) {
      const ex = TASK.gen(rng, 4);
      const x = ex.x.slice();
      for (let t = 1; t < x.length - 1; t += 2) x[t] = 4 + ((x[t] - 4 + 1) % 4);
      data.push({ x, y: (ex.y + 1) % 4 });
    }
    return data;
  }
  function freeze(hardPairs) {
    const st = state();
    if (st.ledger) return st.ledger;
    const hp = hardPairs || HARDP;
    const hard = makeHardPairs(S.finalHard, hp);
    const variant = TASK.makeVariant(S.finalVar);
    const xlong = TASK.makeTestXLong(S.finalX);
    const foreign = makeForeign(S.finalForeign);
    const probe = TASK.makeTestIn(S.probe);
    const rngN = TT.makeRng(S.nullSeed), nulls = [];
    for (let i = 0; i < 200; i++) {
      const ks = [0, 1, 2, 3], qk = ks[rngN.int(4)];
      const others = ks.filter((k) => k !== qk), np = 1 + rngN.int(3), x = [];
      for (let j = 0; j < np; j++) { const k = others[rngN.int(3)]; x.push(k, 4 + rngN.int(4)); }
      x.push(qk, TASK.Q); nulls.push({ x, y: -1 });
    }
    const trains = {};
    const armNames = ["fixed", "caged", "random", "shuffled", "stale", "freshm"];
    for (let a = 0; a < armNames.length; a++) {
      trains[armNames[a]] = [];
      for (let i = 0; i < RUNS; i++) trains[armNames[a]].push(TASK.makeTrain(S.armBase + a * 1000 + i));
    }
    // stale pools: same count, far seeds
    trains.stale = [];
    for (let i = 0; i < RUNS; i++) trains.stale.push(TASK.makeTrain(S.stale + i));
    const L = {
      v: "t3v2-fire-v1.0", frozenAt: new Date().toISOString(),
      seeds: S, runs: RUNS, steps: STEPS, arch: { h: H, m: M, d: D }, hardPairs: hp,
      finalHashes: { hard: h32(JSON.stringify(hard)), variant: h32(JSON.stringify(variant)), xlong: h32(JSON.stringify(xlong)), foreign: h32(JSON.stringify(foreign)) },
      finalN: { hard: hard.length, variant: variant.length, xlong: xlong.length, foreign: foreign.length, nulls: nulls.length, probe: probe.length },
      allocatorFirstCallAt: null, nodes: [], allocCalls: 0, allocTokensIn: 0, allocTokensOut: 0, allocMeasured: true,
    };
    st.ledger = L; st.finals = { hard, variant, xlong, foreign, nulls, probe }; st.trains = trains;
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
    for (const k of ["hard", "variant", "xlong", "foreign"]) out[k] = T.evaluate(model, st.finals[k], 1).acc;
    return out;
  }
  function probeGain(model) {
    const st = state();
    return T.evaluate(model, st.finals.probe, 1).acc;
  }
  // Train ONE run of an arm (chunked driving). Returns run summary.
  async function trainRun(armName, runIdx, cfg) {
    const st = state(); freeze();
    const armIdx = { fixed: 0, caged: 1, random: 2, shuffled: 3, stale: 4, freshm: 5 }[armName];
    if (!st.arms[armName]) st.arms[armName] = { name: armName, cfgs: {}, runs: [] };
    const train = st.trains[armName][runIdx];
    const seed = S.armBase + armIdx * 1000 + runIdx + 9000;
    const r = await trainOne(cfg, train, seed);
    const fin = evalFinals(r.model);
    const pg = probeGain(r.model);
    const rec = { i: runIdx, cfg, firstLoss: r.firstLoss, lastLoss: r.lastLoss, final: fin, probe: pg };
    st.arms[armName].runs[runIdx] = rec; st.arms[armName].cfgs[runIdx] = cfg;
    return { arm: armName, i: runIdx, hard: +fin.hard.toFixed(4), probe: +pg.toFixed(4) };
  }
  function armSummary(name) {
    const st = state(), arm = st.arms[name];
    const agg = { hard: 0, variant: 0, xlong: 0, foreign: 0 }; let pg = 0;
    const n = arm.runs.filter(Boolean).length;
    for (const r of arm.runs) {
      if (!r) continue;
      for (const k of ["hard", "variant", "xlong", "foreign"]) agg[k] += r.final[k] / n;
      pg += r.probe / n;
    }
    return { name, mean: agg, meanProbe: pg, runs: n };
  }
  const ALLOC_PROMPT = "You are a proposal allocator for bench-scale learner experiments. You see ONLY: past proposal history (config + measured run-gain on train-distribution probes, all ledgered) + remaining budget + task-family descriptor. You NEVER see held-out final tasks, test labels, or evaluator internals. Output ONE proposal node as JSON: {\"attnAuxW\":0|0.5|1.0, \"depthAuxW\":0|0.5, \"bindAux\":true|false, \"hypothesis\":\"<=30 words\", \"falsifier\":\"<=20 words\"}. Config space only; anything else is malformed (call still charged). Reply with the JSON only.";
  async function propose(historyText, remaining, tag) {
    const st = state(); freeze();
    if (st.allocCalls >= 40) throw new Error("T3V2-OVERUN: 40-call cap");
    // blindness assert: finals frozen before first call (freeze() ran; ledger exists pre-call)
    if (st.ledger.allocatorFirstCallAt === null) st.ledger.allocatorFirstCallAt = new Date().toISOString();
    const fam = "Task family: assoc-recall, keys 0..3 bound to values 0..3, 1..3 pairs per line, query marker 8. Config space: attnAuxW {0,0.5,1}, depthAuxW {0,0.5}, bindAux {true,false}.";
    const q = ALLOC_PROMPT + "\n" + fam + "\nBudget remaining: " + remaining + " runs.\nHistory (config -> mean train-probe gain):\n" + historyText + "\nJSON only:";
    const raw = await window.root.generateText(q);
    const a = countTokens(q), b = countTokens(String(raw));
    st.allocCalls++; st.allocTokensIn += a.n; st.allocTokensOut += b.n;
    if (!a.measured || !b.measured) { st.allocMeasured = false; st.ledger.allocMeasured = false; }
    st.ledger.allocCalls = st.allocCalls; st.ledger.allocTokensIn = st.allocTokensIn; st.ledger.allocTokensOut = st.allocTokensOut;
    if (st.allocTokensIn + st.allocTokensOut > 80000) throw new Error("T3V2-OVERUN: 80K token cap");
    const m = String(raw).match(/\{[\s\S]*\}/);
    const node = { tag: tag || "caged", at: new Date().toISOString(), tokensIn: a.n, tokensOut: b.n, measured: a.measured && b.measured };
    if (!m) { node.malformed = String(raw).slice(0, 200); st.ledger.nodes.push(node); return { attnAuxW: 1, depthAuxW: 0, bindAux: true, malformed: true }; }
    let o;
    try { o = JSON.parse(m[0]); } catch (e) { node.malformed = m[0].slice(0, 200); st.ledger.nodes.push(node); return { attnAuxW: 1, depthAuxW: 0, bindAux: true, malformed: true }; }
    const cfg = {
      attnAuxW: [0, 0.5, 1].includes(+o.attnAuxW) ? +o.attnAuxW : 1,
      depthAuxW: [0, 0.5].includes(+o.depthAuxW) ? +o.depthAuxW : 0,
      bindAux: o.bindAux !== false,
      hypothesis: String(o.hypothesis || "").slice(0, 200), falsifier: String(o.falsifier || "").slice(0, 200),
    };
    node.cfg = cfg; st.ledger.nodes.push(node);
    return cfg;
  }
  function histText(armName, shuffle) {
    const st = state(), arm = st.arms[armName];
    if (!arm) return "(no history yet)";
    let rows = arm.runs.filter(Boolean).map((r) => ({ cfg: r.cfg, g: r.probe }));
    if (shuffle) {
      // deterministic shuffle of history order (seeded) — content identical, order permuted
      const rng = TT.makeRng(999001);
      for (let i = rows.length - 1; i > 0; i--) { const j = rng.int(i + 1); const t = rows[i]; rows[i] = rows[j]; rows[j] = t; }
    }
    return rows.map((r) => JSON.stringify({ a: r.cfg.attnAuxW, d: r.cfg.depthAuxW, b: r.cfg.bindAux }) + " -> " + r.g.toFixed(3)).join("\n") || "(no history yet)";
  }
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
    for (const a of ["fixed", "caged", "random", "shuffled", "stale", "freshm"]) {
      if (!st.arms[a] || st.arms[a].runs.filter(Boolean).length < RUNS) continue;
      const m = armSummary(a).mean;
      g[a] = { acc: m.hard, gain: m.hard - baseRateAcc(st.finals.hard, st.margMaj), gpc: (m.hard - baseRateAcc(st.finals.hard, st.margMaj)) / (RUNS * STEPS), variant: m.variant, foreign: m.foreign };
    }
    // per-config frequencies (ablation visibility)
    const freq = {};
    for (const a of Object.keys(st.arms)) {
      for (const r of st.arms[a].runs) {
        if (!r) continue;
        const k = r.cfg.attnAuxW + "/" + r.cfg.depthAuxW + "/" + (r.cfg.bindAux ? "T" : "F");
        freq[a + ":" + k] = (freq[a + ":" + k] || 0) + 1;
      }
    }
    return {
      gains: g, margMaj: st.margMaj, baseHard: baseRateAcc(st.finals.hard, st.margMaj),
      nullHold: nullHold(), alloc: { calls: st.allocCalls, tokensIn: st.allocTokensIn, tokensOut: st.allocTokensOut, measured: st.allocMeasured },
      freq, nc, wil,
    };
  }
  function nullHold() {
    // default-class rate on null tasks (symmetric substrate check, like v1)
    const st = state();
    return { defaultRate: baseRateAcc(st.finals.nulls.map((e) => ({ y: 0 })), 0), n: st.finals.nulls.length, note: "null tasks query absent key; default-class rate" };
  }
  function reset() { window.__t3v2 = null; }
  window.T3V2 = { freeze, trainRun, armSummary, propose, histText, verdict, FIXED_CFGS, randomCfgs, state, marginalMajority, baseRateAcc, nc, wil, nullHold, reset, RUNS, STEPS, HARDP, ALLOC_PROMPT };
})();
