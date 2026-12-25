# Stage 3A version 3 prereg (2026-12-25) — NEW draft, tie scoring redesigned pre-compute

Owner order (option b, 2026-12-25): a v3 on fresh seeds >= 111001 with tie
handling redesigned BEFORE compute, predeclared here and batteried, never
retro-applied. Supersedes the v2 chain for the 3A sub-claim only. ALL prior
verdicts STAND: v1 scan direction (4a6118b5), v1 calib FAIL sign (878ad51a),
v2 scan2 direction (c62a2fcf), v2 calib2 FAIL sign floor (663e63f7).

## Why redesign (stated plainly)

Tie counts across the four spent 40-seed blocks: 1, 4, 3, 9. V1 counted ties
against wins (unpredeclared) and failed at 32W/4L/4T. V2 excluded ties with a
floor n'>=36 (max 4 ties, predeclared) and failed at W30/L1/T9 — the largest
pooled gap yet (+128) with 96.8% of decided seeds won, killed only by the
floor. Both tie rules were arbitrary constants chosen without a tie-rate
model. V3 replaces the constants with a scoring rule whose strength is
constant by construction (below), predeclared before any v3 seed computes.

## SIGN GATE v3 (predeclared, frozen here)

Score S = W + T/2 (a tie counts as half a win — standard midrank tie
handling). PASS iff BOTH:
- S >= 34 (of 40), AND
- W >= 28 (outright-wins floor; prevents tie-carried passes)

Equivalently, with n' = W+L decided seeds and T = 40-n': W >= 14 + n'/2
(and W>=28). Required outright wins by n':
n'=28->28, 29->29, 30->29, 31->30, 32->30, 33->31, 34->31, 35->32,
36->32, 37->33, 38->33, 39->34, 40->34.
Exact one-sided sign p at the bar (conditional on n' decided seeds):
worst row is n'=40 at 4.18e-6 — the original v1 bar — and every other row
is SMALLER (n'=36: 9.7e-7; n'=31: 1.5e-8; n'=28: 3.7e-9). Unlike v2's floor,
strength does not depend on guessing the tie count: the more ties, the
higher the required win FRACTION (100% at n'=28), so the gate cannot be
gamed by tie accumulation. Frozen here; does not move within v3.

Honest disclosure (not a verdict change): all four SPENT blocks pass the v3
sign gate (v1 scan S=35.5, v1 calib S=34.0, scan2 S=35.5, calib2 S=34.5).
That is expected — v3 was designed with those tie counts visible — and is
exactly why v3 is judged ONLY on fresh unscored seeds while v1/v2 FAIL
verdicts stand untouched. Battery is invited to attack this design.

## Everything else identical (unchanged from v2)

Pipeline: GM0 068a7f88; wfB salt12 + B13; step-24 rewiring (3+3 / 3+3);
FULL timed evidence; FROZEN steps0-24; RESET trace[24..]; NONE nb; rig rand
arm; probes all 12 rewired + unchanged doors; exact DP perm one-sided;
identity 120/120 + GM0 asserts; x2 bit-identical.
Pooled rule: calib3 bar = scan3 pooled gap minus 5 (same predeclared
derivation rule as v1/v2, applied to v3's own scan). Retention >= -0.05.
Perm <.01. Rig nb>rand void-only. Conf3 gates = calib3 values unchanged.

## Seeds (all fresh, UNSCORED at this draft)

Scan3 111001-111040; calib3 112001-112040; conf3 113001-113040.
(V2 conf block 110001-110040 never fired; retired with the v2 chain.)

## Chain

Battery R1 on this draft -> adjudication -> v3 scan driver (signV3
diagnostic recorded; diffs enumerated, parse NOT RUN) -> countersign ->
fire scan3 x1 report-only -> calib3 draft (pooled bar by rule) -> battery
-> driver -> countersign -> fire x2 -> conf3 draft (same values) ->
battery -> countersign -> fire x2 = 3A3 verdict. Any FAIL rests STOP,
bars unmoved. No v4 without new owner order + new draft.
