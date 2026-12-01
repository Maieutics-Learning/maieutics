# U64h-S2E prereg v1.0 — threshold variants + untried splits + wider pool (PROPOSAL, NOT LICENSED)

Track license: user 2026-12-01 ("Go for it!" after S2D-VALIDATED, next = S2E).
Execution of THIS exact text version-bound (else HALT). One build at a time.
NO push without order + PAT. Graft separate order.

Owner intent: singles plateau (+0.25-0.33 x4 seed sets); mush validates.
S2E hunts the remaining unique ground: (a) threshold variants of silent cells
(r01/r02 rankTop, r05 indec, r04 switchPair, t08 slopeAbs — silent = thresholds,
not concepts), (b) untried base splits (meanS, rangeS, entS, stdN, maxN, minN-collapse,
pickLiftS), (c) wider-pool carriers for mush (t05,t07,p03,p06 re-run fresh).
S2E-M (same prereg, reads-only on s200) explores wider-pool mush (majority/veto)
— exploratory, frozen validation in S2F. Discovery only.

## Frozen constants (v1.0)

- Same exam mechanics as S2D v1.1 verbatim: eps=1e-6, B0_X pass 0..7 same exam,
  C=6, BURN=8, REFR=20 GLOBAL per-slot, CAP=6, tt<=19 hit, windows>=1 hit /3.
- S2E_E1_BASE=54400 (fresh paired, disjoint 54000/54100/54200/54300),
  EVAL_MASK=91000. No unscorable; 60/60.
- Dtypes verbatim (s/n/pi/scr/sigHist[200]/piHist[200]/winHit/triggers).
- Keep rules verbatim S2C B10 (majority/OR/logistic union; veto primary-only).

## New signals (frozen; all >=0 unless noted)

- rankBotS = 1 + countGreater(s, s[pi]) (1=top..6=bottom; elev fires when pick is BAD).
- rankBotN ditto for n.
- consensusFlipped = consensusSN (same signal as r05) but k2/elev (fires when decisive).
- switch1 = switchPair with k1/elev (single switch fires; more sensitive than r04 k2).
- slopeAbsK1 = slopeAbsN4 with k1/elev? keep k2/elev? NOTE t08 k2/elev always-fired
  s160 (FA3.15, sc-0.03); variant: slopeAbs with k1/collapse (fires when flat)?
  Use slopeFlat = -slopeAbs? Can't threshold negative with elev (B0>=0, 2*B0>=0,
  mn>B0 impossible for <=0 signal). Instead: flatN = 1/(1+slopeAbs) in (0,1],
  elev fires when flat (high when slope~0). B0 positive. Good.
- meanS, rangeS = max(s)-min(s), entS, stdN, maxN, pickLiftS = s[pi]-min(s) (>=? can
  be negative if pick has worst s — rare; raw, B0 positive expected),
  minNcol = min(n) with k1/collapse (fires when worst arm very bad).

## Inventory S2E-A (24 cells, fresh s200-219, NEW trains)

Threshold variants V (6):
 v01 rankBotS/k2/elev; v02 rankBotN/k2/elev; v03 consensusSN/k2/elev (flip of r05);
 v04 switchPair/k1/elev (switch1); v05 flatN/k2/elev; v06 minN/k1/collapse (minNcol).
Untried splits U (7):
 u01 meanS/k2/elev; u02 rangeS/k2/elev; u03 entS/k2/elev; u04 stdN/k2/elev;
 u05 maxN/k2/elev; u06 pickLiftS/k1/elev; u07 marginSN/k2/elev
 (marginSN = max(sn)-min(sn)? broad spread; >=0).
Wider-pool carriers W (4, re-run fresh for mush pool): t05 trailStdEnt8/k2/elev,
 t07 trailStdS8/k2/elev, p03 decideSN/k2/elev, p06 rangeN/k2/elev.
Controls C (5): n05, t03, n12, n03, c26c (joint).
Veto sources Vv (2): p01, p04 (stable-detectors).
Total 6+7+4+5+2 = 24 <= 40; 16 RESERVED.

## Seeds / trains / exams

- Fresh disjoint s200-219 (20 switch + 20 stable). Trains 800st det-arm verbatim,
  stable=constant-h0. Ledgers scratch/sib5-ledgers; trunks scratch/sib5-trunks.
- 24 x 40 = 960 exams, paired S2E streams.

## S2E-M (reads-only on s200, NO new sims beyond S2E-A, exploratory)

Pool = all S2E-A keeps + controls (unique, non-always-fire, sc>0 or veto-class).
Combinators (window-level, keep rules above):
 N1 majority k=2,3 of topache (top by sc, up to 8).
 N2 veto: each loud (top3) AND NOT each quiet/stable-detector in pool.
 N3 OR sanity (expect hurts). N4 FA-penalized re-rank (k=2,3).
Output scratch/sib5-mush-table.json (exploratory; S2F frozen-checks on s220+).

## Ledger / Waves / Keep-alive / SAME / Bars

Ledger same as S2C v1.1 (+ new-signal pointers).
W0: matrix 24 + pointers + canned + edge-proof (rankBot/flat/minNcol samples) +
 twins on EXISTING s180 trunks (2 new x s180 x2 + n05 replay via 54300 streams) +
 stack PIN + examHash COMPUTE-then-FILE + tt19/tt20 + refractory proof. No s200.
W1: 40 trains + 960 exams + table + assert cell-set ⊆ W0 else HALT.
W2: verdict S2E-FOUND / S2E-EMPTY / INCONCLUSIVE / HALT.
Keep-alive/SAME/BETTER/subsumption/ALWAYS-FIRE verbatim SIB v1.1.
DIMINISHING (descriptive, not a verdict): if no new UNIQUE keep with sc>=0.10
on s200, report DIMINISHING-UNIQUE (singles exhausted; mush-only gains remain).

## Verdicts / falsifiers

S2E-FOUND (≥1 UNIQUE new-representation keep-alive, not ALWAYS-FIRE) → own
calibration + S2F frozen mush (new prereg+battery+countersign). Discovery ≠ validity.
Exact text or HALT. Scorer-bug/post-data/threshold-fit/coverage-drift = HALT.
NO PUSH. Graft separate order.
