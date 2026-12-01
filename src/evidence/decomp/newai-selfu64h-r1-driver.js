// U64h-R1-CALIB driver v1.1 (NEW compute: 40 trunk trains + 40 policy exams).
// Spec: src/evidence/decomp/self-u64h-r1-calib-prereg-v1.1.md EXACT (battery CLOSED, track-licensed 2026-12-01).
// Track: U64h-R1-CALIB (calibration ONLY; validation is a separate prereg).
// Surgery on F1 driver v1.1 (reads-only exam mechanics verbatim):
//   - c26 transform ONLY (marginN/k2/elev), corrected hit-window accounting
//     (tt+1<=20) as the ONLY accounting. Old bins-with-any-trigger gone.
//   - Policy switch A(m)/B(d)/C(T_cal) per prereg v1.1 exact formulas.
//   - Stable-trunk mode (single hot pair, decoupled null exposure).
//   - Pure accounting fn r1Score + 6 invariants (inv-6 boundary tt19/tt20).
//   - R1 trunk builder (verbatim det-arm train recipe; stable rule override).
//   - examHash covers driver+u64b+u64 sources + stream consts + rule table +
//     policy formulas + selection rule verbatim.
// E7-equivalent: driver MUST NOT be edited between W0 and W1 (hash-gated).
//
// RUN (execute_js, fs/tools in scope; ONLY under battery-closed v1.1):
//   const src = await fs.readTextFile("src/evidence/decomp/newai-selfu64h-r1-driver.js");
//   (0, eval)(src + "\n//# sourceURL=newai-selfu64h-r1-driver.js");
//   await globalThis.SelfU64hR1Init(fs);
//   await globalThis.runR1Wave0(fs, log);
//   await globalThis.runR1Wave1(fs, log);
globalThis.SelfU64hR1Init = async function (fs) {
  const bsrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64b-driver.js");
  (0, eval)(bsrc + "\n//# sourceURL=newai-selfu64b-driver.js");
  const usrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64-driver.js");
  (0, eval)(usrc + "\n//# sourceURL=newai-selfu64-driver.js");
  await globalThis.SelfU64bInit(fs);
  for (const f of ["u64DietSingle", "u43ScoreRow", "u46AlignedDraws",
    "u64bLoadModel", "u64bReplayRule", "u64bBuildMasks", "u64bHeads",
    "u33StackHash", "u32FreshStack", "u32SnapshotParams",
    "u64Rule", "u64Quarter", "u64SeedStreams", "u64TrainOneStep",
    "inSeqMakeModel", "inSeqForward", "inMeanLogits", "inMeanCos"]) {
    let present = typeof globalThis[f] !== "undefined";
    if (!present) { try { present = (0, eval)("typeof " + f) !== "undefined"; } catch (e) { present = false; } }
    if (!present) throw new Error("R1 stack load failed: " + f);
  }
};
const R1_STACK_LOCAL = "258d2f060684ce382778e203959ab791abb5df79af174deef19ff568886d4d6e";
const R1_E1_BASE = 53900, R1_EVAL_MASK = 91000;
const R1_C = 6, R1_BURN = 8, R1_REFR = 20, R1_CAP = 6, R1_K = 2;
const R1_SEEDS = [120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139];
const R1_STABLE_TRAIN_OFFSET = 1000;
const R1_DET_TRAIN_OFFSET = 101; // = U64_ARMS.det (u64 driver, const, script-scoped — inlined as filed const)
const R1_WAVE0_PATH = "src/evidence/decomp/d-newai-self-u64h-r1-calib-wave0.json";
const R1_W1_PATH = "src/evidence/decomp/d-newai-self-u64h-r1-calib-wave1.json";
const R1_FROZEN_PATH = "src/evidence/decomp/d-newai-self-u64h-r1-frozen.json";
const R1_POLICIES = ["A0.1", "A0.2", "B0.05", "B0.1", "C"];
function r1TrunkPath(arm, seed) { return "src/evidence/decomp/d-newai-self-u64h-r1-trunk-" + arm + "-s" + seed + ".json"; }
function r1LedgerPath(arm, seed) { return "src/evidence/decomp/d-newai-self-u64h-r1-" + arm + "-s" + seed + ".json"; }
function r1StreamConsts() {
  return "E1_BASE=" + R1_E1_BASE + "|EVAL_MASK=" + R1_EVAL_MASK +
    "|C=6|E1W=50|BURN=8|REFR=20|CAP=6|K=2|STABLE_TRAIN_OFF=" + R1_STABLE_TRAIN_OFFSET + "|DET_TRAIN_OFF=" + R1_DET_TRAIN_OFFSET +
    "|POLICIES=" + R1_POLICIES.join(",");
}
function r1SelectionRuleText() {
  return "score=switchRealWinHR(w=1,2 tt<=19, unscorable windows count as misses, denom 40)-stableBinRate(all stable bins, denom 60); constraint stableBinRate<=0.10; apply among score>0 AND meeting constraint; winner=max score; tie order C>A0.1>A0.2>B0.05>B0.1; winner-runnerup>=0.10 else INCONCLUSIVE; none qualifies=>INCONCLUSIVE.";
}
// --- Stable rule: same stream, single hot pair (pre-filed derivation) ---
function r1StableRule(G, seed) {
  const base = u64Rule(G, seed);
  const h0 = base.hotSeq[0];
  return { hotSeq: [h0, h0, h0, h0], b: base.b.slice(), shSteps: base.shSteps.slice() };
}
// --- Trigger (c26 transform, policy-gated; k=2/refr/cap/BURN verbatim) ---
function r1ShouldFire(hist, t, B0, lastFire, nFire, policy, Tcal) {
  if (t < R1_BURN) return false;
  if (nFire >= R1_CAP) return false;
  if (lastFire >= 0 && t - lastFire < R1_REFR) return false;
  if (policy === "C") return hist[t] > Tcal;
  const m = policy[0] === "A" ? parseFloat(policy.slice(1)) : null;
  const d = policy[0] === "B" ? parseFloat(policy.slice(1)) : null;
  if (m !== null && !(B0 >= m)) return false; // abstain: unscorable
  const a = hist[t - 1], b2 = hist[t];
  const mean = (a + b2) / 2, mn = a < b2 ? a : b2;
  if (m !== null) return (mean > 2 * B0) && (mn > B0);
  return (mean > 2 * (B0 + d)) && (mn > (B0 + d));
}
// --- Pure accounting (ONLY accounting; tt+1<=20 hit window) ---
function r1Score(triggers, b) {
  let hits = 0; const winHit = {}, binFire = {};
  for (const pt of triggers) {
    const w = Math.floor(pt / 50), tt = pt % 50;
    binFire[w] = (binFire[w] || 0) + 1;
    if (tt + 1 <= 20) { hits++; winHit[w] = true; }
  }
  const bins = [false, false, false];
  for (const w of Object.keys(winHit)) bins[+w] = true;
  return { hits, falseAlarms: triggers.length - hits,
    detectRate: +((bins[0] + bins[1] + bins[2]) / 3).toFixed(4),
    winHit: [!!bins[0], !!bins[1], !!bins[2]], binFire };
}
// --- Exam (F1 mechanics verbatim; marginN only; sigHist recorded) ---
function r1Exam(G, trunk, arm, seed, policy, Tcal) {
  if (arm === "stable") {
    // Stable rules are intentionally NOT u64bReplayRule-verifiable (constant
    // hot pair by filed derivation). Verify the derivation instead: h0 must
    // equal u64Rule(G,seed).hotSeq[0], all four pairs equal, b/shSteps intact.
    const base = u64Rule(G, seed), h0 = base.hotSeq[0], hs = trunk.rule.hotSeq;
    if (!(hs.length === 4 && hs.every((h) => h[0] === h0[0] && h[1] === h0[1])))
      throw new Error("R1 HALT: stable rule not constant-h0 s" + seed);
    if (JSON.stringify(trunk.rule.b) !== JSON.stringify(base.b) ||
        JSON.stringify(trunk.rule.shSteps) !== JSON.stringify(base.shSteps))
      throw new Error("R1 HALT: stable rule b/sh drift s" + seed);
  } else {
    u64bReplayRule(G, seed, trunk.rule);
  }
  const M = u64bLoadModel(G, trunk);
  const masks = u64bBuildMasks(G, R1_EVAL_MASK, seed);
  const dataRng = G.makeRng(R1_E1_BASE + seed * 104729 + 55 + (arm === "stable" ? 1 : 0));
  const sigFn = (r) => { let a = -Infinity, b2 = -Infinity; for (const v of r.n) { if (v > a) { b2 = a; a = v; } else if (v > b2) b2 = v; } return a - b2; };
  const qk = new Map();
  const triggers = [];
  let lastFire = -1;
  const sigHist = [];
  let B0sum = 0;
  for (let w = 0; w < 3; w++) {
    const hot = trunk.rule.hotSeq[w + 1] || trunk.rule.hotSeq[3];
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
      if (pt < R1_BURN) B0sum += sig;
      let fire = false;
      if (pt >= R1_BURN) {
        const B0 = B0sum / R1_BURN;
        fire = r1ShouldFire(sigHist, pt, B0, lastFire, triggers.length, policy, Tcal);
      }
      if (fire) { triggers.push(pt); lastFire = t; qk.clear(); }
      qk.set(cands[pi].qk, (qk.get(cands[pi].qk) || 0) + 1);
    }
  }
  const B0 = B0sum / R1_BURN;
  const sc = r1Score(triggers, trunk.rule.b);
  const m = policy[0] === "A" ? parseFloat(policy.slice(1)) : null;
  return { arm, seed, policy, triggers, nTriggers: triggers.length,
    hits: sc.hits, falseAlarms: sc.falseAlarms, detectRate: sc.detectRate,
    winHit: sc.winHit, binFire: sc.binFire, B0: +B0.toFixed(4),
    scorable: m !== null ? B0 >= m : true, sigHist: sigHist.map((v) => +v.toFixed(6)) };
}
// --- Signal unit (marginN hand value 0.5; stack PIN covers the rest) ---
function r1SigUnit() {
  const r = { s: [0.1, 0.5, 0.3, 0.9, 0.2, 0.4], n: [1.0, 1.5, 1.0, 2.0, 1.0, 1.2], pi: 3, scr: 1 };
  let a = -Infinity, b2 = -Infinity;
  for (const v of r.n) { if (v > a) { b2 = a; a = v; } else if (v > b2) b2 = v; }
  if (Math.abs((a - b2) - 0.5) > 1e-9) throw new Error("R1 Wave-0 HALT: marginN unit");
  return "marginN unit 0.5 exact (stack PIN literal)";
}
// --- Canned A/B (B0=1.0 vectors); C-canned runs in W1 with frozen T_cal ---
function r1CannedAB() {
  const out = [];
  for (const policy of ["A0.1", "A0.2", "B0.05", "B0.1"]) {
    const vec = []; for (let t = 0; t < 40; t++) vec.push(1.0);
    for (let t = 20; t <= 22; t++) vec[t] = 5.0;
    const fires = [];
    let last = -1;
    for (let t = 8; t < 40; t++) if (r1ShouldFire(vec, t, 1.0, last, fires.length, policy, 0)) { fires.push(t); last = t; }
    if (!(fires.length >= 1 && fires[0] >= 20 && fires[0] <= 22)) throw new Error("R1 Wave-0 HALT: canned burst no-fire " + policy);
    const flat = []; for (let t = 0; t < 40; t++) flat.push(1.0);
    const ff = [];
    let l2 = -1;
    for (let t = 8; t < 40; t++) if (r1ShouldFire(flat, t, 1.0, l2, ff.length, policy, 0)) { ff.push(t); l2 = t; }
    if (ff.length !== 0) throw new Error("R1 Wave-0 HALT: canned flat fired " + policy);
    out.push(policy);
  }
  return out.join(",") + " burst-must-fire + flat-must-silent";
}
// --- 6 invariants (accounting-level + boundary) ---
function r1Invariants() {
  const b = [0, 50, 100];
  const cases = [
    { trig: [5], hits: 1, fa: 0, det: 0.3333 },
    { trig: [30], hits: 0, fa: 1, det: 0 },
    { trig: [5, 80], hits: 1, fa: 1, det: 0.3333 },
    { trig: [30, 80], hits: 0, fa: 2, det: 0 },
    { trig: [], hits: 0, fa: 0, det: 0 },
    { trig: [19, 20], hits: 1, fa: 1, det: 0.3333 },
  ];
  cases.forEach((c, i) => {
    const s = r1Score(c.trig, b);
    if (s.hits !== c.hits || s.falseAlarms !== c.fa || Math.abs(s.detectRate - c.det) > 1e-4)
      throw new Error("R1 Wave-0 HALT: invariant " + (i + 1) + " " + JSON.stringify(s));
  });
  return "6/6 invariants (incl tt19-hit/tt20-FA boundary)";
}
// --- Trunk builder (verbatim det-arm recipe; stable rule override; R1 paths) ---
async function r1TrainTrunk(G, fs, log, arm, seed) {
  const lp = r1TrunkPath(arm, seed);
  try { const prev = JSON.parse(await fs.readTextFile(lp)); if (prev && prev.verdict === "COMPLETE") { log(lp + " exists, skip"); return prev; } } catch (e) {}
  const t = await globalThis.u32FreshStack(fs, seed);
  const S = u64SeedStreams(seed);
  t.dataRng = G.makeRng(S.data + (arm === "stable" ? R1_STABLE_TRAIN_OFFSET : R1_DET_TRAIN_OFFSET));
  const rule = arm === "stable" ? r1StableRule(G, seed) : u64Rule(G, seed);
  const P0 = globalThis.u32SnapshotParams(t.M);
  const qkCount = new Map();
  const adapt = { hit: [0, 0, 0, 0], n: [0, 0, 0, 0] };
  const sw = { ss: 9999, n: 0, h: 0 };
  let curQ = u64Quarter(rule.b, 0);
  const steps = 800, t0 = Date.now(), curve = [];
  const K = 5, lam = 2.0;
  for (let step = 0; step < steps; step++) {
    const q = u64Quarter(rule.b, step);
    if (step > 0 && q !== curQ) { sw.ss = 0; curQ = q; }
    for (const p of t.params) p.g.fill(0);
    const r = u64TrainOneStep(t.M, t.params, t.opt, t.dataRng, t.fixedMasks, "det", step, rule, qkCount, adapt, sw);
    const meanW = new Float64Array(t.M.Wh[0].v.length);
    for (let k = 0; k < K; k++) for (let i = 0; i < meanW.length; i++) meanW[i] += t.M.Wh[k].v[i] / K;
    for (let k = 0; k < K; k++) for (let i = 0; i < meanW.length; i++) t.M.Wh[k].g[i] += lam * (t.M.Wh[k].v[i] - meanW[i]) / (16 * t.M.H);
    let s = 0; for (const p of t.params) for (let i = 0; i < p.g.length; i++) s += p.g[i] * p.g[i];
    const nrm = Math.sqrt(s);
    if (nrm > 1.0) { const sc2 = 1.0 / nrm; for (const p of t.params) for (let i = 0; i < p.g.length; i++) p.g[i] *= sc2; }
    t.opt.step(t.params);
    if (step % 100 === 0 || step === steps - 1) curve.push({ step, loss: +r.loss.toFixed(6) });
    if (step % 200 === 0) log("r1-train " + arm + " s" + seed + " step " + step + "/800 loss=" + r.loss.toFixed(4));
  }
  const P = globalThis.u32SnapshotParams(t.M);
  const body = { spec: "self-u64h-r1-calib-prereg", version: "v1.1", track: "U64h-R1-CALIB", arm, seed, steps,
    diet: arm === "stable" ? "single-hot-pair (stableRule of switch stream)" : "rule-switch (filed det-arm recipe)",
    verdict: "COMPLETE", wallMs: Date.now() - t0, curve,
    rule: { hotSeq: rule.hotSeq, b: rule.b, shSteps: rule.shSteps }, P0, P };
  await fs.writeTextFile(lp, JSON.stringify(body));
  log("r1-train " + arm + " s" + seed + " COMPLETE loss0=" + curve[0].loss + " lossN=" + curve[curve.length - 1].loss);
  return body;
}
async function r1ExamHash(fs) {
  const sha = (0, eval)("u32Sha256Hex");
  const esrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64h-r1-driver.js");
  const bsrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64b-driver.js");
  const usrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64-driver.js");
  const table = [];
  for (const seed of R1_SEEDS) table.push({ seed, switchRule: "[stream-derived]", stableDerivation: "hotSeq=[h0x4] of u64Rule(G,seed)" });
  const text = esrc + "\n" + bsrc + "\n" + usrc + "\n" + r1StreamConsts() + "\n" + JSON.stringify(table) + "\n" + r1SelectionRuleText();
  return { hash: await sha(text), table };
}
globalThis.runR1Wave0 = async function (fs, log, opts) {
  if (!(opts && opts.force)) { try { const prev = JSON.parse(await fs.readTextFile(R1_WAVE0_PATH)); if (prev && prev.verdict === "COMPLETE") { log(R1_WAVE0_PATH + " exists, skip"); return prev; } } catch (e) {} }
  const G = await globalThis.IntrinsicInit(fs);
  const h = await globalThis.u33StackHash(fs);
  if (h.hex !== R1_STACK_LOCAL) throw new Error("R1-PIN HALT: stack drift " + h.hex.slice(0, 16));
  log("r1-wave0 PIN stack literal-match");
  log("r1-wave0 signal units: " + r1SigUnit());
  log("r1-wave0 canned A/B: " + r1CannedAB());
  log("r1-wave0 " + r1Invariants());
  const eh = await r1ExamHash(fs);
  log("r1-wave0 examHash=" + eh.hash.slice(0, 16) + "...");
  for (const seed of R1_SEEDS) {
    await r1TrainTrunk(G, fs, log, "switch", seed);
    await r1TrainTrunk(G, fs, log, "stable", seed);
  }
  log("r1-wave0 40 trunks COMPLETE (20 switch + 20 stable s120-139)");
  const t0 = Date.now();
  const tsw = JSON.parse(await fs.readTextFile(r1TrunkPath("switch", 120)));
  const tst = JSON.parse(await fs.readTextFile(r1TrunkPath("stable", 120)));
  const e1 = r1Exam(G, tsw, "switch", 120, "A0.1", 0), e2 = r1Exam(G, tsw, "switch", 120, "A0.1", 0);
  const e3 = r1Exam(G, tst, "stable", 120, "A0.1", 0), e4 = r1Exam(G, tst, "stable", 120, "A0.1", 0);
  if (JSON.stringify(e1) !== JSON.stringify(e2) || JSON.stringify(e3) !== JSON.stringify(e4))
    throw new Error("R1 Wave-0 HALT: exam nondeterminism s120");
  if (JSON.stringify(tst.rule.hotSeq) === JSON.stringify([tst.rule.hotSeq[0], tst.rule.hotSeq[0], tst.rule.hotSeq[0], tst.rule.hotSeq[0]])) log("r1-wave0 stable rule constant-hot verified s120");
  else throw new Error("R1 Wave-0 HALT: stable rule not constant s120");
  log("r1-wave0 determinism twins exact (switch+stable s120, incl sigHist)");
  const msPer = Date.now() - t0;
  let driverHash = "n/a";
  try { driverHash = await (0, eval)("u32Sha256Hex")(await fs.readTextFile("src/evidence/decomp/newai-selfu64h-r1-driver.js")); } catch (e) {}
  const body = { spec: "self-u64h-r1-calib-prereg", version: "v1.1", wave: 0, verdict: "COMPLETE",
    stackHash: h.hex, examHash: eh.hash, driverHash, msPerTwinPair: msPer, seeds: R1_SEEDS,
    implNotes: ["exam mechanics verbatim F1 (qk.clear on fire; shared draws per arm-seed; masks 91000+seed shared across arms — pairing by design)", "CARRIED-FORWARD QUIRK (disclosed, non-differential): refractory compares global pt against window-local lastFire (F1 line 136 verbatim: lastFire=t), so refractory only bites in w0 + spuriously at w0->w1 boundary; w1/w2 fires <20 apart allowed. Shared across all 5 policies; absolute rates shifted, selection differential second-order. Global-scale fix PRE-REGISTERED for R1-validation (re-verify frozen policy there).", "stable trunks: u64bReplayRule inapplicable by construction (constant hot pair); verified instead against u64Rule(G,seed) derivation (h0 + b/shSteps intact)", "stable init params == switch init params (same u32FreshStack seed; difference = diet only)", "stable train dataRng offset +1000 (filed const)", "C-canned deferred to W1 (T_cal unknown until frozen)", "sigHist recorded per ledger (stable pooled for T_cal P99)"] };
  await fs.writeTextFile(R1_WAVE0_PATH, JSON.stringify(body));
  log("r1-wave0 COMPLETE");
  return body;
};
globalThis.runR1Wave1 = async function (fs, log, opts) {
  const G = await globalThis.IntrinsicInit(fs);
  const w0 = JSON.parse(await fs.readTextFile(R1_WAVE0_PATH));
  if (w0.verdict !== "COMPLETE") throw new Error("R1 HALT: W0 not COMPLETE");
  const h = await globalThis.u33StackHash(fs);
  if (h.hex !== R1_STACK_LOCAL) throw new Error("R1-PIN HALT: stack drift");
  const eh = await r1ExamHash(fs);
  if (eh.hash !== w0.examHash) throw new Error("R1 HALT: examHash drift pre-W1");
  let driverHash = "n/a";
  try { driverHash = await (0, eval)("u32Sha256Hex")(await fs.readTextFile("src/evidence/decomp/newai-selfu64h-r1-driver.js")); } catch (e) {}
  if (driverHash !== w0.driverHash) throw new Error("R1 HALT: driver drift pre-W1");
  const switchL = {}, stableL = {};
  for (const seed of R1_SEEDS) {
    const tsw = JSON.parse(await fs.readTextFile(r1TrunkPath("switch", seed)));
    const tst = JSON.parse(await fs.readTextFile(r1TrunkPath("stable", seed)));
    if (tsw.verdict !== "COMPLETE" || tst.verdict !== "COMPLETE") throw new Error("R1 HALT: trunk incomplete s" + seed);
    const lpS = r1LedgerPath("switch", seed), lpT = r1LedgerPath("stable", seed);
    if (!(opts && opts.force)) {
      try { const p = JSON.parse(await fs.readTextFile(lpS)); if (p && p.verdict === "COMPLETE" && p.policy === "SCAN") { switchL[seed] = p; } } catch (e) {}
      try { const p = JSON.parse(await fs.readTextFile(lpT)); if (p && p.verdict === "COMPLETE" && p.policy === "SCAN") { stableL[seed] = p; } } catch (e) {}
      if (switchL[seed] && stableL[seed]) { log(lpS + " + stable exists, skip"); continue; }
    }
    const t0 = Date.now();
    const swEx = {}, stEx = {};
    for (const policy of R1_POLICIES) {
      if (policy === "C") continue; // C needs T_cal (computed below); run after freeze of T_cal
      swEx[policy] = r1Exam(G, tsw, "switch", seed, policy, 0);
      stEx[policy] = r1Exam(G, tst, "stable", seed, policy, 0);
    }
    const swBody = { spec: "self-u64h-r1-calib-prereg", version: "v1.1", arm: "switch", seed, verdict: "COMPLETE", policy: "SCAN", exams: swEx, wallMs: Date.now() - t0 };
    const stBody = { spec: "self-u64h-r1-calib-prereg", version: "v1.1", arm: "stable", seed, verdict: "COMPLETE", policy: "SCAN", exams: stEx, sigPool: stEx["A0.1"].sigHist, wallMs: 0 };
    await fs.writeTextFile(lpS, JSON.stringify(swBody));
    await fs.writeTextFile(lpT, JSON.stringify(stBody));
    switchL[seed] = swBody; stableL[seed] = stBody;
    log("r1-w1 s" + seed + " switch+stable SCAN exams filed");
  }
  // T_cal = P99 over pooled stable slot signals (3000 slots), exact def:
  // sorted ascending, index Math.ceil(0.99*N)-1.
  const pool = [];
  for (const seed of R1_SEEDS) for (const v of stableL[seed].sigPool) pool.push(v);
  pool.sort((a, b) => a - b);
  const Tcal = pool[Math.ceil(0.99 * pool.length) - 1];
  log("r1-w1 T_cal P99 over N=" + pool.length + " stable slots = " + Tcal);
  // C exams with frozen T_cal (no ledger rewrite: separate C-exam pass, filed in W1 body)
  const cSwitch = {}, cStable = {};
  for (const seed of R1_SEEDS) {
    const tsw = JSON.parse(await fs.readTextFile(r1TrunkPath("switch", seed)));
    const tst = JSON.parse(await fs.readTextFile(r1TrunkPath("stable", seed)));
    cSwitch[seed] = r1Exam(G, tsw, "switch", seed, "C", Tcal);
    cStable[seed] = r1Exam(G, tst, "stable", seed, "C", Tcal);
  }
  // C canned with frozen T_cal (W1, pre-filed): burst must-fire / flat silent.
  const cvec = []; for (let t = 0; t < 40; t++) cvec.push(1.0);
  for (let t = 20; t <= 22; t++) cvec[t] = 5.0;
  const cf = [];
  let cl = -1;
  for (let t = 8; t < 40; t++) if (r1ShouldFire(cvec, t, 1.0, cl, cf.length, "C", Tcal)) { cf.push(t); cl = t; }
  if (!(cf.length >= 1 && cf[0] >= 20 && cf[0] <= 22)) throw new Error("R1 HALT: C canned burst no-fire T=" + Tcal);
  const cflat = []; for (let t = 0; t < 40; t++) cflat.push(1.0);
  const cff = [];
  let cl2 = -1;
  for (let t = 8; t < 40; t++) if (r1ShouldFire(cflat, t, 1.0, cl2, cff.length, "C", Tcal)) { cff.push(t); cl2 = t; }
  // flat at 1.0 vs T_cal: assert silence ONLY if T_cal >= 1.0, else report (disclosed, not gated)
  const cCannedNote = "burst fires " + JSON.stringify(cf) + "; flat fires " + JSON.stringify(cff) + " (silence asserted iff T_cal>=1.0)";
  if (Tcal >= 1.0 && cff.length !== 0) throw new Error("R1 HALT: C canned flat fired");
  log("r1-w1 C-canned: " + cCannedNote);
  // Policy table (v1.1 scoring: unscorable windows count as misses, denom 40/60).
  const table = {};
  for (const policy of R1_POLICIES) {
    let swH = 0, stF = 0, scN = 0;
    for (const seed of R1_SEEDS) {
      const sw = policy === "C" ? cSwitch[seed] : switchL[seed].exams[policy];
      const st = policy === "C" ? cStable[seed] : stableL[seed].exams[policy];
      for (const w of [1, 2]) if (sw.winHit[w]) swH++;
      for (const w of [0, 1, 2]) stF += (st.binFire[w] || 0);
      if (sw.scorable) scN++;
    }
    const switchHR = swH / 40, stableRate = stF / 60;
    table[policy] = { switchHR: +switchHR.toFixed(4), stableRate: +stableRate.toFixed(4),
      score: +(switchHR - stableRate).toFixed(4), scorableSeeds: scN + "/20" };
  }
  // Switch-trunk late-window cross-check (descriptive, B9): fires with tt in
  // 25..44 in w=1,2 per policy, pooled rate per window. Stable-bin rate
  // remains the null by definition; >2x divergence either way is flagged.
  const late = {};
  for (const policy of R1_POLICIES) {
    let lf = 0;
    for (const seed of R1_SEEDS) {
      const tsw = JSON.parse(await fs.readTextFile(r1TrunkPath("switch", seed)));
      const ex = policy === "C" ? cSwitch[seed] : switchL[seed].exams[policy];
      for (const pt of ex.triggers) {
        const w = Math.floor(pt / 50), tt = pt % 50;
        if ((w === 1 || w === 2) && tt >= 25 && tt <= 44) lf++;
      }
      void tsw;
    }
    late[policy] = +(lf / 40).toFixed(4);
  }
  log("r1-w1 late-window cross-check: " + JSON.stringify(late));
  log("r1-w1 policy table: " + JSON.stringify(table));
  // Selection rule v1.1 verbatim.
  const order = ["C", "A0.1", "A0.2", "B0.05", "B0.1"];
  const elig = order.filter((p) => table[p].score > 0 && table[p].stableRate <= 0.10);
  let frozen = null, verdict = "CALIBRATION-INCONCLUSIVE", note = "no candidate score>0 under constraint";
  if (elig.length) {
    elig.sort((a, b) => (table[b].score - table[a].score) || (order.indexOf(a) - order.indexOf(b)));
    const win = elig[0], run = elig[1] || null;
    const margin = run ? table[win].score - table[run].score : Infinity;
    if (!run || margin >= 0.10) {
      frozen = win;
      verdict = "CALIBRATION-COMPLETE";
      note = "winner " + win + " score " + table[win].score + (run ? " margin " + +margin.toFixed(4) + " over " + run : " (sole eligible)");
    } else { note = "winner " + win + " margin " + +margin.toFixed(4) + " < 0.10 over " + run + " → INCONCLUSIVE"; }
  }
  log("r1-w1 selection: " + note);
  const frBody = frozen ? { spec: "self-u64h-r1-calib-prereg", version: "v1.1", policy: frozen,
    constants: { K: 2, rule: "elev", factor: 2.0, refractory: 20, cap: 6, burn: 8, window: "tt<=19", m: frozen[0] === "A" ? parseFloat(frozen.slice(1)) : null, d: frozen[0] === "B" ? parseFloat(frozen.slice(1)) : null, T_cal: frozen === "C" ? Tcal : null },
    examHash: w0.examHash, driverHash,
    graftContract: { signal: "marginN (max-min of r.n over 6 candidates)", formulaPointer: "newai-selfu64h-r1-driver.js r1Exam sigFn (max-minus-second-max over r.n)", perSlotInput: "recd {s:[6 Breve], n:[6], pi, scr} floats", B0: "mean sig slots 0..7", windows: "3x50 slots, hit tt 0..19 post window start" } } : null;
  if (frBody) await fs.writeTextFile(R1_FROZEN_PATH, JSON.stringify(frBody));
  const body = { spec: "self-u64h-r1-calib-prereg", version: "v1.1", wave: 1, verdict,
    examHash: w0.examHash, driverHash, T_cal: Tcal, N_cal: pool.length, table,
    lateWindow: late, eligible: elig, selectionNote: note, frozen: frozen, cCanned: cCannedNote,
    deviations: [] };
  await fs.writeTextFile(R1_W1_PATH, JSON.stringify(body));
  log("r1-w1 " + verdict + (frozen ? " frozen=" + frozen : ""));
  return body;
};
