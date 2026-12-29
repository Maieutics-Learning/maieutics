# Stage 3A v5 CONF5 battery adjudication (2026-12-29) — R1 complete 3/3, no bars moved

Leg1 (this agent, exact): recomputed all 11 spent ledgers from rows —
pooled/W/L/T/n'/exact-p(BigInt binomials)/v5 pooled check/v4 sign
check/seed absence all match stored values: v1 scan +107 35/4/1
p1.68e-7; v1 calib +116 32/4/4 p9.71e-7; v2 scan2 +110 34/3/3
p6.17e-8; v2 calib2 +128 30/1/9 p1.49e-8; v3 scan3 +114 33/3/4
p1.14e-7; v3 calib3 +155 37/0/3 p7.28e-12; v3 conf3 +111 30/3/7
p7.01e-7; v4 scan4 +136 37/2/1 p1.42e-9; v4 calib4 +124 36/2/2
p2.70e-9; v5 scan5 +101 31/4/5 p1.7327256500720978e-6; v5 calib5
+122 32/5/3 p3.7137651816010475e-6. Alpha numerator exact:
sum_{k>=34} C(40,k) = 4598479; required-wins table n'=28..40 =
28,28,28,28,29,30,30,31,32,32,33,34,34 (matches v4 prereg). All 11
spent blocks pass v5 pooled >=100 AND v4 sign — disclosed in conf5
draft (designed with history visible; judged only on fresh seeds).
Seeds 118001-118040 absent from all 11 spent ledgers (spent ranges
105001-117040); UNSCORED. Calib5 exact-p independently verified by
BigInt: sum_{k=32}^{37} C(37,k) = 510416, /2^37 =
3.7137651816010475e-6 (matches ledger). Scan5/calib5 crash-fix
disclosure and calib5 perm precision note are in the draft.

Rivals (compressed prompt 2680ch; raws filed with attempts headers):
Groq UNAVAILABLE (7 empty responses: 3 initial + 4 retries, all
len=0; documented waiver, no output to adjudicate). Gemini-3.6-flash
REJECT F1-F5 (gemma-4-26b-a4b-it returned empty first). Gemini-3.5-flash
supplementary REJECT F1-F4 (F1/F2/F3 explicitly "no invalidation";
F4 rejected on disclosed premises).

## Gemini-3.6-flash adjudication

F1 "math contradiction in alpha/exact-p": REJECTED on exact BigInt
recomputation. Rival's binomial sums are wrong: it used C(37,33) =
57799 (true 66045) and C(37,37) = 37 (true 1, swapped with
C(37,36)=37), giving 796099/2^37 = 5.792389e-6 and the false
conclusion that calib5 FAILS. True sum_{k=32}^{37} C(37,k) =
435897+66045+7770+666+37+1 = 510416, so p = 510416/2^37 =
3.7137651816010475e-6 <= 4598479/2^40 = 4.182292e-6, matching the
ledger exactly. The alpha fraction is v3's predeclared zero-tie
constant (fixed before conf3 and v5), applied unchanged to every
block with ties excluded from n' (v4 prereg; required-wins table
Leg1-verified); it was not retro-fitted to calib5. F2 "non-reproducible
perm precision": premise ACCEPTED (calib5 closeout disclosed stored
3.05e-7 vs exact-rational 3.50e-7, 1e9-scale float rounding near tied
sums), conclusion REJECTED — x2 runs are bit-identical (no
nondeterminism), both values are ~5 orders of magnitude below the
.01 bar, the driver is unchanged and the bar is unmoved. F3 "crash-fix
alters topology/execution": premise ACCEPTED (disclosed pre-ledger
crash remedy; patched 907eb46e -> calib5 7fc92472), conclusion
REJECTED — it only handles an isolated-room state where no move
exists, gives no learned-door choice, produced no scores before the
fix, and is frozen in the conf5 driver named at countersign; same
remedy pattern as v1 D2a. F4 "post-hoc bar / data leakage": premise
ACCEPTED (history-visible design disclosed), conclusion REJECTED —
spent ledgers are context and Leg1 checks only; conf5 scores solely
seeds 118001-118040. The fixed +100 bar is lower than every prior
absolute pooled bar (102/105/109/131), so "tuned below minimum to
inflate" is not a description of the record. F5 "retention arithmetic /
NONE>FROZEN": REJECTED on two grounds — (1) retention is the
FULL-FROZEN diff on UNCHANGED doors (+0.325), not changed-door
accuracy 0.8083-0.5542=0.2541 (compression omitted the definition,
disclosed artifact); (2) NONE (no-behaviour) beating FROZEN (old
map) is a known pre-change-map interference property seen in prior
blocks; the retention gate compares FULL to FROZEN - 0.05 on
unchanged doors, which directly measures "keeps the parts still
right" and is not made vacuous by NONE.

## Gemini-3.5-flash adjudication (supplementary)

F1 recomputes calib5 p correctly as 510416/2^37 = 3.713763e-6 and
confirms the exact-p matches; its "asymmetric alpha on n'=37" point
accepts "does not invalidate the study logic" (rival's own verdict),
and the alpha fraction is the predeclared v3 constant carried under
the v4 prereg required-wins table (Leg1-exact). F2 perm precision
(minor, no invalidation) and F3 crash fix (major, no invalidation,
"introduced and frozen before CONF5 execution, avoiding
cherry-picking") are adjudicated as above: disclosed, deterministic,
far below the perm bar, no bars moved. F4 FWER/multiplicity: premise
ACCEPTED (disclosed attempt history), conclusion REJECTED — FAIL
rests STOP at every version, a claim-grade PASS is an AND-chain on
independent fresh seeds (calib5 then conf5), so joint false-pass
probability is bounded by each stage's alpha; no v6 without new
owner order + new draft.

## Outcome

Battery R1 complete 3/3 (Leg1 exact + Gemini-3.6 + Gemini-3.5;
Groq 7 empty attempts documented as unavailable). No bars, gates,
seeds, or spec text changed by rival findings (kernels rejected on
exact BigInt recomputation, disclosed premises, or compression
artifacts; crash-fix and perm-precision disclosures retained).
Conf5 driver built from the countersigned calib5 driver (7fc92472...),
inherits the crash fix, parse PASS constructed-only, never invoked.
Conf5 seeds 118001-118040 UNSCORED. NEXT: owner countersign already
recorded under owner's 2026-12-29 word (see conf5 countersign) ->
separate fire order still required -> conf5 x2 seeds 118001-118040.
