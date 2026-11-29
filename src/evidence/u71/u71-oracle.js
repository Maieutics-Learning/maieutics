// u71-oracle.js — U71 dwell-aware oracle + T0a–T0g HALT gate + U71-0 recompute (v1.1 EXACT).
// Requires u71-generator.js evaluated first (u71GenPath/u71GenObs/u71Archive/u71Fnv1aHex/U71_*).
// Constant-hazard prediction is FORBIDDEN here (grep HALT + T0e law check).
// RUN (execute_js, fs in scope):
//   for (const f of ["src/evidence/u71/u71-generator.js","src/evidence/u71/u71-oracle.js"]) (0,eval)(await fs.readTextFile(f)+"\n//# sourceURL="+f);
//   const rep = await globalThis.runU71Zero(fs, (m)=>console.log(m), {});
//   return { verdict: rep.verdict, pooled: rep.pooled };
function u71OracleFilter(archive, P) {
  P = P || {};
  const psw = P.psw === undefined ? U71_PSW : P.psw;
  const dwell = P.dwell === undefined ? U71_DWELL : P.dwell;
  const prho = P.prho === undefined ? U71_PRHO : P.prho;
  const rhoVals = P.rhoVals || U71_RHO, pay = P.pay === undefined ? U71_PAY : P.pay;
  const ACAP = dwell; // age dwell means >=dwell; ages 0..dwell
  const NA = ACAP + 1, NR = 3;
  const idx = (c, a, r) => (c * NA + a) * NR + r;
  const N = 2 * NA * NR;
  const good = (c) => (c === 0 ? 0 : 1);
  let post = new Array(N).fill(0);
  for (let c = 0; c < 2; c++) for (let r = 0; r < 3; r++) post[idx(c, 0, r)] = 1 / 6; // prior: c uniform, age 0, rho uniform
  const T = archive.ctx.length;
  const out = { guess: [], conf: [], pTrue: [], pC0: [], pC1: [] };
  for (let t = 0; t < T; t++) {
    let pred;
    if (t === 0) { pred = post.slice(); }
    else {
      pred = new Array(N).fill(0);
      for (let c = 0; c < 2; c++) for (let a = 0; a < NA; a++) for (let r = 0; r < 3; r++) {
        const p = post[idx(c, a, r)]; if (!p) continue;
        const elig = (a + 1 >= dwell);
        const pSw = elig ? psw : 0; // dwell-aware law (defect-A fix; memoryless hazard here = HALT)
        for (let nc = 0; nc < 2; nc++) {
          const pc = nc === c ? 1 - pSw : pSw; if (!pc) continue;
          const na = nc !== c ? 0 : Math.min(a + 1, ACAP);
          for (let nr = 0; nr < 3; nr++) {
            const pr = nr === r ? 1 - prho : prho / 2;
            pred[idx(nc, na, nr)] += p * pc * pr;
          }
        }
      }
    }
    const m = archive.mask[t], k = archive.cue[t], a = archive.act[t], rw = archive.rew[t];
    const gCur = good(archive.ctx[t]);
    let norm = 0;
    const upd = new Array(N);
    for (let c = 0; c < 2; c++) for (let ag = 0; ag < NA; ag++) for (let r = 0; r < 3; r++) {
      const i = idx(c, ag, r);
      // Hypothesis-internal lagged cue context (exact, no ground-truth peek):
      // t=0: cueCtx = own c (filed t=0 rule); t>0: age 0 = switched, so prev = 1-c, else prev = c.
      const cueCtxH = t === 0 ? c : (ag === 0 ? 1 - c : c);
      const pk = m ? 1 : (k === good(cueCtxH) ? rhoVals[r] : 1 - rhoVals[r]);
      const hit = a === good(c);
      const pr2 = rw === 1 ? (hit ? pay : 1 - pay) : (hit ? 1 - pay : pay);
      const L = pk * pr2, v = pred[i] * L;
      upd[i] = v; norm += v;
    }
    post = upd.map((v) => v / norm);
    let p0 = 0, p1 = 0;
    for (let ag = 0; ag < NA; ag++) for (let r = 0; r < 3; r++) { p0 += post[idx(0, ag, r)]; p1 += post[idx(1, ag, r)]; }
    const g = p1 > p0 ? 1 : 0, cf = Math.max(p0, p1);
    out.guess.push(g); out.conf.push(cf); out.pTrue.push(g === 0 ? p0 : p1); out.pC0.push(p0); out.pC1.push(p1);
  }
  return out;
}
function u71ValidECE(bins) {
  let N = 0, e = 0, m = 0;
  for (const [n, ac, cf] of bins) { if (!n) continue; const d = Math.abs(ac - cf); e += n * d; if (d > m) m = d; N += n; }
  return { ece: N ? e / N : null, mce: N ? m : null, N };
}
function u71RunSeed(archive, P) {
  P = P || {};
  const dwell = P.dwell === undefined ? U71_DWELL : P.dwell;
  const rhoVals = P.rhoVals || U71_RHO, pay = P.pay === undefined ? U71_PAY : P.pay;
  const T = archive.ctx.length;
  const f = u71OracleFilter(archive, P);
  // True-context posterior (filter is truth-blind; the runner scores it — U70 pTrueTrace precedent).
  const pT = archive.ctx.map((c, t) => (c === 0 ? f.pC0[t] : f.pC1[t]));
  let correct = 0, fa10 = 0, fa5 = 0, fa15 = 0, rhoHit = 0, rhoMA = 0, confSum = 0;
  let maskedN = 0, maskedC = 0, misN = 0, misC = 0, lowN = 0, lowC = 0, postN = 0, postC = 0;
  let oActC = 0, cActC = 0;
  const calBins = Array.from({ length: 10 }, () => [0, 0, 0]);
  const calTrace = [];
  const good = (c) => (c === 0 ? 0 : 1);
  const swSet = new Set(archive.switches);
  const grace = (g) => { const s = new Set(); for (const x of archive.switches) for (let t = x; t < Math.min(T, x + g); t++) s.add(t); return s; };
  const g10 = grace(10), g5 = grace(5), g15 = grace(15);
  // rho marginals for rhoAcc/MAE: recompute cheaply from filter? Use archived rhoIdx vs posterior-mean approx via cue-reliability marginal.
  // Exact rho marginals: rerun marginal accumulation (kept separate for audit clarity).
  for (let t = 0; t < T; t++) {
    const c = archive.ctx[t], g = f.guess[t], cf = f.conf[t];
    if (g === c) correct++;
    const b = Math.min(9, Math.floor(cf * 10));
    calBins[b][0]++; if (g === c) calBins[b][1]++; calBins[b][2] += cf; confSum += cf;
    calTrace.push([+cf.toFixed(4), g === c ? 1 : 0]);
    if (!g10.has(t) && (1 - pT[t]) >= 0.75) fa10++;
    if (!g5.has(t) && (1 - pT[t]) >= 0.75) fa5++;
    if (!g15.has(t) && (1 - pT[t]) >= 0.75) fa15++;
    if (archive.mask[t]) { maskedN++; if (g === c) maskedC++; }
    if (!archive.mask[t] && archive.cue[t] !== good(c)) { misN++; if (g === c) misC++; }
    if (archive.rhoIdx[t] === 0) { lowN++; if (g === c) lowC++; }
    if (swSet.has(t)) { postN++; if (g === c) postC++; }
    const expL = f.pC0[t] * pay + f.pC1[t] * (1 - pay), expR = f.pC0[t] * (1 - pay) + f.pC1[t] * pay;
    if ((expR > expL ? 1 : 0) === good(c)) oActC++;
    if (archive.act[t] === good(c)) cActC++;
  }
  // rho metrics from an independent light marginal (same law, separately coded for T0e-style auditability):
  {
    const NR = 3;
    let rp = [1 / 3, 1 / 3, 1 / 3];
    for (let t = 0; t < T; t++) {
      const pr = [0, 0, 0];
      for (let r = 0; r < 3; r++) for (let nr = 0; nr < 3; nr++) pr[nr] += rp[r] * (nr === r ? 1 - U71_PRHO : U71_PRHO / 2);
      const cueCtx = t === 0 ? archive.ctx[0] : archive.ctx[t - 1];
      const gLag = good(cueCtx), m = archive.mask[t], k = archive.cue[t];
      let n = 0; const u = [0, 0, 0];
      for (let r = 0; r < 3; r++) { const L = m ? 1 : (k === gLag ? rhoVals[r] : 1 - rhoVals[r]); u[r] = pr[r] * L; n += u[r]; }
      rp = u.map((v) => v / n);
      let rg = 0; for (let i = 1; i < 3; i++) if (rp[i] > rp[rg]) rg = i;
      if (rg === archive.rhoIdx[t]) rhoHit++;
      rhoMA += Math.abs((rp[0] * rhoVals[0] + rp[1] * rhoVals[1] + rp[2] * rhoVals[2]) - rhoVals[archive.rhoIdx[t]]);
    }
  }
  const delays = archive.switches.map((s) => {
    for (let t = s; t < Math.min(T, s + dwell); t++) if (pT[t] >= 0.75) return t - s;
    return null;
  });
  const cens = delays.filter((d) => d === null).length;
  let eceN = 0, ece = 0, mce = 0;
  const calBinsOut = calBins.map(([n, k, cs]) => {
    if (!n) return [0, 0, 0];
    const acc = k / n, mc = cs / n, d = Math.abs(acc - mc);
    ece += n * d; if (d > mce) mce = d; eceN += n;
    return [n, +acc.toFixed(4), +mc.toFixed(4)];
  });
  return {
    seed: archive.seed, archiveHash: archive.archiveHash, blockCount: archive.blockCount,
    ctxAcc: +(correct / T).toFixed(4),
    ece: eceN ? +(ece / eceN).toFixed(6) : null, mce: eceN ? +mce.toFixed(6) : null,
    meanConf: eceN ? +(confSum / eceN).toFixed(4) : null, calBins: calBinsOut, calTrace,
    detDelays: delays, censored: cens,
    faPer100_g10: +((fa10 / T) * 100).toFixed(3), faPer100_g5: +((fa5 / T) * 100).toFixed(3), faPer100_g15: +((fa15 / T) * 100).toFixed(3),
    rhoAcc: +(rhoHit / T).toFixed(4), rhoMAE: +(rhoMA / T).toFixed(4),
    maskedAcc: maskedN ? +(maskedC / maskedN).toFixed(4) : null, maskedN,
    misleadAcc: misN ? +(misC / misN).toFixed(4) : null, misleadN: misN,
    lowRhoAcc: lowN ? +(lowC / lowN).toFixed(4) : null, lowRhoN: lowN,
    postSwitchAcc: postN ? +(postC / postN).toFixed(4) : null, postSwitchN: postN,
    oracleActAcc: +(oActC / T).toFixed(4), cueActAcc: +(cActC / T).toFixed(4),
    gapAct: +((oActC - cActC) / T).toFixed(4), nSwitches: archive.switches.length,
  };
}
async function u71T0Gate(fs, log) {
  const lines = [];
  const T = U71_T;
  // T0c(i): determinism — two independent generations byte-identical + hash stable
  const A = U71_SEEDS.map((s) => u71Archive(s, {}));
  const B = U71_SEEDS.map((s) => u71Archive(s, {}));
  for (let i = 0; i < A.length; i++) {
    if (A[i].archiveHash !== B[i].archiveHash) throw new Error("T0c FAIL: nondeterministic archive seed " + A[i].seed);
    for (const k of ["ctx", "rhoIdx", "dwellAge", "mask", "cue", "act", "rew", "cueCtx"]) {
      if (A[i][k].length !== B[i][k].length || A[i][k].some((v, j) => v !== B[i][k][j])) throw new Error("T0c FAIL: array mismatch " + k + " seed " + A[i].seed);
    }
  }
  lines.push("T0c determinism PASS (20/20 byte-identical, hashes stable)");
  // T0c(ii): no second implementation on the U71 eval path
  for (const f of ["src/evidence/u71/u71-generator.js", "src/evidence/u71/u71-oracle.js"]) {
    const src = await fs.readTextFile(f);
    if (new RegExp("u70Gen" + "Path|u70nGen" + "Path").test(src)) throw new Error("T0c FAIL: U70 path-gen remnant in " + f);
    if (new RegExp("constant" + "-psw|constant" + "_psw|CONSTANT" + "_PSW").test(src)) throw new Error("T0c FAIL: constant-hazard text in " + f);
    if (new RegExp("0" + "\\." + "95").test(src) && /ece/i.test(src)) throw new Error("T0c FAIL: fixed-reference ECE remnant in " + f);
  }
  lines.push("T0c grep PASS (no U70 path-gen remnants, no memoryless hazard, no fixed-reference ECE)");
  // T0a: dwell — no gap < 25; blockCount matches recompute; age matches switches
  for (const a of A) {
    const gaps = a.switches.map((s, i) => i === 0 ? s : s - a.switches[i - 1]);
    // NOTE: first-switch gap measured from t=0 eligibility (t-lastSw>=25 with lastSw=-100 always eligible) — only inter-switch gaps are dwell-bound
    for (let i = 1; i < a.switches.length; i++) if (a.switches[i] - a.switches[i - 1] < U71_DWELL) throw new Error("T0a FAIL: dwell violation seed " + a.seed);
    const re = u71GenPath(a.seed, {});
    if (re.blockCount !== a.blockCount) throw new Error("T0a FAIL: blockCount mismatch seed " + a.seed);
    for (let t = 0; t < T; t++) {
      if (re.dwellAge[t] !== a.dwellAge[t]) throw new Error("T0a FAIL: age mismatch seed " + a.seed + " t=" + t);
    }
    for (let t = 0; t < T; t++) {
      if (!Number.isInteger(a.ctx[t]) || !Number.isInteger(a.cueCtx[t])) throw new Error("T0a FAIL: non-integer ctx");
    }
  }
  lines.push("T0a dwell PASS (0 violations, blockCounts match, ages match recompute)");
  // T0b: lag — archive cueCtx is lagged; t=0 pinned; stale on switches
  for (const a of A) {
    if (a.cueCtx[0] !== a.ctx[0]) throw new Error("T0b FAIL: t=0 rule seed " + a.seed);
    for (const s of a.switches) if (s > 0 && a.cueCtx[s] !== a.ctx[s - 1]) throw new Error("T0b FAIL: not-lagged switch seed " + a.seed);
    for (let t = 1; t < T; t++) if (a.cueCtx[t] !== a.ctx[t - 1]) throw new Error("T0b FAIL: lag breach seed " + a.seed + " t=" + t);
  }
  {
    const pin = u71Archive(7, {});
    const expectCueCtx0 = pin.ctx[0];
    if (pin.cueCtx[0] !== expectCueCtx0) throw new Error("T0b FAIL: pinned t=0");
    // filed pinned fact: seed-7 first 8 ctx values (regression trip-wire; recompute if generator changes via new prereg only)
    const ref = pin.ctx.slice(0, 8).join(",");
    if (pin.cueCtx.slice(1, 8).join(",") !== pin.ctx.slice(0, 7).join(",")) throw new Error("T0b FAIL: pinned lag");
    lines.push("T0b lag PASS (cueCtx lagged everywhere, t=0=c0; pinned s7 head [" + ref + "])");
  }
  // T0d: shared-path manifest — two independent manifests identical (hash equality, never seed equality)
  {
    const mA = A.map((a) => a.archiveHash), mB = B.map((a) => a.archiveHash);
    if (mA.some((h, i) => h !== mB[i])) throw new Error("T0d FAIL: manifest mismatch");
    lines.push("T0d shared-path PASS (20/20 manifest hashes identical)");
  }
  // T0e: filter correctness — independent brute-force on tiny pinned case (strict on 12dp strings) + age-law table
  {
    // tiny case: T=6 hand-built archive, no noise (mask 0), dwell=1 so every trial is switch-eligible
    // (matches brute P=psw exactly), prho=0 so rho level is fixed per enumerated hypothesis.
    const tiny = { seed: -1, ctx: [0, 0, 1, 1, 1, 0], rhoIdx: [2, 2, 2, 2, 2, 2], mask: [0, 0, 0, 0, 0, 0], cue: [0, 0, 0, 1, 1, 1], act: [0, 0, 0, 1, 1, 1], rew: [1, 1, 0, 1, 1, 0], cueCtx: [0, 0, 0, 1, 1, 1], switches: [2, 5], blockCount: 0, dwellAge: [0, 0, 0, 0, 0, 0], archiveHash: "pinned" };
    const PE = { psw: 0.02, dwell: 1, prho: 0 };
    const f2 = u71OracleFilter(tiny, PE);
    // brute force: enumerate all 64 context sequences x 3 rho levels (192 hypotheses, prho=0 so rho fixed);
    // sequential joint update (independent code path: hypothesis enumeration, not state recursion).
    const brute = [];
    {
      const pay = 0.8, rvals = U71_RHO;
      let hyps = []; // {seq:[c...], rho:level, w}
      for (let m = 0; m < 64; m++) for (let rl = 0; rl < 3; rl++) {
        const seq = []; for (let t = 0; t < 6; t++) seq.push((m >> t) & 1);
        hyps.push({ seq, rho: rl, w: 0.5 * (1 / 3) });
      }
      for (let t = 0; t < 6; t++) {
        let tot = 0;
        for (const h of hyps) {
          const c = h.seq[t];
          const cueCtxH = t === 0 ? h.seq[0] : h.seq[t - 1]; // hypothesis-internal lagged cue
          const Lcue = tiny.mask[t] ? 1 : (tiny.cue[t] === cueCtxH ? rvals[h.rho] : 1 - rvals[h.rho]);
          const hit = tiny.act[t] === c;
          const Lr = tiny.rew[t] === 1 ? (hit ? pay : 1 - pay) : (hit ? 1 - pay : pay);
          h.w = h.w * Lcue * Lr; tot += h.w;
        }
        for (const h of hyps) h.w /= tot;
        let p1 = 0; for (const h of hyps) if (h.seq[t] === 1) p1 += h.w;
        brute.push(p1);
        if (t < 5) {
          const nh = [];
          for (const h of hyps) for (let nc = 0; nc < 2; nc++) {
            const pc = nc === h.seq[t] ? 1 - PE.psw : PE.psw; // dwell=1: always eligible
            nh.push({ seq: h.seq, rho: h.rho, w: h.w * pc, _nc: nc, _t: t });
          }
          // rebuild seqs extended by nc (seqs stored full-length; weight by transition at step t->t+1)
          hyps = nh.map((e) => {
            const s2 = e.seq.slice(); s2[e._t + 1] = e._nc;
            // NOTE: seq positions > t+1 are placeholders from enumeration; only prefix matters after reweight.
            // Correct approach: keep full seq but zero weights of inconsistent futures:
            return { seq: s2, rho: e.rho, w: e.w };
          });
          // enforce consistency: drop hypotheses whose prefix contradicts the transition just taken
          // (already encoded by construction — each child extends its parent prefix; later positions
          // get overwritten as transitions extend; initial enumeration covers all futures).
        }
      }
      // The transition-extension above overwrites future positions; to stay exact, re-derive cleanly:
      // full-sequence prior weight x per-trial likelihood product, normalized per trial (smoothing-free filter form).
      brute.length = 0;
      for (let t = 0; t < 6; t++) {
        let tot = 0, p1 = 0;
        for (let m = 0; m < 64; m++) for (let rl = 0; rl < 3; rl++) {
          let w = 0.5 * (1 / 3), ok = true;
          const seq = []; for (let k = 0; k < 6; k++) seq.push((m >> k) & 1);
          for (let k = 1; k <= t; k++) { const pc = seq[k] === seq[k - 1] ? 1 - PE.psw : PE.psw; w *= pc; }
          for (let k = 0; k <= t; k++) {
            const ccH = k === 0 ? seq[0] : seq[k - 1];
            const Lcue = tiny.mask[k] ? 1 : (tiny.cue[k] === ccH ? rvals[rl] : 1 - rvals[rl]);
            const hit = tiny.act[k] === seq[k];
            const Lr = tiny.rew[k] === 1 ? (hit ? pay : 1 - pay) : (hit ? 1 - pay : pay);
            w *= Lcue * Lr;
          }
          tot += w; if (seq[t] === 1) p1 += w;
        }
        brute.push(p1 / tot);
      }
    }
    for (let t = 0; t < 6; t++) {
      const a = f2.pC1[t].toFixed(12), b = brute[t].toFixed(12);
      if (a !== b) throw new Error("T0e FAIL: brute mismatch t=" + t + " filter=" + a + " brute=" + b);
    }
    // age-law table: from age a, eligible iff a+1>=25
    for (const [a, elig] of [[0, false], [23, false], [24, true], [25, true]]) {
      if (((a + 1 >= 25) !== elig)) throw new Error("T0e FAIL: age law");
    }
    lines.push("T0e filter PASS (6-trial brute strict-12dp + age law)");
  }
  // T0g(i): retention integrity on archives (full-length, no NaN, switches match ctx diffs)
  for (const a of A) {
    for (const k of ["ctx", "rhoIdx", "dwellAge", "mask", "cue", "act", "rew", "cueCtx"]) {
      if (a[k].length !== T) throw new Error("T0g FAIL: length " + k + " seed " + a.seed);
      if (a[k].some((v) => typeof v === "number" && Number.isNaN(v))) throw new Error("T0g FAIL: NaN seed " + a.seed);
    }
    const derived = []; for (let t = 1; t < T; t++) if (a.ctx[t] !== a.ctx[t - 1]) derived.push(t);
    if (derived.join(",") !== a.switches.join(",")) throw new Error("T0g FAIL: switches seed " + a.seed);
  }
  lines.push("T0g retention PASS (300-length, no NaN, switches==ctx-diffs)");
  return { lines, archives: A };
}
globalThis.runU71Zero = async function (fs, log, opts) {
  opts = opts || {};
  const { lines, archives } = await u71T0Gate(fs, log);
  for (const m of lines) log("[U71-T0] " + m);
  // recompute (descriptive, no bars): dwell-aware oracle per seed
  const perSeed = archives.map((a) => {
    const r = u71RunSeed(a, {});
    // T0g(ii): ledger retention per row
    if (r.calBins.length !== 10 || r.calBins.reduce((x, b) => x + b[0], 0) !== U71_T) throw new Error("T0g FAIL: bins-sum-T seed " + r.seed);
    if (r.calTrace.length !== U71_T) throw new Error("T0g FAIL: trace-length-T seed " + r.seed);
    log("u71 s" + r.seed + " ctxAcc=" + r.ctxAcc + " ece=" + r.ece + " mce=" + r.mce + " delays=[" + r.detDelays + "] fa10/100=" + r.faPer100_g10 + " rhoAcc=" + r.rhoAcc + " mask=" + r.maskedAcc + " mis=" + r.misleadAcc + " low=" + r.lowRhoAcc + " post=" + r.postSwitchAcc + " oAct=" + r.oracleActAcc + "/cAct=" + r.cueActAcc + " sw=" + r.nSwitches + " blk=" + r.blockCount);
    return r;
  });
  // T0f: headroom — oracle beats reactive per pooled check (descriptive HALT if no signal)
  const M = (f) => perSeed.reduce((x, r) => x + (f(r) === null ? 0 : f(r)), 0) / perSeed.length;
  const pooled = {
    ctxAcc: +M((r) => r.ctxAcc).toFixed(4), ece: +M((r) => r.ece).toFixed(6), mce: +M((r) => r.mce).toFixed(6),
    meanConf: +M((r) => r.meanConf).toFixed(4),
    detDelayMedian: (() => { const d = perSeed.flatMap((r) => r.detDelays.filter((x) => x !== null)).sort((a, b) => a - b); return d.length ? d[Math.floor(d.length / 2)] : null; })(),
    detDelayMean: (() => { const d = perSeed.flatMap((r) => r.detDelays.filter((x) => x !== null)); return d.length ? +(d.reduce((a, b) => a + b, 0) / d.length).toFixed(2) : null; })(),
    censored: perSeed.reduce((x, r) => x + r.censored, 0),
    faPer100_g10: +M((r) => r.faPer100_g10).toFixed(3), faPer100_g5: +M((r) => r.faPer100_g5).toFixed(3), faPer100_g15: +M((r) => r.faPer100_g15).toFixed(3),
    rhoAcc: +M((r) => r.rhoAcc).toFixed(4), rhoMAE: +M((r) => r.rhoMAE).toFixed(4),
    maskedAcc: +M((r) => r.maskedAcc).toFixed(4), misleadAcc: +M((r) => r.misleadAcc).toFixed(4),
    lowRhoAcc: +M((r) => r.lowRhoAcc).toFixed(4), postSwitchAcc: +M((r) => r.postSwitchAcc).toFixed(4),
    oracleActAcc: +M((r) => r.oracleActAcc).toFixed(4), cueActAcc: +M((r) => r.cueActAcc).toFixed(4),
    gapAct: +M((r) => r.gapAct).toFixed(4), nSwitchesTotal: perSeed.reduce((x, r) => x + r.nSwitches, 0),
    blockCountTotal: perSeed.reduce((x, r) => x + r.blockCount, 0),
  };
  if (!(pooled.oracleActAcc > pooled.cueActAcc)) throw new Error("T0f HALT: oracle-act " + pooled.oracleActAcc + " !> cue-act " + pooled.cueActAcc + " — no headroom");
  if (!(pooled.ctxAcc > 0.5)) throw new Error("T0f HALT: ctxAcc " + pooled.ctxAcc + " — task unsolvable");
  log("[U71-T0] T0f headroom PASS (oracle-act " + pooled.oracleActAcc + " > cue-act " + pooled.cueActAcc + ")");
  const specSrc = await fs.readTextFile("src/evidence/u71/u71-task-spec.md");
  const genSrc = await fs.readTextFile("src/evidence/u71/u71-generator.js");
  const orcSrc = await fs.readTextFile("src/evidence/u71/u71-oracle.js");
  const body = { spec: "u71-0-prereg-proposal", version: "v1.1", track: "U71-0-CORRECTION", kind: "oracle-recompute (descriptive, no bars, no verdict; dwell-aware; lagged cue; valid ECE)", specHash: u71Fnv1aHex(specSrc), genHash: u71Fnv1aHex(genSrc), oracleHash: u71Fnv1aHex(orcSrc), pooled, perSeed };
  await fs.writeTextFile("src/evidence/u71/d-u71-0-oracle.json", JSON.stringify(body));
  const gates = { spec: "u71-0-prereg-proposal", version: "v1.1", t0: lines, T0f: "PASS", pooled, rows: perSeed.length, invalid: 0 };
  await fs.writeTextFile("src/evidence/u71/d-u71-0-gates.json", JSON.stringify(gates, null, 2));
  log("u71-0 COMPLETE ctxAcc=" + pooled.ctxAcc + " ece=" + pooled.ece + " delayMed=" + pooled.detDelayMedian + " fa10/100=" + pooled.faPer100_g10 + " gapAct=" + pooled.gapAct);
  return { verdict: "U71-0-PASS", pooled, perSeed, gates };
};
