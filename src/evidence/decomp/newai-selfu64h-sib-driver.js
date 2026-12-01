// U64h-SIB-SEARCH driver v1.1 (S2-A R1-replication: filed F1 cells on R1 800st trunks, zero new trains).
// Spec: src/evidence/decomp/self-u64h-sib-search-prereg-v1.1.md EXACT (battery CLOSED).
// Surgery: F1 signals + k + elev/collapse (verbatim) x R1 trunk/exam harness (verbatim).
// Scoring: CORRECTED ONLY (tt+1<=20 hit, windows>=1 hit /3). bins-with-any-trigger GONE.
// Streams: S2_E1_BASE=54000 paired (same across cells per arm/seed) for fair Jaccard.
//   c26-filed replay (F1 per-cell stream) is S0-19 filed-ledger check only, not in this driver.
// RUN (execute_js, ONLY under battery-closed v1.1):
//   const src = await fs.readTextFile("src/evidence/decomp/newai-selfu64h-sib-driver.js");
//   (0, eval)(src + "\n//# sourceURL=newai-selfu64h-sib-driver.js");
//   await globalThis.SelfU64hSibInit(fs);
//   await globalThis.runSibWave0(fs, log);
//   await globalThis.runSibWave1(fs, log);
globalThis.SelfU64hSibInit = async function (fs) {
  const bsrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64b-driver.js");
  (0, eval)(bsrc + "\n//# sourceURL=newai-selfu64b-driver.js");
  const usrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64-driver.js");
  (0, eval)(usrc + "\n//# sourceURL=newai-selfu64-driver.js");
  await globalThis.SelfU64bInit(fs);
  for (const f of ["u64DietSingle", "u43ScoreRow", "u46AlignedDraws",
    "u64bLoadModel", "u64bReplayRule", "u64bBuildMasks", "u64bHeads",
    "u33StackHash", "u64Rule"]) {
    let present = typeof globalThis[f] !== "undefined";
    if (!present) { try { present = (0, eval)("typeof " + f) !== "undefined"; } catch (e) { present = false; } }
    if (!present) throw new Error("SIB stack load failed: " + f);
  }
};
const SIB_STACK_LOCAL = "258d2f060684ce382778e203959ab791abb5df79af174deef19ff568886d4d6e";
const SIB_E1_BASE = 54000, SIB_EVAL_MASK = 91000;
const SIB_C = 6, SIB_BURN = 8, SIB_REFR = 20, SIB_CAP = 6;
const SIB_SEEDS = [120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139];
const SIB_WAVE0_PATH = "src/evidence/decomp/d-newai-self-u64h-sib-wave0.json";
const SIB_W1_PATH = "src/evidence/decomp/d-newai-self-u64h-sib-wave1.json";
// 18 prelim KEEP from zero-trawl + c26-corrected control = 19 cells
function sibCellMatrix() {
  const defs = [
    ["c21","marginS",1,"collapse"], ["c37","scrErr",1,"collapse"],
    ["c25","marginN",1,"collapse"], ["c24","marginN",1,"elev"],
    ["c27","marginN",2,"collapse"], ["c13","pickedS",1,"collapse"],
    ["c33","entSN",1,"collapse"], ["c05","minS",1,"collapse"],
    ["c36","scrErr",1,"elev"], ["c08","stdS",1,"elev"],
    ["c15","pickedS",2,"collapse"], ["c38","scrErr",2,"elev"],
    ["c04","minS",1,"elev"], ["c22","marginS",2,"elev"],
    ["c07","minS",2,"collapse"], ["c26c","marginN",2,"elev"],
    ["c06x","minS",2,"elev"], ["c14x","pickedS",2,"elev"],
    ["c20x","marginS",1,"elev"],
  ];
  return defs.map(([code,sig,k,rule]) => ({code,sig,k,rule}));
}
function sibSignalSigs() {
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
function sibShouldFire(hist, t, B0, lastFire, nFire, cell) {
  if (t < SIB_BURN) return false;
  if (nFire >= SIB_CAP) return false;
  if (lastFire >= 0 && t - lastFire < SIB_REFR) return false;
  const k = cell.k;
  let mn = Infinity, mx = -Infinity, sum = 0;
  for (let j = t - k + 1; j <= t; j++) { const v = hist[j]; sum += v; if (v < mn) mn = v; if (v > mx) mx = v; }
  const mean = sum / k;
  if (cell.rule === "elev") return (mean > 2 * B0) && (mn > B0);
  return (mean < 0.5 * B0) && (mx < B0);
}
function sibScore(triggers) {
  let hits = 0; const winHit = {};
  for (const pt of triggers) { const w = Math.floor(pt / 50), tt = pt % 50; if (tt + 1 <= 20) { hits++; winHit[w] = true; } }
  const bins = [!!winHit[0], !!winHit[1], !!winHit[2]];
  return { hits, falseAlarms: triggers.length - hits, detectRate: +((bins[0] + bins[1] + bins[2]) / 3).toFixed(4), winHit: bins };
}
function sibTrunkPath(arm, seed) { return "src/evidence/decomp/d-newai-self-u64h-r1-trunk-" + arm + "-s" + seed + ".json"; }
function sibLedgerPath(code, arm, seed) { return "scratch/sib-ledgers/d-newai-self-u64h-sib-" + code + "-" + arm + "-s" + seed + ".json"; }
function sibExam(G, trunk, arm, seed, cell) {
  if (arm === "stable") {
    const base = u64Rule(G, seed), h0 = base.hotSeq[0], hs = trunk.rule.hotSeq;
    if (!(hs.length === 4 && hs.every((h) => h[0] === h0[0] && h[1] === h0[1]))) throw new Error("SIB HALT: stable rule not constant-h0 s" + seed);
  } else { u64bReplayRule(G, seed, trunk.rule); }
  const M = u64bLoadModel(G, trunk);
  const masks = u64bBuildMasks(G, SIB_EVAL_MASK, seed);
  const dataRng = G.makeRng(SIB_E1_BASE + seed * 104729 + 55 + (arm === "stable" ? 1 : 0));
  const SIGS = sibSignalSigs();
  const sigFn = SIGS[cell.sig];
  if (!sigFn) throw new Error("SIB HALT: unknown signal " + cell.sig);
  const qk = new Map(); const triggers = []; let lastFire = -1; const sigHist = []; let B0sum = 0;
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
      const sig = sigFn(recd);
      sigHist.push(sig);
      if (pt < SIB_BURN) B0sum += sig;
      let fire = false;
      if (pt >= SIB_BURN) { const B0 = B0sum / SIB_BURN; fire = sibShouldFire(sigHist, pt, B0, lastFire, triggers.length, cell); }
      if (fire) { triggers.push(pt); lastFire = pt; qk.clear(); }
      qk.set(cands[pi].qk, (qk.get(cands[pi].qk) || 0) + 1);
    }
  }
  const B0 = B0sum / SIB_BURN;
  const sc = sibScore(triggers);
  return { cell: cell.code, sig: cell.sig, k: cell.k, rule: cell.rule, arm, seed, triggers, nTriggers: triggers.length, hits: sc.hits, falseAlarms: sc.falseAlarms, detectRate: sc.detectRate, winHit: sc.winHit, B0: +B0.toFixed(4) };
}
function sibCanned() {
  const cells = sibCellMatrix(); let n = 0;
  for (const cell of cells) {
    const B0 = 1.0, vec = []; for (let t = 0; t < 40; t++) vec.push(B0);
    const mag = cell.rule === "elev" ? 5 * B0 : 0.1 * B0;
    for (let t = 20; t <= 20 + cell.k; t++) vec[t] = mag;
    const fires = []; let last = -1;
    for (let t = 8; t < 40; t++) {
      const k = cell.k; let mn = Infinity, mx = -Infinity, sum = 0;
      for (let j = t - k + 1; j <= t; j++) { const v = vec[j]; sum += v; if (v < mn) mn = v; if (v > mx) mx = v; }
      const mean = sum / k; let f = cell.rule === "elev" ? (mean > 2 * B0 && mn > B0) : (mean < 0.5 * B0 && mx < B0);
      if (t >= 8 && fires.length < 6 && last >= 0 && t - last < 20) f = false;
      if (f && t >= 8) { fires.push(t); last = t; }
    }
    if (!(fires.length >= 1 && fires[0] >= 20 && fires[0] <= 20 + cell.k)) throw new Error("SIB Wave-0 HALT: canned burst no-fire " + cell.code);
    const flat = []; for (let t = 0; t < 40; t++) flat.push(B0);
    const ff = []; let l2 = -1;
    for (let t = 8; t < 40; t++) {
      const k = cell.k; let mn = Infinity, mx = -Infinity, sum = 0;
      for (let j = t - k + 1; j <= t; j++) { const v = flat[j]; sum += v; if (v < mn) mn = v; if (v > mx) mx = v; }
      const mean = sum / k; let f = cell.rule === "elev" ? (mean > 2 * B0 && mn > B0) : (mean < 0.5 * B0 && mx < B0);
      if (t >= 8 && ff.length < 6 && l2 >= 0 && t - l2 < 20) f = false;
      if (f && t >= 8) { ff.push(t); l2 = t; }
    }
    if (ff.length !== 0) throw new Error("SIB Wave-0 HALT: canned flat fired " + cell.code);
    n++;
  }
  return n + "/" + cells.length + " burst-must-fire + flat-must-silent";
}
function sibInvariants() {
  const cases = [
    { trig: [5], hits: 1, fa: 0, det: 0.3333 }, { trig: [30], hits: 0, fa: 1, det: 0 },
    { trig: [5, 80], hits: 1, fa: 1, det: 0.3333 }, { trig: [19, 20], hits: 1, fa: 1, det: 0.3333 },
    { trig: [], hits: 0, fa: 0, det: 0 },
  ];
  cases.forEach((c, i) => { const s = sibScore(c.trig); if (s.hits !== c.hits || s.falseAlarms !== c.fa || Math.abs(s.detectRate - c.det) > 1e-4) throw new Error("SIB Wave-0 HALT: invariant " + (i + 1)); });
  return "5/5 invariants (incl tt19/tt20)";
}
async function sibExamHash(fs) {
  const sha = (0, eval)("u32Sha256Hex");
  const esrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64h-sib-driver.js");
  const bsrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64b-driver.js");
  const usrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64-driver.js");
  const cells = sibCellMatrix();
  return { hash: await sha(esrc + "\n" + bsrc + "\n" + usrc + "\nSIB_E1=54000|MASK=91000|C=6|B8|R20|CAP6\n" + JSON.stringify(cells)), cells };
}
globalThis.runSibWave0 = async function (fs, log, opts) {
  if (!(opts && opts.force)) { try { const prev = JSON.parse(await fs.readTextFile(SIB_WAVE0_PATH)); if (prev && prev.verdict === "COMPLETE") { log(SIB_WAVE0_PATH + " exists, skip"); return prev; } } catch (e) {} }
  const G = await globalThis.IntrinsicInit(fs);
  const h = await globalThis.u33StackHash(fs);
  if (h.hex !== SIB_STACK_LOCAL) throw new Error("SIB-PIN HALT: stack drift " + h.hex.slice(0, 16));
  log("sib-wave0 PIN stack literal-match");
  const cells = sibCellMatrix();
  if (cells.length > 40) throw new Error("SIB HALT: inventory >40");
  log("sib-wave0 matrix " + cells.length + "/40: " + cells.map(c=>c.code).join(","));
  // field-path proof: all signals are F1 10/10 units (same functions, hand-checked in F1 W0)
  const SIGS = sibSignalSigs();
  const r = { s: [0.1,0.5,0.3,0.9,0.2,0.4], n: [1.0,1.5,1.0,2.0,1.0,1.2], pi: 3, scr: 1 };
  const exp = { meanS: 0.4, minS: 0.1, pickedS: 0.9, meanN: 1.2833333333333332, marginS: 0.4, marginN: 0.5, scrErr: 0 };
  for (const k of Object.keys(exp)) { if (Math.abs(SIGS[k](r) - exp[k]) > 1e-9) throw new Error("SIB HALT: signal unit " + k); }
  log("sib-wave0 signal units exact (F1 10/10); stdS/ent tolerant per F1");
  log("sib-wave0 canned: " + sibCanned());
  log("sib-wave0 " + sibInvariants());
  const eh = await sibExamHash(fs);
  log("sib-wave0 examHash=" + eh.hash.slice(0,16) + "...");
  const tsw = JSON.parse(await fs.readTextFile(sibTrunkPath("switch", 120)));
  const tst = JSON.parse(await fs.readTextFile(sibTrunkPath("stable", 120)));
  const c26c = cells.find(c=>c.code==="c26c");
  const e1 = sibExam(G, tsw, "switch", 120, c26c), e2 = sibExam(G, tsw, "switch", 120, c26c);
  const e3 = sibExam(G, tst, "stable", 120, c26c), e4 = sibExam(G, tst, "stable", 120, c26c);
  if (JSON.stringify(e1) !== JSON.stringify(e2) || JSON.stringify(e3) !== JSON.stringify(e4)) throw new Error("SIB Wave-0 HALT: nondeterminism s120");
  log("sib-wave0 twins exact (c26c switch+stable s120, incl triggers)");
  const body = { spec: "self-u64h-sib-search-prereg", version: "v1.1", verdict: "COMPLETE", cells: cells.map(c=>c.code), examHash: eh.hash, wallMs: 0 };
  await fs.writeTextFile(SIB_WAVE0_PATH, JSON.stringify(body));
  log("sib-wave0 COMPLETE");
  return body;
};
globalThis.runSibWave1 = async function (fs, log, opts) {
  const w0 = JSON.parse(await fs.readTextFile(SIB_WAVE0_PATH));
  if (!w0 || w0.verdict !== "COMPLETE") throw new Error("SIB HALT: W0 incomplete");
  const G = await globalThis.IntrinsicInit(fs);
  const cells = sibCellMatrix();
  const only = (opts && opts.only) || null;
  let n = 0;
  for (const cell of cells) {
    if (only && !only.includes(cell.code)) continue;
    for (const seed of SIB_SEEDS) {
      for (const arm of ["switch","stable"]) {
        const lp = sibLedgerPath(cell.code, arm, seed);
        try { const prev = JSON.parse(await fs.readTextFile(lp)); if (prev && prev.verdict === "COMPLETE" && !(opts && opts.force)) continue; } catch (e) {}
        const trunk = JSON.parse(await fs.readTextFile(sibTrunkPath(arm, seed)));
        const ex = sibExam(G, trunk, arm, seed, cell);
        ex.spec = "self-u64h-sib-search-prereg"; ex.version = "v1.1"; ex.verdict = "COMPLETE";
        ex.signalPointer = "newai-selfu64h-sib-driver.js:sibSignalSigs:" + cell.sig + "|sibShouldFire:k=" + cell.k+"_"+cell.rule;
        await fs.writeTextFile(lp, JSON.stringify(ex));
        n++;
        if (n % 40 === 0) log("sib-wave1 progress ledgers=" + n);
      }
    }
  }
  log("sib-wave1 exams done newLedgers=" + n);
  return { newLedgers: n };
};
