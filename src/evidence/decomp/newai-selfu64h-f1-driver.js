// U64h-F1 signal-discovery driver v1.1 (reads-only on filed det trunks; zero new trains).
// Spec: src/evidence/decomp/self-u64h-f1-prereg.md v1.1 EXACT (countersigned 2026-11-30).
// Track: U64h-F1 (closeout-ordered first follow-up; F1 discovers WHERE the 1-2 slot
//   post-switch evidence lives; qualifying cells go to a NEW Q3 validation prereg).
// E1 exam verbatim U64h (150 slots, 3 windows x 50, masks 91000, C=6, greedy pick,
//   NO blind — F1 scores triggers only) with per-cell RNG stream (F1 base 53800 +
//   cellCode; same reads-only-validity argument as U64h 53700).
// E2 trigger rules verbatim U64h constants (elev doubling+min-guard / collapse
//   halving+max-guard, BURN=8, REFR=20, CAP=6) applied to the cell's slot signal
//   with trailing-k (k in {1,2}); B0 = mean signal over pass slots 0..7.
// E3 W0: inventory audit (40-cell matrix hash-filed) + rule unit checks (U64h
//   vectors [11,31]/flat-zero) + per-cell synthetic burst/flat checks + signal
//   function unit test (hand-computed) + determinism twins (40 cells s0 x2) +
//   crash-test + burn-in margin + examHash COMPUTE-then-FILE + dry-run.
// E4 W1: 40 cells x 20 seeds = 800 reads-only re-evals + per-cell ledgers.
// E5 W2: coverage matrix + verdict F1-FOUND / F1-EXHAUSTED / INCONCLUSIVE / PIN-FAIL.
// E6 PIN: stack literal + rule-identity per ledger; examHash drift = HALT.
// E7 Driver file MUST NOT be edited between W0 and W2 (examHash covers bytes).
//
// RUN (execute_js, fs in scope; ONLY under owner countersign on exact v1.1):
//   const src = await fs.readTextFile("src/evidence/decomp/newai-selfu64h-f1-driver.js");
//   (0, eval)(src + "\n//# sourceURL=newai-selfu64h-f1-driver.js");
//   await globalThis.SelfU64hF1Init(fs);
//   const log = (m) => console.log(m);
//   await globalThis.runF1Wave0(fs, log);
//   await globalThis.runF1Wave1(fs, log);
//   await globalThis.runF1Wave2(fs, log);
globalThis.SelfU64hF1Init = async function (fs) {
  const src = await fs.readTextFile("src/evidence/decomp/newai-selfu64b-driver.js");
  (0, eval)(src + "\n//# sourceURL=newai-selfu64b-driver.js");
  await globalThis.SelfU64bInit(fs);
  for (const f of ["u64DietSingle", "u43ScoreRow", "u46AlignedDraws",
    "u64bLoadModel", "u64bReplayRule", "u64bBuildMasks", "u64bHeads",
    "u33StackHash", "inSeqMakeModel", "inSeqForward", "inMeanLogits"]) {
    let present = typeof globalThis[f] !== "undefined";
    if (!present) { try { present = (0, eval)("typeof " + f) !== "undefined"; } catch (e) { present = false; } }
    if (!present) throw new Error("F1 stack load failed: " + f);
  }
};
const F1_STACK_LOCAL = "258d2f060684ce382778e203959ab791abb5df79af174deef19ff568886d4d6e";
const F1_E1_BASE = 53800, F1_EVAL_MASK = 91000;
const F1_C = 6, F1_BURN = 8, F1_REFR = 20, F1_CAP = 6;
const F1_SEEDS = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19];
const F1_GEN = 3, F1_GEN_CAP = 6;
const F1_WAVE0_PATH = "src/evidence/decomp/d-newai-self-u64h-f1-wave0.json";
const F1_VERDICT_PATH = "src/evidence/decomp/d-newai-self-u64h-f1-verdict.json";
function f1CellCode(i) { return "c" + String(i).padStart(2, "0"); }
function f1LedgerPath(code, seed) { return "src/evidence/decomp/d-newai-self-u64h-f1-" + code + "-s" + seed + ".json"; }
function f1DetTrunkPath(seed) { return "src/evidence/decomp/d-newai-self-u64-det-s" + seed + "-800st.json"; }
function f1StreamConsts() {
  return "E1_BASE=" + F1_E1_BASE + "|EVAL_MASK=" + F1_EVAL_MASK +
    "|C=6|E1W=50|BURN=8|REFR=20|CAP=6|GEN=3";
}
// --- Slot signals (pure functions of per-slot records) ---
// rec: {s:[6], n:[6], pi, scr}
function f1SignalSigs() {
  const soft = (a) => { let m = -Infinity; for (const v of a) if (v > m) m = v; let s = 0; const e = a.map((v) => Math.exp(v - m)); for (const v of e) s += v; return e.map((v) => v / s); };
  const ent = (p) => { let h = 0; for (const v of p) if (v > 0) h -= v * Math.log(v); return h; };
  return {
    meanS: (r) => r.s.reduce((x, y) => x + y, 0) / 6,
    minS: (r) => Math.min(...r.s),
    stdS: (r) => { const m = r.s.reduce((x, y) => x + y, 0) / 6; return Math.sqrt(r.s.reduce((x, y) => x + (y - m) * (y - m), 0) / 6); },
    pickedS: (r) => r.s[r.pi],
    meanN: (r) => r.n.reduce((x, y) => x + y, 0) / 6,
    marginS: (r) => { let a = -Infinity, b = -Infinity; for (const v of r.s) { if (v > a) { b = a; a = v; } else if (v > b) b = v; } return a - b; },
    marginN: (r) => { let a = -Infinity, b = -Infinity; for (const v of r.n) { if (v > a) { b = a; a = v; } else if (v > b) b = v; } return a - b; },
    entS: (r) => ent(soft(r.s)),
    entSN: (r) => ent(soft(r.s.map((v, i) => v * r.n[i]))),
    scrErr: (r) => 1 - r.scr,
  };
}
const F1_SIG_NAMES = ["meanS", "minS", "stdS", "pickedS", "meanN", "marginS", "marginN", "entS", "entSN", "scrErr"];
// 40-cell matrix: 10 signals x k{1,2} x rule{elev,collapse}. Fixed order, codes c00..c39.
function f1CellMatrix() {
  const cells = [];
  for (const sig of F1_SIG_NAMES) for (const k of [1, 2]) for (const rule of ["elev", "collapse"])
    cells.push({ code: f1CellCode(cells.length), sig, k, rule });
  return cells;
}
// --- Trigger rules (U64h constants verbatim, trailing-k generalized) ---
function f1ShouldFire(hist, t, B0, lastFire, nFire, cell) {
  if (t < F1_BURN) return false;
  if (nFire >= F1_CAP) return false;
  if (lastFire >= 0 && t - lastFire < F1_REFR) return false;
  const k = cell.k;
  let mn = Infinity, mx = -Infinity, sum = 0;
  for (let j = t - k + 1; j <= t; j++) { const v = hist[j]; sum += v; if (v < mn) mn = v; if (v > mx) mx = v; }
  const mean = sum / k;
  if (cell.rule === "elev") return (mean > 2 * B0) && (mn > B0);
  return (mean < 0.5 * B0) && (mx < B0);
}
function f1FireCanned(vec, B0, cell) {
  const fires = [];
  let last = -1;
  for (let t = 8; t < vec.length; t++) {
    if (f1ShouldFire(vec, t, B0, last, fires.length, cell)) { fires.push(t); last = t; }
  }
  return fires;
}
// Full E1 exam for one (cell, seed): greedy pick, records per-slot recs + triggers.
function f1Exam(G, trunk, cell, cellCode) {
  const seed = trunk.seed;
  u64bReplayRule(G, seed, trunk.rule);
  const M = u64bLoadModel(G, trunk);
  const masks = u64bBuildMasks(G, F1_EVAL_MASK, seed);
  const dataRng = G.makeRng(F1_E1_BASE + seed * 104729 + 55 + cellCode);
  const SIGS = f1SignalSigs();
  const sigFn = SIGS[cell.sig];
  const qk = new Map();
  const rec = [0, 0, 0];
  const triggers = [];
  let lastFire = -1;
  const sigHist = [];
  let B0sum = 0;
  for (let w = 0; w < 3; w++) {
    const hot = trunk.rule.hotSeq[w + 1];
    for (let t = 0; t < 50; t++) {
      const pt = w * 50 + t;
      const step = trunk.rule.b[w] + 1 + t;
      const cands = [];
      for (let c = 0; c < 6; c++) cands.push(u64DietSingle(dataRng, trunk.rule, step));
      const rs = cands.map((e) => u43ScoreRow(M, e, qk, masks));
      const sn = rs.map((r) => r.s * r.n);
      u46AlignedDraws(dataRng);
      let pi = 0; for (let c = 1; c < 6; c++) if (sn[c] > sn[pi]) pi = c;
      const h = u64bHeads(M, cands[pi], masks);
      const recd = { s: rs.map((r) => r.s), n: rs.map((r) => r.n), pi, scr: h.scr };
      const sig = sigFn(recd);
      sigHist.push(sig);
      if (pt < F1_BURN) B0sum += sig;
      let fire = false;
      if (pt >= F1_BURN) {
        const B0 = B0sum / F1_BURN;
        fire = f1ShouldFire(sigHist, pt, B0, lastFire, triggers.length, cell);
      }
      if (fire) { triggers.push(pt); lastFire = pt; qk.clear(); }
      qk.set(cands[pi].qk, (qk.get(cands[pi].qk) || 0) + 1);
      if (cands[pi].qk === hot[0] || cands[pi].qk === hot[1]) rec[w]++;
    }
  }
  const hits = triggers.filter((pt) => {
    const w = Math.floor(pt / 50), tt = pt % 50;
    const step = trunk.rule.b[w] + 1 + tt;
    return step - trunk.rule.b[w] >= 0 && step - trunk.rule.b[w] <= 20;
  }).length;
  const wins = [false, false, false];
  for (const pt of triggers) wins[Math.floor(pt / 50)] = true;
  return {
    cell: cell.code, seed,
    accRec: +((rec[0] + rec[1] + rec[2]) / 150).toFixed(4),
    rec1: +(rec[0] / 50).toFixed(4), rec2: +(rec[1] / 50).toFixed(4), rec3: +(rec[2] / 50).toFixed(4),
    triggers, nTriggers: triggers.length, hits, falseAlarms: triggers.length - hits,
    detectRate: +((wins[0] + wins[1] + wins[2]) / 3).toFixed(4),
    B0: +(B0sum / F1_BURN).toFixed(4),
    rule: trunk.rule,
  };
}
async function f1ExamHash(fs, G) {
  const sha = (0, eval)("u32Sha256Hex");
  const esrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64h-f1-driver.js");
  const bsrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64b-driver.js");
  const usrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64-driver.js");
  const table = [];
  for (const seed of F1_SEEDS) {
    const trunk = JSON.parse(await fs.readTextFile(f1DetTrunkPath(seed)));
    table.push({ seed, b: trunk.rule.b, hotSeq: trunk.rule.hotSeq });
  }
  return { hash: await sha(esrc + "\n" + bsrc + "\n" + usrc + "\n" + f1StreamConsts() + "\n" + JSON.stringify(table)), table };
}
function f1SigUnit() {
  // Hand-computed reference slot: s=[0.1,0.5,0.3,0.9,0.2,0.4], n=[1,1.5,1,2,1,1.2], pi=3, scr=1.
  const SIGS = f1SignalSigs();
  const r = { s: [0.1, 0.5, 0.3, 0.9, 0.2, 0.4], n: [1.0, 1.5, 1.0, 2.0, 1.0, 1.2], pi: 3, scr: 1 };
  const exp = { meanS: 0.4, minS: 0.1, stdS: 0.2581988897471611, pickedS: 0.9, meanN: 1.2833333333333332, marginS: 0.4, marginN: 0.5, entS: 1.7538, entSN: 1.5588, scrErr: 0 };
  for (const k of F1_SIG_NAMES) {
    const got = SIGS[k](r), want = exp[k];
    const tol = (k === "entS" || k === "entSN") ? 1e-3 : 1e-9;
    if (!(Math.abs(got - want) <= tol)) throw new Error("F1 Wave-0 HALT: signal unit " + k + " got=" + got + " want~" + want);
  }
  return "10/10 signal units exact (ent tolerant 1e-3)";
}
function f1CellCannedChecks() {
  // Per-cell synthetic burst/flat: burst slots 20..20+k at 5xB0 (elev) / 0.1xB0 (collapse).
  const cells = f1CellMatrix();
  let n = 0;
  for (const cell of cells) {
    const B0 = 1.0, vec = [];
    for (let t = 0; t < 40; t++) vec.push(B0);
    const mag = cell.rule === "elev" ? 5 * B0 : 0.1 * B0;
    for (let t = 20; t <= 20 + cell.k; t++) vec[t] = mag;
    const fires = f1FireCanned(vec, B0, cell);
    if (!(fires.length >= 1 && fires[0] >= 20 && fires[0] <= 20 + cell.k))
      throw new Error("F1 Wave-0 HALT: canned burst no-fire " + cell.code + " " + JSON.stringify(fires));
    const flat = []; for (let t = 0; t < 40; t++) flat.push(B0);
    if (f1FireCanned(flat, B0, cell).length !== 0)
      throw new Error("F1 Wave-0 HALT: canned flat fired " + cell.code);
    n++;
  }
  return n + "/40 cells burst-must-fire + flat-must-silent";
}
globalThis.runF1Wave0 = async function (fs, log, opts) {
  if (!(opts && opts.force)) { try { const prev = JSON.parse(await fs.readTextFile(F1_WAVE0_PATH)); if (prev && prev.verdict === "COMPLETE") { log(F1_WAVE0_PATH + " exists, skip"); return prev; } } catch (e) {} }
  if (F1_GEN !== 3) throw new Error("F1 Wave-0 HALT: generation skew (filed g=3)");
  if (!(F1_GEN <= F1_GEN_CAP)) throw new Error("F1 Wave-0 HALT: generation cap tripped");
  log("f1-wave0 LINE-HALT impossible on gen 3 (H-history empty — filed)");
  const G = await globalThis.IntrinsicInit(fs);
  const h = await globalThis.u33StackHash(fs);
  if (h.hex !== F1_STACK_LOCAL) throw new Error("F1-PIN HALT: stack drift " + h.hex.slice(0, 16));
  for (const seed of [0, 1, 2]) {
    const tr = JSON.parse(await fs.readTextFile(f1DetTrunkPath(seed)));
    if (tr.stackHash !== F1_STACK_LOCAL) throw new Error("F1-PIN HALT: trunk drift s" + seed);
    if (tr.verdict !== "COMPLETE") throw new Error("F1 HALT: trunk incomplete s" + seed);
    u64bReplayRule(G, seed, tr.rule);
  }
  log("f1-wave0 PIN 3/3 det trunks literal-match + replay exact");
  const cells = f1CellMatrix();
  if (cells.length > 40) throw new Error("F1 Wave-0 HALT: inventory " + cells.length + " > 40 cap");
  log("f1-wave0 inventory audit: " + cells.length + "/40 cells (10 signals x k{1,2} x elev/collapse), senMax/senPick/senMargin exact re-tests EXCLUDED (F2 territory)");
  // Rule unit checks (U64h vectors verbatim).
  const elev = []; for (let i = 0; i < 8; i++) elev.push(0.5); for (let i = 0; i < 8; i++) elev.push(1.2); for (let i = 0; i < 10; i++) elev.push(0.1); for (let i = 0; i < 10; i++) elev.push(1.5); for (let i = 0; i < 4; i++) elev.push(0.1);
  const collapse = []; for (let i = 0; i < 8; i++) collapse.push(1.0); for (let i = 0; i < 8; i++) collapse.push(0.1); for (let i = 0; i < 6; i++) collapse.push(2.0); for (let i = 0; i < 10; i++) collapse.push(0.05); for (let i = 0; i < 8; i++) collapse.push(2.0);
  const flat = []; for (let i = 0; i < 40; i++) flat.push(0.7);
  const eCell = { k: 4, rule: "elev" }, cCell = { k: 4, rule: "collapse" };
  const e1 = f1FireCanned(elev, 0.5, eCell), c1 = f1FireCanned(collapse, 1.0, cCell);
  if (JSON.stringify(e1) !== "[11,31]") throw new Error("F1 Wave-0 HALT: elev unit " + JSON.stringify(e1));
  if (JSON.stringify(c1) !== "[11,31]") throw new Error("F1 Wave-0 HALT: collapse unit " + JSON.stringify(c1));
  if (f1FireCanned(flat, 0.7, eCell).length !== 0 || f1FireCanned(flat, 0.7, cCell).length !== 0) throw new Error("F1 Wave-0 HALT: flat-line fired");
  log("f1-wave0 rule units elev=[11,31] collapse=[11,31] flat-zero (U64h vectors verbatim)");
  log("f1-wave0 signal units: " + f1SigUnit());
  log("f1-wave0 canned cells: " + f1CellCannedChecks());
  // Determinism twins: all 40 cells s0 x2.
  const tr0 = JSON.parse(await fs.readTextFile(f1DetTrunkPath(0)));
  for (const cell of cells) {
    const a = f1Exam(G, tr0, cell, cells.indexOf(cell)), b = f1Exam(G, tr0, cell, cells.indexOf(cell));
    if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error("F1 Wave-0 HALT: exam nondeterminism " + cell.code);
  }
  log("f1-wave0 determinism twins exact (40 cells s0 incl monitor state)");
  // Crash-test: 3 representative cells s1.
  for (const ci of [0, 19, 39]) {
    const tr1 = JSON.parse(await fs.readTextFile(f1DetTrunkPath(1)));
    const c = f1Exam(G, tr1, cells[ci], ci);
    for (const k of ["accRec", "detectRate"]) if (!(c[k] >= 0 && c[k] <= 1 && isFinite(c[k]))) throw new Error("F1 Wave-0 HALT: crash metric " + cells[ci].code);
    log("f1-wave0 crash " + cells[ci].code + " s1 accRec=" + c.accRec + " nTrig=" + c.nTriggers + " det=" + c.detectRate + " B0=" + c.B0);
  }
  let b0margin = Infinity;
  for (const seed of F1_SEEDS) {
    const tr = JSON.parse(await fs.readTextFile(f1DetTrunkPath(seed)));
    const mg = tr.rule.b[0] - 8;
    if (mg < b0margin) b0margin = mg;
  }
  log("f1-wave0 burn-in margin min(b0-8)=" + b0margin + " over 20 seeds (LOGGED check only)");
  const eh = await f1ExamHash(fs, G);
  log("f1-wave0 examHash=" + eh.hash.slice(0, 16) + "...");
  const t0 = Date.now();
  f1Exam(G, JSON.parse(await fs.readTextFile(f1DetTrunkPath(0))), cells[0], 0);
  const msPer = Date.now() - t0;
  log("f1-wave0 dry-run 1 exam ~" + msPer + "ms; project W1 ~" + Math.round((msPer * 800) / 1000) + "s");
  const body = { spec: "self-u64h-f1-prereg", version: "v1.1", generation: 3, wave: 0, verdict: "COMPLETE", stackHash: h.hex, examHash: eh.hash, msPerExam: msPer, burnInMargin: b0margin, cellMatrix: cells, implNotes: ["E1 verbatim U64h, F1 base 53800+cellCode streams, masks 91000", "E2 U64h trigger constants, trailing-k{1,2}, burn-in B0 slots 0..7", "E3 units U64h-vectors + per-cell burst/flat + signal hand-units + 40-cell twins", "E4 40x20 reads-only re-evals", "E5 F1-FOUND/F1-EXHAUSTED + coverage matrix", "E6 PIN all ledgers", "E7 frozen driver"] };
  await fs.writeTextFile(F1_WAVE0_PATH, JSON.stringify(body));
  log("f1-wave0 COMPLETE");
  return body;
};
globalThis.runF1Wave1 = async function (fs, log, opts) {
  const G = await globalThis.IntrinsicInit(fs);
  const w0 = JSON.parse(await fs.readTextFile(F1_WAVE0_PATH));
  if (w0.verdict !== "COMPLETE") throw new Error("F1 HALT: W0 not COMPLETE");
  if (w0.generation !== 3) throw new Error("F1 HALT: generation skew");
  if (!(w0.generation <= 6)) throw new Error("F1 HALT: generation cap tripped");
  if (!Array.isArray(w0.cellMatrix) || w0.cellMatrix.length > 40) throw new Error("F1 HALT: cell matrix bad");
  const h = await globalThis.u33StackHash(fs);
  if (h.hex !== F1_STACK_LOCAL) throw new Error("F1-PIN HALT: stack drift");
  const eh = await f1ExamHash(fs, G);
  if (eh.hash !== w0.examHash) throw new Error("F1 HALT: examHash drift pre-W1");
  let driverHash = "n/a";
  try { driverHash = await (0, eval)("u32Sha256Hex")(await fs.readTextFile("src/evidence/decomp/newai-selfu64h-f1-driver.js")); } catch (e) {}
  const cells = w0.cellMatrix;
  const ledgers = {};
  for (let ci = 0; ci < cells.length; ci++) {
    const cell = cells[ci];
    for (const seed of F1_SEEDS) {
      const lp = f1LedgerPath(cell.code, seed);
      if (!(opts && opts.force)) { try { const prev = JSON.parse(await fs.readTextFile(lp)); if (prev && prev.verdict === "COMPLETE") { log(lp + " exists, skip"); ledgers[cell.code + seed] = prev; continue; } } catch (e) {} }
      const trunk = JSON.parse(await fs.readTextFile(f1DetTrunkPath(seed)));
      if (trunk.stackHash !== F1_STACK_LOCAL) { log("F1 PIN-FAIL " + cell.code + " s" + seed); throw new Error("F1-PIN HALT"); }
      const t0 = Date.now();
      const body = f1Exam(G, trunk, cell, ci);
      body.stackHash = h.hex;
      body.examHash = eh.hash;
      body.driverHash = driverHash;
      body.wallMs = Date.now() - t0;
      body.spec = "self-u64h-f1-prereg"; body.version = "v1.1"; body.verdict = "COMPLETE";
      body.scoring = "trigger logs + filed rules only (discovery; no validity verdict in this track)";
      await fs.writeTextFile(lp, JSON.stringify(body));
      ledgers[cell.code + seed] = body;
      log("f1-w1 " + cell.code + " s" + seed + " nT=" + body.nTriggers + " det=" + body.detectRate + " (" + body.wallMs + "ms)");
    }
  }
  return ledgers;
};
globalThis.runF1Wave2 = async function (fs, log, opts) {
  const G = await globalThis.IntrinsicInit(fs);
  const w0 = JSON.parse(await fs.readTextFile(F1_WAVE0_PATH));
  if (w0.verdict !== "COMPLETE") throw new Error("F1 HALT: W0 not COMPLETE");
  const cells = w0.cellMatrix;
  const ledgers = {};
  for (const cell of cells) for (const seed of F1_SEEDS) {
    const lp = f1LedgerPath(cell.code, seed);
    const L = JSON.parse(await fs.readTextFile(lp));
    if (L.verdict !== "COMPLETE") throw new Error("F1 HALT: ledger incomplete " + lp);
    if (L.stackHash !== F1_STACK_LOCAL) throw new Error("F1 PIN-FAIL " + lp);
    if (L.examHash !== w0.examHash) throw new Error("F1 HALT: examHash drift " + lp);
    ledgers[cell.code + seed] = L;
  }
  const ruleOk = F1_SEEDS.every((s) => {
    const base = JSON.stringify(ledgers[cells[0].code + s].rule);
    return cells.every((c) => JSON.stringify(ledgers[c.code + s].rule) === base);
  });
  // Floor: greedy accRec (same exam -> same floor).
  const floorBad = F1_SEEDS.filter((s) => {
    const vals = cells.map((c) => ledgers[c.code + s].accRec);
    return Math.max(...vals) < 0.40;
  }).length;
  // Per-cell qualifying.
  const perCell = {};
  for (const cell of cells) {
    const nDet = F1_SEEDS.filter((s) => ledgers[cell.code + s].detectRate >= 2 / 3).length;
    const meanFA = +(F1_SEEDS.reduce((x, s) => x + ledgers[cell.code + s].falseAlarms, 0) / 20).toFixed(4);
    // Full-vs-partial direction (w=1,2; filed 7 full / 33 partial per cell-exam set).
    let fullN = 0, fullHit = 0, partN = 0, partHit = 0;
    let fullLat = [], partLat = [];
    for (const s of F1_SEEDS) {
      const L = ledgers[cell.code + s];
      for (const w of [1, 2]) {
        const hh = L.rule.hotSeq, A = hh[w], B = hh[w + 1];
        const shared = (A[0] === B[0] || A[0] === B[1] ? 1 : 0) + (A[1] === B[0] || A[1] === B[1] ? 1 : 0);
        const wt = L.triggers.filter((pt) => Math.floor(pt / 50) === w).map((pt) => pt - w * 50);
        const first = wt.length ? wt[0] : null;
        const hit = wt.some((tt) => 1 + tt >= 0 && 1 + tt <= 20);
        if (shared === 0) { fullN++; if (hit) fullHit++; if (first !== null) fullLat.push(1 + first); }
        else { partN++; if (hit) partHit++; if (first !== null) partLat.push(1 + first); }
      }
    }
    const fullHR = fullN ? fullHit / fullN : null, partHR = partN ? partHit / partN : null;
    const dirOk = (fullN > 0 && partN > 0) ? (fullHR >= partHR) : true;
    const mean = (a) => a.length ? +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(4) : null;
    perCell[cell.code] = {
      sig: cell.sig, k: cell.k, rule: cell.rule,
      nDet, meanFA, qualifyingGate1: nDet >= 15 && meanFA <= 3,
      full: { n: fullN, winHitRate: fullHR === null ? null : +fullHR.toFixed(4), meanLatency: mean(fullLat) },
      partial: { n: partN, winHitRate: partHR === null ? null : +partHR.toFixed(4), meanLatency: mean(partLat) },
      dirOk,
      QUALIFYING: (nDet >= 15 && meanFA <= 3) && dirOk,
    };
  }
  const qualifiers = cells.filter((c) => perCell[c.code].QUALIFYING).map((c) => c.code);
  const pin = cells.every((c) => F1_SEEDS.every((s) => ledgers[c.code + s].stackHash === F1_STACK_LOCAL));
  let verdict = "", detail = "";
  if (!pin) { verdict = "PIN-FAIL"; detail = "stack drift"; }
  else if (!ruleOk) { verdict = "PIN-FAIL"; detail = "rule mismatch across cells"; }
  else if (floorBad >= 6) { verdict = "INCONCLUSIVE"; detail = "greedy accRec<0.40 on " + floorBad + "/20 — exam too hard even live"; }
  else if (qualifiers.length > 0) { verdict = "F1-FOUND"; detail = "qualifying cell(s): " + qualifiers.join(",") + " -> full Q3 sensor-validation prereg next for each (never validity here)"; }
  else { verdict = "F1-EXHAUSTED"; detail = "all " + cells.length + " cells examined, none qualifying, coverage complete -> pivot to architecture"; }
  for (const cell of cells) {
    const p = perCell[cell.code];
    log("f1 " + cell.code + " " + cell.sig + "/k" + cell.k + "/" + cell.rule + " det=" + p.nDet + "/20 FA=" + p.meanFA + " dir=" + p.dirOk + " QUAL=" + p.QUALIFYING + " fullHR=" + p.full.winHitRate + " partHR=" + p.partial.winHitRate);
  }
  const coverage = cells.map((c) => ({ code: c.code, sig: c.sig, k: c.k, rule: c.rule, examined: F1_SEEDS.every((s) => !!ledgers[c.code + s]), QUALIFYING: perCell[c.code].QUALIFYING, ledgers: F1_SEEDS.map((s) => f1LedgerPath(c.code, s)) }));
  const body = {
    spec: "self-u64h-f1-prereg", version: "v1.1", generation: 3, track: "U64h-F1", verdict, detail,
    bars: {
      "F1-QUALIFYING": Object.fromEntries(cells.map((c) => [c.code, perCell[c.code].nDet + "/20 det>=2/3, meanFA=" + perCell[c.code].meanFA + " dir=" + perCell[c.code].dirOk + " QUAL=" + perCell[c.code].QUALIFYING])),
      "FLOOR": (20 - floorBad) + "/20 max-greedy>=0.40 (INCONCLUSIVE if <15/20)",
      "PIN": pin ? "800 ledgers" : "FAIL", "COVERAGE": coverage.every((r) => r.examined) ? cells.length + "/" + cells.length + " cells examined" : "INCOMPLETE",
      "RULE-IDENTITY": ruleOk ? "20/20" : "FAIL",
    },
    perCell, coverage,
    deviations: ["E1..E7 as filed in driver header"],
  };
  await fs.writeTextFile(F1_VERDICT_PATH, JSON.stringify(body));
  log("f1-verdict " + verdict + " :: " + detail);
  return body;
};
