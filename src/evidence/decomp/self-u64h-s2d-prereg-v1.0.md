# U64h-S2D prereg v1.0 — frozen mush validation + n05/t03 calibration (PROPOSAL, NOT LICENSED)

Track license: user 2026-12-01 ("Go for it!" after S2C closeout offering
"S2D frozen mush + calibrate n05/t03 on s180+").
Execution of THIS exact text version-bound (else HALT). One build at a time.
NO push without order + PAT. Graft separate order.

Owner intent: S2C found (a) control-level time-shape t03, (b) veto classes
(quiet r04 + stable-detectors p01/p04), (c) exploratory mush beating singles
(n12-ANDNOT-p01 +0.30, maj3-top3 +0.25 on s160, in-sample). S2D frozen-checks
that mush on FRESH disjoint seeds + calibrates n05/t03 head-to-head.
No tuning on s180+ — all combinators + thresholds frozen here.

## Frozen constants (v1.0)

- Same exam mechanics as S2C v1.1 verbatim: eps=1e-6, B0_X = mean X over pass
  slots 0..7 of SAME exam, C=6, BURN=8, REFR=20 GLOBAL per-slot, CAP=6,
  tt<=19 hit, windows>=1 hit /3, dtypes/shapes verbatim (s:float64[6],
  n:float64[6], pi:int, scr:float64; sigHist:float64[200]; piHist:int[200];
  winHit:bool[3]; triggers:int[]).
- S2D_E1_BASE=54300 (fresh paired streams, disjoint from 54000/54100/54200),
  EVAL_MASK=91000. No unscorable; denominators 60/60.
- Signals verbatim S2C v1.1 (no new math): marginN, zMomN, nMomN, k2mk1,
  pickedN, meanN, switchPair, streakUpN. Comp/edge rules verbatim S2C driver
  (B0abs guard for slope — not run here; listed for completeness, no cell).

## Inventory S2D-A (8 cells, fresh s180-199, NEW trains)

- n05 k2mk1/k2/elev (top control), t03 streakUpN/k2/elev (new time-shape),
  n12 zMomN/k2/elev, n03 nMomN/k2/elev, c26c marginN/k2/elev (joint controls),
  p01 pickedN/k2/elev + p04 meanN/k2/elev (stable-detector veto sources),
  r04 switchPair/k2/elev (quiet veto source).
- 8 x 40 = 320 exams, paired S2D streams. 32 slots RESERVED.

## S2D-M frozen combinators (verbatim from S2C exploratory, NO tuning)

Keep rules verbatim S2C v1.1 (B10): majority/OR/logistic keep UNION of member
triggers in firing windows; veto keeps PRIMARY triggers only where primary
fires AND veto silent.
- F1 veto-n12-p01: n12 AND NOT p01 (primary n12).
- F2 veto-n05-p01: n05 AND NOT p01 (primary n05).
- F3 veto-n05-p04: n05 AND NOT p04 (primary n05).
- F4 maj2-top3: >=2 of {n12,n03,n05} fire in window (union keep).
- F5 maj3-top3: =3 of {n12,n03,n05} fire in window (union keep).
- F6 veto-t03-r04: t03 AND NOT r04 (primary t03).
No other combinator exists. Thresholds/rules frozen from S2C (k/rule per cell).

## Seeds / trains / exams

- Fresh disjoint s180-199 (20 switch + 20 stable). Trains: 800st det-arm (R1
  recipe verbatim), stable=constant-h0. Ledgers to scratch/sib4-ledgers;
  trunks scratch/sib4-trunks. src gets W0/W1-summary/verdict only.
- 320 exams, paired S2D streams.

## Ledger per (cell,seed) — S2D-A

Same as S2C v1.1 (cell/sig/k/rule/triggers/nTriggers/hits/falseAlarms/
detectRate-corr/winHit/realHR/stableRate/B0/B0rep/piHist pointer/scorable/
signalPointer/examHash/driverHash).

## Waves

- W0: matrix 8 + frozen mush table (F1-F6 verbatim) + formula pointers (S2C
  pointers) + canned burst/flat per run cell + twins on EXISTING s160 trunks
  (2 cells x s160 x2 + n05 replay) + stack PIN + examHash COMPUTE-then-FILE +
  tt19/tt20 + global-refractory proof. No s180 trains in W0.
- W1: 40 trains s180-199 + 320 exams + table (switchHR/stableRate/score/FA/
  Jacc-vs-n05/ALWAYS-FIRE/keep-alive) + frozen-mush table on s180 (F1-F6,
  corrected scoring, keep rules above) + assert cell-set ⊆ W0 matrix else HALT.
- W2: coverage + verdict S2D-VALIDATED / S2D-PARTIAL / S2D-FAILED / HALT.

## Bars (calibration/validation — discovery ≠ validity)

- S2D-VALIDATED (any ONE frozen mush F1-F6): (i) gap sc>0 on s180 fresh,
  (ii) beats best single on SAME s180 (strict > on sc with FA<=best-single FA,
  or sc>=best-single sc with strict lower FA — trade-off = PARTIAL, keep both),
  (iii) FA meanFA<3, (iv) direction full>part (from winHit: full=windows hit/3
  vs part=late-window proxy? use filed R1-style full/part from same ledgers:
  fullHR vs partHR where part = windows 1-2 hit rate — must hold full>part).
- S2D-PARTIAL: mush sc>0 but trade-off vs best single, or single (n05/t03)
  replicates gap>0 with FA<3 but mush does not beat it.
- S2D-FAILED: no frozen mush sc>0 and no single replicates.
- Singles n05/t03 calibration reported regardless (replication gap/FA/Jacc).

## Verdicts / falsifiers

Exact text or HALT. Scorer-bug/post-data/threshold-fit (any tuning on s180)/
coverage-drift = HALT. Mush weights/thresholds come ONLY from S2C exploratory
tables (scratch/sib3-mush-table.json + scratch/sib3-fresh-mush.json); any
re-fit on s180 = HALT. NO PUSH. Graft separate order.
