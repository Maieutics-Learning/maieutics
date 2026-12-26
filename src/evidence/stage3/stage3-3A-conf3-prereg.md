# Stage 3A v3 CONF3 prereg (2026-12-25) — gate values carried unchanged from calib3

Parent: stage3-3A-calib3-prereg.md (countersigned 62f725a7...c5c27a).
Calib3: fired x2 bit-identical PASS all gates, ledger 2fbdcea4
(canonical a49116cb), closeout stage3-3A-calib3-closeout.md. No compute
has run on conf3 seeds.

## Identical process

Same pipeline as calib3/scan3/v2/v1: GM0 068a7f88; wfB salt12 + B13;
step-24 rewiring; FULL timed evidence full walk; FROZEN steps0-24;
RESET trace[24..]; NONE nb; rig rand arm; probes all 12 rewired doors +
unchanged doors; exact DP perm; identity 120/120 + GM0 asserts. Conf3
driver diffs allowed (enumerated in its header): seeds/scope, verdict
CONF3-PASS/FAIL. Gates themselves are the calib3 values carried
unchanged (v3 prereg rule). Nothing else changes.

## Bars (calib3 values carried, frozen here)

PASS requires ALL:
- Pooled FULL-FROZEN changed gap >= +109 correct probes (of 480)
  (numeric value carried from calib3, not re-derived)
- Sign v3: S = W + T/2 >= 34 AND W >= 28, ties |diff|<=1e-12
- Exact DP perm (one-sided) p < .01
- Retention FULL >= FROZEN - 0.05
- Rig: pooled nb+B13 > rand+B13; rig fail VOIDs block, bars unmoved

## Seeds and chain

Conf3 seeds 113001-113040 UNSCORED, run x2 bit-identical.
PASS -> 3A3 verdict ESTABLISHED (scoped as in v3 prereg; attempt
history v1 FAIL / v2 FAIL disclosed in every record). FAIL -> conf3
rests STOP, calib3 PASS stands at calib grade, bars unmoved, v3 chain
ends there (no silent v4 without owner order + new draft). Prior
verdicts STAND: v1 calib FAIL (878ad51a), v2 calib2 FAIL floor
(663e63f7).
