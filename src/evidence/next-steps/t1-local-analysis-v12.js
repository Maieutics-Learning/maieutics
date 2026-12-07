// T1 v1.2 delta analysis — pre-countersigned by owner order 2026-12-08 ("pre-countersigned your next step").
// Adds BASE-RATE fixed arms the v1.1 countersign required: B0a always-predict-correct,
// B0b store-marginal-majority (counts only, no eid linkage). Full rerun (validates v1.1
// determinism) + McNemar exact paired tests + Newcombe. Writes t1-local-results-v12.json.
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
  function mcnemarExact(b, c) { // discordant pairs: C-only-right=b, other-only-right=c; two-sided
    const n = b + c; if (!n) return 1;
    const k = Math.max(b, c); let p = 0;
    for (let i = k; i <= n; i++) p += binomPMF(i, n);
    return Math.min(1, 2 * p);
  }
  const runs = [];
  for (const f of FILES) {
    try {
      const j = JSON.parse(await fs.readTextFile(f));
      const trials = Object.values(j.report.trials).map(r => ({ eid: r.eid, fam: String(r.eid).split("-")[0], true: r.true, pred: r.pred }));
      const learn = (j.numbers.learn_touch || []).map(r => ({ es: r.es, true: r.true, pred: r.pred }));
      runs.push({ file: f, trials, learn });
    } catch (e) { runs.push({ file: f, error: String(e).slice(0, 160) }); }
  }
  const good = runs.filter(r => !r.error);
  const correct = t => (t.pred === t.true) ? 1 : 0;
  function majOutcome(rows) { let c = 0; for (const r of rows) if (r.pred === r.true) c++; return rows.length && c * 2 > rows.length ? 1 : 0; }
  function learnFam(es) { if (es >= 600 && es < 700) return "chess"; if (es >= 700 && es < 800) return "wiki"; return "other"; }
  const DELTA = 0.25, HALF = DELTA / 2;
  // paired tallies: [bothRight, cOnly, otherOnly, bothWrong] per comparator pair
  const pair = { B: [0, 0, 0, 0], B0a: [0, 0, 0, 0], B0b: [0, 0, 0, 0] };
  const pool = { C: [0, 0], B: [0, 0], B0a: [0, 0], B0b: [0, 0] };
  let shuf = { C: [0, 0] };
  for (let h = 0; h < good.length; h++) {
    const H = good[h];
    const store = [];
    good.forEach((g, i) => { if (i !== h) g.trials.forEach(t => store.push(t)); });
    const storeMean = store.reduce((a, s) => a + correct(s), 0) / store.length;
    const b0bLabel = storeMean >= 0.5 ? 1 : 0; // tie->1, filed
    const gMaj = majOutcome(H.learn);
    const famMaj = {};
    for (const t of H.trials) {
      if (!(t.fam in famMaj)) {
        const rows = H.learn.filter(r => learnFam(r.es) === t.fam);
        famMaj[t.fam] = majOutcome(rows.length ? rows : H.learn);
      }
    }
    const labels = shuffle(store.map(s => correct(s)), lcg(42 + h));
    const shufStore = store.map((s, i) => ({ eid: s.eid, c: labels[i] }));
    for (const t of H.trials) {
      const actual = correct(t);
      const priors = store.filter(s => s.eid === t.eid);
      let k = 0; for (const p of priors) k += correct(p);
      const cP = k * 2 > priors.length ? 1 : (k * 2 < priors.length ? 0 : (lcg(hashStr(t.eid + "|" + h))() < 0.5 ? 1 : 0));
      const bP = (famMaj[t.fam] !== null && famMaj[t.fam] !== undefined) ? famMaj[t.fam] : gMaj;
      const b0aP = 1, b0bP = b0bLabel;
      pool.C[1]++; if (cP === actual) pool.C[0]++;
      pool.B[1]++; if (bP === actual) pool.B[0]++;
      pool.B0a[1]++; if (b0aP === actual) pool.B0a[0]++;
      pool.B0b[1]++; if (b0bP === actual) pool.B0b[0]++;
      const tally = (P, oP) => { const cr = cP === actual ? 1 : 0, or = oP === actual ? 1 : 0; if (cr && or) P[0]++; else if (cr) P[1]++; else if (or) P[2]++; else P[3]++; };
      tally(pair.B, bP); tally(pair.B0a, b0aP); tally(pair.B0b, b0bP);
      const sp = shufStore.filter(s => s.eid === t.eid);
      let k2 = 0; for (const p of sp) k2 += p.c;
      const sP = k2 * 2 > sp.length ? 1 : (k2 * 2 < sp.length ? 0 : (lcg(hashStr(t.eid + "|sh" + h))() < 0.5 ? 1 : 0));
      shuf.C[1]++; if (sP === actual) shuf.C[0]++;
    }
  }
  const cmp = {
    CminusB: newcombeDiff(pool.C[0], pool.C[1], pool.B[0], pool.B[1]),
    CminusB0a: newcombeDiff(pool.C[0], pool.C[1], pool.B0a[0], pool.B0a[1]),
    CminusB0b: newcombeDiff(pool.C[0], pool.C[1], pool.B0b[0], pool.B0b[1]),
  };
  const mc = {
    vsB: mcnemarExact(pair.B[1], pair.B[2]),
    vsB0a: mcnemarExact(pair.B0a[1], pair.B0a[2]),
    vsB0b: mcnemarExact(pair.B0b[1], pair.B0b[2]),
  };
  const best = Math.max(pool.B0a[0] / pool.B0a[1], pool.B0b[0] / pool.B0b[1]);
  const cAcc = pool.C[0] / pool.C[1];
  const loVsBest = Math.min(cmp.CminusB0a.lo, cmp.CminusB0b.lo);
  let verdict;
  if (cAcc <= best) verdict = "SIGNAL-ABSENT (decoration: C at/below best base-rate arm)";
  else if (loVsBest < HALF) verdict = "SIGNAL-ABSENT (decoration: C beats base rate by less than half-bar)";
  else verdict = "SIGNAL pilot (C beats best base-rate at half-bar; needs confirmation + McNemar)";
  const summary = {
    v12: true, nRuns: good.length, pooledTrials: 168,
    acc: { C: pool.C, B: pool.B, B0a: pool.B0a, B0b: pool.B0b },
    accRate: { C: cAcc, B: pool.B[0] / pool.B[1], B0a: pool.B0a[0] / pool.B0a[1], B0b: pool.B0b[0] / pool.B0b[1] },
    newcombe: cmp,
    mcnemarTwoSided: { vsB: mc.vsB, vsB0a: mc.vsB0a, vsB0b: mc.vsB0b },
    discordant: { vsB: [pair.B[1], pair.B[2]], vsB0a: [pair.B0a[1], pair.B0a[2]], vsB0b: [pair.B0b[1], pair.B0b[2]] },
    shuffledAcc: shuf.C[1] ? shuf.C[0] / shuf.C[1] : null,
    verdict,
    determinismCheckVsV11: { Cmatch: pool.C[0] === 126 && pool.C[1] === 168, Bmatch: pool.B[0] === 102 && pool.B[1] === 168 }
  };
  await fs.writeTextFile("src/evidence/next-steps/t1-local-results-v12.json", JSON.stringify(summary, null, 1));
  return summary;
}
