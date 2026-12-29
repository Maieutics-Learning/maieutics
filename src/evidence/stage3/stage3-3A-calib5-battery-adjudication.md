# Stage 3A v5 CALIB5 battery adjudication (2026-12-29) — R1 complete 3/3, no bars moved

Leg1 (this agent, exact): recomputed all 10 spent ledgers from rows —
pooled/W/L/T/n'/exact-p(BigInt binomials)/v5 pooled check/v4 sign
check/seed absence all match stored values: v1 scan +107 35/4/1
p1.68e-7; v1 calib +116 32/4/4 p9.71e-7; v2 scan2 +110 34/3/3
p6.17e-8; v2 calib2 +128 30/1/9 p1.49e-8; v3 scan3 +114 33/3/4
p1.14e-7; v3 calib3 +155 37/0/3 p7.28e-12; v3 conf3 +111 30/3/7
p7.01e-7; v4 scan4 +136 37/2/1 p1.42e-9; v4 calib4 +124 36/2/2
p2.70e-9; v5 scan5 +101 31/4/5 p1.7327256500720978e-6. Alpha
numerator exact: sum_{k>=34} C(40,k) = 4598479; required-wins table
n'=28..40 recomputed exact = 28,28,28,28,29,30,30,31,32,32,33,34,34
(matches v4 prereg). All 10 spent blocks pass v5 pooled >=100 AND v4
sign — disclosed in the calib5 draft (designed with history visible;
judged only on fresh seeds). Seeds 117001-117040 absent from all 10
spent ledgers (spent ranges 105001-116040); UNSCORED. Scan5 crash-fix
disclosed in the draft, scan5 closeout, and inherited driver header
(no ledger or scores produced before the fix; seed 116032 tie under
fix). (v1 scan perm stored 0 is the known 1<<40 overflow artifact;
exact DP recompute 2.50e-8 documented at v1 close — not load-bearing.)

Rivals (compressed prompt 2750ch; raws filed with attempts/capture
notes; compression omissions disclosed below): Groq REJECT F1-F12
(try1 empty, try2 used; raw output truncates mid-F12 before final
ACCEPT/REJECT token). Gemini gemma-4-26b-a4b-it REJECT F1-F5 (raw is
a self-dialogue generating a hostile review then a memo truncated at
F2; its final numbered list is used below).

## Groq adjudication

F5 confirms pooled arithmetic: 0.8292-0.6188 = 0.2104, x480 = 101.0
— accepted, no discrepancy. F1 "retention mismatch": REJECTED —
retention is the FULL-FROZEN diff on UNCHANGED doors (retentionAcc),
not changed-door accuracy; +0.2842 is the mean per-seed retention diff
(Leg1 of v5 battery made the same catch). Compression omitted the
retention definition (disclosed artifact). F2 "rig > 480": REJECTED —
rig uses rigPairs = changed + unchanged doors = 102 per seed x 40
seeds = 4080 comparisons, so nb 2983 > rand 2274 is a valid integer
pooled score. Compression omitted the rig-pair definition (artifact).
F3/F12 crash-fix "protocol change": premise ACCEPTED (countersigned
scan hash 84e25385 superseded by patched 907eb46e before any ledger;
fully disclosed), conclusion REJECTED — the fix handles an unspecified
isolated-room state by staying in place; it gives no learned-door
choice and produced no scores before the fix; scan5 is report-only and
calib5 is judged on fresh seeds 117001-117040 with the fixed driver
named in its own countersign. Same crash-remedy pattern as v1 D2a.
F4 "no tie handling": REJECTED on recomputation — ties excluded from
n' by definition: W31 + L4 = n'35, T5 excluded; exact p = 1.73e-6.
F6 "~4.1 null SD vs avg null SD 24.6": REJECTED — different
quantities; 100 / 24.6 = 4.06 ~ 4.1 SD (bar in null-SD units vs the
null SD itself). F7 "no scan5 sign data": REJECTED — W31/L4/T5 n'35
exact p1.73e-6 was in the compressed prompt. F8/F9/F10/F11 (bar W31
>=28, 120/120 identity assert, x2 rerun, "NO bar" meaning): these are
compression omissions / definition requests, not arithmetic
discrepancies; the parent v5 prereg and draft define all four (x2 is
a bit-identical nondeterminism check, not 80 independent samples).

## Gemini adjudication

Mean 122.33, SD ~15.46, alpha 4.182e-6, W31+L4+T5=40, and p1.73e-6 <
4.18e-6 all confirmed by rival's own recomputation — accepted, no
invalid arithmetic. Its "new mean 120.2 of 10 blocks" misreads
"spent blocks" as data pooled into the calib5 test; spent blocks are
historical context only, never pooled into the fresh 40-seed block
(compression artifact, rejected).
F1 "post-hoc threshold inflation from 9 to 100": REJECTED on the
record — no prior bar was 9. Actual pooled bars were v1 +102, v2 +105,
v3 +109, v4 +131; v5's fixed +100 is LOWER than every one of them
(including v1 and v4), so the "inflated bar" premise is factually
false. History-visible design + fresh-seed judging was disclosed in
the parent v5 prereg and accepted under prior batteries. F2 "data
snooping/pooling": REJECTED — spent ledgers are disclosed context and
Leg1 checks only; calib5 scores solely seeds 117001-117040. F3
"alpha tuned to p-value": premise accepted (disclosed v3 origin),
conclusion rejected — alpha = 4598479/2^40 is v3's predeclared
zero-tie constant, predating conf3 and v5, and looser than the worst
historical p (9.71e-7); a history-fitted alpha would be tighter. F4
"crash fix changes behaviour": same ruling as Groq F3/F12 (disclosed
crash remedy, no ledger pre-fix, fresh-seed judging, prior verdicts
stand). F5 "version proliferation / multiplicity": premise accepted
(disclosed), conclusion rejected — FAIL rests STOP at every version,
a PASS claim is an AND-chain on independent fresh seeds (calib5 then
conf5), and no v6 arises without a new owner order + new draft judged
fresh. No bars moved by rival findings.

## Outcome

Battery R1 complete 3/3. No bars, gates, seeds, or spec text changed
by rival findings (all kernels rejected on recomputation, disclosed
premises, or compression-artifact grounds; crash-fix disclosure
retained). Calib5 draft sha256 recorded in countersign. Calib5 driver
built from the PATCHED v5 scan driver (907eb46e...), inherits
crash fix, parse PASS constructed-only, never invoked. Calib5 seeds
117001-117040 UNSCORED. NEXT: owner countersign already recorded under
owner's 2026-12-29 word (see calib5 countersign record) -> separate
fire order still required -> calib5 x2 seeds 117001-117040.
