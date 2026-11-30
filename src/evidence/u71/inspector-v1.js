// U71-INSPECTOR v1.0 module (filed AFTER spec v1.0; local CPU only, no Kaggle, 0 GPU)
// Loop uses ids/vectors only. No English label strings in loop inputs. JSON receipt after.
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
export function mean2(a, b) { return a.map((v, i) => (v + b[i]) / 2); }
const SCALE = 0.585492437115307;
export function Lof(norm) {
  if (norm < 0.5 * SCALE) return 0;
  if (norm < 0.95 * SCALE) return 1;
  return 2;
}
// ids only: protos 0..5, pair-means 6 (0,1), 7 (1,4)
export function buildWorld(W6) {
  const P = W6.slice(0, 6);
  const M01 = mean2(P[0], P[1]);
  const M14 = mean2(P[1], P[4]);
  const C8 = [...P, M01, M14];
  return { P, C8 };
}
export function shuffQ(qvec, seed) {
  // v1.2: minimal displacement — adjacent-swap dims i,i+1, i = seed % 11. Preserves norm, local structure.
  const v = qvec.slice();
  const i = seed % 11;
  const t = v[i]; v[i] = v[i + 1]; v[i + 1] = t;
  return v;
}
export function traceQuery(qid, qvec, hash_ok, world, opts = {}) {
  // v1.1: shuffle = pre-distance displacement perm (rotate query by seed), NOT post-sort reorder.
  const rows = [];
  const hook = [];
  let q = qvec.slice();
  if (opts.zero) q = q.map(() => 0);
  if (opts.shuffle) q = shuffQ(q, opts.seed !== undefined ? opts.seed : 1);
  let cands = world.C8.map((c, id) => ({ id, c }));
  if (opts.cut4) cands = cands.filter(c => c.id !== 4);
  let ev = cands.map(c => dist(q, c.c));
  // step 0: full evidence; step 1: displacement applied (same for feasibility)
  for (let step = 0; step < 2; step++) {
    const order = ev.map((d, k) => ({ d, id: cands[k].id })).sort((a, b) => a.d - b.d);
    const top1 = order[0], top2 = order[1];
    const margin = top2.d - top1.d;
    const norm = Math.sqrt(q.reduce((s, v) => s + v * v, 0)) / Math.sqrt(q.length);
    let L = Lof(norm);
    if (!hash_ok) L = 0;
    const p = ev.map(d => 1 / (1 + d));
    const ps = p.reduce((s, v) => s + v, 0);
    const ent = -p.map(v => v / ps).reduce((s, v) => s + (v > 0 ? v * Math.log(v) : 0), 0);
    rows.push({ q: qid, step, top1: top1.id, top2: top2.id, margin, ent, L, hash_ok, n: norm });
    hook.push("LOOP-WROTE step=" + step + " q=" + qid);
  }
  const last = rows[rows.length - 1];
  return { rows, hook, argmax: last.top1, margin: last.margin, L: last.L, ent: last.ent };
}
