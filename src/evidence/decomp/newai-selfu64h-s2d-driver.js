// U64h-S2D driver v1.1 (frozen mush validation + n05/t03 calibration on fresh s180-199, zero reuse of W1 seeds).
// Spec: src/evidence/decomp/self-u64h-s2d-prereg-v1.1.md EXACT (battery CLOSED).
// Design: S2B base signals (verbatim) + 20 new per-slot values (frozen edge rules
// below) x R1 800st-train/150-slot-exam harness (verbatim) with S2C streams.
// Scoring: CORRECTED ONLY. Streams: S2D_E1_BASE=54300 paired across cells.
// Ledgers/trunks to scratch (src 10k cap — src gets W0/W1-summary/verdict only).
// RUN (execute_js, ONLY under battery-closed v1.1):
//   const src = await fs.readTextFile("src/evidence/decomp/newai-selfu64h-s2d-driver.js");
//   (0, eval)(src + "\n//# sourceURL=newai-selfu64h-s2d-driver.js");
//   await globalThis.SelfU64hS2dInit(fs);
//   await globalThis.runS2dWave0(fs, log);
//   await globalThis.runS2dWave1(fs, log, {only:[...]});
globalThis.SelfU64hS2dInit = async function (fs) {
  const bsrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64b-driver.js");
  (0, eval)(bsrc + "\n//# sourceURL=newai-selfu64b-driver.js");
  const usrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64-driver.js");
  (0, eval)(usrc + "\n//# sourceURL=newai-selfu64-driver.js");
  await globalThis.SelfU64bInit(fs);
  for (const f of ["u64DietSingle", "u43ScoreRow", "u46AlignedDraws",
    "u64bLoadModel", "u64bReplayRule", "u64bBuildMasks", "u64bHeads",
    "u33StackHash", "u32FreshStack", "u32SnapshotParams",
    "u64Rule", "u64SeedStreams", "u64TrainOneStep",
    "inSeqMakeModel", "inMeanLogits", "inMeanCos"]) {
    let present = typeof globalThis[f] !== "undefined";
    if (!present) { try { present = (0, eval)("typeof " + f) !== "undefined"; } catch (e) { present = false; } }
    if (!present) throw new Error("S2C stack load failed: " + f);
  }
};
const S2D_STACK_LOCAL = "258d2f060684ce382778e203959ab791abb5df79af174deef19ff568886d4d6e";
const S2D_E1_BASE = 54300, S2D_EVAL_MASK = 91000;
const S2D_C = 6, S2D_BURN = 8, S2D_REFR = 20, S2D_CAP = 6;
const S2D_EPS = 1e-6;
const S2D_SEEDS = [180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199];
const S2D_TRAIN_OFFSET = 101, S2D_STABLE_TRAIN_OFFSET = 1000;
const S2D_WAVE0_PATH = "src/evidence/decomp/d-newai-self-u64h-s2d-wave0.json";
function s2dCellMatrix() {
  return [
    {code:"n05", sig:"k2mk1", k:2, rule:"elev"}, {code:"t03", sig:"streakUpN", k:2, rule:"elev"},
    {code:"n12", sig:"zMomN", k:2, rule:"elev"}, {code:"n03", sig:"nMomN", k:2, rule:"elev"},
    {code:"c26c", sig:"marginN", k:2, rule:"elev"}, {code:"p01", sig:"pickedN", k:2, rule:"elev"},
    {code:"p04", sig:"meanN", k:2, rule:"elev"}, {code:"r04", sig:"switchPair", k:2, rule:"elev"},
  ];
}
// S2D-M frozen combinators (B6 verbatim, hash-pinned in W0)
function s2dMushDefs() {
  return [
    {code:"F1", mode:"veto", members:["n12","p01"], primary:"n12"},
    {code:"F2", mode:"veto", members:["n05","p01"], primary:"n05"},
    {code:"F3", mode:"veto", members:["n05","p04"], primary:"n05"},
    {code:"F4", mode:"maj2", members:["n12","n03","n05"]},
    {code:"F5", mode:"maj3", members:["n12","n03","n05"]},
    {code:"F6", mode:"veto", members:["t03","r04"], primary:"t03"},
  ];
}
function s2dBaseSigs() {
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
// Composite per-slot value. H = base histories (arrays of prior slots only),
// piHist = prior pi values, B = pass-mean dict (B0 components, null-edge for pass).
// Edge rules (frozen): t=0 switch=0; trailing over available (min 1); streak 0 at
// t=0; slope 0 if <2 points; B0comp = mean of pass comps. No future peeking.
function s2dCompValue(cellSig, rec, H, piHist, B) {
  const S = s2dBaseSigs();
  const b = {};
  for (const k of Object.keys(S)) b[k] = S[k](rec);
  const sn = rec.s.map((v, i) => v * rec.n[i]);
  let maxSN = -Infinity, secondSN = -Infinity, sumSN = 0;
  for (const v of sn) { sumSN += v; if (v > maxSN) { secondSN = maxSN; maxSN = v; } else if (v > secondSN) secondSN = v; }
  if (secondSN === -Infinity) secondSN = maxSN;
  const last = (a) => a.length ? a[a.length - 1] : null;
  const tail = (a, cur, k) => { const arr = a.slice(-(k - 1)); arr.push(cur); return arr; };
  const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  const std = (a) => { if (a.length < 2) return 0; const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) * (y - m), 0) / a.length); };
  const fullPi = piHist.concat([rec.pi]);
  const sw = (piHist.length && piHist[piHist.length - 1] !== rec.pi) ? 1 : 0;
  const churn = (() => { const k = Math.min(8, fullPi.length - 1); let c = 0; for (let i = fullPi.length - k; i < fullPi.length; i++) if (fullPi[i] !== fullPi[i - 1]) c++; return c; })();
  const streak = (() => { const arr = H.marginN.concat([b.marginN]); let c = 0; for (let i = arr.length - 1; i > 0; i--) { if (arr[i] > arr[i - 1]) c++; else break; } return c; })();
  const slopeAbs = (() => { const arr = H.marginN.slice(-3).concat([b.marginN]); const m = arr.length; if (m < 2) return 0; let sx = 0, sy = 0, sxy = 0, sx2 = 0; for (let i = 0; i < m; i++) { sx += i; sy += arr[i]; sxy += i * arr[i]; sx2 += i * i; } const den = m * sx2 - sx * sx; if (den === 0) return 0; return Math.abs((m * sxy - sx * sy) / den); })();
  const countGreater = (arr, v) => arr.filter((x) => x > v).length;
  switch (cellSig) {
    case "marginN": return b.marginN;
    case "meanN": return b.meanN;
    case "pickedN": return rec.n[rec.pi];
    case "minN": return Math.min(...rec.n);
    case "rangeN": return Math.max(...rec.n) - Math.min(...rec.n);
    case "pickLiftN": return rec.n[rec.pi] - Math.min(...rec.n);
    case "decideSN": return maxSN - secondSN;
    case "contestSN": return maxSN - secondSN;
    case "consensusSN": return sumSN !== 0 ? maxSN / sumSN : 0;
    case "regretS": { let mx = -Infinity; for (let c = 0; c < 6; c++) if (c !== rec.pi && rec.s[c] > mx) mx = rec.s[c]; return Math.max(0, mx - rec.s[rec.pi]); }
    case "rankTopS": return 6 - countGreater(rec.s, rec.s[rec.pi]);
    case "rankTopN": return 6 - countGreater(rec.n, rec.n[rec.pi]);
    case "switchPair": return sw;
    case "churn8": return churn;
    case "streakUpN": return streak;
    case "trailStdN8": return std(tail(H.marginN, b.marginN, 8));
    case "trailStdS8": return std(tail(H.marginS, b.marginS, 8));
    case "trailStdEnt8": return std(tail(H.entSN, b.entSN, 8));
    case "trailRangeN8": { const a = tail(H.marginN, b.marginN, 8); return Math.max(...a) - Math.min(...a); }
    case "dropN8": { const a = tail(H.marginN, b.marginN, 8); return Math.max(...a) - b.marginN; }
    case "slopeAbsN4": return slopeAbs;
    case "nMomN": return b.marginN / (b.meanN + S2D_EPS);
    case "k2mk1": { const arr = H.marginN.concat([b.marginN]); const m2 = mean(arr.slice(-2)); return b.marginN - m2 + (b.marginN - m2); }
    case "zMomN": {
      const B0 = (B && B.marginN != null) ? B.marginN : b.marginN;
      const arr = H.marginN.concat([b.marginN]).slice(-8);
      let sd = 1; if (arr.length >= 2) { const m = mean(arr); sd = Math.sqrt(arr.reduce((x, y) => x + (y - m) * (y - m), 0) / arr.length); }
      sd = Math.max(sd, 1e-3); return (b.marginN - B0) / sd;
    }
    default: throw new Error("S2D HALT: unknown compsig " + cellSig);
  }
}
function s2dScore(triggers) {
  let hits = 0; const winHit = {};
  for (const pt of triggers) { const w = Math.floor(pt / 50), tt = pt % 50; if (tt + 1 <= 20) { hits++; winHit[w] = true; } }
  const bins = [!!winHit[0], !!winHit[1], !!winHit[2]];
  return { hits, falseAlarms: triggers.length - hits, detectRate: +((bins[0] + bins[1] + bins[2]) / 3).toFixed(4), winHit: bins };
}
function s2dTrunkPath(arm, seed) { return "scratch/sib4-trunks/d-newai-self-u64h-s2c-trunk-" + arm + "-s" + seed + ".json"; }
function s2dLedgerPath(code, arm, seed) { return "scratch/sib4-ledgers/d-newai-self-u64h-s2c-" + code + "-" + arm + "-s" + seed + ".json"; }
function s2dStableRule(G, seed) {
  const base = u64Rule(G, seed);
  const h0 = base.hotSeq[0];
  return { hotSeq: [h0, h0, h0, h0], b: base.b.slice(), shSteps: base.shSteps.slice() };
}
function s2dExam(G, trunk, arm, seed, cell, ebase) {
  if (arm === "stable") {
    const hs = trunk.rule.hotSeq;
    if (!(hs.length === 4 && hs.every((h) => h[0] === hs[0][0] && h[1] === hs[0][1]))) throw new Error("S2D HALT: stable not constant s" + seed);
  } else { u64bReplayRule(G, seed, trunk.rule); }
  const M = u64bLoadModel(G, trunk);
  const masks = u64bBuildMasks(G, S2D_EVAL_MASK, seed);
  const dataRng = G.makeRng((ebase || S2D_E1_BASE) + seed * 104729 + 55 + (arm === "stable" ? 1 : 0));
  const H = { marginN: [], marginS: [], meanN: [], entSN: [], pickedS: [], minS: [], stdS: [], scrErr: [] };
  const S = s2dBaseSigs();
  const qk = new Map(); const trig = []; let lastFire = -1;
  const piHist = [];
  const basePass = { marginN: [], marginS: [], meanN: [], entSN: [], pickedS: [], minS: [], stdS: [], scrErr: [] };
  const compHist = []; const compPass = [];
  let B0 = 0, Bf = null, frozen = false;
  for (let w = 0; w < 3; w++) {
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
      if (pt < S2D_BURN) {
        const comp = s2dCompValue(cell.sig, recd, H, piHist, null);
        compHist.push(comp);
        compPass.push(comp);
        for (const k of Object.keys(basePass)) basePass[k].push(b[k]);
        for (const k of Object.keys(H)) H[k].push(b[k]);
        piHist.push(pi);
      } else {
        if (!frozen) {
          const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
          Bf = {}; for (const k of Object.keys(basePass)) Bf[k] = mean(basePass[k]);
          B0 = compPass.reduce((x, y) => x + y, 0) / compPass.length;
          frozen = true;
        }
        const comp = s2dCompValue(cell.sig, recd, H, piHist, Bf);
        compHist.push(comp);
        for (const k of Object.keys(H)) H[k].push(b[k]);
        piHist.push(pi);
        if (trig.length < S2D_CAP && (lastFire < 0 || pt - lastFire >= S2D_REFR)) {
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
  const sc = s2dScore(trig);
  const B0rep = { comp: +B0.toFixed(4) };
  if (Bf) for (const k of Object.keys(Bf)) B0rep[k] = +Bf[k].toFixed(4);
  return { cell: cell.code, sig: cell.sig, k: cell.k, rule: cell.rule, arm, seed, triggers: trig, nTriggers: trig.length, hits: sc.hits, falseAlarms: sc.falseAlarms, detectRate: sc.detectRate, winHit: sc.winHit, B0: +B0.toFixed(4), B0rep, scorable: true,
    signalPointer: "newai-selfu64h-s2d-driver.js:s2dCompValue:" + cell.sig + "|fire:k=" + cell.k + "_" + cell.rule };
}
function s2dCanned() {
  const cells = s2dCellMatrix(); let n = 0;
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
    if (!(fires.length >= 1 && fires[0] >= 20 && fires[0] <= 20 + cell.k)) throw new Error("S2D Wave-0 HALT: canned burst no-fire " + cell.code);
    const flat = []; for (let t = 0; t < 40; t++) flat.push(B0);
    const ff = []; let l2 = -1;
    for (let t = 8; t < 40; t++) {
      if (ff.length >= 6) break; if (l2 >= 0 && t - l2 < 20) continue;
      const k = cell.k; let mn = Infinity, mx = -Infinity, sum = 0;
      for (let j = t - k + 1; j <= t; j++) { const v = flat[j]; sum += v; if (v < mn) mn = v; if (v > mx) mx = v; }
      const mean = sum / k; const f = cell.rule === "elev" ? (mean > 2 * B0 && mn > B0) : (mean < 0.5 * B0 && mx < B0);
      if (f) { ff.push(t); l2 = t; }
    }
    if (ff.length !== 0) throw new Error("S2D Wave-0 HALT: canned flat fired " + cell.code);
    const rec = { s: [0.1, 0.5, 0.3, 0.9, 0.2, 0.4], n: [1.0, 1.5, 1.0, 2.0, 1.0, 1.2], pi: 3, scr: 1 };
    const H0 = { marginN: [0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5], marginS: [0.4,0.4,0.4,0.4,0.4,0.4,0.4,0.4], meanN: [1.28,1.28,1.28,1.28,1.28,1.28,1.28,1.28], entSN: [1.55,1.55,1.55,1.55,1.55,1.55,1.55,1.55], pickedS: [0.9,0.9,0.9,0.9,0.9,0.9,0.9,0.9], minS: [0.1,0.1,0.1,0.1,0.1,0.1,0.1,0.1], stdS: [0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25], scrErr: [0,0,0,0,0,0,0,0] };
    const v = s2dCompValue(cell.sig, rec, H0, [3,3,3,3,3,3,3,3], { marginN: 0.5, entSN: 1.55 });
    if (!isFinite(v)) throw new Error("S2D Wave-0 HALT: comp non-finite " + cell.code);
    n++;
  }
  // edge-proof samples for switch/churn/streak/slope (C2)
  const He = { marginN: [0.5,0.6,0.7], marginS: [0.4,0.4,0.4], meanN: [1,1,1], entSN: [1.5,1.5,1.5], pickedS: [0.5,0.5,0.5], minS: [0.1,0.1,0.1], stdS: [0.2,0.2,0.2], scrErr: [0,0,0] };
  const re = { s: [0.1,0.5,0.3,0.9,0.2,0.4], n: [1.0,1.5,1.0,2.0,1.0,1.2], pi: 2, scr: 1 };
  const sw1 = s2dCompValue("switchPair", re, He, [3,3,3], null);
  const sw0 = s2dCompValue("switchPair", { s: re.s, n: re.n, pi: 3, scr: 1 }, He, [3,3,3], null);
  if (!(sw1 === 1 && sw0 === 0)) throw new Error("S2D Wave-0 HALT: switch edge");
  const ch = s2dCompValue("churn8", re, He, [1,2,2,3,3,3,2,3], null);
  if (!(ch >= 3)) throw new Error("S2D Wave-0 HALT: churn edge");
  return n + "/" + cells.length + " canned + spot-checks + switch/churn edges";
}
function s2dInvariants() {
  const cases = [
    { trig: [5], hits: 1, fa: 0, det: 0.3333 }, { trig: [30], hits: 0, fa: 1, det: 0 },
    { trig: [19, 20], hits: 1, fa: 1, det: 0.3333 }, { trig: [], hits: 0, fa: 0, det: 0 },
  ];
  cases.forEach((c, i) => { const s = s2dScore(c.trig); if (s.hits !== c.hits || s.falseAlarms !== c.fa || Math.abs(s.detectRate - c.det) > 1e-4) throw new Error("S2D Wave-0 HALT: invariant " + (i + 1)); });
  return "4/4 invariants";
}
async function s2dExamHash(fs) {
  const sha = (0, eval)("u32Sha256Hex");
  const esrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64h-s2d-driver.js");
  const bsrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64b-driver.js");
  const usrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64-driver.js");
  const mushT = await fs.readTextFile("scratch/sib3-mush-table.json");
  const freshT = await fs.readTextFile("scratch/sib3-fresh-mush.json");
  const text = esrc + "\n" + bsrc + "\n" + usrc + "\nS2D_E1=54300|B8|R20|CAP6|EPS1e-6\n" + JSON.stringify(s2dCellMatrix()) + "\n" + JSON.stringify(s2dMushDefs()) + "\n" + mushT + "\n" + freshT;
  return { hash: await sha(text) };
}
async function s2dTrainTrunk(G, fs, log, arm, seed) {
  const lp = s2dTrunkPath(arm, seed);
  try { const prev = JSON.parse(await fs.readTextFile(lp)); if (prev && prev.verdict === "COMPLETE") { log(lp + " exists, skip"); return prev; } } catch (e) {}
  const t = await globalThis.u32FreshStack(fs, seed);
  const S = u64SeedStreams(seed);
  t.dataRng = G.makeRng(S.data + (arm === "stable" ? S2D_STABLE_TRAIN_OFFSET : S2D_TRAIN_OFFSET));
  const rule = arm === "stable" ? s2dStableRule(G, seed) : u64Rule(G, seed);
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
    if (step % 200 === 0 || step === steps - 1) { curve.push({ step, loss: +r.loss.toFixed(6) }); log("s2d-train " + arm + " s" + seed + " " + step + "/800 loss=" + r.loss.toFixed(4)); }
  }
  const P = globalThis.u32SnapshotParams(t.M);
  const body = { spec: "self-u64h-s2d-prereg", version: "v1.1", arm, seed, steps, verdict: "COMPLETE", wallMs: Date.now() - t0, curve, rule: { hotSeq: rule.hotSeq, b: rule.b, shSteps: rule.shSteps }, P0, P };
  await fs.writeTextFile(lp, JSON.stringify(body));
  return body;
}
globalThis.runS2dWave0 = async function (fs, log, opts) {
  if (!(opts && opts.force)) { try { const prev = JSON.parse(await fs.readTextFile(S2D_WAVE0_PATH)); if (prev && prev.verdict === "COMPLETE") { log(S2D_WAVE0_PATH + " exists, skip"); return prev; } } catch (e) {} }
  const G = await globalThis.IntrinsicInit(fs);
  const h = await globalThis.u33StackHash(fs);
  if (h.hex !== S2D_STACK_LOCAL) throw new Error("S2D-PIN HALT: stack drift " + h.hex.slice(0, 16));
  log("s2d-wave0 PIN stack literal-match");
  const cells = s2dCellMatrix();
  if (cells.length > 40) throw new Error("S2D HALT: inventory>40");
  log("s2d-wave0 matrix " + cells.length + " cells");
  log("s2d-wave0 canned: " + s2dCanned());
  log("s2d-wave0 " + s2dInvariants() + " + global-refractory per-slot lastFire (code-inspected)");
  const eh = await s2dExamHash(fs);
  log("s2d-wave0 examHash=" + eh.hash.slice(0, 16) + "...");
  const tsw = JSON.parse(await fs.readTextFile("scratch/sib3-trunks/d-newai-self-u64h-s2c-trunk-switch-s160.json"));
  const tst = JSON.parse(await fs.readTextFile("scratch/sib3-trunks/d-newai-self-u64h-s2c-trunk-stable-s160.json"));
  const remap = (tr) => ({ rule: tr.rule, P0: tr.P0, P: tr.P });
  const e1 = s2dExam(G, remap(tsw), "switch", 160, cells[0]), e2 = s2dExam(G, remap(tsw), "switch", 160, cells[0]);
  const e3 = s2dExam(G, remap(tst), "stable", 160, cells[5]), e4 = s2dExam(G, remap(tst), "stable", 160, cells[5]);
  if (JSON.stringify(e1) !== JSON.stringify(e2) || JSON.stringify(e3) !== JSON.stringify(e4)) throw new Error("S2D Wave-0 HALT: nondeterminism");
  log("s2d-wave0 twins exact (n05 switch + p01 stable s160)");
  const n05sw = JSON.parse(await fs.readTextFile("scratch/sib3-ledgers/d-newai-self-u64h-s2c-n05-switch-s160.json"));
  const rc = s2dExam(G, remap(tsw), "switch", 160, cells.find((c) => c.code === "n05"), 54200);
  if (JSON.stringify(rc.triggers) !== JSON.stringify(n05sw.triggers)) throw new Error("S2D Wave-0 HALT: n05 replay drift vs S2C s160");
  log("s2d-wave0 n05 replay exact vs S2C s160 switch (S2C streams 54200; all real S2D exams use 54300)");
  const mushT0 = await fs.readTextFile("scratch/sib3-mush-table.json");
  const freshT0 = await fs.readTextFile("scratch/sib3-fresh-mush.json");
  const sha0 = (0, eval)("u32Sha256Hex");
  const mushHash = await sha0(mushT0), freshHash = await sha0(freshT0);
  log("s2d-wave0 mush tables pinned sha=" + mushHash.slice(0,12) + "/" + freshHash.slice(0,12));
  log("s2d-wave0 F1-F6 verbatim: " + JSON.stringify(s2dMushDefs()));
  const body = { spec: "self-u64h-s2d-prereg", version: "v1.1", verdict: "COMPLETE", cells: cells.map(c=>c.code), mush: s2dMushDefs(), examHash: eh.hash, mushHash, freshHash };
  await fs.writeTextFile(S2D_WAVE0_PATH, JSON.stringify(body));
  log("s2d-wave0 COMPLETE");
log("s2d-wave0 COMPLETE");
  return body;
};
globalThis.runS2dWave1 = async function (fs, log, opts) {
  const w0 = JSON.parse(await fs.readTextFile(S2D_WAVE0_PATH));
  if (!w0 || w0.verdict !== "COMPLETE") throw new Error("S2D HALT: W0 incomplete");
  const G = await globalThis.IntrinsicInit(fs);
  const arms = (opts && opts.arms) || ["switch", "stable"];
  const seeds = (opts && opts.seeds) || S2D_SEEDS;
  for (const arm of arms) for (const seed of seeds) await s2dTrainTrunk(G, fs, log, arm, seed);
  const cells = s2dCellMatrix();
  const only = (opts && opts.only) || null;
  let n = 0;
  for (const cell of cells) {
    if (only && !only.includes(cell.code)) continue;
    for (const seed of seeds) for (const arm of arms) {
      const lp = s2dLedgerPath(cell.code, arm, seed);
      try { const prev = JSON.parse(await fs.readTextFile(lp)); if (prev && prev.verdict === "COMPLETE" && !(opts && opts.force)) continue; } catch (e) {}
      const trunk = JSON.parse(await fs.readTextFile(s2dTrunkPath(arm, seed)));
      const ex = s2dExam(G, trunk, arm, seed, cell);
      ex.spec = "self-u64h-s2d-prereg"; ex.version = "v1.1"; ex.verdict = "COMPLETE";
      await fs.writeTextFile(lp, JSON.stringify(ex));
      n++;
      if (n % 40 === 0) log("s2d-wave1 progress ledgers=" + n);
    }
  }
  log("s2d-wave1 done newLedgers=" + n);
  return { newLedgers: n };
};
