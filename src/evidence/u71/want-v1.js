// U71-WANT v1.0 module (filed AFTER spec v1.0; local CPU only)
// 6-step generic lack->want loop. Ids/vectors only. No English in loop.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function gauss(rng) {
  let u = 0, v = 0;
  while (u === 0) u = rng();
  while (v === 0) v = rng();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}
export function dist(a, b) {
  let s = 0;
  for (let i = 0; i < a.length; i++) { const d = a[i] - b[i]; s += d * d; }
  return Math.sqrt(s);
}
const SCALE = 0.585492437115307;
export function Lof(norm) {
  if (norm < 0.5 * SCALE) return 0;
  if (norm < 0.95 * SCALE) return 1;
  return 2;
}
// struggle thresholds (FROZEN spec v1.0, bound to filed Q-COMP margins ~0.09)
export const GAP_MAX = 0.15;
export const BAND_LO = 0.05;
export const BAND_HI = 0.20;
export const ENT_MIN = 1.5;
export function isStruggle(gap, ent, d0) {
  return gap < GAP_MAX && d0 > BAND_LO && d0 < 1.0 && gap >= BAND_LO && gap <= BAND_HI && ent > ENT_MIN;
}
export function feel(qvec, C8) {
  const ds = C8.map((c, id) => ({ d: dist(qvec, c), id })).sort((a, b) => a.d - b.d);
  const gap = ds[1].d - ds[0].d;
  const p = ds.map(x => 1 / (1 + x.d));
  const s = p.reduce((a, b) => a + b, 0);
  const ent = -p.map(v => v / s).reduce((a, v) => a + (v > 0 ? v * Math.log(v) : 0), 0);
  const flat = gap < 0.15;
  const inBand = ds[0].d > 0.05 && ds[0].d < 1.0 && gap >= 0.05 && gap <= 0.20;
  return { gap, ent, flat, inBand, top1: ds[0].id, top2: ds[1].id, ds };
}
export function shuffQ(qvec, seed) {
  // v1.2: minimal displacement — adjacent-swap dims i,i+1, i = seed % 11 (same as inspector v1.2).
  const v = qvec.slice();
  const i = seed % 11;
  const t = v[i]; v[i] = v[i + 1]; v[i + 1] = t;
  return v;
}
