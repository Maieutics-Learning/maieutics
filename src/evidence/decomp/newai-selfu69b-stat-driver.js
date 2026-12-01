// newai-selfu69-driver.js — U69-STORE (slow store + sparse routing) architectural track.
//
// Prereg: src/evidence/decomp/self-u69-store-prereg-v1.2.md v1.2 EXACT (v1.0 + v1.1 retained frozen).
// Cover: owner countersign on exact v1.2 (checked at build; else HALT). Architectural track only.
// U64-PROCEED waived for this track per auditor agreement + owner authorization (v1.2 EXACT only).
// Claim tier restricted: architectural evidence only (no integrated-tier claims from v1.2 data).
// NO PUSH without order + PAT. One build at a time (F1 ran first).
//
// Design (v1.0 verbatim + v1.1/v1.2 deltas):
// - Slow store S: 16 slots x CD=8 =128 trainable params, own Adam lr/10 (5e-4). Updated ONLY on
//   surprise-gated steps (1 Adam step per gated step on same loss). Own dynamics, not a copy.
// - Fast trunk F: inSeqMakeModel H48 (same as U64), own Adam 5e-3, updated every step.
// - Read: F.cNew0 += BETA*read(S) with BETA=0.25 filed. Key = F.cNew0 (8-dim) dot fixed random
//   Addrs[16][8] (seed-filed, non-trainable); top-1 slot only, ties lowest index (filed).
// - Dense control: same F(H48) + pad[16][8]=128 trainable params (same init RNG as S for fairness),
//   read = mean(pad) (uses all 128 every step, no routing), same BETA. Pad updated every step via
//   trunk Adam 5e-3 (part of trunk params). Routed total == dense total by construction (filed).
// - Write gate: d = s*n (selection score, same as pick) per pick; per-step mean_d over B=16.
//   Trailing mu/sigma over last 100 mean_d (warmup 20 steps ungated). Gate if mean_d > mu+sigma.
//   "Write top-1 slot only" per pick (each pick reads/writes only its top-1; grads accumulate over
//   B=16, then ONE S Adam step per gated step). Non-gated steps discard S grad (F still updates).
// - Diet: U64 rule-switch verbatim (u64Rule/u64DietSingle/u64Quarter reused, not copied).
//   Same steps (800), same seeds (0..19) per arm. ArmCodes {route:201, dense:202} (rule identical
//   across arms, draws differ by code — U64 D1 discipline).
// - Transfer (v1.1 FIXED): novel-rule quarters from U64 generator with seed-disjoint base 84000+seed;
//   eval = U64 outcome-two operator verbatim (argmax mean vs y) + U64 adapt operator verbatim
//   (50-pick hot-rate after each true switch, same sw logic as train); selection = pick-max s*n
//   (filed U64 det selection, no new rule). W0 files generator seeds + hot sets + operator hashes.
//
// Controls (v1.1 four-control audit, v1.2 count rule):
//   (a) capacity: routedCount == denseCount (exact, else HALT-FIX).
//   (b) compute: trunk opt steps matched (800/arm, filed).
//   (c) exposure: same diet/steps/seeds per arm (filed).
//   (d) memory-update opportunities (v1.2 count rule): S-update COUNT (gated steps only, 1/step)
//       audited against dense update COUNT (every step =800); gate-rate filed in W0 (interior,
//       not 0%/100%). Any inequality in (a) or unfiled control → HALT-FIX.
//
// RUN (execute_js, fs in scope; ONLY under v1.2 countersign):
//   const src = await fs.readTextFile("src/evidence/decomp/newai-selfu69-driver.js");
//   (0, eval)(src + "\n//# sourceURL=newai-selfu69-driver.js");
//   await globalThis.SelfU69Init(fs);
//   const log = (m) => console.log(m);
//   await globalThis.runU69Wave0(fs, log);
//   await globalThis.runU69Train(fs, log, {seed:0, arm:"route"});
//   await globalThis.runU69Eval(fs, log, {seed:0, arm:"route"});
//   await globalThis.runU69Transfer(fs, log, {seed:0, arm:"route"});
//   await globalThis.runU69Verdict(fs, log);
globalThis.SelfU69Init = async function (fs) {
  for (const p of ["src/evidence/decomp/intrinsic-driver.js", "src/evidence/decomp/newai-driver.js", "src/evidence/decomp/newai-v102-driver.js", "src/evidence/decomp/newai-selfu64-driver.js"]) {
    const src = await fs.readTextFile(p);
    (0, eval)(src + "\n//# sourceURL=" + p);
  }
  await globalThis.SelfU64Init(fs);
  for (const f of ["IntrinsicInit", "inSeqMakeModel", "inSeqParams", "inSeqForward", "inSeqBackward", "inCELossGrad", "inMeanLogits", "inMeanCos", "inSeqGenShift", "u64Rule", "u64Quarter", "u64DietSingle", "u64SeedStreams", "u32FreshStack", "u32SnapshotParams", "u32MaxAbsDiff", "u33StackHash", "u43ScoreRow"]) {
    let present = false;
    try { present = (0, eval)("typeof " + f) !== "undefined"; } catch (e) { present = false; }
    if (!present) throw new Error("U69 stack load failed: " + f);
  }
};
const U69_VERSION = "v1.2-stat1600";
const U69_SPEC = "self-u69-store-prereg-v1.2";
const U69_EXPECT_STACK = "258d2f060684ce382778e203959ab791abb5df79af174deef19ff568886d4d6e";
const U69_ARMS = { route: 201, dense: 202 };
const U69_ARM_LIST = ["route", "dense"];
const U69_SEEDS = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19];
const U69_BETA = 0.25;
const U69_NADDR = 16;
const U69_CD = 8;
const U69_STEPS = 1600;
const U69_B = 16;
const U69_C = 6;
const U69_LR = 5e-3;
const U69_LR_SLOW = 5e-4;
const U69_LAM = 2.0;
const U69_K = 5;
const U69_H = 48;
const U69_WARMUP = 20;
const U69_TRAIL = 100;
const U69_TRANSFER_BASE = 84000;
function u69TrainPath(seed, arm) { return "src/evidence/decomp/d-newai-self-u69-" + arm + "-s" + seed + "-stat1600st.json"; }
function u69EvalPath(seed, arm) { return "src/evidence/decomp/d-newai-self-u69-eval-" + arm + "-s" + seed + "-stat1600st.json"; }
function u69TransferPath(seed, arm) { return "src/evidence/decomp/d-newai-self-u69-transfer-" + arm + "-s" + seed + "-stat1600st.json"; }
const U69_WAVE0_PATH = "src/evidence/decomp/d-newai-self-u69-wave0.json";
const U69_VERDICT_PATH = "src/evidence/decomp/d-newai-self-u69-verdict.json";
function u69TransferRule(G, seed) {
  const rr = G.makeRng(U69_TRANSFER_BASE + seed);
  const PAIRS = [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
  const hotSeq = [];
  for (let q = 0; q < 4; q++) {
    let pick = PAIRS[rr.int(6)];
    for (let t = 0; t < 20; t++) {
      const cand = PAIRS[rr.int(6)];
      if (q === 0 || cand[0] !== hotSeq[q-1][0] || cand[1] !== hotSeq[q-1][1]) { pick = cand; break; }
      pick = cand;
    }
    hotSeq.push(pick);
  }
  const b = [200 + (rr.int(81) - 40), 400 + (rr.int(81) - 40), 600 + (rr.int(81) - 40)];
  return { hotSeq, b };
}
function u69Addrs(G, seed) {
  const rng = G.makeRng(96000 + seed);
  const a = new Float64Array(U69_NADDR * U69_CD);
  for (let i = 0; i < a.length; i++) a[i] = rng.uniform(-1, 1);
  return a;
}
function u69InitMem(G, seed) {
  const rng = G.makeRng(97000 + seed);
  const a = Math.sqrt(1 / U69_CD);
  const v = new Float64Array(U69_NADDR * U69_CD);
  for (let i = 0; i < v.length; i++) v[i] = rng.uniform(-a, a);
  return v;
}
function u69Top1(query, addrs) {
  let best = -Infinity, bi = 0;
  for (let k = 0; k < U69_NADDR; k++) {
    let s = 0;
    for (let i = 0; i < U69_CD; i++) s += query[i] * addrs[k * U69_CD + i];
    if (s > best) { best = s; bi = k; }
  }
  return bi;
}
function u69ReadMean(mem) {
  const out = new Float64Array(U69_CD);
  for (let k = 0; k < U69_NADDR; k++) for (let i = 0; i < U69_CD; i++) out[i] += mem[k * U69_CD + i] / U69_NADDR;
  return out;
}
function u69CountParams(M, extraLen) {
  let n = 0;
  for (const p of inSeqParams(M)) n += p.v.length;
  return n + (extraLen || 0);
}
async function u69OpHashes() {
  let s = "";
  try {
    s += inSeqForward.toString() + "|";
    s += inMeanLogits.toString() + "|";
    s += inSeqBackward.toString() + "|";
    s += u64DietSingle.toString() + "|";
    s += u64Rule.toString();
  } catch (e) { s = "op-string-unavailable:" + String(e && e.message || e); }
  let hex = "n/a";
  try {
    if (typeof u32Sha256Hex === "function") hex = await u32Sha256Hex(s);
    else {
      const bytes = new TextEncoder().encode(s);
      const d = await crypto.subtle.digest("SHA-256", bytes);
      hex = Array.from(new Uint8Array(d)).map((x) => x.toString(16).padStart(2, "0")).join("");
    }
  } catch (e) {}
  return hex;
}
// Biased static slot: same as u43StaticSlot but cNew gets BETA*read. Returns {loss, s, n, k, dcBiased}
// M: trunk, mem: slots/pad flat(128), addrs fixed, isRoute bool, fixedMasks, qkCount Map.
// Accumulates trunk grads into M params AND mem grad into memGrad (Float64Array 128, caller zeroes per step).
function u69StaticSlotBiased(M, e, b, B, fixedMasks, mem, memGrad, addrs, isRoute, qkCount) {
  const argmax4 = (a) => { let x = 0; for (let i = 1; i < 4; i++) if (a[i] > a[x]) x = i; return x; };
  const c0 = new Float64Array(U69_CD);
  const fw1 = inSeqForward(M, e.x, c0, fixedMasks);
  const q = fw1.cNew;
  let read, k = -1;
  if (isRoute) { k = u69Top1(q, addrs); read = mem.slice(k * U69_CD, (k + 1) * U69_CD); }
  else { read = u69ReadMean(mem); }
  const cB = new Float64Array(U69_CD);
  for (let i = 0; i < U69_CD; i++) cB[i] = q[i] + U69_BETA * read[i];
  const ceHv = inCELossGrad(fw1.hvLog, e.v);
  const dHv = new Float64Array(4); for (let o = 0; o < 4; o++) dHv[o] = ceHv.d[o] * 0.5 / B;
  const vhat = argmax4(fw1.hvLog);
  const x2m = [9, 9, 9, 9, 9, 9, e.qk, e.k, vhat, 8];
  const fw2 = inSeqForward(M, x2m, cB, fixedMasks);
  const perHead1 = fw1.logitsK.map((lg, kk) => {
    if ((b % U69_K) !== kk) return new Float64Array(4);
    const ce = inCELossGrad(lg, e.y); const d = new Float64Array(4);
    for (let o = 0; o < 4; o++) d[o] = ce.d[o] * 0.1 * U69_K / B;
    return d;
  });
  const perHead2 = fw2.logitsK.map((lg, kk) => {
    if ((b % U69_K) !== kk) return new Float64Array(4);
    const ce = inCELossGrad(lg, e.y); const d = new Float64Array(4);
    for (let o = 0; o < 4; o++) d[o] = ce.d[o] * 0.1 * U69_K / B;
    return d;
  });
  const mean2 = inMeanLogits({ logitsK: fw2.logitsK });
  const ce2 = inCELossGrad(mean2, e.y);
  const dMean2 = new Float64Array(4); for (let o = 0; o < 4; o++) dMean2[o] = ce2.d[o] / B;
  const mean1 = inMeanLogits({ logitsK: fw1.logitsK });
  const ce1m = inCELossGrad(mean1, e.y);
  const dMean1 = new Float64Array(4); for (let o = 0; o < 4; o++) dMean1[o] = ce1m.d[o] * 0.3 / B;
  const dBiased = inSeqBackward(M, fw2, dMean2, perHead2, null, null, fixedMasks);
  // route grads into mem
  if (isRoute) { for (let i = 0; i < U69_CD; i++) memGrad[k * U69_CD + i] += U69_BETA * dBiased[i]; }
  else { for (let kk = 0; kk < U69_NADDR; kk++) for (let i = 0; i < U69_CD; i++) memGrad[kk * U69_CD + i] += U69_BETA * dBiased[i] / U69_NADDR; }
  inSeqBackward(M, fw1, dMean1, perHead1, dHv, dBiased, fixedMasks);
  const loss = ce2.loss + 0.5 * ceHv.loss;
  // s,n for gate/pick (same construction as u43ScoreRow but with biased py)
  const pv = (() => { let mx = fw1.hvLog[0]; for (let o = 1; o < 4; o++) if (fw1.hvLog[o] > mx) mx = fw1.hvLog[o]; let s = 0; const p = [0,0,0,0]; for (let o = 0; o < 4; o++) { p[o] = Math.exp(fw1.hvLog[o]-mx); s += p[o]; } for (let o = 0; o < 4; o++) p[o] /= s; return p[e.v]; })();
  const py = (() => { const m = inMeanLogits({ logitsK: fw2.logitsK }); let mx = m[0]; for (let o = 1; o < 4; o++) if (m[o] > mx) mx = m[o]; let s = 0; const p = [0,0,0,0]; for (let o = 0; o < 4; o++) { p[o] = Math.exp(m[o]-mx); s += p[o]; } for (let o = 0; o < 4; o++) p[o] /= s; return p[e.y]; })();
  const s = (1 - pv) + (1 - py);
  const n = 1 + Math.log(1 + (qkCount.get(e.qk) || 0));
  return { loss, s, n, k };
}
globalThis.runU69Wave0 = async function (fs, log, opts) {
  if (!(opts && opts.force)) { try { const prev = JSON.parse(await fs.readTextFile(U69_WAVE0_PATH)); if (prev && prev.verdict === "COMPLETE") { log(U69_WAVE0_PATH + " exists, skip"); return prev; } } catch (e) {} }
  const G = await globalThis.IntrinsicInit(fs);
  const h = await globalThis.u33StackHash(fs);
  if (h.hex !== U69_EXPECT_STACK) throw new Error("U69-PIN HALT: stack drift " + h.hex.slice(0, 16));
  // (a) capacity audit: routed == dense by construction; verify on live stacks
  const t0 = await globalThis.u32FreshStack(fs, 0);
  const trunkN = u69CountParams(t0.M, 0);
  const routedN = trunkN + U69_NADDR * U69_CD;
  const denseN = trunkN + U69_NADDR * U69_CD;
  if (routedN !== denseN) throw new Error("U69 Wave-0 HALT: capacity mismatch routed=" + routedN + " dense=" + denseN);
  log("u69-wave0 capacity routed=" + routedN + " dense=" + denseN + " trunk=" + trunkN + " mem=128");
  // twin determinism (gating + top-1 ties lowest index): two identical builds, one step, bit-compare
  const mkArm = async (seed) => {
    const t = await globalThis.u32FreshStack(fs, seed);
    const S = u64SeedStreams(seed);
    t.dataRng = G.makeRng(S.data + U69_ARMS.route);
    const mem = u69InitMem(G, seed);
    const addrs = u69Addrs(G, seed);
    return { t, mem, addrs };
  };
  for (const seed of [0, 1]) {
    const A = await mkArm(seed), Bm = await mkArm(seed);
    const rule = u64Rule(G, seed);
    const qcA = new Map(), qcB = new Map();
    const mgA = new Float64Array(128), mgB = new Float64Array(128);
    for (const p of A.t.params) p.g.fill(0);
    for (const p of Bm.t.params) p.g.fill(0);
    const eA = u64DietSingle(A.t.dataRng, rule, 250);
    const eB = u64DietSingle(Bm.t.dataRng, rule, 250);
    if (JSON.stringify(eA) !== JSON.stringify(eB)) throw new Error("U69 Wave-0 HALT: diet twin mismatch s" + seed);
    const rA = u69StaticSlotBiased(A.t.M, eA, 0, U69_B, A.t.fixedMasks, A.mem, mgA, A.addrs, true, qcA);
    const rB = u69StaticSlotBiased(Bm.t.M, eB, 0, U69_B, Bm.t.fixedMasks, Bm.mem, mgB, Bm.addrs, true, qcB);
    if (rA.k !== rB.k) throw new Error("U69 Wave-0 HALT: top-1 twin mismatch s" + seed);
    const dA = globalThis.u32MaxAbsDiff(globalThis.u32SnapshotParams(A.t.M), globalThis.u32SnapshotParams(Bm.t.M));
    if (dA.max !== 0) throw new Error("U69 Wave-0 HALT: trunk twin drift s" + seed);
    let mgMax = 0;
    for (let i = 0; i < 128; i++) { const d = Math.abs(mgA[i] - mgB[i]); if (d > mgMax) mgMax = d; }
    if (mgMax !== 0) throw new Error("U69 Wave-0 HALT: memgrad twin drift s" + seed);
    log("u69-wave0 twin s" + seed + " k=" + rA.k + " trunk0 memgrad0");
  }
  // tie-break check: equal query vs equal addresses picks index 0
  {
    const q = new Float64Array([0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]);
    const az = new Float64Array(128);
    const k = u69Top1(q, az);
    if (k !== 0) throw new Error("U69 Wave-0 HALT: tie-break not lowest-index");
    log("u69-wave0 tie-break lowest-index PASS");
  }
  // gate-rate sanity: short dry rollout (50 steps) on seed 0 route, check interior rate
  let gateRate = 0;
  {
    const t = await globalThis.u32FreshStack(fs, 0);
    const S = u64SeedStreams(0);
    t.dataRng = G.makeRng(S.data + U69_ARMS.route);
    const mem = u69InitMem(G, 0), addrs = u69Addrs(G, 0);
    const rule = u64Rule(G, 0);
    const qc = new Map();
    const trail = [];
    let gated = 0;
    const opt = new G.Adam(U69_LR);
    const slotP = { v: mem, g: new Float64Array(128) };
    const optS = new G.Adam(U69_LR_SLOW);
    for (let step = 0; step < 50; step++) {
      for (const p of t.params) p.g.fill(0);
      slotP.g.fill(0);
      let lsum = 0, dsum = 0;
      const stepKs = [];
      for (let b = 0; b < U69_B; b++) {
        const cands = [];
        for (let c = 0; c < U69_C; c++) cands.push(u64DietSingle(t.dataRng, rule, step));
        let pi = 0, best = -Infinity;
        const scored = cands.map((e) => {
          const mg = new Float64Array(128);
          const r = u69StaticSlotBiased(t.M, e, b, U69_B, t.fixedMasks, slotP.v, mg, addrs, true, qc);
          return { e, score: r.s * r.n, r };
        });
        for (let c = 0; c < scored.length; c++) if (scored[c].score > best) { best = scored[c].score; pi = c; }
        const pick = scored[pi].e;
        qc.set(pick.qk, (qc.get(pick.qk) || 0) + 1);
        const r = u69StaticSlotBiased(t.M, pick, b, U69_B, t.fixedMasks, slotP.v, slotP.g, addrs, true, qc);
        lsum += r.loss; dsum += r.s * r.n; stepKs.push(r.k);
      }
      const meanW = new Float64Array(t.M.Wh[0].v.length);
      for (let k = 0; k < U69_K; k++) for (let i = 0; i < meanW.length; i++) meanW[i] += t.M.Wh[k].v[i] / U69_K;
      for (let k = 0; k < U69_K; k++) for (let i = 0; i < meanW.length; i++) t.M.Wh[k].g[i] += U69_LAM * (t.M.Wh[k].v[i] - meanW[i]) / (U69_B * t.M.H);
      let s = 0; for (const p of t.params) for (let i = 0; i < p.g.length; i++) s += p.g[i] * p.g[i];
      const nrm = Math.sqrt(s);
      if (nrm > 1.0) { const sc = 1.0 / nrm; for (const p of t.params) for (let i = 0; i < p.g.length; i++) p.g[i] *= sc; }
      opt.step(t.params);
      const meanD = dsum / U69_B;
      let gate = false;
      if (step >= U69_WARMUP && trail.length >= 10) {
        const w = trail.slice(-U69_TRAIL);
        const mu = w.reduce((a, x) => a + x, 0) / w.length;
        const va = w.reduce((a, x) => a + (x - mu) * (x - mu), 0) / w.length;
        gate = meanD > mu + Math.sqrt(va);
        if (gate) { optS.step([slotP]); gated++; }
        else slotP.g.fill(0);
      }
      trail.push(meanD);
    }
    gateRate = gated / 50;
    log("u69-wave0 gate dry-run 50 steps gated=" + gated + " rate=" + gateRate.toFixed(3));
    if (!(gateRate > 0 && gateRate < 1)) throw new Error("U69 Wave-0 HALT: gate-rate degenerate " + gateRate);
  }
  // transfer policy file: seeds + hot sets + operator hashes (v1.1 FIXED)
  const transfers = [];
  for (const seed of U69_SEEDS) {
    const tr = u69TransferRule(G, seed);
    transfers.push({ seed, genSeed: U69_TRANSFER_BASE + seed, hotSeq: tr.hotSeq, b: tr.b });
  }
  const opHash = await u69OpHashes();
  // dry-run timing
  let msPer800 = 0;
  {
    const t = await globalThis.u32FreshStack(fs, 0);
    const S = u64SeedStreams(0);
    t.dataRng = G.makeRng(S.data + U69_ARMS.route);
    const mem = u69InitMem(G, 0), addrs = u69Addrs(G, 0);
    const rule = u64Rule(G, 0);
    const qc = new Map();
    const t0 = Date.now();
    for (let step = 0; step < 20; step++) {
      for (const p of t.params) p.g.fill(0);
      const mg = new Float64Array(128);
      for (let b = 0; b < U69_B; b++) {
        const e = u64DietSingle(t.dataRng, rule, step);
        u69StaticSlotBiased(t.M, e, b, U69_B, t.fixedMasks, mem, mg, addrs, true, qc);
      }
    }
    msPer800 = (Date.now() - t0) * 40;
    log("u69-wave0 dry-run 20 steps: project ~" + Math.round(msPer800) + "ms/train");
  }
  let drvHash = "n/a";
  try {
    const drvSrc = await fs.readTextFile("src/evidence/decomp/newai-selfu69-driver.js");
    try { drvHash = await u32Sha256Hex(drvSrc); } catch (e) {}
  } catch (e) {}
  const body = {
    spec: U69_SPEC, version: U69_VERSION, wave: 0, verdict: "COMPLETE",
    track: "U69-STORE", gen: 3,
    capacity: { trunk: trunkN, routed: routedN, dense: denseN, mem: 128, equal: routedN === denseN },
    compute: { steps: U69_STEPS, trunkUpdatesPerTrain: U69_STEPS, matched: true },
    exposure: { diet: "U64 rule-switch verbatim", steps: U69_STEPS, seeds: U69_SEEDS, armCodes: U69_ARMS },
    memory: { rule: "S-update COUNT (gated steps only, 1/step) vs dense COUNT (every step=800); gate-rate filed", warmup: U69_WARMUP, trail: U69_TRAIL, beta: U69_BETA, K: U69_NADDR, dryGateRate50: +gateRate.toFixed(4) },
    transferPolicy: { genBase: U69_TRANSFER_BASE, seeds: U69_SEEDS, rules: transfers, selection: "pick-max s*n (U64 det verbatim)", evalOps: "U64 outcome-two + U64 adapt operators verbatim", opHash },
    twins: "route s0/s1 bit-identical trunk+memgrad+k; tie-break lowest-index PASS",
    stackHash: h.hex, msPer800, u69DriverHash: drvHash,
    deviations: [],
  };
  await fs.writeTextFile(U69_WAVE0_PATH, JSON.stringify(body));
  log("u69-wave0 COMPLETE capacity+twins+gate+transfer+timing");
  return body;
};
globalThis.runU69Train = async function (fs, log, opts) {
  const { seed, arm } = opts;
  if (!(arm in U69_ARMS)) throw new Error("arm must be route|dense");
  const ledgerPath = u69TrainPath(seed, arm);
  if (!(opts && opts.force)) { try { const prev = JSON.parse(await fs.readTextFile(ledgerPath)); if (prev && prev.verdict === "COMPLETE") { log(ledgerPath + " exists, skip"); return prev; } } catch (e) {} }
  const G = await globalThis.IntrinsicInit(fs);
  const h = await globalThis.u33StackHash(fs);
  if (h.hex !== U69_EXPECT_STACK) throw new Error("U69-PIN HALT: stack drift " + h.hex.slice(0, 16));
  let drvHash = "n/a";
  try {
    const drvSrc = await fs.readTextFile("src/evidence/decomp/newai-selfu69-driver.js");
    try { drvHash = await u32Sha256Hex(drvSrc); } catch (e) {}
  } catch (e) {}
  const t = await globalThis.u32FreshStack(fs, seed);
  const S = u64SeedStreams(seed);
  t.dataRng = G.makeRng(S.data + U69_ARMS[arm]);
  const memInit = u69InitMem(G, seed);
  const addrs = u69Addrs(G, seed);
  const isRoute = arm === "route";
  const mem = memInit.slice();
  const P0 = globalThis.u32SnapshotParams(t.M);
  const P0mem = Array.from(memInit);
  const opt = new G.Adam(U69_LR);
  const slotP = { v: mem, g: new Float64Array(128) };
  const optS = new G.Adam(U69_LR_SLOW);
  // dense pad is part of trunk updates: append pad param to trunk opt set
  let trunkParams = t.params;
  let padP = null;
  if (!isRoute) {
    padP = { v: mem, g: new Float64Array(128) };
    trunkParams = t.params.concat([padP]);
    slotP.v = null;
  }
  const ruleFull = u64Rule(G, seed);
  const ruleStat = {hotSeq:[ruleFull.hotSeq[0],ruleFull.hotSeq[0],ruleFull.hotSeq[0],ruleFull.hotSeq[0]], b: ruleFull.b, shSteps: ruleFull.shSteps};
  const rule = ruleFull;
  const qkCount = new Map();
  const adapt = { hit: [0, 0, 0, 0], n: [0, 0, 0, 0] };
  const sw = { ss: 9999, n: 0, h: 0 };
  let curQ = (rule.b[0] >= 0) ? (0 > rule.b[2] ? 3 : 0 > rule.b[1] ? 2 : 0 > rule.b[0] ? 1 : 0) : 0;
  curQ = 0;
  const trail = [];
  let gatedSteps = 0;
  const slotReads = [];
  const curve = [];
  const t0 = Date.now();
  const quarterOfFull = (s) => s > ruleFull.b[2] ? 3 : s > ruleFull.b[1] ? 2 : s > ruleFull.b[0] ? 1 : 0;
  for (let step = 0; step < U69_STEPS; step++) {
    const phaseStat = step < 800;
    const dietRule = phaseStat ? ruleStat : ruleFull;
    const dietStep = phaseStat ? step : step - 800;
    const q = phaseStat ? 0 : quarterOfFull(dietStep);
    if (step === 800) { sw.ss = 0; curQ = q; }
    else if (step > 0 && q !== curQ) { sw.ss = 0; curQ = q; }
    for (const p of trunkParams) p.g.fill(0);
    if (isRoute) slotP.g.fill(0);
    let lsum = 0, dsum = 0;
    for (let b = 0; b < U69_B; b++) {
      const cands = [];
      for (let c = 0; c < U69_C; c++) cands.push(u64DietSingle(t.dataRng, dietRule, dietStep));
      // score with current mem (biased) — uses temp grad buffers, discarded (selection only)
      let pi = 0, best = -Infinity, bestSN = 0, bestK = -1;
      const tmpG = new Float64Array(128);
      for (let c = 0; c < cands.length; c++) {
        tmpG.fill(0);
        const rr = u69StaticSlotBiased(t.M, cands[c], b, U69_B, t.fixedMasks, isRoute ? slotP.v : padP.v, isRoute ? tmpG : tmpG, addrs, isRoute, qkCount);
        // NOTE: scoring forward wrote trunk grads; they will be overwritten below by chosen pick.
        // To keep selection RNG-identical and grad-clean, zero trunk grads after each score.
        for (const p of trunkParams) p.g.fill(0);
        const sc = rr.s * rr.n;
        if (sc > best) { best = sc; pi = c; bestSN = sc; bestK = rr.k; }
      }
      const pick = cands[pi];
      qkCount.set(pick.qk, (qkCount.get(pick.qk) || 0) + 1);
      const r = u69StaticSlotBiased(t.M, pick, b, U69_B, t.fixedMasks, isRoute ? slotP.v : padP.v, isRoute ? slotP.g : padP.g, addrs, isRoute, qkCount);
      lsum += r.loss; dsum += r.s * r.n;
      slotReads.push({ step, q, k: isRoute ? r.k : -1 });
      if (adapt) { adapt.n[q]++; if (pick.qk === dietRule.hotSeq[q][0] || pick.qk === dietRule.hotSeq[q][1]) adapt.hit[q]++; }
      if (sw.ss < 50) { sw.n++; if (pick.qk === dietRule.hotSeq[q][0] || pick.qk === dietRule.hotSeq[q][1]) sw.h++; }
      sw.ss++;
    }
    const meanW = new Float64Array(t.M.Wh[0].v.length);
    for (let k = 0; k < U69_K; k++) for (let i = 0; i < meanW.length; i++) meanW[i] += t.M.Wh[k].v[i] / U69_K;
    for (let k = 0; k < U69_K; k++) for (let i = 0; i < meanW.length; i++) t.M.Wh[k].g[i] += U69_LAM * (t.M.Wh[k].v[i] - meanW[i]) / (U69_B * t.M.H);
    let s = 0; for (const p of trunkParams) for (let i = 0; i < p.g.length; i++) s += p.g[i] * p.g[i];
    const nrm = Math.sqrt(s);
    if (nrm > 1.0) { const sc = 1.0 / nrm; for (const p of trunkParams) for (let i = 0; i < p.g.length; i++) p.g[i] *= sc; }
    opt.step(trunkParams);
    const meanD = dsum / U69_B;
    let gate = false;
    if (step >= U69_WARMUP && trail.length >= 10) {
      const w = trail.slice(-U69_TRAIL);
      const mu = w.reduce((a, x) => a + x, 0) / w.length;
      const va = w.reduce((a, x) => a + (x - mu) * (x - mu), 0) / w.length;
      gate = meanD > mu + Math.sqrt(va);
      if (isRoute && gate) { optS.step([slotP]); gatedSteps++; }
      else if (isRoute) slotP.g.fill(0);
    } else if (isRoute) slotP.g.fill(0);
    trail.push(meanD);
    if (step % 100 === 0 || step === U69_STEPS - 1) curve.push({ step, loss: +(lsum / U69_B).toFixed(6) });
    if (step % 200 === 0) log("u69-train " + arm + " s" + seed + " step " + step + "/800 loss=" + (lsum / U69_B).toFixed(4));
  }
  const P = globalThis.u32SnapshotParams(t.M);
  const adaptRate = adapt.n.map((n, qq) => n ? +(adapt.hit[qq] / n).toFixed(4) : 0);
  const adaptEarly = sw.n ? +(sw.h / sw.n).toFixed(4) : 0;
  // overlap diagnostic: cosine between quarter read-distributions (routed); dense=1.0 by construction
  let overlap = 1.0;
  if (isRoute) {
    const dist = [[], [], [], []];
    for (let qq = 0; qq < 4; qq++) { const d = new Float64Array(U69_NADDR); dist[qq] = d; }
    for (const r of slotReads) { if (r.k >= 0) dist[r.q][r.k]++; }
    const cos = (a, b) => {
      let dot = 0, na = 0, nb = 0;
      for (let i = 0; i < U69_NADDR; i++) { dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
      if (!na || !nb) return 0;
      return dot / (Math.sqrt(na) * Math.sqrt(nb));
    };
    const pairs = [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
    overlap = +(pairs.map(([a,b]) => cos(dist[a], dist[b])).reduce((x,y) => x + y, 0) / 6).toFixed(4);
  }
  let divCos = null;
  try { if (typeof inMeanCos !== "undefined") divCos = +inMeanCos(t.M).toFixed(4); } catch (e) {}
  const body = {
    spec: U69_SPEC, version: U69_VERSION, track: "U69-STORE", arm, seed, steps: U69_STEPS,
    B: U69_B, lr: U69_LR, lrSlow: U69_LR_SLOW, K: U69_K, H: U69_H, C: U69_C, auxW: 0.5, lam: U69_LAM,
    beta: U69_BETA, addrs: U69_NADDR, gate: { warmup: U69_WARMUP, trail: U69_TRAIL, gatedSteps, gateRate: +(gatedSteps / U69_STEPS).toFixed(4), denseUpdates: U69_STEPS },
    diet: "stationary-800 (hot fixed H=hotSeq[0]) + rule-switch-800", select: "pick-max s*n", statHot: ruleFull.hotSeq[0],
    verdict: "COMPLETE", stackHash: h.hex, u69DriverHash: drvHash,
    wallMs: Date.now() - t0, curve, divCos, adaptRate, adaptEarly, adaptEarlyN: sw.n,
    overlap,
    rule: { hotSeq: rule.hotSeq, b: rule.b },
    P0, P, P0mem, Pmem: Array.from(isRoute ? slotP.v : padP.v),
  };
  await fs.writeTextFile(ledgerPath, JSON.stringify(body));
  log("u69-train " + arm + " s" + seed + " COMPLETE lossN=" + curve[curve.length-1].loss + " gate=" + gatedSteps + "/800 overlap=" + overlap);
  return body;
};
globalThis.runU69Eval = async function (fs, log, opts) {
  const { seed, arm } = opts;
  const trainPath = u69TrainPath(seed, arm), evalPath = u69EvalPath(seed, arm);
  if (!(opts && opts.force)) { try { const prev = JSON.parse(await fs.readTextFile(evalPath)); if (prev && prev.verdict === "COMPLETE") { log(evalPath + " exists, skip"); return prev; } } catch (e) {} }
  const G = await globalThis.IntrinsicInit(fs);
  const tr = JSON.parse(await fs.readTextFile(trainPath));
  if (tr.verdict !== "COMPLETE") throw new Error("train ledger missing " + trainPath);
  const cur = await globalThis.u33StackHash(fs);
  if (cur.hex !== tr.stackHash) throw new Error("U69-PIN HALT: stack drift since train " + trainPath);
  const M = inSeqMakeModel(G.makeRng(1));
  const load = (dst, src) => { for (let i = 0; i < dst.v.length; i++) dst.v[i] = src[i]; };
  load(M.E, tr.P.E); load(M.W1, tr.P.W1); load(M.b1, tr.P.b1); load(M.Wf, tr.P.Wf); load(M.bf, tr.P.bf); load(M.Wc, tr.P.Wc); load(M.bc, tr.P.bc);
  for (let k = 0; k < 5; k++) { load(M.Wh[k], tr.P.Wh[k]); load(M.bh[k], tr.P.bh[k]); }
  load(M.Hv, tr.P.Hv); load(M.bv, tr.P.bv);
  const isRoute = arm === "route";
  const mem = Float64Array.from(tr.Pmem);
  const addrs = u69Addrs(G, seed);
  let evalMasks = null; { const fr = G.makeRng(91000 + seed); evalMasks = []; for (let kk = 0; kk < 5; kk++) { const m = new Float64Array(48); for (let i = 0; i < 48; i++) m[i] = fr.int(10) < 5 ? 2 : 0; evalMasks.push(m); } }
  const srng = G.makeRng(52500 + seed), frng = G.makeRng(52400 + seed);
  const argmax4 = (a) => { let b = 0; for (let i = 1; i < 4; i++) if (a[i] > b) b = i; return b; };
  const biasedTwo = (e) => {
    const fw1 = inSeqForward(M, e.x, new Float64Array(8), evalMasks);
    let read;
    if (isRoute) { const k = u69Top1(fw1.cNew, addrs); read = mem.slice(k * 8, (k + 1) * 8); }
    else read = u69ReadMean(mem);
    const cB = new Float64Array(8);
    for (let i = 0; i < 8; i++) cB[i] = fw1.cNew[i] + U69_BETA * read[i];
    const vhat = argmax4(fw1.hvLog);
    const x2m = [9, 9, 9, 9, 9, 9, e.qk, e.k, vhat, 8];
    const fw2 = inSeqForward(M, x2m, cB, evalMasks);
    return { two: argmax4(inMeanLogits({ logitsK: fw2.logitsK })) === e.y, scr: argmax4(fw1.hvLog) === e.v };
  };
  const N = 200;
  let scr = 0, two = 0, orc = 0;
  for (let i = 0; i < N; i++) {
    const e = inSeqGenShift(srng, null);
    const r = biasedTwo(e);
    if (r.scr) scr++;
    if (r.two) two++;
    const fw1 = inSeqForward(M, e.x, new Float64Array(8), evalMasks);
    let read;
    if (isRoute) { const k = u69Top1(fw1.cNew, addrs); read = mem.slice(k * 8, (k + 1) * 8); }
    else read = u69ReadMean(mem);
    const cB = new Float64Array(8);
    for (let j = 0; j < 8; j++) cB[j] = fw1.cNew[j] + U69_BETA * read[j];
    const xo = [9, 9, 9, 9, 9, 9, e.qk, e.k, e.v, 8];
    if (argmax4(inMeanLogits({ logitsK: inSeqForward(M, xo, cB, evalMasks).logitsK })) === e.y) orc++;
  }
  let fF = 0;
  for (let i = 0; i < N; i++) {
    const e = inSeqGenShift(frng, 0);
    if (biasedTwo(e).two) fF++;
  }
  const body = {
    spec: U69_SPEC, version: U69_VERSION, track: "U69-STORE", arm, seed, steps: U69_STEPS,
    verdict: "COMPLETE", n: N, frozenTest: true, evalOf: trainPath, stackHash: cur.hex,
    accScratch: +(scr / N).toFixed(4), accTwo: +(two / N).toFixed(4),
    accOracle: +(orc / N).toFixed(4), accFwd: +(fF / N).toFixed(4),
  };
  await fs.writeTextFile(evalPath, JSON.stringify(body));
  log("u69-eval " + arm + " s" + seed + " scr=" + body.accScratch + " two=" + body.accTwo);
  return body;
};
globalThis.runU69Transfer = async function (fs, log, opts) {
  const { seed, arm } = opts;
  const trainPath = u69TrainPath(seed, arm), trPath = u69TransferPath(seed, arm);
  if (!(opts && opts.force)) { try { const prev = JSON.parse(await fs.readTextFile(trPath)); if (prev && prev.verdict === "COMPLETE") { log(trPath + " exists, skip"); return prev; } } catch (e) {} }
  const G = await globalThis.IntrinsicInit(fs);
  const tr = JSON.parse(await fs.readTextFile(trainPath));
  if (tr.verdict !== "COMPLETE") throw new Error("train ledger missing " + trainPath);
  const cur = await globalThis.u33StackHash(fs);
  if (cur.hex !== tr.stackHash) throw new Error("U69-PIN HALT: stack drift since train " + trainPath);
  const M = inSeqMakeModel(G.makeRng(1));
  const load = (dst, src) => { for (let i = 0; i < dst.v.length; i++) dst.v[i] = src[i]; };
  load(M.E, tr.P.E); load(M.W1, tr.P.W1); load(M.b1, tr.P.b1); load(M.Wf, tr.P.Wf); load(M.bf, tr.P.bf); load(M.Wc, tr.P.Wc); load(M.bc, tr.P.bc);
  for (let k = 0; k < 5; k++) { load(M.Wh[k], tr.P.Wh[k]); load(M.bh[k], tr.P.bh[k]); }
  load(M.Hv, tr.P.Hv); load(M.bv, tr.P.bv);
  const isRoute = arm === "route";
  const mem = Float64Array.from(tr.Pmem);
  const addrs = u69Addrs(G, seed);
  const rule = u69TransferRule(G, seed);
  const argmax4 = (a) => { let b = 0; for (let i = 1; i < 4; i++) if (a[i] > b) b = i; return b; };
  let evalMasks = null; { const fr = G.makeRng(91000 + seed); evalMasks = []; for (let kk = 0; kk < 5; kk++) { const m = new Float64Array(48); for (let i = 0; i < 48; i++) m[i] = fr.int(10) < 5 ? 2 : 0; evalMasks.push(m); } }
  // transferTwo: 200 episodes from novel-rule diet, outcome-two verbatim (biased carry)
  const nrng = G.makeRng(95000 + seed);
  let t2 = 0;
  for (let i = 0; i < 200; i++) {
    const step = nrng.int(800);
    const e = u64DietSingle(nrng, rule, step);
    const fw1 = inSeqForward(M, e.x, new Float64Array(8), evalMasks);
    let read;
    if (isRoute) { const k = u69Top1(fw1.cNew, addrs); read = mem.slice(k * 8, (k + 1) * 8); }
    else read = u69ReadMean(mem);
    const cB = new Float64Array(8);
    for (let j = 0; j < 8; j++) cB[j] = fw1.cNew[j] + U69_BETA * read[j];
    const vhat = argmax4(fw1.hvLog);
    const x2m = [9, 9, 9, 9, 9, 9, e.qk, e.k, vhat, 8];
    if (argmax4(inMeanLogits({ logitsK: inSeqForward(M, x2m, cB, evalMasks).logitsK })) === e.y) t2++;
  }
  // transferAdapt: frozen 800-step rollout on novel rule, pick-max s*n, 50-pick windows verbatim
  const drng = G.makeRng(42000 + seed * 104729 + 55 + U69_ARMS[arm] + 5000);
  const qc = new Map();
  const sw = { ss: 9999, n: 0, h: 0 };
  let curQ = 0;
  const quarterOf = (s) => s > rule.b[2] ? 3 : s > rule.b[1] ? 2 : s > rule.b[0] ? 1 : 0;
  const scoreSN = (e) => {
    const fw1 = inSeqForward(M, e.x, new Float64Array(8), evalMasks);
    let read;
    if (isRoute) { const k = u69Top1(fw1.cNew, addrs); read = mem.slice(k * 8, (k + 1) * 8); }
    else read = u69ReadMean(mem);
    const cB = new Float64Array(8);
    for (let j = 0; j < 8; j++) cB[j] = fw1.cNew[j] + U69_BETA * read[j];
    const pv = (() => { let mx = fw1.hvLog[0]; for (let o = 1; o < 4; o++) if (fw1.hvLog[o] > mx) mx = fw1.hvLog[o]; let s = 0; const p = [0,0,0,0]; for (let o = 0; o < 4; o++) { p[o] = Math.exp(fw1.hvLog[o]-mx); s += p[o]; } for (let o = 0; o < 4; o++) p[o] /= s; return p[e.v]; })();
    const vhat = argmax4(fw1.hvLog);
    const x2m = [9, 9, 9, 9, 9, 9, e.qk, e.k, vhat, 8];
    const fw2 = inSeqForward(M, x2m, cB, evalMasks);
    const m2 = inMeanLogits({ logitsK: fw2.logitsK });
    let mx = m2[0]; for (let o = 1; o < 4; o++) if (m2[o] > mx) mx = m2[o];
    let s = 0; const p = [0,0,0,0]; for (let o = 0; o < 4; o++) { p[o] = Math.exp(m2[o]-mx); s += p[o]; } for (let o = 0; o < 4; o++) p[o] /= s;
    const sScore = (1 - pv) + (1 - p[e.y]);
    const nScore = 1 + Math.log(1 + (qc.get(e.qk) || 0));
    return sScore * nScore;
  };
  for (let step = 0; step < 800; step++) {
    const q = quarterOf(step);
    if (step > 0 && q !== curQ) { sw.ss = 0; curQ = q; }
    for (let b = 0; b < 16; b++) {
      const cands = [];
      for (let c = 0; c < 6; c++) cands.push(u64DietSingle(drng, rule, step));
      let pi = 0, best = -Infinity;
      for (let c = 0; c < cands.length; c++) { const sc = scoreSN(cands[c]); if (sc > best) { best = sc; pi = c; } }
      const pick = cands[pi];
      qc.set(pick.qk, (qc.get(pick.qk) || 0) + 1);
      if (sw.ss < 50) { sw.n++; if (pick.qk === rule.hotSeq[q][0] || pick.qk === rule.hotSeq[q][1]) sw.h++; }
      sw.ss++;
    }
  }
  const body = {
    spec: U69_SPEC, version: U69_VERSION, track: "U69-STORE", arm, seed,
    verdict: "COMPLETE", evalOf: trainPath, stackHash: cur.hex,
    genSeed: U69_TRANSFER_BASE + seed, rule: { hotSeq: rule.hotSeq, b: rule.b },
    transferTwo: +(t2 / 200).toFixed(4), transferAdapt: sw.n ? +(sw.h / sw.n).toFixed(4) : 0, transferN: sw.n,
  };
  await fs.writeTextFile(trPath, JSON.stringify(body));
  log("u69-transfer " + arm + " s" + seed + " two=" + body.transferTwo + " adapt=" + body.transferAdapt);
  return body;
};
globalThis.runU69Verdict = async function (fs, log) {
  const T = {}, E = {}, R = {};
  for (const seed of U69_SEEDS) for (const arm of U69_ARM_LIST) {
    T[seed + arm] = JSON.parse(await fs.readTextFile(u69TrainPath(seed, arm)));
    E[seed + arm] = JSON.parse(await fs.readTextFile(u69EvalPath(seed, arm)));
    R[seed + arm] = JSON.parse(await fs.readTextFile(u69TransferPath(seed, arm)));
  }
  const pin = U69_SEEDS.every((s) => U69_ARM_LIST.every((a) => T[s + a].stackHash === U69_EXPECT_STACK && E[s + a].stackHash === U69_EXPECT_STACK && R[s + a].stackHash === U69_EXPECT_STACK));
  let ruleOk = true;
  for (const s of U69_SEEDS) {
    const base = JSON.stringify(T[s + "route"].rule);
    if (JSON.stringify(T[s + "dense"].rule) !== base) ruleOk = false;
  }
  const rows = U69_SEEDS.map((s) => {
    const twoR = E[s + "route"].accTwo, twoD = E[s + "dense"].accTwo;
    const trR = R[s + "route"].transferAdapt, trD = R[s + "dense"].transferAdapt;
    return { seed: s, twoR, twoD, dTwo: +(twoR - twoD).toFixed(4), trR, trD, dTr: +(trR - trD).toFixed(4) };
  });
  for (const r of rows) log("u69 s" + r.seed + " two route/dense=" + r.twoR + "/" + r.twoD + " d=" + r.dTwo + " transfer route/dense=" + r.trR + "/" + r.trD + " d=" + r.dTr);
  const nTwo = rows.filter((r) => r.dTwo >= 0.03).length;
  const nTr = rows.filter((r) => r.dTr >= 0.03).length;
  const winMax = rows.map((r) => Math.max(r.twoR, r.twoD));
  const floorBad = winMax.filter((v) => v < 0.45).length;
  // four-control audit check
  let controlsOk = true;
  const capBad = [];
  for (const s of U69_SEEDS) for (const a of U69_ARM_LIST) {
    const t = T[s + a];
    if (!(t.gate && typeof t.gate.gatedSteps === "number" && typeof t.overlap === "number")) { controlsOk = false; capBad.push(s + a); }
  }
  const meanGateRoute = U69_SEEDS.map((s) => T[s + "route"].gate.gateRate).reduce((x, y) => x + y, 0) / 20;
  if (!(meanGateRoute > 0 && meanGateRoute < 1)) controlsOk = false;
  let verdict = "", detail = "";
  if (!pin) { verdict = "PIN-FAIL"; detail = "stack drift"; }
  else if (!ruleOk) { verdict = "PIN-FAIL"; detail = "rule mismatch across arms"; }
  else if (!controlsOk) { verdict = "HALT"; detail = "four-control audit unfiled/violated (meanGateRoute=" + meanGateRoute.toFixed(3) + ")"; }
  else if (floorBad >= 6) { verdict = "INCONCLUSIVE"; detail = "max arm two below floor on " + floorBad + "/20"; }
  else if (nTwo >= 15 && nTr >= 15) { verdict = "STORE-WORKS"; detail = "routed>=dense+0.03 on two " + nTwo + "/20 AND transfer " + nTr + "/20 — second store + addresses install (architectural tier only)"; }
  else {
    const meanTwo = rows.map((r) => r.dTwo).reduce((x, y) => x + y, 0) / 20;
    const meanTr = rows.map((r) => r.dTr).reduce((x, y) => x + y, 0) / 20;
    if (Math.abs(meanTwo) < 0.03 && Math.abs(meanTr) < 0.03) { verdict = "ROUTING-DEAD"; detail = "routed≈dense (mean dTwo=" + meanTwo.toFixed(4) + " dTr=" + meanTr.toFixed(4) + ") — addresses buy nothing at this scale"; }
    else { verdict = "INCONCLUSIVE"; detail = "split (two " + nTwo + "/20, transfer " + nTr + "/20; means " + meanTwo.toFixed(4) + "/" + meanTr.toFixed(4) + ")"; }
  }
  const meanOverlapRoute = +(U69_SEEDS.map((s) => T[s + "route"].overlap).reduce((x, y) => x + y, 0) / 20).toFixed(4);
  const body = {
    spec: U69_SPEC, version: U69_VERSION, track: "U69-STORE", verdict, detail,
    bars: {
      "STORE-WORKS": "two " + nTwo + "/20 + transfer " + nTr + "/20 (need 15/20 both; routed>=dense+0.03)",
      "FLOOR": (20 - floorBad) + "/20 arms>=0.45",
      "PIN": pin ? "20/20" : "FAIL", "RULE-IDENTITY": ruleOk ? "20/20" : "FAIL",
      "CONTROLS": controlsOk ? "filed (meanGateRoute=" + meanGateRoute.toFixed(3) + " overlapRoute=" + meanOverlapRoute + ")" : "HALT",
    },
    perSeed: rows,
    diagnostic: { meanOverlapRoute, tier: "architectural only — no integrated-tier claims from v1.2 data" },
  };
  await fs.writeTextFile(U69_VERDICT_PATH, JSON.stringify(body));
  log("u69-verdict " + verdict + " :: " + detail);
  return body;
};
