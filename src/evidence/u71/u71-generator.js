// u71-generator.js — U71 canonical task generator (U71-0 v1.1 EXACT).
// Single implementation for all arms. Fixes U70 A/B/C:
// (A) dwell-aware law (single-place dwell-25 + block counter, age-tracked);
// (B) ONE switch draw per trial (no second dwell-blocked draw — the U70 double-draw is gone);
// (C) lagged cue (one-trial stale) + explicit t=0 rule.
// RNG: path mulberry32(71000+s), obs mulberry32(73000+s). New bases (not U70 70000/72000).
function u71Mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
var U71_T = 300, U71_SEEDS = [...Array(20).keys()];
var U71_PSW = 0.02, U71_DWELL = 25, U71_PRHO = 0.03, U71_EPS = 0.10;
var U71_RHO = [0.55, 0.75, 0.95], U71_PAY = 0.8;
var U71_PATH_BASE = 71000, U71_OBS_BASE = 73000;
function u71Fnv1aHex(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return ((h >>> 0).toString(16)).padStart(8, "0");
}
// Canonical path: single switch draw per trial, dwell enforced in exactly one place.
function u71GenPath(seed, P) {
  P = P || {};
  const psw = P.psw === undefined ? U71_PSW : P.psw;
  const dwell = P.dwell === undefined ? U71_DWELL : P.dwell;
  const prho = P.prho === undefined ? U71_PRHO : P.prho;
  const rng = u71Mulberry32(U71_PATH_BASE + seed);
  const ctx = new Array(U71_T), rhoIdx = new Array(U71_T), dwellAge = new Array(U71_T);
  const switches = [];
  let c = rng() < 0.5 ? 0 : 1, r = Math.floor(rng() * 3), lastSw = -100, blockCount = 0;
  for (let t = 0; t < U71_T; t++) {
    if (t > 0) {
      const sw = rng(); // THE one switch draw (defect-B fix: no second draw)
      if (sw < psw) {
        if (t - lastSw >= dwell) { c = 1 - c; lastSw = t; switches.push(t); }
        else { blockCount++; } // dwell-blocked: logged, no extra draw, no state change
      }
      const rd = rng();
      if (rd < prho) { const n = Math.floor(rng() * 2); r = (r + 1 + n) % 3; }
    }
    ctx[t] = c; rhoIdx[t] = r;
    dwellAge[t] = t === 0 ? 0 : t - lastSw;
  }
  return { ctx, rhoIdx, switches, blockCount, dwellAge };
}
// Canonical obs: locked event order; cue from LAGGED context; t=0 rule cueCtx=c0.
function u71GenObs(seed, path, P) {
  P = P || {};
  const eps = P.eps === undefined ? U71_EPS : P.eps;
  const rhoVals = P.rhoVals || U71_RHO, pay = P.pay === undefined ? U71_PAY : P.pay;
  const rng = u71Mulberry32(U71_OBS_BASE + seed);
  const good = (cc) => (cc === 0 ? 0 : 1);
  const mask = new Array(U71_T), cue = new Array(U71_T), act = new Array(U71_T),
    rew = new Array(U71_T), cueCtx = new Array(U71_T);
  for (let t = 0; t < U71_T; t++) {
    const lagged = t === 0 ? path.ctx[0] : path.ctx[t - 1]; // t=0 rule + one-trial stale (defect-C fix)
    cueCtx[t] = lagged;
    const m = rng() < eps ? 1 : 0; mask[t] = m;
    const rho = rhoVals[path.rhoIdx[t]], gLag = good(lagged);
    const k = m ? -1 : (rng() < rho ? gLag : 1 - gLag); cue[t] = k;
    const a = k >= 0 ? k : (rng() < 0.5 ? 0 : 1); act[t] = a;
    const gCur = good(path.ctx[t]);
    rew[t] = rng() < (a === gCur ? pay : 1 - pay) ? 1 : 0;
  }
  return { mask, cue, act, rew, cueCtx };
}
function u71Archive(seed, P) {
  const path = u71GenPath(seed, P), obs = u71GenObs(seed, path, P);
  const body = { seed, P: P || {}, T: U71_T, ctx: path.ctx, rhoIdx: path.rhoIdx, dwellAge: path.dwellAge, switches: path.switches, blockCount: path.blockCount, mask: obs.mask, cue: obs.cue, act: obs.act, rew: obs.rew, cueCtx: obs.cueCtx };
  body.archiveHash = u71Fnv1aHex(JSON.stringify([body.ctx, body.rhoIdx, body.dwellAge, body.switches, body.mask, body.cue, body.act, body.rew, body.cueCtx]));
  return body;
}
