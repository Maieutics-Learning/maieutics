# Fresh-eyes S2C prereg v1.0 battery — 10+4+2 (CLOSED, 2 adoptions + 1 clarification → v1.1)

Premise: src/evidence/decomp/self-u64h-s2c-prereg-v1.0.md.
Date: 2026-12-01. Review: self + red-team, plain-string + anti-fiction.
Score: 14 STANDS + 2 NEEDS-PATCH (B-mush-keep, C-pihist), both adopted; plus
1 clarification (slopeAbs/churn edges) frozen pre-W0.

## Barrage 10
B1 (scorer corrected, no unscorable): STANDS.
B2 (B0 current-run 0..7, no cross-seed carry): STANDS.
B3 (fresh disjoint s160-179; E1_BASE 54200 new paired streams): STANDS.
B4 (24<=40 cap, 16 reserved, addition=new version): STANDS.
B5 (keep-alive exploratory, no quorum, promotion needs 2nd seed set): STANDS.
B6 (SAME/Jacc+agree, BETTER domination, borderline keep-both, always-fire excl): STANDS.
B7 (S2C-M reads-only, no new sims, exploratory + UPPER BOUND labels): STANDS.
B8 (ledger carries B0 per component + trailing helpers): STANDS.
B9 (W0-before-W1, twins on EXISTING s140, examHash compute-then-file): STANDS.
B10 (mush trigger-keeping): NEEDS-PATCH — v1.0 says "kept triggers = primary
triggers in coincident windows" for all combinators, but majority/logistic/OR
have no single primary. Must freeze per-combinator keep rule.

## Red-team 4
R1 (post-data cell: new signals defined pre-W0, no tuning on s160): STANDS
(matrix frozen here; threshold frozen k/rule; no s160 inspection pre-W0).
R2 (in-sample logistic leaks into validity): STANDS (v1.0 already labels UPPER
BOUND + S2D frozen-check required; no promotion from S2C-M).
R3 (near-zero-B0 silent trap for slope/churn/switch): STANDS with clarification
(see C-clarify; all chosen signals >=0 with positive B0 except slopeAbs which
uses B0abs guard verbatim).
R4 (stream pairing across 24 cells for fair Jaccard): STANDS (E1_BASE 54200
paired across cells per arm/seed, same as SIB 54000 / S2B 54100 pattern).

## Confirm 2
C1 (cell-set gate ledger ⊆ W0 matrix else HALT): STANDS.
C2 (signal computability from rec fields): NEEDS-PATCH — v1.0 claims new signals
computable from (s,n,pi,scr+history) but ledger lacks piHist + W0 lacks edge-proof
for switch/churn/streak/slope. Must carry piHist pointer + canned edge values.

## Adjudication: ADOPT all → v1.1 canonical
- B10: mush keep rule frozen — M1 majority / M3 OR / M4 logistic keep UNION of
  member triggers in firing windows; M2 veto keeps PRIMARY triggers only in
  windows where primary fires AND veto silent; M5 re-rank inherits base keep.
- C2: ledger adds piHist:int[200] pointer + per-cell edge-proof in W0
  (switchPair/churn8/streak/slopeAbs sample values on canned burst+flat).
- Clarification: slopeAbs B0abs = mean slopeAbsN4 over slots 0..7 (same edges,
  min-points rule); churn8/switchPair/streak B0 = mean over 0..7; all >=0 so
  elev thresholds well-posed; no stdFloor needed except trailStd (uses 1e-3
  floor verbatim S2B where std used as divisor — here trailStd is the SIGNAL,
  not a divisor, so no floor).
Canonical: src/evidence/decomp/self-u64h-s2c-prereg-v1.1.md (version-bound).
Next: W0 (audit + canned + twins s140 + examHash), then W1 (40 trains s160-179
+ 960 exams), S2C-M reads-only may run after W0.
Limitation: self-review correlated errors; code-checks at W0.
