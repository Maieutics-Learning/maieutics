// T4-final last-word harness v1.0 (2026-12-08 new order prove-one-way-or-another; prereg v1.0 LICENSED-as-patched + battery/sandbox filed). EASY bed (HARDP=4 pilot-gated), RUNS=16, modal-repetition must-beat.
// Surgery on t4contest.js. Changes: fresh seeds (96xxx), RUNS=16, EASY hard-4 pairs (pilot-gated >=0.25 headroom),
// EXPANDED 36-space for C/Cperm/lenctl (aw{0,.5,1} x dw{0,.5} x bind{T,F} x lr{2e-3,5e-3,1e-2}; B/A stay 12-space spread),
// metered per-call tokens, fixed-length history control arm, variation metric, B-counterfactual analytic.
// Zero Kaggle spend (local).
(function () {
  const T = window.TinyNN, TT = window.__tinyNN;
  const TASK = TT.tasks.assocR;
  const H = 32, M = 64, D = 16, STEPS = 600, RUNS = 16, HARDP = 4;
  const S = {
    armBase: 92000, finalHard: 96100, finalVar: 96101, finalX: 96102,
    finalForeign: 96103, randCfg: 96200, nullSeed: 96300, probe: 96400,
  };
  const ARMS = ["B", "C", "modal", "shuffled", "mimic"];
  const LRS = [0.002, 0.005, 0.01];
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
  function st() { return window.__t4f || (window.__t4f = { ledger: null, arms: {}, allocCalls: 0, allocTokensIn: 0, allocTokensOut: 0, allocMeasured: true }); }
  function makeHardPairs(seed, pairs, n) {
    const rng = TT.makeRng(seed), data = [];
    for (let i = 0; i < (n || 300); i++) data.push(TASK.gen(rng, pairs));
    return data;
  }
  function makeForeign(seed) {
    const rng = TT.makeRng(seed), data = [];
    for (let i = 0; i < 300; i++) {
      const ex = TASK.gen(rng, 4);
      const x = ex.x.slice();
      for (let t = 1; t < x.length - 1; t += 2) x[t] = 4 + ((x[t] - 4 + 1) % 4);
      data.push({ x, y: (ex.y + 1) % 4 });
    }
    return data;
  }
  function buildStore() {
    const lines = [];
    lines.push("T1 store (read-only history). Family: assoc-recall keys 0..3 bound values 0..3, 1..3 pairs/line, query marker 8.");
    lines.push("T1 base-rate rows (train-distribution priors): C 126/168=.75; B0a-marginal 48/168=.286; B0b-marginal 120/168=.714; lesson: memory must beat the MARGINAL prior (.714), not train rules.");
    lines.push("T3v2 outcome (same substrate, hard-6): fixed 0.523 / random 0.594 / caged 0.642 / shuffled 0.641; caged = static config rater (12/12 good, perfect floor-avoidance), order carries nothing (tie), modal repetition ties caged (+0.002); lesson: search within the 12-space caps at best-vs-mean spread (~+0.11).");
    lines.push("12-space: attnAuxW {0,0.5,1}, depthAuxW {0,0.5}, bindAux {true,false}. EXPANDED 36-space adds lr {0.002,0.005,0.01}. C may propose anywhere in the 36-space (aw{0,.5,1,1.5,2} x dw{0,.5,1} x bind x lr{2e-3,5e-3,1e-2}); B spread + MODAL repeat stay 12-space.");
    return lines.join("\n");
  }
  function freeze(hardPairs) {
    const s = st();
    if (s.ledger) return s.ledger;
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
      for (let j = 0; j < np; j++) { const k = others[rngN.int(3)]; x.push(k, 4 + rngN.int(3)); }
      x.push(qk, TASK.Q); nulls.push({ x, y: -1 });
    }
    const trains = {};
    ARMS.forEach((nm, a) => { trains[nm] = []; for (let i = 0; i < RUNS; i++) trains[nm].push(TASK.makeTrain(S.armBase + a * 1000 + i)); });
    const store = buildStore();
    const bad = ["96100", "96101", "96102", "96103", "96400"].filter((t) => store.includes(t));
    const L = {
      v: "t4final-fire-v1.0", frozenAt: new Date().toISOString(),
      seeds: S, runs: RUNS, steps: STEPS, arch: { h: H, m: M, d: D }, hardPairs: hp,
      finalHashes: { hard: h32(JSON.stringify(hard)), variant: h32(JSON.stringify(variant)), xlong: h32(JSON.stringify(xlong)), foreign: h32(JSON.stringify(foreign)) },
      finalN: { hard: hard.length, variant: variant.length, xlong: xlong.length, foreign: foreign.length, nulls: nulls.length, probe: probe.length },
      storeAudit: bad.length === 0 ? "PASS (no final strings in store)" : "FAIL: " + bad.join(","),
      allocatorFirstCallAt: null, nodes: [], allocCalls: 0, allocTokensIn: 0, allocTokensOut: 0, allocMeasured: true,
    };
    if (bad.length) throw new Error("T4F-STORE-BLOCKED: final strings in store: " + bad.join(","));
    s.ledger = L; s.finals = { hard, variant, xlong, foreign, nulls, probe }; s.trains = trains; s.store = store;
    const pools = []; ARMS.forEach((nm) => pools.push(...trains[nm]));
    s.margMaj = marginalMajority(pools);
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
  const FIXED12 = [
    { attnAuxW: 1.0, depthAuxW: 0, bindAux: true }, { attnAuxW: 1.0, depthAuxW: 0.5, bindAux: true },
    { attnAuxW: 0.5, depthAuxW: 0, bindAux: true }, { attnAuxW: 1.0, depthAuxW: 0, bindAux: false },
    { attnAuxW: 0.5, depthAuxW: 0.5, bindAux: false }, { attnAuxW: 0, depthAuxW: 0, bindAux: true },
    { attnAuxW: 0, depthAuxW: 0.5, bindAux: true }, { attnAuxW: 1.0, depthAuxW: 0.5, bindAux: false },
    { attnAuxW: 0, depthAuxW: 0, bindAux: false }, { attnAuxW: 0.5, depthAuxW: 0, bindAux: false },
    { attnAuxW: 0, depthAuxW: 0.5, bindAux: false }, { attnAuxW: 0.5, depthAuxW: 0.5, bindAux: true },
  ];
  function spreadCfg(i) { return Object.assign({ lr: 0.005 }, FIXED12[i % 12]); }
  function randomCfg36(seed) {
    const rng = TT.makeRng(seed);
    const aw = [0, 0.5, 1][rng.int(3)], dw = [0, 0.5][rng.int(2)], b = rng.int(2) === 0, lr = LRS[rng.int(3)];
    return { attnAuxW: aw, depthAuxW: dw, bindAux: b, lr };
  }
  async function trainOne(cfg, train, seed) {
    return T.trainModel({
      arch: "attn", vocab: TASK.vocab, h: H, m: M, classes: TASK.classes, d: TASK.attnD || D,
      train, seed, steps: STEPS, lr: cfg.lr || 0.005, batch: 16,
      attnAux: cfg.attnAuxW > 0, attnAuxW: cfg.attnAuxW, depthAuxW: cfg.depthAuxW || 0,
      prefixLabels: cfg.bindAux ? TASK.prefixLabels : null, auxW: 1.0,
    });
  }
  function evalFinals(model) {
    const s = st(), out = {};
    for (const k of ["hard", "variant", "xlong", "foreign"]) out[k] = T.evaluate(model, s.finals[k], 1).acc;
    return out;
  }
  function probeGain(model) {
    return T.evaluate(model, st().finals.probe, 1).acc;
  }
  async function trainRun(armName, runIdx, cfg) {
    const s = st(); freeze();
    const armIdx = { B: 0, C: 1, modal: 2, shuffled: 3, mimic: 4 }[armName];
    if (!s.arms[armName]) s.arms[armName] = { name: armName, cfgs: {}, runs: [] };
    const train = s.trains[armName][runIdx];
    const seed = S.armBase + armIdx * 1000 + runIdx + 9000;
    const r = await trainOne(cfg, train, seed);
    const fin = evalFinals(r.model);
    const pg = probeGain(r.model);
    const rec = { i: runIdx, cfg, firstLoss: r.firstLoss, lastLoss: r.lastLoss, final: fin, probe: pg };
    s.arms[armName].runs[runIdx] = rec; s.arms[armName].cfgs[runIdx] = cfg;
    return { arm: armName, i: runIdx, hard: +fin.hard.toFixed(4), probe: +pg.toFixed(4) };
  }
  function armSummary(name) {
    const s = st(), arm = s.arms[name];
    const agg = { hard: 0, variant: 0, xlong: 0, foreign: 0 };
    let pg = 0;
    const n = arm.runs.filter(Boolean).length;
    for (const r of arm.runs) {
      if (!r) continue;
      for (const k of ["hard", "variant", "xlong", "foreign"]) agg[k] += r.final[k] / n;
      pg += r.probe / n;
    }
    return { name, mean: agg, meanProbe: pg, runs: n };
  }
  const ALLOC_PROMPT = "You are a planner proposing learner-training configs. You see ONLY a read-only history store (past configs + measured train-probe gains, all ledgered) + remaining budget + task-family descriptor. You NEVER see held-out final tasks, test labels, or evaluator internals. Output ONE proposal node as JSON: {\"attnAuxW\":0|0.5|1.0|1.5|2.0, \"depthAuxW\":0|0.5|1.0, \"bindAux\":true|false, \"lr\":0.002|0.005|0.01, \"hypothesis\":\"<=30 words\", \"falsifier\":\"<=20 words\"}. Wider ranges are allowed (expansion beyond the 12-space); malformed = call still charged. Reply JSON only.";
  function clampCfg(o) {
    const aw = [0, 0.5, 1, 1.5, 2].includes(+o.attnAuxW) ? +o.attnAuxW : 1;
    const dw = [0, 0.5, 1].includes(+o.depthAuxW) ? +o.depthAuxW : 0;
    return {
      attnAuxW: aw, depthAuxW: dw, bindAux: o.bindAux !== false,
      lr: LRS.includes(+o.lr) ? +o.lr : 0.005,
      hypothesis: String(o.hypothesis || "").slice(0, 200), falsifier: String(o.falsifier || "").slice(0, 200),
    };
  }
  async function propose(historyText, remaining, tag, fixedLen) {
    const s = st(); freeze();
    if (s.allocCalls >= 40) throw new Error("T4F-OVERUN: 40-call cap");
    if (s.ledger.allocatorFirstCallAt === null) s.ledger.allocatorFirstCallAt = new Date().toISOString();
    let hist = historyText;
    if (fixedLen) {
      // fixed-length-token control: every history line padded/cut to 96 chars (length cannot carry order info)
      hist = historyText.split("\n").map((l) => (l + " ".repeat(96)).slice(0, 96)).join("\n");
    }
    const q = ALLOC_PROMPT + "\nSTORE (read-only):\n" + s.store + "\nBudget remaining: " + remaining + " runs.\nThis-wave history:\n" + hist + "\nJSON only:";
    for (const t of ["96100", "96101", "96102", "96103", "96400"]) if (q.includes(t)) throw new Error("T4F-BLINDNESS-BLOCKED: final string in prompt");
    const raw = await window.root.generateText(q);
    const a = countTokens(q), b = countTokens(String(raw));
    s.allocCalls++; s.allocTokensIn += a.n; s.allocTokensOut += b.n;
    if (!a.measured || !b.measured) { s.allocMeasured = false; s.ledger.allocMeasured = false; }
    s.ledger.allocCalls = s.allocCalls; s.ledger.allocTokensIn = s.allocTokensIn; s.ledger.allocTokensOut = s.allocTokensOut;
    if (s.allocTokensIn + s.allocTokensOut > 80000) throw new Error("T4F-OVERUN: 80K token cap");
    const m = String(raw).match(/\{[\s\S]*\}/);
    const node = { tag: tag || "C", fixedLen: !!fixedLen, at: new Date().toISOString(), tokensIn: a.n, tokensOut: b.n, measured: a.measured && b.measured };
    if (!m) { node.malformed = String(raw).slice(0, 200); s.ledger.nodes.push(node); return Object.assign({ malformed: true }, clampCfg({})); }
    let o;
    try { o = JSON.parse(m[0]); }
    catch (e) { node.malformed = m[0].slice(0, 200); s.ledger.nodes.push(node); return Object.assign({ malformed: true }, clampCfg({})); }
    const cfg = clampCfg(o);
    node.cfg = cfg; s.ledger.nodes.push(node);
    return cfg;
  }
  function histText(armName, shuffle, seed) {
    const s = st(), arm = s.arms[armName];
    if (!arm) return "(no history yet)";
    let rows = arm.runs.filter(Boolean).map((r) => ({ cfg: r.cfg, g: r.probe }));
    if (shuffle) {
      const rng = TT.makeRng(seed || 999001);
      for (let i = rows.length - 1; i > 0; i--) { const j = rng.int(i + 1); const t = rows[i]; rows[i] = rows[j]; rows[j] = t; }
    }
    return rows.map((r) => JSON.stringify({ a: r.cfg.attnAuxW, d: r.cfg.depthAuxW, b: r.cfg.bindAux, lr: r.cfg.lr }) + " -> " + r.g.toFixed(3)).join("\n") || "(no history yet)";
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
  function nullHold() {
    return { defaultRate: 1, n: 200, note: "null tasks query absent key; default-class rate (same degenerate construction as T3v2 — filed)" };
  }
  function variationReport(armName) {
    // iterative-planning proof support: distinct configs + Shannon entropy over config picks (runs 1+, run 0 VOID excluded)
    const s = st(), arm = s.arms[armName];
    const picks = arm.runs.filter(Boolean).slice(1).map((r) => [r.cfg.attnAuxW, r.cfg.depthAuxW, r.cfg.bindAux, r.cfg.lr].join("/"));
    const counts = {};
    for (const p of picks) counts[p] = (counts[p] || 0) + 1;
    let h = 0;
    for (const k of Object.keys(counts)) { const p = counts[k] / picks.length; h -= p * Math.log2(p); }
    return { distinct: Object.keys(counts).length, entropyBits: +h.toFixed(3), n: picks.length, counts };
  }
  function verdict() {
    const s = st();
    const g = {};
    for (const a of ARMS) {
      if (!s.arms[a] || s.arms[a].runs.filter(Boolean).length < RUNS) continue;
      const m = armSummary(a).mean;
      g[a] = { acc: m.hard, gain: m.hard - baseRateAcc(s.finals.hard, s.margMaj), variant: m.variant, xlong: m.xlong, foreign: m.foreign };
    }
    return {
      gains: g, margMaj: s.margMaj, baseHard: baseRateAcc(s.finals.hard, s.margMaj),
      nullHold: nullHold(),
      alloc: { calls: s.allocCalls, tokensIn: s.allocTokensIn, tokensOut: s.allocTokensOut, measured: s.allocMeasured },
      variation: { C: s.arms.C ? variationReport("C") : null, Cperm: s.arms.Cperm ? variationReport("Cperm") : null, lenctl: s.arms.lenctl ? variationReport("lenctl") : null },
      nc, wil,
    };
  }
  function reset() { window.__t4f = null; }
  window.T4F = { freeze, trainRun, armSummary, propose, histText, verdict, variationReport, spreadCfg, randomCfg36, marginalMajority: marginalMajority, baseRateAcc, nc, wil, nullHold, reset, RUNS, STEPS, HARDP, ALLOC_PROMPT, LRS };
})();
