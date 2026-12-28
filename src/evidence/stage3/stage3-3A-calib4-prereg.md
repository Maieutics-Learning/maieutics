# Stage 3A v4 CALIB4 prereg (2026-12-27) — bars frozen by v4 rule from scan4

Parent: stage3-3A-v4-prereg.md (countersigned, sha256
fd3eae7f50cdee77f98f2d813b42dccff6fb0c2d3255fa45cccedc20aa468e44).
Scan4: fired x1 report-only seeds 114001-114040 spent, ledger
9f2ccbf57e38da387b20a5d80feb6984319870fa7ffbc2aadf41f338b61ff2dd
(canonical 2f2a1a3e), closeout stage3-3A-v4-scan-closeout.md. No
compute has run on calib4 seeds.

## Identical process

Same pipeline as scan4/v3/v2/v1: GM0 068a7f88; wfB salt12 + B13;
step-24 rewiring (3 intra-A + 3 inter AB each way); FULL timed
evidence full walk; FROZEN steps0-24; RESET trace[24..]; NONE nb;
rig rand arm; probes all 12 rewired doors + unchanged doors; exact
DP perm; identity 120/120 + GM0 asserts. Calib4 driver diffs allowed
(enumerated in its header): sign v4 as GATE (was diagnostic at
scan4), pooled bar 131 below, seeds/scope, verdict
CALIB4-PASS/FAIL. Nothing else changes.

## Bars (derived by v4 prereg rule from scan4 actuals, frozen here)

Scan4 pooled FULL-FROZEN gap = +136 probes. Minus 5 allowance = 131
(same predeclared derivation rule as v1-v3).

PASS requires ALL:
- Pooled FULL-FROZEN changed gap >= +131 correct probes (of 480)
- Sign v4: exact one-sided sign p(W; n') <= alpha =
  4598479/2^40 = 4.182292e-6 AND W >= 28, ties |diff|<=1e-12 excluded
  from n' (table in v4 prereg)
- Exact DP perm (one-sided) p < .01
- Retention FULL >= FROZEN - 0.05
- Rig: pooled nb+B13 > rand+B13; rig fail VOIDs block, bars unmoved

## Seeds and chain

Calib4 seeds 115001-115040 UNSCORED, run x2 bit-identical.
PASS -> conf4 draft (same gate values: pooled numeric 131 carried,
sign v4 formula as-is) seeds 116001-116040 -> battery -> countersign
-> fire x2 = 3A4 verdict. FAIL -> calib4 rests STOP, bars unmoved,
v4 chain ends there (no silent v5 without owner order + new draft).
Prior verdicts STAND: v1 calib FAIL (878ad51a), v2 calib2 FAIL floor
(663e63f7), v3 calib3 PASS calib-grade (2fbdcea4), v3 conf3 FAIL sign
(9a29aeb5).
