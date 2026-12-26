# Stage 3A VERSION 4 battery adjudication (2026-12-25) — R1 complete 3/3

Draft: stage3-3A-v4-prereg.md (post-patch sha256 fd3eae7f...68e44,
3651 chars). Rivals got a compressed summary; full draft + ledgers
govern. NO bars moved after Leg1 correction (below). Raws:
stage3-3A-v4-battery-raw-groq.txt, stage3-3A-v4-battery-raw-gemini.txt
(gemini capture ends mid-derivation, noted in raw; its one developed
finding is adjudicated below).

## Leg1 (exact recomputation, integer binomials, this session)

Alpha anchor: P(X>=34|40) = 4598479/2^40 = 4.182292e-6 exactly
(matches v3 draft's predeclared worst-row constant, written before
scan3/calib3/conf3 fired).

Required wins (smallest W with p<=alpha, then max with floor 28):
n'28->28, 29->28, 30->28, 31->28, 32->29, 33->30, 34->30, 35->31,
36->32, 37->32, 38->33, 39->34, 40->34. (p-only requirements:
26,27,28,28,29,30,30,31,32,32,33,34,34 — floor binds only at
n'=28,29 and is infeasible below 28.)
All seven spent blocks recomputed (pooled/W/L/T as filed) with exact
p: v1 scan 1.68e-7, v1 calib 9.71e-7, v2 scan2 6.17e-8, v2 calib2
1.49e-8, v3 scan3 1.14e-7, v3 calib3 7.28e-12, v3 conf3 7.01e-7 —
all pass v4 sign; conf3 fails v3 sign (S33.5), as disclosed.

DRAFT PATCH DISCLOSURE (pre-battery, like v2 F7): the first v4 draft
table had 5 wrong rows (30,31,32,34,39) and a wrong alpha numerator
(all from hand arithmetic). Leg1 exact recomputation corrected the
draft BEFORE rivals saw it (except one prompt transcription typo at
n'=39, below) and before any compute. Bars/gate definition unchanged
by the patch — only the documented table and alpha fraction were
corrected to the exact values the gate always defined.

## Groq rival (gpt-oss-20b) REJECT F1-F10 — adjudicated

- F1/F3/F10 (alpha circular, less stringent than v3, iteration-to-
  pass): premise ACCEPTED in part — v4 was designed with conf3
  visible, disclosed in draft. Conclusion REJECTED: alpha is not fit
  to conf3's p (7.01e-7); it is v3's own predeclared constant
  (4.182e-6, written in the v3 prereg before conf3 existed), i.e. the
  strength v3 advertised at zero ties, applied uniformly. Less
  stringent than v3 score at high ties is the stated design (v3 was
  stronger than advertised there, up to 100% win fraction); v4 row
  requirements are <= v3's at every n'<40 and equal at n'=40 —
  disclosed in the draft. Prior FAILs stand; v4 judged on
  fresh seeds only; conf4 stage remains. This is the same accepted-
  premise pattern as v2/v3 batteries.
- F2 (W>=28 redundant): REJECTED on Leg1 numbers — p-only
  requirements at n'=28/29 are 26/27, so the floor binds there and
  makes n'<28 infeasible; rival read the floor-applied table.
- F4 (scan4-5 unevaluable): misread. Rule = calib4 pooled bar :=
  (v4 scan4 pooled) - 5, applied after scan4 fires, exactly as
  v1-v3. No scan5 exists or is needed.
- F5/F6/F7/F8/F9 (perm DP / retention / rig / chain / verdict
  undefined or vague): compression artifacts. Full draft defines all
  via the identical-process section carried from v3 prereg (exact DP
  perm one-sided <.01; retention FULL>=FROZEN-0.05 on retentionAcc;
  rig pooled nb>rand void-only with rand arm; chain spelled out;
  PASS at conf4 = 3A4 verdict, any FAIL rests STOP). REJECTED on
  full record; rival's own F1 sentence concedes alpha arithmetic
  correct.

## Gemini rival (gemma-4-26b) — table attack adjudicated

Gemini independently recomputed alpha (self-corrected to 4598479/2^40
= 4.182e-6, "Match!") and attacked the required-wins table: its
derivation shows W33 at n'=39 gives p=7.2e-6 > alpha, so 39->33
fails. CORRECT against the rival prompt, which mistyped the row
(39->33); the DRAFT FILE says 39->34, matching both Leg1 and
Gemini's own derivation (W34 required). Rival's check therefore
CONFIRMS the draft table. Its denominator worry resolves: p(W;n')
uses 2^n' (standard binomial, as in its own check); only alpha's
definition carries 2^40. No draft change (prompt typo only,
disclosed here). Capture ends mid-derivation (n'=38 row); no further
findings were in the captured text.

## Verdict

Battery R1 COMPLETE 3/3. No bars moved (Leg1 table correction was to
the draft's documentation of the gate, pre-battery, pre-compute,
disclosed above). Next: owner countersign (v4 draft fd3eae7f... +
v4 scan driver) -> separate fire order -> scan4 x1 114001-40
report-only -> calib4 draft (pooled bar by rule) -> battery ->
driver -> countersign -> fire x2.
