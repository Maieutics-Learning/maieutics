# U64h-S2B prereg v1.1 — new math signals + frozen-LLR check (CANONICAL, version-bound)

Supersedes v1.0 (PROPOSAL). Folds battery 2 adoptions + 3 clarifications (B10
B0/trailingStd-in-ledger, C2 dtype/shape/combine, B8 stdFloor, B6 verbatim LLR,
B4 no-unscorable). Battery: 14 STANDS + 2 NEEDS-PATCH all adopted, CLOSED.
Record: `fresh-eyes-u64h-s2b-v1-battery-results.md`.
Track license: user 2026-12-01 ("try new things (agreed)" + prior "run as many as
you want") — execution of THIS exact text version-bound (else HALT). One build at
a time. NO push without order + PAT. Graft separate order.

Owner intent (unchanged): continuous arithmetic of the different senses, plus
frozen-weight LLR confirmation. Discovery only — no validity verdict in-track.

## Frozen constants (v1.1)

- eps=1e-6, λ=1, trailingStdFloor=1e-3 (trailingStd=max(raw,1e-3)).
- B0_X = mean X over pass slots 0..7 of the SAME exam (current-run only; nothing
  carried across seed sets except LLR tables below, explicitly).
- S2B_E1_BASE=54100, EVAL_MASK=91000, C=6, BURN=8, REFR=20 GLOBAL per-slot
  (lastFire in slots, no bin-scale quirk), CAP=6, tt<=19 hit, windows>=1 hit /3.
- Dtypes/shapes: s:float64[6], n:float64[6], pi:int, scr:float64;
  sigHist:float64[150]; winHit:bool[3]; triggers:int[].
- Window-combine (only two exist): gated-AND = winHit_A[w]&&winHit_B[w] per window,
  kept triggers = primary triggers in coincident windows; LLR = sum over members
  of (hit?llrHit:llrMiss) per window, fire iff sum>0. Threshold 0 frozen.
- S2B has NO unscorable windows; denominators fixed 60 switch / 60 stable.

## Inventory S2B-A (22 cells, fresh s140-159, NEW trains)

Arithmetic (pure per-slot of rec; B0 per component; pointers in W0):
1 dMomN_S_k2_elev: marginN-marginS, k2/elev
2 dMomN_S_k1_elev: marginN-marginS, k1/elev
3 nMomN_k2_elev: marginN/(meanN+eps), k2/elev
4 nMomN_k1_elev: marginN/(meanN+eps), k1/elev
5 k2mk1_MomN_elev: mean2(marginN)-marginN[t] trailing (sustained-minus-blip), elev
6 mMomN_entSN_k2_elev: marginN-entSN, k2/elev
7 mMomN_entSN_k1_coll: marginN-entSN, k1/collapse
8 pickDropPlusMomN_k2_coll: (B0pickedS-pickedS)+marginN, k2/collapse
9 spreadMinusGap_k1_elev: stdS-marginS, k1/elev
10 floorPlusGap_k2_elev: (minS-B0minS)+marginN, k2/elev
11 errPlusMomN_k2_elev: (1-scr)+marginN, k2/elev
12 zMomN_k2_elev: (marginN-B0)/trailingStd, k2/elev
13 zEntSN_k1_coll: (entSN-B0)/trailingStd, k1/collapse
14 deltaMomN_k1: delta=marginN[t]-marginN[t-1], elev-form on delta (B0delta=mean|delta| pass)
15 deltaEntSN_k1_coll: collapse-form on entSN delta
16 deltaMinS_k1_coll: collapse-form on minS delta
Controls (3): c26c, gate26x24 (c26c gated-by-c24), gate26x33.
Frozen LLR (3, weights VERBATIM from scratch/sib-math-table.json rates into W0,
threshold 0): LLR6=c26c+c24+c22+c15+c13+c07; LLR7a=+c08; LLR7b=c26c+c33+c22+c15+c04+c07.
Total 22 ≤ 40; 18 slots RESERVED (addition = new version).

## Seeds / trains / exams

- Fresh disjoint s140-159 (20 switch + 20 stable). Trains: 800st det-arm (R1 recipe
  verbatim), stable=constant-h0. Ledgers to scratch/sib2-ledgers (src cap);
  src gets W0/W1-summary/verdict only.
- Exams: 22 x 40 = 880, paired S2B streams, corrected scoring.

## Ledger per (cell,seed)

{cell, signal, k, rule, triggers, nTriggers, hits, falseAlarms, detectRate-corr,
 winHit, realHR, stableRate, B0 per component signal + trailingStd where used,
 scorable:true, signalPointer (file+line+function), examHash, driverHash}.

## Waves

- W0: matrix 22 + formula pointers + frozen table (constants + LLR verbatim) +
  canned burst/flat per cell + twins determinism on EXISTING s120 trunks (2 new
  cells x s120 x2 + c26c) + stack PIN + examHash COMPUTE-then-FILE + tt19/tt20 +
  global-refractory proof. No s140 trains in W0.
- W1: 40 trains s140-159 (skip-if-exists) + 880 exams + ledgers + table
  (switchHR/stableRate/score/FA/Jacc-vs-c26c/ALWAYS-FIRE/keep-alive) + assert
  ledger cell-set ⊆ W0 matrix else HALT.
- W2: coverage + KEEP/SUBSUMED/ALWAYS-FIRE/BORDERLINE + SUPERSEDED + verdict
  S2B-FOUND / S2B-EMPTY / INCONCLUSIVE / HALT.

## Verdicts / bars / falsifiers (unchanged from v1.0)

S2B-FOUND (≥1 UNIQUE keep-alive new-math, not ALWAYS-FIRE) → own calibration each
(new prereg+battery+countersign). Discovery ≠ validity. Exact text or HALT.
Scorer-bug/post-data/threshold-fit/coverage-drift = HALT. NO PUSH.
