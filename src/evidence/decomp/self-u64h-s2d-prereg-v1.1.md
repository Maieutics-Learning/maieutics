# U64h-S2D prereg v1.1 — frozen mush validation + n05/t03 calibration (CANONICAL, version-bound)

Supersedes v1.0 (PROPOSAL). Folds battery 1 adoption + 1 clarification (B6
mush-frozenness hash-pin, C2 direction conjunction). Battery: 15 STANDS +
1 NEEDS-PATCH adopted, CLOSED.
Record: `fresh-eyes-u64h-s2d-v1-battery-results.md`.
Track license: user 2026-12-01 ("Go for it!" after S2C closeout).
Execution of THIS exact text version-bound (else HALT). One build at a time.
NO push without order + PAT. Graft separate order.

Owner intent: S2C found (a) control-level time-shape t03, (b) veto classes
(quiet r04 + stable-detectors p01/p04), (c) exploratory mush beating singles
(n12-ANDNOT-p01 +0.30, maj3-top3 +0.25 on s160, in-sample). S2D frozen-checks
that mush on FRESH disjoint seeds + calibrates n05/t03 head-to-head.
No tuning on s180+ — all combinators + thresholds frozen here.

## Frozen constants (v1.1)

- Same exam mechanics as S2C v1.1 verbatim: eps=1e-6, B0_X = mean X over pass
  slots 0..7 of SAME exam, C=6, BURN=8, REFR=20 GLOBAL per-slot, CAP=6,
  tt<=19 hit, windows>=1 hit /3, dtypes/shapes verbatim (s:float64[6],
  n:float64[6], pi:int, scr:float64; sigHist:float64[200]; piHist:int[200];
  winHit:bool[3]; triggers:int[]).
- S2D_E1_BASE=54300 (fresh paired streams, disjoint from 54000/54100/54200),
  EVAL_MASK=91000. No unscorable; denominators 60/60.
- Signals verbatim S2C v1.1 (no new math). Comp/edge rules verbatim S2C driver.

## Inventory S2D-A (8 cells, fresh s180-199, NEW trains)

- n05 k2mk1/k2/elev, t03 streakUpN/k2/elev, n12 zMomN/k2/elev,
  n03 nMomN/k2/elev, c26c marginN/k2/elev, p01 pickedN/k2/elev,
  p04 meanN/k2/elev, r04 switchPair/k2/elev.
- 8 x 40 = 320 exams, paired S2D streams. 32 slots RESERVED.

## S2D-M frozen combinators (B6: verbatim + hash-pinned, NO tuning)

Keep rules verbatim S2C v1.1 (B10): majority keep UNION of member triggers in
firing windows; veto keeps PRIMARY triggers only where primary fires AND veto
silent. Source tables hash-covered in W0 (scratch/sib3-mush-table.json +
scratch/sib3-fresh-mush.json); any re-fit on s180 = HALT.
- F1 veto-n12-p01: n12 AND NOT p01 (primary n12).
- F2 veto-n05-p01: n05 AND NOT p01 (primary n05).
- F3 veto-n05-p04: n05 AND NOT p04 (primary n05).
- F4 maj2-top3: >=2 of {n12,n03,n05} (union keep).
- F5 maj3-top3: =3 of {n12,n03,n05} (union keep).
- F6 veto-t03-r04: t03 AND NOT r04 (primary t03).
No other combinator exists.

## Seeds / trains / exams

- Fresh disjoint s180-199 (20 switch + 20 stable). Trains: 800st det-arm (R1
  recipe verbatim), stable=constant-h0. Ledgers to scratch/sib4-ledgers;
  trunks scratch/sib4-trunks. src gets W0/W1-summary/verdict only.

## Ledger per (cell,seed) — S2D-A

Same as S2C v1.1.

## Waves

- W0: matrix 8 + F1-F6 verbatim table + source-table hashes + formula pointers
  (S2C pointers) + canned burst/flat per run cell + twins on EXISTING s160
  trunks (2 cells x s160 x2 + n05 replay) + stack PIN + examHash
  COMPUTE-then-FILE + tt19/tt20 + global-refractory proof. No s180 trains.
- W1: 40 trains s180-199 + 320 exams + singles table + frozen-mush table on
  s180 (F1-F6, corrected, keep rules above) + assert cell-set ⊆ W0 else HALT.
- W2: coverage + verdict S2D-VALIDATED / S2D-PARTIAL / S2D-FAILED / HALT.

## Bars (C2 clarified: direction = fullHR>partHR conjunction only)

- S2D-VALIDATED (any ONE frozen mush F1-F6): (i) gap sc>0 fresh, (ii) beats
  best single SAME s180 (strict > on sc with FA<=best FA, or sc>=best sc with
  strict lower FA; trade-off = PARTIAL), (iii) FA<3, (iv) full>part conjunction
  (full = windows hit/3; part = windows 1-2 hit rate, descriptive proxy).
- S2D-PARTIAL: mush sc>0 but trade-off vs best single, or single replicates
  (gap>0, FA<3) but mush does not beat it.
- S2D-FAILED: no frozen mush sc>0 and no single replicates.

## Verdicts / falsifiers

Exact text or HALT. Scorer-bug/post-data/threshold-fit/coverage-drift = HALT.
NO PUSH. Graft separate order.
