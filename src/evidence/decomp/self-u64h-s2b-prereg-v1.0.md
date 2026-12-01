# U64h-S2B prereg v1.0 — new math signals + frozen-LLR check (PROPOSAL, NOT LICENSED)

Track: U64h-S2B. Goal: test CONTINUOUS arithmetic combinations of the different
senses (not just window votes), plus frozen-weight confirmation of the ledger-math
LLR cores. No validity verdict in this track (discovery only).

Owner license (2026-12-01): "try new things (agreed)" — covers drafting + battery;
execution of exact canonical text needs version-bound countersign (or falls under
prior "run as many as you want" sequential license — stated explicitly at run time).
One build at a time. NO push without order + PAT. Graft separate order.

## Frozen background (from S2-A, do not re-tune)

- Controls: c26c (marginN/k2/elev), c26c∧c24, c26c∧c33 (window-AND gated).
  R1 s120-139: c26c +0.2333/FA1.35; ∧c24 +0.2667/FA~1.05; ∧c33 +0.25/FA~0.93.
  Pairwise signal Jaccard ~0 (different firings); ensembles BORDERLINE (keep-both).
- LLR cores (in-sample, UPPER BOUND): recurring core c26c+c22+c15/c13+c04/c07
  (+c24/c33/c08). Weights fitted on s120-139 — FROZEN below, tested on FRESH seeds.
- R1 recipe: 800st det-arm trains, 150-slot exams (3x50), BURN=8, REFR=20 (GLOBAL
  scale from start — R1 owed fix applied), CAP=6, corrected tt<=19 accounting.
  SIB_E1 base for S2B = 54100 (new stream, paired across cells per arm/seed).

## Inventory S2B-A (≤40, fresh seeds s140-159, 20 switch + 20 stable, NEW trains)

Arithmetic signals (all pure per-slot functions of rec={s[6],n[6],pi,scr};
B0_X = mean X over pass slots 0..7; eps=1e-6; λ=1 frozen, no fitting):

1. dMomN_S_k2_elev: (marginN - marginS)/k2/elev — which gap dominates?
2. dMomN_S_k1_elev: same, k1 (twitch vs sustained pair with #1)
3. nMomN_k2_elev: marginN/(meanN+eps), k2/elev — B0-proof novelty gap
4. nMomN_k1_elev: same, k1
5. k2mk1_MomN_elev: marginN(k2mean) - marginN(k1) per-slot — sustained-minus-blip
   (trailing-k means computed on the SAME slot signal, k=2 vs k=1)
6. mMomN_entSN_k2_elev: marginN - entSN, k2/elev — separation while crowd agrees
7. mMomN_entSN_k1_coll: marginN - entSN, k1/collapse — shape flip
8. pickDropPlusMomN_k2_coll: (B0pickedS - pickedS) + marginN, k2/collapse —
   winner-familiar while leaders separate (continuous c26c∧c15)
9. spreadMinusGap_k1_elev: stdS - marginS, k1/elev
10. floorPlusGap_k2_elev: (minS - B0minS) + marginN, k2/elev
11. errPlusMomN_k2_elev: (1-scr) + marginN, k2/elev
12. zMomN_k2_elev: (marginN-B0)/trailingStd, k2/elev (trailing std over last 8 slots)
13. zEntSN_k1_coll: (entSN-B0)/trailingStd, k1/collapse
14. deltaMomN_k1: marginN[t]-marginN[t-1], k1/elev-style trigger on delta
    (elev: delta > 2*B0delta guard? frozen: delta > P99-stable-delta from s120-139?
    NO — to avoid fitting, frozen rule: delta-elev = mean(delta_k) > 2*B0delta
    with B0delta = mean |delta| over pass slots; same doubling form, new signal)
15. deltaEntSN_k1_coll: same form, collapse on entSN delta
16. deltaMinS_k1_coll: same form, minS delta

Plus (counted in 40):
- 3 controls: c26c, c26c∧c24-gated, c26c∧c33-gated (window-AND, same definitions
  as addendum; gated triggers = primary triggers in coincident windows)
- 3 frozen LLRs (weights FROZEN from s120-139 rates, threshold 0, no re-fit):
  LLR6 = c26c+c24+c22+c15+c13+c07; LLR7a = +c08; LLR7b = c26c+c33+c22+c15+c04+c07
  (exact member lists + frozen llrHit/llrMiss numbers filed in W0 from
  scratch/sib-math-table.json rates — copy verbatim, any recompute = HALT)

Total: 16 arithmetic x1 variant each (16) + 3 controls + 3 LLR = 22 ≤ 40.
Remaining 18 slots RESERVED (unused; any addition = new version).

## Seeds / trains / exams

- Fresh disjoint s140-159 (never 0-19 / 120-139). 20 switch + 20 stable trains
  (800st det-arm, R1 recipe verbatim, stable = constant-h0 derivation).
- Exams: 22 cells x 40 trunks = 880 exams, paired S2B streams, corrected scoring.
- Ledgers to scratch/sib2-ledgers (src 10k cap — src gets W0/W1-summary/verdict only).

## Ledger per (cell,seed)

{cell, signal, k, rule, triggers, nTriggers, hits, falseAlarms, detectRate-corr,
 winHit, fullHR n/a (R1 switch has no 7/33 split — stated limit), realHR,
 stableRate, B0, scorable, signalPointer, examHash, driverHash}. Full vector.

## Waves

- W0: matrix ≤40 + per-signal formula pointers + B0/eps/λ frozen + LLR frozen
  weight tables (verbatim copy) + canned burst/flat per cell + twins (2 new cells
  x s140 x2 + c26c replay vs S2-A s120 exact? NO — new streams, so twins are
  self-consistency only + stack PIN) + examHash COMPUTE-then-FILE + tt19/tt20 +
  global-refractory proof (per-slot lastFire check, no bin-scale quirk).
- W1: trains (skip-if-exists) + 880 exams + ledgers + per-cell switchHR/stableRate/
  score/FA + Jaccard vs c26c + ALWAYS-FIRE check + keep-alive (same 4, gap uses
  DECOUPLED stable — no late-proxy) + BORDERLINE/SUBSUME adjudication vs c26c
  and vs each kept.
- W2: coverage + KEEP/SUBSUMED/ALWAYS-FIRE/BORDERLINE + SUPERSEDED note + verdict
  S2B-FOUND / S2B-EMPTY / INCONCLUSIVE / HALT.

## Verdicts

- S2B-FOUND: ≥1 new-math keep (UNIQUE + keep-alive, not ALWAYS-FIRE) → each to
  own calibration (new prereg+battery+countersign). Controls status noted.
- Otherwise S2B-EMPTY / INCONCLUSIVE / PIN-FAIL / HALT (inventory>40, post-data
  cell, threshold fitting incl. λ/eps/T moves, examHash drift, scorer-bug).

## Bars / firewalls

- λ=1, eps=1e-6, k choices, LLR weights/threshold 0, B0 defs frozen pre-W0.
  Any move post-W0 = new version + battery.
- No threshold sweep on s140-159 (LLR threshold is 0 by construction; trigger
  thresholds are the inherited doubling/halving constants, not fit).
- Discovery ≠ validity. One build at a time, exact text or HALT. NO PUSH.

## Falsifiers

New field/signal/λ/eps/weight/threshold post-W0, cell added post-audit, threshold
fit on W1 seeds, validity claimed in-track → new version + battery.
