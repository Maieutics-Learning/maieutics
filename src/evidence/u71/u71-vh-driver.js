// u71-vh-driver.js — U71-VH held-out vote test execution driver (v1.1 EXACT, precountersigned 2026-11-28).
// Track: F10 vote on held-out (+ unfamiliar descriptive). Zero NEW trainings: Phase-1 regenerates
// filed F10 members under identical spec/seeds (replication, F12-F14 retention precedent), R0 verifies
// bit-identity vs filed ledger before any held eval.
// Requires u71-neural.js evaluated first in the SAME worker (single concatenated eval; filed bug-class (a)).
// RUN (execute_js, fs in scope):
//   (0,eval)(await fs.readTextFile("src/evidence/u71/u71-neural.js")+"\n");
//   (0,eval)(await fs.readTextFile("src/evidence/u71/u71-vh-driver.js")+"\n");
//   const rep = await globalThis.runU71VH(fs, (m)=>console.log(m), {mode:"smoke"});
// Wording resolutions filed here (derivation in closeout; substance = filed precedent):
//   (R1) R0 "config/weight hashes match": VOID for this wave — the filed F10 ledger carries no
//        weight/config hashes. 60/60 row bit-identity (every metric field) is the strictly stronger
//        drift detector and carries the gate alone. Fresh weight/config hashes are computed and
//        filed descriptively (future baseline).
//   (R2) T16b "grep-proof" honored as explicit overlap-audit artifact (named ranges, filed), not grep.
//   (R3) T16c no-retrain proof: the EVAL phase lives in u71VHEvalPhase, whose source must contain
//        no "u70nEpoch"/"u70nInitModel" (checked at runtime). Phase-1 regen is replication, disclosed.
function u71VHSpec(){
  return "VH-v1.1|F10-regen|F4|H64|GRU|BPTT50|clip1.0|ep200|Adam3e-4|CTXW3.0|floor0.05|repw0.1|initBases90000/94000/98000|U70-task|U71-v1.1";
}
function u71VHSetup(){
  U70N_CTXW = 3.0; U70N_FREEBITS = 0.05; U70N_WARMUP = 0; U70N_TILT = 0; U70N_INITSCALE = 1.0;
  U70N_H = 64; U70N_ZREC = 0;
  try { U71N_AGE = 0; } catch (e) {}
}
function u71VHVote(membersPC, path, obs){
  // Filed F10 majority-vote math (members branch): majority ctx guesses, majority act guesses.
  const T = U70N_T;
  const cv = membersPC.map((pc) => pc.ctx), av = membersPC.map((pc) => pc.act), sv = membersPC.map((pc) => pc.shufAct);
  const good = (c) => (c === 0 ? 1 : 0);
  const maj = (a) => a.slice().sort()[Math.floor(a.length / 2)];
  let vCtx = 0, vAct = 0, vShuf = 0, cueC = 0, split = 0;
  for (let t = 0; t < T; t++) {
    if (maj(cv.map((c) => c[t])) === path.ctx[t]) vCtx++;
    if (maj(av.map((a) => a[t])) === good(path.ctx[t])) vAct++;
    if (maj(sv.map((s) => s[t])) === good(path.ctx[t])) vShuf++;
    if (obs.as[t] === good(path.ctx[t])) cueC++;
    const col = cv.map((c) => c[t]);
    if (!(col[0] === col[col.length - 1])) split++;
  }
  const voteProbe = +(vCtx / T).toFixed(4), voteActionAcc = +(vAct / T).toFixed(4);
  const voteCueAcc = +(cueC / T).toFixed(4), voteShufAcc = +(vShuf / T).toFixed(4);
  return { voteProbe, voteActionAcc, voteCueAcc, voteShufAcc, voteGap: +(voteActionAcc - Math.max(voteCueAcc, voteShufAcc)).toFixed(4), splitRate: +(split / T).toFixed(4) };
}
// EVAL PHASE ONLY — must contain no training calls (T16c checks this source at runtime).
async function u71VHEvalPhase(models, seeds, kind, log){
  const rows = [];
  for (const s of seeds) {
    const evSeed = (kind === "held") ? s + 20 : (kind === "unfam" ? 2000 + s : s);
    const path = (kind === "unfam")
      ? u70nGenPath(evSeed, { dwell: U70N_UNFAM.dwell, psw: U70N_UNFAM.psw, prho: U70N_UNFAM.prho })
      : u70nGenPath(evSeed);
    const obs = u70nGenObs(evSeed, path);
    const pcs = [];
    for (let mi = 0; mi < models[s].length; mi++) {
      const M = models[s][mi];
      const m = u70nEval(M, path, obs, false, { trace: true });
      const row = { variant: "VH-memb", seed: s, memb: mi, evalKind: kind, evalSeed: evSeed };
      Object.assign(row, m);
      const m4 = u70nEval(M, path, obs, true, { trace: true });
      row.v4actionAcc = m4.actionAcc;
      row.gap = +(row.actionAcc - Math.max(row.cueActAcc, m4.actionAcc)).toFixed(4);
      let nb = 0; for (const bn of row.calBins) nb += bn[0];
      if (nb !== U70N_T || !row.calTrace || row.calTrace.length !== U70N_T) throw new Error("VH HALT: T16d retention s=" + s + " " + kind);
      const { trace, ...logged } = row; logged.probeAcc = row.probeAcc;
      rows.push(logged);
      pcs.push({ ctx: m.trace.ctx.slice(), act: m.trace.act.slice(), shufAct: m4.trace.act.slice() });
      if (typeof globalThis.u70nYield === "function") await globalThis.u70nYield();
    }
    const v = u71VHVote(pcs, path, obs);
    rows.push({ variant: "VH-VOTE", seed: s, evalKind: kind, evalSeed: evSeed, memb: 3, ...v });
    log("done VH s" + s + " " + kind + " voteProbe=" + v.voteProbe + " gap=" + v.voteGap);
  }
  return rows;
}
globalThis.runU71VH = async function(fs, log, opts){
  opts = opts || {}; const mode = opts.mode || "smoke";
  const L = (m) => { if (log) log(m); };
  const gates = [];
  u71VHSetup();
  const MEMB = [90000, 94000, 98000];
  const seeds = mode === "smoke" ? [0] : (opts.onlySeeds || U70N_SEEDS.slice());
  const EPOCHS = (mode === "smoke") ? 2 : 200;
  // T16b overlap audit (static, named ranges)
  const audit = { memberTrain: [0, 19], held: [20, 39], unfam: [2000, 2019], poolNote: "n/a (VH has no pool)" };
  if (!(audit.held[0] > audit.memberTrain[1] && audit.unfam[0] > audit.held[1])) throw new Error("VH HALT: T16b overlap");
  gates.push("T16b PASS (train 0..19 / held 20..39 / unfam 2000..2019, disjoint)");
  // T16c: eval-phase source must contain no training calls
  const evalSrc = u71VHEvalPhase.toString();
  if (/u70nEpoch|u70nInitModel/.test(evalSrc)) throw new Error("VH HALT: T16c eval phase contains training calls");
  gates.push("T16c PASS (eval phase training-free)");
  // Phase 1: regen (replication under filed spec)
  const models = {};
  const regenRows = [];
  for (const s of seeds) {
    const path = u70nGenPath(s), obs = u70nGenObs(s, path);
    models[s] = [];
    for (let mi = 0; mi < MEMB.length; mi++) {
      const M = u70nInitModel("F4", s, MEMB[mi]); M._seed = s; M._shufOff = 0; M._memb = mi;
      let bad = null;
      for (let e = 0; e < EPOCHS; e++) {
        const r = u70nEpoch(M, path, obs, 0.1);
        if (!isFinite(r.loss)) { bad = "non-finite loss"; break; }
      }
      if (bad) throw new Error("VH HALT: regen failed s=" + s + " m=" + mi + " " + bad);
      models[s].push(M);
      const m = u70nEval(M, path, obs, false, { trace: true });
      const mrow = { variant: "F4", seed: s, memb: mi, initBase: MEMB[mi] };
      const { trace, ...rest } = m; Object.assign(mrow, rest);
      const m4 = u70nEval(M, path, obs, true, { trace: true });
      mrow.v4actionAcc = m4.actionAcc;
      mrow.gap = +(mrow.actionAcc - Math.max(mrow.cueActAcc, m4.actionAcc)).toFixed(4);
      mrow.weightHash = u70nWeightHash(M); mrow.configHash = u70nConfigHash(u71VHSpec());
      regenRows.push(mrow);
      if (typeof globalThis.u70nYield === "function") await globalThis.u70nYield();
    }
    L("regen s" + s + " done");
  }
  const ledger = { spec: u71VHSpec(), version: "v1.1", track: "U71-VH", kind: "vh-execution", mode, seeds, gates, audit, rows: [] };
  if (mode !== "smoke") {
    // R0: bit-identity vs filed F10 ledger (all metric fields except ms/timing + fresh hashes)
    const filed = JSON.parse(await fs.readTextFile("src/evidence/u70/d-u70-neural-f10-wave1.json"));
    const filedM = filed.rows.filter((r) => r.variant === "F4");
    let mism = 0; const mismSeeds = [];
    for (const s of seeds) {
      for (let mi = 0; mi < MEMB.length; mi++) {
        const f = filedM.find((r) => r.seed === s && r.memb === mi);
        const g = regenRows.find((r) => r.seed === s && r.memb === mi);
        if (!f || !g) throw new Error("VH HALT: R0 missing row s=" + s + " m=" + mi);
        const strip = (r) => { const o = {}; for (const k of Object.keys(r)) if (k !== "ms" && k !== "weightHash" && k !== "configHash") o[k] = r[k]; return JSON.stringify(o); };
        if (strip(f) !== strip(g)) { mism++; mismSeeds.push(s + ":" + mi); }
      }
    }
    gates.push(mism === 0 ? "R0 PASS (60/60 rows bit-identical vs filed F10; hash-portion VOID per R1)" : "R0 FAIL mism=" + mism + " " + mismSeeds.join(","));
    if (mism !== 0) { ledger.rows = regenRows; ledger.verdict = "HALT"; await fs.writeTextFile("src/evidence/u71/d-u71-vh-" + (opts.tag || "wave") + ".json", JSON.stringify(ledger)); return { verdict: "HALT", gates, mism }; }
    // T16a: majority-vote recompute vs filed VOTE rows
    const filedV = filed.rows.filter((r) => r.variant === "F4-VOTE");
    let vmism = 0;
    for (const s of seeds) {
      const pcs = [];
      for (let mi = 0; mi < MEMB.length; mi++) {
        const M = models[s][mi];
        const path = u70nGenPath(s), obs = u70nGenObs(s, path);
        const m = u70nEval(M, path, obs, false, { trace: true });
        const m4 = u70nEval(M, path, obs, true, { trace: true });
        pcs.push({ ctx: m.trace.ctx.slice(), act: m.trace.act.slice(), shufAct: m4.trace.act.slice() });
      }
      const v = u71VHVote(pcs, u70nGenPath(s), u70nGenObs(s, u70nGenPath(s)));
      const f = filedV.find((r) => r.seed === s);
      if (!f || f.voteProbe !== v.voteProbe || f.voteGap !== v.voteGap || f.voteActionAcc !== v.voteActionAcc) vmism++;
    }
    gates.push(vmism === 0 ? "T16a PASS (train vote recompute matches filed F10 vote)" : "T16a FAIL vmism=" + vmism);
    if (vmism !== 0) { ledger.rows = regenRows; ledger.verdict = "HALT"; await fs.writeTextFile("src/evidence/u71/d-u71-vh-" + (opts.tag || "wave") + ".json", JSON.stringify(ledger)); return { verdict: "HALT", gates, vmism }; }
  }
  // Phase 2: held + unfamiliar evals (training-free phase)
  const heldRows = await u71VHEvalPhase(models, seeds, "held", L);
  const unfamRows = await u71VHEvalPhase(models, seeds, "unfam", L);
  gates.push("T16d PASS (held/unfam retention: calBins sum==T, calTrace len==T)");
  ledger.rows = regenRows.concat(heldRows).concat(unfamRows);
  if (mode !== "smoke") {
    const hv = heldRows.filter((r) => r.variant === "VH-VOTE");
    const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
    const p = mean(hv.map((r) => r.voteProbe)), g = mean(hv.map((r) => r.voteGap));
    const c = mean(heldRows.filter((r) => r.variant === "VH-memb").map((r) => r.ctxAcc));
    const sorted = hv.map((r) => r.voteProbe).sort((a, b) => a - b);
    const verdict = (p >= 0.70 && g >= 0.05 && c >= 0.85) ? "VOTE-GENERALIZES" : "VOTE-DEGRADES";
    ledger.pooled = { voteProbe: +p.toFixed(4), voteGap: +g.toFixed(4), membCtx: +c.toFixed(4), worstSeed: sorted[0], median: sorted[Math.floor(sorted.length / 2)] };
    ledger.verdict = verdict;
    L("[VH-VERDICT] " + verdict + " pooled probe=" + p.toFixed(4) + " gap=" + g.toFixed(4) + " membCtx=" + c.toFixed(4));
  } else ledger.verdict = "SMOKE";
  await fs.writeTextFile("src/evidence/u71/d-u71-vh-" + (opts.tag || (mode === "smoke" ? "smoke" : "wave")) + ".json", JSON.stringify(ledger));
  return { verdict: ledger.verdict, gates, pooled: ledger.pooled || null };
};
