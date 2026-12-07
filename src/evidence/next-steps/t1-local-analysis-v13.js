// T1 v1.3 analysis — Monty-internal signature retrieval. Durable source; zero deps.
// Design: t1-v13-prereg.md (LICENSED local-only). Writes t1-local-results-v13.json.
async function main() {
  const FILES = [
    "src/evidence/next-steps/ct-v11-results.json",
    "src/evidence/next-steps/xf-v11-results.json",
    "src/evidence/next-steps/sc-v12-results.json",
    "src/evidence/next-steps/e3-v12-results.json",
    "src/evidence/next-steps/ks-v12-results.json",
    "src/evidence/next-steps/fp-v11-results.json",
  ];
  function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function lcg(seed) { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
  function shuffle(arr, rand) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function wilson(x, n, z) { z = z || 1.96; if (!n) return [0, 0, 1]; const p = x / n, d = 1 + z * z / n, c = p + z * z / (2 * n); const m = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)); return [(c - m) / d, (c + m) / d, p]; }
  function newcombeDiff(x1, n1, x2, n2) {
    const [l1, u1, p1] = wilson(x1, n1), [l2, u2, p2] = wilson(x2, n2);
    const d = p1 - p2;
    return { d, lo: d - Math.sqrt(Math.pow(p1 - l1, 2) + Math.pow(u2 - p2, 2)), hi: d + Math.sqrt(Math.pow(u1 - p1, 2) + Math.pow(p2 - l2, 2)), p1, p2 };
  }
  function logFact(n) { let s = 0; for (let i = 2; i <= n; i++) s += Math.log(i); return s; }
  function binomPMF(k, n) { return Math.exp(logFact(n) - logFact(k) - logFact(n - k) - n * Math.log(2)); }
  function mcnemarExact(b, c) { const n = b + c; if (!n) return 1; const k = Math.max(b, c); let p = 0; for (let i = k; i <= n; i++) p += binomPMF(i, n); return Math.min(1, 2 * p); }
  const runs = [];
  for (const f of FILES) {
    try {
      const j = JSON.parse(await fs.readTextFile(f));
      const trials = Object.values(j.report.trials).map(r => ({ eid: r.eid, fam: String(r.eid).split("-")[0], true: r.true, pred: r.pred, margin: r.margin, dots: r.dots }));
      const learn = (j.numbers.learn_touch || []).map(r => ({ es: r.es, true: r.true, pred: r.pred, margin: r.margin, dots: r.dots }));
      runs.push({ file: f, trials, learn });
    } catch (e) { runs.push({ file: f, error: String(e).slice(0, 160) }); }
  }
  const good = runs.filter(r => !r.error);
  const correct = t => (t.pred === t.true) ? 1 : 0;
  const num = x => (typeof x === "number" && isFinite(x)) ? x : 0;
  function std(a) { if (a.length < 2) return 1; const m = a.reduce((x, y) => x + y, 0) / a.length; const v = a.reduce((x, y) => x + (y - m) * (y - m), 0) / (a.length - 1); return v > 0 ? Math.sqrt(v) : 1; }
  const DELTA = 0.25, HALF = DELTA / 2, K = 5, HOLD_R = 3;
  const pool = { Cs: [0, 0], Ce: [0, 0], B0b: [0, 0] };
  const pair = { B0b: [0, 0, 0, 0], Ce: [0, 0, 0, 0] }; // [both, CsOnly, otherOnly, neither]
  let shufN = [0, 0], ood = { hold: 0, n: 0 };
  let sameEidDom = 0, sigN = 0;
  for (let h = 0; h < good.length; h++) {
    const H = good[h];
    const store = [];
    good.forEach((g, i) => { if (i !== h) g.trials.forEach(t => store.push(t)); });
    const sM = std(H.learn.map(r => num(r.margin))), sD = std(H.learn.map(r => num(r.dots)));
    const storeMean = store.reduce((a, s) => a + correct(s), 0) / store.length;
    const b0bLabel = storeMean >= 0.5 ? 1 : 0;
    const labels = shuffle(store.map(s => correct(s)), lcg(42 + h));
    const shufStore = store.map((s, i) => ({ eid: s.eid, margin: s.margin, dots: s.dots, c: labels[i] }));
    for (const t of H.trials) {
      const actual = correct(t);
      const qm = num(t.margin) / sM, qd = num(t.dots) / sD;
      const dist = s => { const dm = (num(s.margin) / sM) - qm, dd = (num(s.dots) / sD) - qd; return Math.sqrt(dm * dm + dd * dd); };
      // C-sig: kNN vote
      const ranked = store.map(s => ({ s, d: dist(s) })).sort((a, b) => a.d - b.d);
      const top = ranked.slice(0, K);
      let k = 0; for (const r of top) k += correct(r.s);
      const csP = k * 2 > K ? 1 : (k * 2 < K ? 0 : (lcg(hashStr(t.eid + "|sig" + h))() < 0.5 ? 1 : 0));
      if (top.filter(r => r.s.eid === t.eid).length > K / 2) sameEidDom++;
      sigN++;
      // C-eid: same-eid majority (v1.1 method)
      const priors = store.filter(s => s.eid === t.eid);
      let k2 = 0; for (const p of priors) k2 += correct(p);
      const ceP = k2 * 2 > priors.length ? 1 : (k2 * 2 < priors.length ? 0 : (lcg(hashStr(t.eid + "|" + h))() < 0.5 ? 1 : 0));
      const b0bP = b0bLabel;
      pool.Cs[1]++; if (csP === actual) pool.Cs[0]++;
      pool.Ce[1]++; if (ceP === actual) pool.Ce[0]++;
      pool.B0b[1]++; if (b0bP === actual) pool.B0b[0]++;
      const tally = (P, oP) => { const cr = csP === actual ? 1 : 0, or = oP === actual ? 1 : 0; if (cr && or) P[0]++; else if (cr) P[1]++; else if (or) P[2]++; else P[3]++; };
      tally(pair.B0b, b0bP); tally(pair.Ce, ceP);
      // SHUFFLED labels, same neighborhoods
      const rsh = shufStore.map(s => ({ s, d: dist(s) })).sort((a, b) => a.d - b.d).slice(0, K);
      let k3 = 0; for (const r of rsh) k3 += r.s.c;
      const shP = k3 * 2 > K ? 1 : 0; // ties->0 (conservative; filed)
      shufN[1]++; if (shP === actual) shufN[0]++;
    }
    // far-OOD synthetic probes for THIS run's scale
    for (let i = 0; i < 25; i++) {
      const fm = 10 / sM, fd = 10000 / sD;
      const qm = 0, qd = 0; // distances computed vs store below
      let mind = Infinity;
      for (const s of store) { const dm = num(s.margin) / sM - fm, dd = num(s.dots) / sD - fd; const d = Math.sqrt(dm * dm + dd * dd); if (d < mind) mind = d; }
      ood.n++; if (mind > HOLD_R) ood.hold++;
    }
  }
  const cmp = {
    CsminusB0b: newcombeDiff(pool.Cs[0], pool.Cs[1], pool.B0b[0], pool.B0b[1]),
    CsminusCe: newcombeDiff(pool.Cs[0], pool.Cs[1], pool.Ce[0], pool.Ce[1]),
  };
  const mc = { vsB0b: mcnemarExact(pair.B0b[1], pair.B0b[2]), vsCe: mcnemarExact(pair.Ce[1], pair.Ce[2]) };
  const cAcc = pool.Cs[0] / pool.Cs[1], bAcc = pool.B0b[0] / pool.B0b[1];
  let verdict;
  if (cAcc > bAcc && cmp.CsminusB0b.lo >= HALF && mc.vsB0b < 0.05) verdict = "SIGNAL pilot (internal state beats base rate)";
  else verdict = "SIGNAL-ABSENT (decoration: Monty-internal signature adds nothing over base rate/labels)";
  const summary = {
    v13: true, nRuns: good.length, k: K, holdRadius: HOLD_R,
    accRate: { Csig: cAcc, Ceid: pool.Ce[0] / pool.Ce[1], B0b: bAcc },
    counts: { Csig: pool.Cs, Ceid: pool.Ce, B0b: pool.B0b },
    newcombe: cmp, mcnemarTwoSided: mc,
    discordant: { vsB0b: [pair.B0b[1], pair.B0b[2]], vsCeid: [pair.Ce[1], pair.Ce[2]] },
    sameEidNeighborhoodMajorityFrac: sigN ? sameEidDom / sigN : null,
    shuffledAcc: shufN[1] ? shufN[0] / shufN[1] : null,
    farOODhold: ood,
    verdict,
    determinismCheck: { CeidMatchV11: pool.Ce[0] === 126 && pool.Ce[1] === 168 }
  };
  await fs.writeTextFile("src/evidence/next-steps/t1-local-results-v13.json", JSON.stringify(summary, null, 1));
  return summary;
}
