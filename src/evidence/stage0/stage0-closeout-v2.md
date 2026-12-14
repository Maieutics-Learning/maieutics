# Stage 0 wave-2 closeout — VERDICT: FAIL (3/4 bars; b2 missed: 25.9% vs 20% bar)

Driver: `stage0-driver-v2.js` (frozen; fired verbatim via file-eval). Ledger:
`stage0-wave2.json` (80 rows: 20 seeds × td/rewshuf/randbeh/zerolr; seed-7 TD full
1000-step trace). Wall 102 ms. Reruns bit-identical (td trace + rewshuf final).

## Bars (prereg v2 as amended)
- b1 TD vs rewshuf p<.01: PASS (perm p=0.0001; TD mean 1.145607, rewshuf 0.296492; TD wins 20/20).
- b2 separation < 20%: FAIL (0.258808 — rewshuf reads ~26% of TD, bar wanted <20%).
- b3 zero-LR exactly 0: PASS (20/20 flat).
- b4 seed-7 bit-identical (td + rewshuf): PASS.

## What the numbers say
The control WORKS directionally: rewshuf 0.296 vs v1's broken 0.932 — permuting rewards
destroyed most of the stat (3.9× separation, 20/20 wins, p=0.0001). TD mean is bit-identical
to wave 1 (1.145607 — same stream, cross-wave determinism holds); randbeh diagnostic
replicates wave-1 shuf exactly (0.932392). The inferential core (td-vs-rewshuf differ ONLY
in reward order — pass 1 IS the td trajectory) is sound: the 4× gap is purely the effect
of reward contingency. But b2's absolute 20% line was missed.

## Diagnosis (bar miscalibration, not effect absence)
The meter (L1 preference concentration) reads update-count asymmetry, not just contingency:
under permuted rewards all (s,a) target the same mean, but frequently-visited optimal pairs
get more updates → converge closer → prefs concentrate mildly (rewshuf range 0.118–0.528).
Worse, the signed margin under the null is systematically POSITIVE (mean +0.60, SD 0.25,
95% CI [0.49, 0.71], all 20 seeds same sign) — trained-visitation update counts bias Q
toward visited pairs. So NO absolute-level bar works here: not "CI covers 0" (v1), not
"<20%" (v2). The null has a nonzero floor by construction (finite samples + uneven updates).
The comparison (b1) is the evidence; absolute bars on the null meter are the error — mine,
twice running.

## Proposed v3 (needs fresh mini-prereg + countersign + fire — NOT fired here)
Gate on comparisons only, both distribution-free, no tunable constants:
- b1 (keep): permutation p<.01 TD vs rewshuf.
- b2 (replace separation with sign test): ≥16/20 seeds TD>rewshuf (one-sided sign-test
  p≈0.006; 16 is the p<.01 boundary, not fit to the observed 20/20). Effect size reported,
  never gated.
- b3/b4 unchanged. randbeh stays a no-bar diagnostic. Claim/fail-rule/env/hyper/streams/n
  unchanged.

## Numbers sacred
tdMean 1.145607, rewshufMean 0.296492, separation 0.258808, permP 0.0001, wins 20/20,
rsMarginMean +0.598 (CI [0.489, 0.708]), zeroLRflat true, rerun identical true, rows 80,
wallMs 102. Status: Stage 0 stays measurement-only; P1+ waits.
