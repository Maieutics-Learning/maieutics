// v1.0 module (filed AFTER spec v1.0; local CPU only, 0 GPU)
// ids + vectors only in path; rcpt after, never input.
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
export function buildWorld(W6) {
  const P = W6.slice(0, 6);
  const M01 = mean2(P[0], P[1]);
  const M14 = mean2(P[1], P[4]);
  const C8 = [...P, M01, M14];
  return { P, C8 };
}
export function mouthWrite(qid, qvec, hash_ok, world, mem) {
  const ev = world.C8.map((c, id) => ({ d: dist(qvec, c), id }));
  const order = ev.slice().sort((a, b) => a.d - b.d);
  const top1 = order[0], top2 = order[1];
  const margin = top2.d - top1.d;
  const norm = Math.sqrt(qvec.reduce((s, v) => s + v * v, 0)) / Math.sqrt(qvec.length);
  let L = Lof(norm);
  if (!hash_ok) L = 0;
  if (!hash_ok) {
    mem.id = -1; mem.L = 0; mem.margin = margin; mem.norm = norm;
    mem.hash_ok = hash_ok; mem.step = qid; mem.reverted = true;
  } else {
    mem.id = top1.id; mem.L = L; mem.margin = margin; mem.norm = norm;
    mem.hash_ok = hash_ok; mem.step = qid; mem.reverted = false;
  }
  return { top1: top1.id, top2: top2.id, margin, norm, L };
}
export function pollMem(qid, mem, hook) {
  const out = { id: mem.id, L: mem.L };
  hook.push("POLL-READ q=" + qid + " id=" + mem.id + " L=" + mem.L);
  return out;
}
