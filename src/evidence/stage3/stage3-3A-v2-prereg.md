# Stage 3A version 2 prereg (2026-12-24) — NEW draft, tie handling predeclared

Owner order (option b, 2026-12-24): a new 3A version on fresh seeds (>=108001)
with tie handling predeclared in this draft BEFORE any v2 compute. This draft
supersedes the v1 3A chain for the 3A sub-claim only. V1 verdicts STAND
unchanged: scan direction held (ledger 4a6118b5); calib FAIL on sign gate
only (ledger 878ad51a, sign 32W/4L/4T vs bar >=34/40). Nothing in v2
retroactively alters v1.

## Why a new version (stated plainly)

V1's sign gate (>=34 wins of 40) never predeclared how ties count. In the v1
calib, losses were 4 (same as scan) and pooled magnitude beat the scan, but
4 seeds tied (scan had 1), and ties silently counted against the wins bar.
That ambiguity is a draft defect, fixed here by predeclaring tie handling
before any v2 seed is computed. V2 is judged ONLY on its fresh seeds.

## SIGN GATE v2 (predeclared, frozen in this draft)

Let W = seeds with FULL-FROZEN changed diff > 1e-12, L = diff < -1e-12,
T = |diff| <= 1e-12 (tie), n' = W + L (non-tied seeds).
Sign gate PASS iff BOTH:
- n' >= 36 (at most 4 ties — denominator cannot shrink away), AND
- W >= ceil(0.85 * n')

Bar table (identical to v1 bar 34 when n'=40):
n'=36 -> 31 wins (exact one-sided sign p at bar 6.46e-6)
n'=37 -> 32 wins (p 3.71e-6)
n'=38 -> 33 wins (p 2.13e-6)
n'=39 -> 34 wins (p 1.21e-6)
n'=40 -> 34 wins (p 4.18e-6)
Every row stays far under the house .01 level; the 0.85 fraction and the
n'>=36 floor are frozen HERE, before compute, and do not move within v2.

Honest disclosure (not a verdict change): scored under this v2 definition,
the SPENT v1 calib block would read W=32, L=4, T=4, n'=36, bar 31 -> sign
would pass (one-sided p 9.7e-7). V1's recorded verdict remains CALIB-FAIL
under its own countersigned bars. V2 earns its verdict on fresh seeds only.

## Everything else identical to v1 calib (unchanged)

Pipeline: GM0 068a7f88; wfB salt12 + B13; step-24 rewiring (3 intra-A +
3 inter-A/B removed AND added); FULL timed evidence full walk; FROZEN
steps0-24; RESET trace[24..]; NONE nb; probes all 12 rewired doors + unchanged
doors. Rig arm (rand evidence+B13) retained. Exact DP perm (one-sided).
Identity assert 120/120 and GM0 hash assert retained. x2 bit-identical.

## Bars for v2 calib/conf (rule frozen here)

- Pooled: calib2 bar = scan2 pooled FULL-FROZEN gap minus 5 (same
  identical-process allowance rule as prereg v0.2, applied to v2's own scan)
- Sign: v2 formula above (frozen here; identical at calib2 and conf2)
- Perm: exact DP one-sided p < .01
- Retention: FULL >= FROZEN - 0.05
- Rig: pooled nb+B13 > rand+B13; rig fail VOIDs block, bars unmoved
- Conf2 gates = calib2 gate VALUES unchanged: pooled bar carries the same
  numeric threshold derived at calib2; sign formula above applies as-is

## Seeds (all fresh, UNSCORED at this draft)

Scan2 108001-108040; calib2 109001-109040; conf2 110001-110040.
(V1 conf block 107001-107040 was never fired and is retired with the v1
chain; v2 does not use it, per owner fresh-seeds >=108001 order.)

## Chain

Battery R1 on this draft (Leg1 + Groq rival + Gemini-pool rival) ->
adjudication -> v2 driver built from calib driver (sign-gate formula diff +
seeds/scope only) parse NOT RUN -> owner countersign -> fire scan2 x1
(report-only) -> calib2 draft (pooled bar by rule above) -> battery ->
countersign -> fire x2 -> conf2 draft (same bars) -> battery ->
countersign -> fire x2 = 3A2 verdict. Any FAIL rests that stage at STOP,
bars unmoved. Defects disclosed with hashes as before; seeds spent only
when computed.
