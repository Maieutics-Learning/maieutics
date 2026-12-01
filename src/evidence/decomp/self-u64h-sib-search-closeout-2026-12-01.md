# S2-A R1-replication closeout (2026-12-01) — verdict SIB-FOUND, c26 RETAINED

Track: U64h-SIB-SEARCH v1.1 (battery CLOSED, version-bound). W0 COMPLETE
(examHash eb0c78b72c1578f0 — re-frozen after path-only ledger move src→scratch;
exam logic unchanged). W1 COMPLETE: 19 cells x 40 R1 trunks (s120-139 switch+
stable, paired SIB_E1=54000 streams) = 760 exams, ledgers in scratch/sib-ledgers.
Table: scratch/sib-r1-table.json. Zero-trawl: self-u64h-sib-search-zero-trawl-2026-12-01.md.

## Numbers (corrected, unscorable-as-miss n/a — all scorable; stableRate = stable winHit/60)

- c26c CONTROL: sw 0.50 / st 0.2667 / +0.2333 / FA 1.35 — best score, lowest FA among positive scorers.
- c24 marginN/k1/elev: 0.8333/0.70/+0.1333/FA 3.05 — gap replicates (s0-19 gap 0.175), FA worse than control.
- c33 entSN/k1/collapse: 0.75/0.6833/+0.0667/FA 3.10 — gap replicates (0.10), FA worse.
- c08 stdS/k1/elev: 0.1833/0.1833/0/FA 1.15 — quiet-only, no gap.
- c22/c06x/c15/c13/c04/c07: scores 0 to -0.33, quiet-only keeps (FA<3, non-zero switch hits).
- ALWAYS-FIRE R1 (excluded despite s0-19 keep): c25, c27, c21, c37, c20x, c05 (sw-st faal, e.g. c05 0.6667/0.90/-0.23/FA 3.1; c21 0.9167/0.95/FA 3.25).
- Jaccard vs c26c: max 0.043 (c13) — ALL different, none SAME, no subsumption, no supersede.

## Verdict: SIB-FOUND (8 replicated keeps, c26 RETAINED)

Replicated keep-alive on BOTH seed sets (s0-19 zero-trawl + R1 s120-139):
c24, c33, c08, c22, c15, c13, c04, c07. Plus c06x R1-only (was OUT in zero-trawl,
needs s0-19 check before promotion — currently NOT promoted).
c26c RETAINED as control (nothing SAME, nothing dominates).

## Reading (bounded)

- c26 remains the best switch-vs-stable discriminator (+0.23, FA 1.35). Siblings
  replicate keep-alive but do NOT beat it: c24/c33 close the gap partially with
  worse FAs; the rest are quiet-only (low fire both arms).
- All siblings are trigger-different from c26 (Jaccard ~0) — they measure
  different firings, satisfying uniqueness, but none adds gap beyond c26.
- No calibration licensed: each of the 8 needs its own prereg+battery+countersign.
  Dose/direction/full-partial for R1 switch arms owed at calibration (R1 switch
  trunks lack the 7/33 full/partial split by construction — stated limit).
- Graft implication: still c26 as the single best lightweight slot; siblings are
  ensemble candidates only (diverse firings, weak gaps).

## Next (needs owner order — no auto-pivot)

(a) calibrate c24 and/or c33 head-to-head vs c26c (own prereg+battery+countersign,
fresh disjoint seeds s140+, B0 guard, global refractory, dose+direction);
(b) ensemble probe (c26c + c24 + c33 vote) — new prereg, not licensed;
(c) S2-B deltas/edge (new signals, fresh seeds) — new version+battery.
NO push (needs order + PAT). Actual graft needs separate order.
