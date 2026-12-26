# Stage 3A version 4 prereg (2026-12-25) — NEW draft, tie scoring replaced by exact-p gate pre-compute

Owner order (2026-12-25): proceed with 3A v4 on fresh seeds >= 114001,
with the tie rule redesigned BEFORE compute, predeclared here and
batteried, never retro-applied. Supersedes the v3 chain for the 3A
sub-claim only. ALL prior verdicts STAND: v1 calib FAIL (878ad51a),
v2 calib2 FAIL floor (663e63f7), v3 calib3 PASS calib-grade
(2fbdcea4), v3 conf3 FAIL sign (9a29aeb5). 3A rests at STOP until this
chain's own countersign + fire order.

## Why redesign (stated plainly)

V3's sign gate (S = W + T/2 >= 34 AND W >= 28) failed at conf3 by half
a point: W30/L3/T7, S=33.5, at n'=33 decided. At that tie count v3
demanded 31 of 33 decided seeds won (94%). The demand rises the more
ties occur (100% at n'=28), even though ties are uninformative mazes,
not evidence against. V3's own draft advertised constant strength
(worst-row exact p at n'=40), but the score threshold is not constant
strength at other tie counts: at n'=33/W30 the exact one-sided p is
7.0e-7, six times stronger than v3's n'=40 bar row, yet v3 fails it.
V4 makes the advertised property literal: the gate IS the exact test
at v3's own zero-tie strength.

## SIGN GATE v4 (predeclared, frozen here)

PASS iff BOTH:
- Exact one-sided sign p(W; n') <= alpha, where n' = W+L decided
  seeds, ties excluded, and alpha = P(X >= 34 | n'=40) = 4598479/2^40
  = 4.182e-6 (v3's bar at zero ties, recomputed exactly in battery);
- W >= 28 (outright-wins floor, carried unchanged from v3).

Required outright wins by n' (smallest W with p <= alpha, floor
applied): n'=28->28, 29->28, 30->28, 31->28, 32->29, 33->30,
34->30, 35->31, 36->32, 37->32, 38->33, 39->34, 40->34.
(Table recomputed exactly with integer binomial sums in battery
Leg1; driver computes p directly, table is documentation.) Every row has
exact p <= 4.182e-6 by construction: strength is constant at every
tie count, unlike v2's floor and v3's score threshold. Frozen here;
does not move within v4.

Honest disclosure (not a verdict change): all seven SPENT blocks pass
the v4 sign gate (exact p: v1 scan 1.68e-7, v1 calib 9.71e-7, v2
scan2 6.17e-8, v2 calib2 1.49e-8, v3 scan3 1.14e-7, v3 calib3
7.28e-12, v3 conf3 7.01e-7 — all <= alpha, all W >= 30). That is expected — v4 was designed with
conf3 visible — and is exactly why v4 is judged ONLY on fresh
unscored seeds while v1/v2/v3 verdicts stand untouched, calib3 PASS
remaining calib-grade only. Battery is invited to attack this design.

## Everything else identical (unchanged from v3)

Pipeline: GM0 068a7f88; wfB salt12 + B13; step-24 rewiring (3+3 / 3+3);
FULL timed evidence; FROZEN steps0-24; RESET trace[24..]; NONE nb; rig
rand arm; probes all 12 rewired + unchanged doors; exact DP perm
one-sided; identity 120/120 + GM0 asserts; x2 bit-identical.
Pooled rule: calib4 bar = scan4 pooled gap minus 5 (same predeclared
derivation rule as v1-v3, applied to v4's own scan). Retention >=
-0.05. Perm <.01. Rig nb>rand void-only. Conf4 gates = calib4 values
unchanged (pooled numeric carried).

## Seeds (all fresh, UNSCORED at this draft)

Scan4 114001-114040; calib4 115001-115040; conf4 116001-116040.
(Used through 113040; no reuse.)

## Chain

Battery R1 on this draft -> adjudication -> v4 scan driver (signV4
diagnostic recorded; diffs enumerated, parse NOT RUN) -> countersign
-> fire scan4 x1 report-only -> calib4 draft (pooled bar by rule) ->
battery -> driver -> countersign -> fire x2 -> conf4 draft (same
values) -> battery -> countersign -> fire x2 = 3A4 verdict. Any FAIL
rests STOP, bars unmoved. No v5 without new owner order + new draft.
