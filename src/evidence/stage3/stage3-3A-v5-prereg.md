# Stage 3A version 5 prereg (2026-12-27) — NEW draft, pooled rule redesigned pre-compute

Owner order (2026-12-27): proceed with 3A v5 on fresh seeds >= 116001,
with the pooled rule redesigned BEFORE compute, predeclared here and
batteried, never retro-applied. Supersedes the v4 chain for the 3A
sub-claim only. ALL prior verdicts STAND: v1 calib FAIL (878ad51a),
v2 calib2 FAIL floor (663e63f7), v3 calib3 PASS calib-grade
(2fbdcea4), v3 conf3 FAIL sign (9a29aeb5), v4 calib4 FAIL pooled
(f4b6d92d). 3A rests at STOP until this chain's own countersign +
fire orders.

## Why redesign the pooled rule (stated plainly)

V4's sign gate held at calib4 (W36/L2/T2, exact p 2.70e-9) — the
exact-p redesign worked. What failed was the pooled bar, derived
v1-v4 as scan pooled minus 5: scan4 pooled +136 set bar +131, calib4
actual +124 failed by 7. The derivation is the flaw: a single scan
block is a noisy draw. Across versions, calib-minus-scan pooled
swings are +9 (v1), +18 (v2), +41 (v3), -12 (v4) — the bar inherits
scan noise, so a lucky-high scan (136 was the second-highest block
pooled ever) sets a bar a typical block then fails. V5 replaces the
scan-derived bar with a fixed absolute effect floor, predeclared
here before any v5 seed is scored.

## POOLED GATE v5 (predeclared, frozen here)

PASS requires pooled FULL-FROZEN changed gap >= +100 correct probes
(of 480) at BOTH calib5 and conf5 (same numeric carried, as in prior
chains). +100 is an average of +2.5 correct probes per seed (of 12)
— a substantial effect floor, not a just-significant one. Basis,
from all nine spent blocks (pooled: 107/116/110/128/114/155/111/136/
124; mean 122.3, SD across blocks 15.5, min 107): 100 sits below the
worst spent block ever observed, ~1.4 block-SD below the mean, and
~4.1 SD above zero under sign-randomised per-seed diffs (avg null SD
of a block pooled = 24.6, Leg1/battery recomputed). Scan5 pooled no
longer sets any bar: scan5 fires report-only (diagnostics recorded),
and calib5 proceeds on these fixed bars regardless of scan5 pooled
— predeclared here so scan5 cannot move the goalposts either way.
Frozen here; does not move within v5.

Honest disclosure (not a verdict change): all nine SPENT blocks pass
the v5 pooled bar >=100 AND the v4 sign gate. That is expected —
v5 was designed with all history visible, exactly like v2/v3/v4 —
and is why v5 is judged ONLY on fresh unscored seeds while every
prior verdict stands untouched (calib3 PASS remaining calib-grade
only, calib4 FAIL standing). Battery is invited to attack this.

## SIGN GATE v4 — carried unchanged (it held)

Exact one-sided sign p(W; n') <= alpha = 4598479/2^40 = 4.182292e-6
AND W >= 28, ties excluded from n' (table in v4 prereg). Unchanged
because calib4 passed it cleanly; v5 changes only what failed.

## Everything else identical (unchanged from v4)

Pipeline: GM0 068a7f88; wfB salt12 + B13; step-24 rewiring (3+3 /
3+3); FULL timed evidence; FROZEN steps0-24; RESET trace[24..]; NONE
nb; rig rand arm; probes all 12 rewired + unchanged doors; exact DP
perm one-sided <.01; retention >= -0.05; rig nb>rand void-only;
identity 120/120 + GM0 asserts; x2 bit-identical. Conf5 gates =
calib5 values unchanged (pooled 100 carried).

## Seeds (all fresh, UNSCORED at this draft)

Scan5 116001-116040; calib5 117001-117040; conf5 118001-118040.
(Used through 115040; no reuse. Note: 116001-116040 were reserved
for a conf4 that never fired — v4 rested at calib4 FAIL — so the
block is unscored and is reassigned here as scan5, disclosed.)

## Chain

Battery R1 on this draft -> adjudication -> v5 scan driver (signV4
diagnostic recorded; diffs enumerated, parse NOT RUN) -> countersign
-> fire scan5 x1 report-only -> calib5 draft (fixed bars above) ->
battery -> driver -> countersign -> fire x2 -> conf5 draft (same
values) -> battery -> countersign -> fire x2 = 3A5 verdict. Any FAIL
rests STOP, bars unmoved. No v6 without new owner order + new draft.
