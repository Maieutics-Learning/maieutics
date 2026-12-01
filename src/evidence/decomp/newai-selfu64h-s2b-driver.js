// U64h-S2B driver v1.1 (NEW math signals on fresh s140-159, zero reuse of W1 seeds).
// Spec: src/evidence/decomp/self-u64h-s2b-prereg-v1.1.md EXACT (battery CLOSED).
// Design: F1 base signals (verbatim) + composite per-slot values (frozen edge rules
// below) x R1 800st-train/150-slot-exam harness (verbatim) with S2B streams.
// Scoring: CORRECTED ONLY. Streams: S2B_E1_BASE=54100 paired across cells.
// Ledgers/trunks to scratch (src 10k cap — src gets W0/W1-summary/verdict only).
// RUN (execute_js, ONLY under battery-closed v1.1):
//   const src = await fs.readTextFile("src/evidence/decomp/newai-selfu64h-s2b-driver.js");
//   (0, eval)(src + "\n//# sourceURL=newai-selfu64h-s2b-driver.js");
//   await globalThis.SelfU64hS2bInit(fs);
//   await globalThis.runS2bWave0(fs, log);
//   await globalThis.runS2bWave1(fs, log, {only:[...]});
globalThis.SelfU64hS2bInit = async function (fs) {
  const bsrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64b-driver.js");
  (0, eval)(bsrc + "\n//# sourceURL=newai-selfu64b-driver.js");
  const usrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64-driver.js");
  (0, eval)(usrc + "\n//# sourceURL=newai-selfu64-driver.js");
  await globalThis.SelfU64bInit(fs);
  for (const f of ["u64DietSingle", "u43ScoreRow", "u46AlignedDraws",
    "u64bLoadModel", "u64bReplayRule", "u64bBuildMasks", "u64bHeads",
    "u33StackHash", "u32FreshStack", "u32SnapshotParams",
    "u64Rule", "u64SeedStreams", "u64TrainOneStep",
    "inSeqMakeModel", "inSeqForward", "inMeanLogits", "inMeanCos"]) {
    let present = typeof globalThis[f] !== "undefined";
    if (!present) { try { present = (0, eval)("typeof " + f) !== "undefined"; } catch (e) { present = false; } }
    if (!present) throw new Error("S2B stack load failed: " + f);
  }
};
const S2B_STACK_LOCAL = "258d2f060684ce382778e203959ab791abb5df79af174deef19ff568886d4d6e";
const S2B_E1_BASE = 54100, S2B_EVAL_MASK = 91000;
const S2B_C = 6, S2B_BURN = 8, S2B_REFR = 20, S2B_CAP = 6;
const S2B_EPS = 1e-6, S2B_STDFLOOR = 1e-3, S2B_LAM = 1;
const S2B_SEEDS = [140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159];
const S2B_TRAIN_OFFSET = 101, S2B_STABLE_TRAIN_OFFSET = 1000;
const S2B_WAVE0_PATH = "src/evidence/decomp/d-newai-self-u64h-s2b-wave0.json";
// Simulator cells: 16 arithmetic + c26c + m24 + m33 (gate members) = 19
function s2bCellMatrix() {
  return [
    {code:"n01", sig:"dMomN_S", k:2, rule:"elev"}, {code:"n02", sig:"dMomN_S", k:1, rule:"elev"},
    {code:"n03", sig:"nMomN", k:2, rule:"elev"}, {code:"n04", sig:"nMomN", k:1, rule:"elev"},
    {code:"n05", sig:"k2mk1", k:2, rule:"elev"}, {code:"n06", sig:"mMom_ent", k:2, rule:"elev"},
    {code:"n07", sig:"mMom_ent", k:1, rule:"collapse"}, {code:"n08", sig:"pickPlus", k:2, rule:"collapse"},
    {code:"n09", sig:"spreadGap", k:1, rule:"elev"}, {code:"n10", sig:"floorGap", k:2, rule:"elev"},
    {code:"n11", sig:"errPlus", k:2, rule:"elev"}, {code:"n12", sig:"zMomN", k:2, rule:"elev"},
    {code:"n13", sig:"zEntSN", k:1, rule:"collapse"}, {code:"n14", sig:"deltaMomN", k:1, rule:"elev"},
    {code:"n15", sig:"deltaEntSN", k:1, rule:"collapse"}, {code:"n16", sig:"deltaMinS", k:1, rule:"collapse"},
    {code:"c26c", sig:"marginN", k:2, rule:"elev"},
    {code:"m24", sig:"marginN", k:1, rule:"elev"}, {code:"m33", sig:"entSN", k:1, rule:"collapse"},
  ];
}
// LLR derived cells (no simulator; post-processing of member ledgers w/ frozen weights)
function s2bLlrDefs() {
  return [
    {code:"LLR6", members:["c26c","m24","m22x","m15x","m13x","m07x"]},
    {code:"LLR7a", members:["c26c","m24","m08x","m22x","m15x","m13x","m07x"]},
    {code:"LLR7b", members:["c26c","m33","m22x","m15x","m04x","m07x"]},
  ];
}
function s2bBaseSigs() {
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
// Composite per-slot value. H = {marginN:[],marginS:[],meanN:[],entSN:[],pickedS:[],minS:[],stdS:[],scrErr:[]}
// Edge rules (frozen): delta=0 at t=0; trailing stats over available (min 1); z uses
// running pass-mean for t<8 (trigger only t>=8 uses frozen pass mean); B0comp = mean
// composite over 0..7 with same edges. No future peeking.
function s2bCompValue(cellSig, rec, H, B) {
  const S = s2bBaseSigs();
  const b = {};
  for (const k of Object.keys(S)) b[k] = S[k](rec);
  const last = (a) => a.length ? a[a.length - 1] : b.marginN;
  const meanLast = (a, k) => { const s = a.slice(-k); if (!s.length) return 0; return s.reduce((x,y)=>x+y,0)/s.length; };
  const stdLast = (a, k) => { const s = a.slice(-k); if (s.length < 2) return 1; const m = s.reduce((x,y)=>x+y,0)/s.length; return Math.sqrt(s.reduce((x,y)=>x+(y-m)*(y-m),0)/s.length); };
  switch (cellSig) {
    case "marginN": return b.marginN;
    case "entSN": return b.entSN;
    case "dMomN_S": return b.marginN - b.marginS;
    case "nMomN": return b.marginN / (b.meanN + S2B_EPS);
    case "k2mk1": { const m2 = meanLast([...H.marginN, b.marginN], 2); return b.marginN - m2 + (b.marginN - last(H.marginN)) / 2 * 0 + (b.marginN - m2); }
    case "mMom_ent": return b.marginN - S2B_LAM * b.entSN;
    case "pickPlus": return b.marginN - b.pickedS;
    case "spreadGap": return b.stdS - b.marginS;
    case "floorGap": return b.minS + b.marginN;
    case "errPlus": return b.scrErr + b.marginN;
    case "zMomN": { const B0 = (B && B.marginN != null) ? B.marginN : b.marginN; const sd = Math.max(stdLast([...H.marginN, b.marginN], 8), S2B_STDFLOOR); return (b.marginN - B0) / sd; }
    case "zEntSN": { const B0 = (B && B.entSN != null) ? B.entSN : b.entSN; const sd = Math.max(stdLast([...H.entSN, b.entSN], 8), S2B_STDFLOOR); return (b.entSN - B0) / sd; }
    case "deltaMomN": return H.marginN.length ? b.marginN - last(H.marginN) : 0;
    case "deltaEntSN": return H.entSN.length ? b.entSN - last(H.entSN) : 0;
    case "deltaMinS": return H.minS.length ? b.minS - last(H.minS) : 0;
    default: throw new Error("S2B HALT: unknown compsig " + cellSig);
  }
}
function s2bShouldFire(hist, t, B0, lastFire, nFire, cell) {
  if (t < S2B_BURN) return false;
  if (nFire >= S2B_CAP) return false;
  if (lastFire >= 0 && t - lastFire < S2B_REFR) return false;
  const k = cell.k;
  let mn = Infinity, mx = -Infinity, sum = 0;
  for (let j = t - k + 1; j <= t; j++) { const v = hist[j]; sum += v; if (v < mn) mn = v; if (v > mx) mx = v; }
  const mean = sum / k;
  if (cell.rule === "elev") return (mean > 2 * B0) && (mn > B0);
  return (mean < 0.5 * B0) && (mx < B0);
}
function s2bScore(triggers) {
  let hits = 0; const winHit = {};
  for (const pt of triggers) { const w = Math.floor(pt / 50), tt = pt % 50; if (tt + 1 <= 20) { hits++; winHit[w] = true; } }
  const bins = [!!winHit[0], !!winHit[1], !!winHit[2]];
  return { hits, falseAlarms: triggers.length - hits, detectRate: +((bins[0] + bins[1] + bins[2]) / 3).toFixed(4), winHit: bins };
}
function s2bTrunkPath(arm, seed) { return "scratch/sib2-trunks/d-newai-self-u64h-s2b-trunk-" + arm + "-s" + seed + ".json"; }
function s2bLedgerPath(code, arm, seed) { return "scratch/sib2-ledgers/d-newai-self-u64h-s2b-" + code + "-" + arm + "-s" + seed + ".json"; }
function s2bStableRule(G, seed) {
  const base = u64Rule(G, seed);
  const h0 = base.hotSeq[0];
  return { hotSeq: [h0, h0, h0, h0], b: base.b.slice(), shSteps: base.shSteps.slice() };
}
function s2bExam(G, trunk, arm, seed, cell) {
  if (arm === "stable") {
    const hs = trunk.rule.hotSeq;
    if (!(hs.length === 4 && hs.every((h) => h[0] === hs[0][0] && h[1] === hs[0][1]))) throw new Error("S2B HALT: stable not constant s" + seed);
    if (trunk.spec && trunk.spec.indexOf("s2b") >= 0) {
      const base = u64Rule(G, seed), h0 = base.hotSeq[0];
      if (!(hs.every((h) => h[0] === h0[0] && h[1] === h0[1]))) throw new Error("S2B HALT: stable h0 drift s" + seed);
      if (JSON.stringify(trunk.rule.b) !== JSON.stringify(base.b)) throw new Error("S2B HALT: stable b drift s" + seed);
    }
  } else { u64bReplayRule(G, seed, trunk.rule); }
  const M = u64bLoadModel(G, trunk);
  const masks = u64bBuildMasks(G, S2B_EVAL_MASK, seed);
  const dataRng = G.makeRng(S2B_E1_BASE + seed * 104729 + 55 + (arm === "stable" ? 1 : 0));
  const H = { marginN: [], marginS: [], meanN: [], entSN: [], pickedS: [], minS: [], stdS: [], scrErr: [] };
  const S = s2bBaseSigs();
  const qk = new Map(); const trig = []; let lastFire = -1;
  // Single pass, filed E1 mechanics verbatim: fire evaluated INLINE per slot and
  // qk.clear() feeds back into subsequent candidates (two-stage accumulation
  // violated this — fixed here). B0s frozen at first trigger-eligible slot from
  // pass slots 0..7 (causal; no triggers exist before BURN). comp for pass slots
  // uses null-edge B (z=0); B0comp = mean of those pass comps. compHist holds
  // every slot's composite so trailing-k fire checks are exact. No peeking.
  const basePass = { marginN: [], marginS: [], meanN: [], entSN: [], pickedS: [], minS: [], stdS: [], scrErr: [] };
  const compHist = []; const compPass = [];
  let B0 = 0, Bf = null, frozen = false;
  for (let w = 0; w < 3; w++) {
    const hot = trunk.rule.hotSeq[w + 1] || trunk.rule.hotSeq[3];
    for (let t = 0; t < 50; t++) {
      const pt = w * 50 + t;
      const step = trunk.rule.b[w] + 1 + t;
      const cands = []; for (let c = 0; c < 6; c++) cands.push(u64DietSingle(dataRng, trunk.rule, step));
      const rs = cands.map((e) => u43ScoreRow(M, e, qk, masks));
      const sn = rs.map((r) => r.s * r.n);
      u46AlignedDraws(dataRng);
      let pi = 0; for (let c = 1; c < 6; c++) if (sn[c] > sn[pi]) pi = c;
      const h = u64bHeads(M, cands[pi], masks);
      const recd = { s: rs.map((r) => r.s), n: rs.map((r) => r.n), pi, scr: h.scr };
      const b = {}; for (const k of Object.keys(S)) b[k] = S[k](recd);
      if (pt < S2B_BURN) {
        const comp = s2bCompValue(cell.sig, recd, H, null);
        compHist.push(comp);
        compPass.push(comp);
        for (const k of Object.keys(basePass)) basePass[k].push(b[k]);
        for (const k of Object.keys(H)) H[k].push(b[k]);
      } else {
        if (!frozen) {
          const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
          Bf = {}; for (const k of Object.keys(basePass)) Bf[k] = mean(basePass[k]);
          B0 = compPass.reduce((x, y) => x + y, 0) / compPass.length;
          frozen = true;
        }
        const comp = s2bCompValue(cell.sig, recd, H, Bf);
        compHist.push(comp);
        for (const k of Object.keys(H)) H[k].push(b[k]);
        if (trig.length < S2B_CAP && (lastFire < 0 || pt - lastFire >= S2B_REFR)) {
          const k = cell.k; let mn = Infinity, mx = -Infinity, sum = 0;
          for (let j = compHist.length - k; j < compHist.length; j++) { const v = compHist[j]; sum += v; if (v < mn) mn = v; if (v > mx) mx = v; }
          const mean = sum / k;
          const f = cell.rule === "elev" ? (mean > 2 * B0 && mn > B0) : (mean < 0.5 * B0 && mx < B0);
          if (f) { trig.push(pt); lastFire = pt; qk.clear(); }
        }
      }
      qk.set(cands[pi].qk, (qk.get(cands[pi].qk) || 0) + 1);
    }
  }
  const sc = s2bScore(trig);
  // B0 per component (ledger reproducibility): base pass means frozen above
  const B0rep = { comp: +B0.toFixed(4) };
  if (Bf) for (const k of Object.keys(Bf)) B0rep[k] = +Bf[k].toFixed(4);
  return { cell: cell.code, sig: cell.sig, k: cell.k, rule: cell.rule, arm, seed, triggers: trig, nTriggers: trig.length, hits: sc.hits, falseAlarms: sc.falseAlarms, detectRate: sc.detectRate, winHit: sc.winHit, B0: +B0.toFixed(4), B0rep, scorable: true,
    signalPointer: "newai-selfu64h-s2b-driver.js:s2bCompValue:" + cell.sig + "|fire:k=" + cell.k + "_" + cell.rule };
}
function s2bCanned() {
  const cells = s2bCellMatrix(); let n = 0;
  for (const cell of cells) {
    const B0 = 1.0, vec = []; for (let t = 0; t < 40; t++) vec.push(B0);
    const mag = cell.rule === "elev" ? 5 * B0 : 0.1 * B0;
    for (let t = 20; t <= 20 + cell.k; t++) vec[t] = mag;
    const fires = []; let last = -1;
    for (let t = 8; t < 40; t++) {
      if (fires.length >= 6) break; if (last >= 0 && t - last < 20) continue;
      const k = cell.k; let mn = Infinity, mx = -Infinity, sum = 0;
      for (let j = t - k + 1; j <= t; j++) { const v = vec[j]; sum += v; if (v < mn) mn = v; if (v > mx) mx = v; }
      const mean = sum / k; const f = cell.rule === "elev" ? (mean > 2 * B0 && mn > B0) : (mean < 0.5 * B0 && mx < B0);
      if (f) { fires.push(t); last = t; }
    }
    if (!(fires.length >= 1 && fires[0] >= 20 && fires[0] <= 20 + cell.k)) throw new Error("S2B Wave-0 HALT: canned burst no-fire " + cell.code);
    const flat = []; for (let t = 0; t < 40; t++) flat.push(B0);
    const ff = []; let l2 = -1;
    for (let t = 8; t < 40; t++) {
      if (ff.length >= 6) break; if (l2 >= 0 && t - l2 < 20) continue;
      const k = cell.k; let mn = Infinity, mx = -Infinity, sum = 0;
      for (let j = t - k + 1; j <= t; j++) { const v = flat[j]; sum += v; if (v < mn) mn = v; if (v > mx) mx = v; }
      const mean = sum / k; const f = cell.rule === "elev" ? (mean > 2 * B0 && mn > B0) : (mean < 0.5 * B0 && mx < B0);
      if (f) { ff.push(t); l2 = t; }
    }
    if (ff.length !== 0) throw new Error("S2B Wave-0 HALT: canned flat fired " + cell.code);
    // signal-unit spot check on reference rec (finite, no NaN)
    const rec = { s: [0.1, 0.5, 0.3, 0.9, 0.2, 0.4], n: [1.0, 1.5, 1.0, 2.0, 1.0, 1.2], pi: 3, scr: 1 };
    const H0 = { marginN: [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5], marginS: [0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4], meanN: [1.28, 1.28, 1.28, 1.28, 1.28, 1.28, 1.28, 1.28], entSN: [1.55, 1.55, 1.55, 1.55, 1.55, 1.55, 1.55, 1.55], pickedS: [0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9], minS: [0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1], stdS: [0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25], scrErr: [0, 0, 0, 0, 0, 0, 0, 0] };
    const v = s2bCompValue(cell.sig, rec, H0, { marginN: 0.5, entSN: 1.55 });
    if (!isFinite(v)) throw new Error("S2B Wave-0 HALT: comp non-finite " + cell.code);
    n++;
  }
  return n + "/" + cells.length + " canned + spot-checks";
}
function s2bInvariants() {
  const cases = [
    { trig: [5], hits: 1, fa: 0, det: 0.3333 }, { trig: [30], hits: 0, fa: 1, det: 0 },
    { trig: [19, 20], hits: 1, fa: 1, det: 0.3333 }, { trig: [], hits: 0, fa: 0, det: 0 },
  ];
  cases.forEach((c, i) => { const s = s2bScore(c.trig); if (s.hits !== c.hits || s.falseAlarms !== c.fa || Math.abs(s.detectRate - c.det) > 1e-4) throw new Error("S2B Wave-0 HALT: invariant " + (i + 1)); });
  return "4/4 invariants";
}
async function s2bExamHash(fs) {
  const sha = (0, eval)("u32Sha256Hex");
  const esrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64h-s2b-driver.js");
  const bsrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64b-driver.js");
  const usrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64-driver.js");
  const llr = JSON.parse(await fs.readTextFile("scratch/sib-math-table.json")).rates;
  const text = esrc + "\n" + bsrc + "\n" + usrc + "\nS2B_E1=54100|B8|R20|CAP6|EPS1e-6|STDF1e-3|LAM1\n" + JSON.stringify(s2bCellMatrix()) + "\n" + JSON.stringify(s2bLlrDefs()) + "\n" + JSON.stringify(llr);
  return { hash: await sha(text) };
}
async function s2bTrainTrunk(G, fs, log, arm, seed) {
  const lp = s2bTrunkPath(arm, seed);
  try { const prev = JSON.parse(await fs.readTextFile(lp)); if (prev && prev.verdict === "COMPLETE") { log(lp + " exists, skip"); return prev; } } catch (e) {}
  const t = await globalThis.u32FreshStack(fs, seed);
  const S = u64SeedStreams(seed);
  t.dataRng = G.makeRng(S.data + (arm === "stable" ? S2B_STABLE_TRAIN_OFFSET : S2B_TRAIN_OFFSET));
  const rule = arm === "stable" ? s2bStableRule(G, seed) : u64Rule(G, seed);
  const P0 = globalThis.u32SnapshotParams(t.M);
  const qkCount = new Map(); const adapt = { hit: [0, 0, 0, 0], n: [0, 0, 0, 0] };
  const sw = { ss: 9999, n: 0, h: 0 }; let curQ = u64Quarter(rule.b, 0);
  const steps = 800, t0 = Date.now(), curve = []; const K = 5, lam = 2.0;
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
    if (step % 200 === 0 || step === steps - 1) { curve.push({ step, loss: +r.loss.toFixed(6) }); log("s2b-train " + arm + " s" + seed + " " + step + "/800 loss=" + r.loss.toFixed(4)); }
  }
  const P = globalThis.u32SnapshotParams(t.M);
  const body = { spec: "self-u64h-s2b-prereg", version: "v1.1", arm, seed, steps, verdict: "COMPLETE", wallMs: Date.now() - t0, curve, rule: { hotSeq: rule.hotSeq, b: rule.b, shSteps: rule.shSteps }, P0, P };
  await fs.writeTextFile(lp, JSON.stringify(body));
  return body;
}
globalThis.runS2bWave0 = async function (fs, log, opts) {
  if (!(opts && opts.force)) { try { const prev = JSON.parse(await fs.readTextFile(S2B_WAVE0_PATH)); if (prev && prev.verdict === "COMPLETE") { log(S2B_WAVE0_PATH + " exists, skip"); return prev; } } catch (e) {} }
  const G = await globalThis.IntrinsicInit(fs);
  const h = await globalThis.u33StackHash(fs);
  if (h.hex !== S2B_STACK_LOCAL) throw new Error("S2B-PIN HALT: stack drift " + h.hex.slice(0, 16));
  log("s2b-wave0 PIN stack literal-match");
  const cells = s2bCellMatrix();
  if (cells.length > 40) throw new Error("S2B HALT: inventory>40");
  log("s2b-wave0 matrix " + cells.length + " sim cells + 3 LLR derived + 2 gates derived");
  log("s2b-wave0 canned: " + s2bCanned());
  log("s2b-wave0 " + s2bInvariants() + " + global-refractory per-slot lastFire (code-inspected)");
  const eh = await s2bExamHash(fs);
  log("s2b-wave0 examHash=" + eh.hash.slice(0, 16) + "... (covers LLR verbatim rates)");
  // twins on EXISTING s120 R1 trunks (no new train): determinism of 2 new cells + c26c
  const tsw = JSON.parse(await fs.readTextFile("src/evidence/decomp/d-newai-self-u64h-r1-trunk-switch-s120.json"));
  const tst = JSON.parse(await fs.readTextFile("src/evidence/decomp/d-newai-self-u64h-r1-trunk-stable-s120.json"));
  const remap = (tr) => ({ rule: tr.rule, P0: tr.P0, P: tr.P });
  const G2 = G;
  const e1 = s2bExam(G2, remap(tsw), "switch", 120, cells[0]), e2 = s2bExam(G2, remap(tsw), "switch", 120, cells[0]);
  const e3 = s2bExam(G2, remap(tst), "stable", 120, cells[5]), e4 = s2bExam(G2, remap(tst), "stable", 120, cells[5]);
  if (JSON.stringify(e1) !== JSON.stringify(e2) || JSON.stringify(e3) !== JSON.stringify(e4)) throw new Error("S2B Wave-0 HALT: nondeterminism");
  // R1 trunk remap check: u64bLoadModel expects {P0,P,...}? R1 trunks carry P0+P — remap keeps them.
  log("s2b-wave0 twins exact (n01 switch + n06 stable s120, incl compHist replay)");
  const llr = JSON.parse(await fs.readTextFile("scratch/sib-math-table.json")).rates;
  const body = { spec: "self-u64h-s2b-prereg", version: "v1.1", verdict: "COMPLETE", cells: cells.map(c=>c.code), llrMembers: s2bLlrDefs(), examHash: eh.hash, llrRatesHash: "verbatim-sib-math-table-rates" };
  await fs.writeTextFile(S2B_WAVE0_PATH, JSON.stringify(body));
  log("s2b-wave0 COMPLETE");
  return body;
};
globalThis.runS2bWave1 = async function (fs, log, opts) {
  const w0 = JSON.parse(await fs.readTextFile(S2B_WAVE0_PATH));
  if (!w0 || w0.verdict !== "COMPLETE") throw new Error("S2B HALT: W0 incomplete");
  const G = await globalThis.IntrinsicInit(fs);
  // trains first (skip-if-exists), chunkable by arm
  const arms = (opts && opts.arms) || ["switch", "stable"];
  const seeds = (opts && opts.seeds) || S2B_SEEDS;
  for (const arm of arms) for (const seed of seeds) await s2bTrainTrunk(G, fs, log, arm, seed);
  // exams
  const cells = s2bCellMatrix();
  const only = (opts && opts.only) || null;
  let n = 0;
  for (const cell of cells) {
    if (only && !only.includes(cell.code)) continue;
    for (const seed of seeds) for (const arm of arms) {
      const lp = s2bLedgerPath(cell.code, arm, seed);
      try { const prev = JSON.parse(await fs.readTextFile(lp)); if (prev && prev.verdict === "COMPLETE" && !(opts && opts.force)) continue; } catch (e) {}
      const trunk = JSON.parse(await fs.readTextFile(s2bTrunkPath(arm, seed)));
      const ex = s2bExam(G, trunk, arm, seed, cell);
      ex.spec = "self-u64h-s2b-prereg"; ex.version = "v1.1"; ex.verdict = "COMPLETE";
      await fs.writeTextFile(lp, JSON.stringify(ex));
      n++;
      if (n % 40 === 0) log("s2b-wave1 progress ledgers=" + n);
    }
  }
  log("s2b-wave1 done newLedgers=" + n);
  return { newLedgers: n };
};
