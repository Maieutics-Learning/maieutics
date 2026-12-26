# Stage 3A v3 CALIB3 prereg (2026-12-25) — bars frozen by v3 rule from scan3

Parent: stage3-3A-v3-prereg.md (countersigned 25a0acf1...8373). Scan3:
fired x1 report-only seeds 111001-111040 spent, ledger 56888dbe
(canonical ba35a8e5), closeout stage3-3A-v3-scan-closeout.md. No compute
has run on calib3 seeds.

## Identical process

Same pipeline as scan3/v2/v1: GM0 068a7f88; wfB salt12 + B13; step-24
rewiring; FULL timed evidence full walk; FROZEN steps0-24; RESET
trace[24..]; NONE nb; rig rand arm; probes all 12 rewired doors +
unchanged doors; exact DP perm; identity 120/120 + GM0 asserts. Calib3
driver diffs allowed (enumerated in its header): sign v3 formula as
GATE (was diagnostic at scan3), pooled bar 109 below, seeds/scope,
verdict CALIB3-PASS/FAIL. Nothing else changes.

## Bars (derived by v3 prereg rule from scan3 actuals, frozen here)

Scan3 pooled FULL-FROZEN gap = +114 probes. Minus 5 allowance = 109.

PASS requires ALL:
- Pooled FULL-FROZEN changed gap >= +109 correct probes (of 480)
- Sign v3: S = W + T/2 >= 34 AND W >= 28, ties |diff|<=1e-12 (equiv.
  W >= max(28, ceil(14 + n'/2)); table in v3 prereg)
- Exact DP perm (one-sided) p < .01
- Retention FULL >= FROZEN - 0.05
- Rig: pooled nb+B13 > rand+B13; rig fail VOIDs block, bars unmoved

## Seeds and chain

Calib3 seeds 112001-112040 UNSCORED, run x2 bit-identical.
PASS -> conf3 draft (same gate values: pooled numeric 109 carried,
sign v3 formula as-is) seeds 113001-113040 -> battery -> countersign ->
fire x2 = 3A3 verdict. FAIL -> calib3 rests STOP, bars unmoved, v3
chain ends there (no silent v4 without owner order + new draft).
Prior verdicts STAND: v1 calib FAIL (878ad51a), v2 calib2 FAIL floor
(663e63f7).
