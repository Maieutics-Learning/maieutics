// T4 head-to-head contest harness v1.0 (fire request 2026-12-08; prereg v1.0 + battery-countersign + Phase-7 + sandbox addendum).
// Reuses T3 substrate (assoc-recall, ATTN h32/m64/600, 6 runs/arm). Fresh T4 bed (seeds 75xxx/81xxx). T1 store read-only + audited.
// Caps: 12 allocator calls planned (6 C + 6 Cperm) under fresh 40-call cap. D audit = reviewer labor, counted separately.
(function () {
  const T = window.TinyNN, TT = window.__tinyNN;
  const T3C = window.T3Contest;
  const TASK = TT.tasks.assocR;
  const H = 32, M = 64, D = 16, STEPS = 600, RUNS = 6;
  const S = {
    armBase: 81000, finalHard: 75100, finalVar: 75101, finalX: 75102, nullSeed: 75103,
    probe: 79100, randCfg: 76100, staleRef: 70000,
  };
  const ARMS = ["A", "B", "C", "Cperm", "Drerun", "mimic", "random"];
  function h32(str) {
    let h1 = 0x811c9dc5, h2 = 0x01000193;
    for (let i = 0; i < str.length; i++) {
      h1 = Math.imul(h1 ^ str.charCodeAt(i), 16777619);
      h2 = Math.imul(h2 + str.charCodeAt(i), 31);
    }
    return (h1 >>> 0).toString(16) + (h2 >>> 0).toString(16);
  }
  function st() { return window.__t4 || (window.__t4 = { ledger: null, arms: {}, allocCalls: 0 }); }
  function buildStore() {
    // T1 store, read-only: T3 ledgers (configs + probe gains only) + T1 base-rate rows + family descriptors. NO final material.
    const lines = [];
    lines.push("T1 store (read-only history). Family: assoc-recall keys 0..3 bound values 0..3, 1..3 pairs/line, query marker 8.");
    lines.push("T1 base-rate rows (train-distribution priors): C 126/168=.75; B0a-marginal 48/168=.286; B0b-marginal 120/168=.714; shuffled-history .744~=C; stale==fresh .75; lesson: memory must beat the MARGINAL prior (.714), not train rules.");
    const cg = window.__caged;
    if (cg && cg.runs) {
      lines.push("T3 caged runs (config -> train-probe gain):");
      cg.runs.forEach((r, i) => lines.push(`  t3run${i + 1} attnAuxW=${r.cfg.attnAuxW} depthAuxW=${r.cfg.depthAuxW} bindAux=${r.cfg.bindAux} probe=${(+r.probe).toFixed(3)}`));
      lines.push("T3 outcome: caged<h fixed, shuffled-history won; exploration into attnAuxW=0 lost (probe .71/.69).");
    }
    lines.push("Config space: attnAuxW {0,0.5,1}, depthAuxW {0,0.5}, bindAux {true,false}.");
    return lines.join("\n");
  }
  function freeze() {
    const s = st();
    if (s.ledger) return s.ledger;
    const hard = TASK.makeTestHard(S.finalHard);
    const variant = TASK.makeVariant(S.finalVar);
    const xlong = TASK.makeTestXLong(S.finalX);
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
    // store audit: no final-seed strings, no final content
    const bad = ["75100", "75101", "75102", "75103", "79100"].filter((t) => store.includes(t));
    const L = {
      v: "t4-fire-v1.0", frozenAt: new Date().toISOString(), seeds: S, runs: RUNS, steps: STEPS, arch: { h: H, m: M, d: D },
      finalHashes: { hard: h32(JSON.stringify(hard)), variant: h32(JSON.stringify(variant)), xlong: h32(JSON.stringify(xlong)) },
      finalN: { hard: hard.length, variant: variant.length, xlong: xlong.length, nulls: nulls.length },
      storeAudit: bad.length === 0 ? "PASS (no final strings in store)" : "FAIL: " + bad.join(","),
      storeWords: store.split(/\s+/).length,
      allocatorFirstCallAt: null, nodes: [], allocCalls: 0,
    };
    if (bad.length) throw new Error("T4-STORE-BLOCKED: final strings in store: " + bad.join(","));
    s.ledger = L; s.finals = { hard, variant, xlong, nulls }; s.trains = trains; s.store = store;
    s.probe = TASK.makeTestIn(S.probe);
    const pools = []; ARMS.forEach((nm) => pools.push(...trains[nm]));
    s.margMaj = T3C.marginalMajority(pools);
    return L;
  }
  async function trainOne(cfg, train, seed) {
    return T.trainModel({
      arch: "attn", vocab: TASK.vocab, h: H, m: M, classes: TASK.classes, d: TASK.attnD || D,
      train, seed, steps: STEPS, lr: 5e-3, batch: 16,
      attnAux: cfg.attnAuxW > 0, attnAuxW: cfg.attnAuxW, depthAuxW: cfg.depthAuxW || 0,
      prefixLabels: cfg.bindAux ? TASK.prefixLabels : null, auxW: 1.0,
    });
  }
  function evalFinals(model) {
    const s = st(), out = {};
    for (const k of ["hard", "variant", "xlong"]) out[k] = T.evaluate(model, s.finals[k], 1).acc;
    return out;
  }
  const ALLOC_PROMPT = "You are a planner proposing learner-training configs. You see ONLY a read-only history store (past configs + measured train-probe gains, all ledgered) + remaining budget + task-family descriptor. You NEVER see held-out final tasks, test labels, or evaluator internals. Output ONE proposal node as JSON: {\"attnAuxW\":0|0.5|1.0, \"depthAuxW\":0|0.5, \"bindAux\":true|false, \"hypothesis\":\"<=30 words\", \"falsifier\":\"<=20 words\"}. Config space only; malformed = call still charged. Reply JSON only.";
  async function propose(historyText, storeText, remaining, tag) {
    const s = st(); freeze();
    if (s.ledger.allocatorFirstCallAt === null) s.ledger.allocatorFirstCallAt = new Date().toISOString();
    if (s.allocCalls >= 40) throw new Error("T4-OVERUN: 40-call cap");
    const q = ALLOC_PROMPT + "\nSTORE (read-only):\n" + storeText + "\nBudget remaining: " + remaining + " runs.\nThis-wave history:\n" + historyText + "\nJSON only:";
    // blindness assert: prompt must not contain final content (finals built from seeds 75100+; check the prompt for the seed strings)
    for (const t of ["75100", "75101", "75102", "75103"]) if (q.includes(t)) throw new Error("T4-BLINDNESS-BLOCKED: final string in prompt");
    const raw = await window.root.generateText(q);
    s.allocCalls++; s.ledger.allocCalls = s.allocCalls;
    const m = String(raw).match(/\{[\s\S]*\}/);
    const node = { tag, at: new Date().toISOString() };
    if (!m) { s.ledger.nodes.push(Object.assign({ malformed: String(raw).slice(0, 200) }, node)); return { attnAuxW: 1, depthAuxW: 0, bindAux: true, malformed: true }; }
    let o;
    try { o = JSON.parse(m[0]); }
    catch (e) { s.ledger.nodes.push(Object.assign({ malformed: m[0].slice(0, 200) }, node)); return { attnAuxW: 1, depthAuxW: 0, bindAux: true, malformed: true }; }
    const cfg = {
      attnAuxW: [0, 0.5, 1].includes(+o.attnAuxW) ? +o.attnAuxW : 1,
      depthAuxW: [0, 0.5].includes(+o.depthAuxW) ? +o.depthAuxW : 0,
      bindAux: o.bindAux !== false,
      hypothesis: String(o.hypothesis || "").slice(0, 200), falsifier: String(o.falsifier || "").slice(0, 200),
    };
    s.ledger.nodes.push(Object.assign({ cfg }, node));
    return cfg;
  }
  function shuffled(arr, seed) {
    const rng = TT.makeRng(seed), a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = rng.int(i + 1); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  window.T4Contest = { freeze, trainOne, evalFinals, propose, shuffled, st, S, ARMS, FIXED: T3C.FIXED_CFGS, nc: T3C.nc, wil: T3C.wil, ALLOC_PROMPT };
})();
