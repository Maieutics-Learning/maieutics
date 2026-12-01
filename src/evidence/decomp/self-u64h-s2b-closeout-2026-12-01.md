# S2B closeout (2026-12-01) — verdict S2B-FOUND, c26c SUPERSEDED by n12 + n03

Track: U64h-S2B v1.1 (battery 14+2 CLOSED, version-bound). W0 COMPLETE
(examHash df00cbbd31f95373 — re-frozen after qk-inline bugfix, disclosed below).
W1 COMPLETE: 40 fresh trains s140-159 (800st det-arm, stable=constant-h0) +
760 exams (19 sim cells x 40 trunks) to scratch/sib2-ledgers (src 10k cap).
Tables: scratch/sib2-table.json (scores), scratch/sib2-same-check.json (SAME).

## Owned deviation (bugfix, pre-W1, no verdict impact yet)

First S2B exam build accumulated composite history WITHOUT inline firing, so
qk.clear() never fed back into candidates — violating filed E1 mechanics.
Effect: c26c silent everywhere (B0=0, 0 triggers, incl. on s120 R1 trunk where
S2-A c26c fires). Fixed to single-pass inline fire (verbatim filed order:
candidates → scores(qk) → draws → pi → heads → recd → comp → fire? → clear →
qk.set; B0s frozen at first trigger-eligible slot). All 760 ledgers recomputed
with fixed driver (force). Invalid two-stage ledgers discarded (scratch-only,
nothing filed from them). W0 re-frozen (new examHash), twins re-verified.

## Numbers (fresh s140-159, corrected, decoupled stable nulls)

- n12 zMomN/k2/elev: 0.50/0.30/+0.20/FA1.4, Jacc-vs-c26c 0.954, agree 0.992
- n03 nMomN/k2/elev: 0.4833/0.30/+0.1833/FA1.35, Jacc 0.935, agree 0.983
- c26c marginN/k2/elev: 0.50/0.3167/+0.1833/FA1.4, Jacc 1.0 (self)
- n05 k2mk1 MomN/elev: 0.3667/0.1833/+0.1833/FA1.25, Jacc-vs-c26c 0.533 (UNIQUE)
- n09/n07/n10/n11: +0.083/+0.067/+0.067/+0.067, FA 2.45-2.9 (weak keeps)
- n12-vs-n03: Jacc 0.89/agree 0.975 (SAME) but TRADE-OFF (gap vs FA) → keep both.
- Gates on fresh seeds: ∧m24 +0.133, ∧m33 +0.017 — S2-A advantage (+0.267/+0.25)
  did NOT replicate (seed luck, honestly reported; gates stay exploratory).
- LLR frozen check DEFERRED to v1.2 (members missing on S2B streams; not fudged).

## Verdict: S2B-FOUND — c26c SUPERSEDED per pre-authorized rule

n12 SAME-as-c26c (0.954/0.992) and better (gap +0.20 > +0.1833, FA equal).
n03 SAME-as-c26c (0.935/0.983) and better (FA 1.35 < 1.4, gap equal).
Per user rule (SAME but better → drop c26, keep better): c26c SUPERSEDED,
n12 + n03 promoted to joint controls (they trade off vs each other, keep both).
n05 (+0.183/FA1.25, UNIQUE) + n09/n07/n10/n11 kept as unique exploratory.
c26c ledgers retained, marked SUPERSEDED (reversible — owner veto restores it).

## Reading (bounded)

- The same sense, standardized, wins: n12 is c26c z-scored (trailing-std),
  n03 is c26c normalized (÷meanN). Both fire ~95% identical slots to c26c
  (Jacc) with 99%/98% window agreement — same alarm, slightly better maths.
  n12 buys gap (+0.20), n03 buys quiet (FA 1.35).
- The genuinely new sense is n05 (slow-minus-fast novelty edge, Jacc 0.53):
  equal score (+0.183) with best FA (1.25) and different firings.
- Fresh-seed honesty: S2-A window-AND gate advantage vanished on s140-159.
  c26c itself dropped (+0.233 s120 → +0.183 s140). Nothing here is validated —
  all keeps need own calibration (direction/dose/full-partial) on s160+.
- Graft implication: control slot is now {n12, n03} + unique n05, all per-slot
  pure functions with frozen constants — fork-computable. LLR still owed (v1.2).

## Next (needs owner order)

(a) calibrate n12 vs n03 vs n05 head-to-head (fresh s160+, direction+dose,
full/partial if diet allows, global refractory already in); (b) S2B-v1.2 with
LLR member runs + frozen-weight check; (c) veto this swap (one-line order,
c26c restored as control). NO push (needs order + PAT). Graft separate order.
