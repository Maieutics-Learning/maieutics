# Stage 3A v2 CALIB2 prereg (2026-12-25) — bars frozen by v2 rule from scan2

Parent: stage3-3A-v2-prereg.md (countersigned 69937b54...cfff). Scan2: fired
x1 report-only seeds 108001-108040 spent, ledger c62a2fcf, closeout
stage3-3A-v2-scan-closeout.md. No compute has run on calib2 seeds.

## Identical process

Same pipeline as scan2/v1: GM0 068a7f88; wfB salt12 + B13; step-24 rewiring;
FULL timed evidence full walk; FROZEN steps0-24; RESET trace[24..]; NONE nb;
rig rand arm; probes all 12 rewired doors + unchanged doors; exact DP perm;
identity 120/120 + GM0 asserts. Calib2 driver diffs allowed (enumerated in
its header): sign v2 formula as GATE (was diagnostic at scan2), pooled bar
105 below, seeds/scope, verdict CALIB2-PASS/FAIL. Nothing else changes.

## Bars (derived by v2 prereg rule from scan2 actuals, frozen here)

Scan2 pooled FULL-FROZEN gap = +110 probes. Minus 5 allowance = 105.

PASS requires ALL:
- Pooled FULL-FROZEN changed gap >= +105 correct probes (of 480)
- Sign v2: n' >= 36 AND W >= ceil(0.85*n'), ties |diff|<=1e-12 excluded
  from n' (bar table in v2 prereg: 36->31 ... 40->34)
- Exact DP perm (one-sided) p < .01
- Retention FULL >= FROZEN - 0.05
- Rig: pooled nb+B13 > rand+B13; rig fail VOIDs block, bars unmoved

## Seeds and chain

Calib2 seeds 109001-109040 UNSCORED, run x2 bit-identical.
PASS -> conf2 draft (same gate values: pooled numeric 105 carried, sign v2
formula as-is) seeds 110001-110040 -> battery -> countersign -> fire x2 =
3A2 verdict. FAIL -> calib2 rests STOP, bars unmoved, v2 chain ends there
(no silent v3 without owner order + new draft).
