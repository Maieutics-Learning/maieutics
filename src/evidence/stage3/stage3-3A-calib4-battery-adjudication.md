# Stage 3A v4 CALIB4 battery adjudication (2026-12-27) — R1 complete 3/3, no bars moved

Leg1 (this agent, exact): recomputed all 8 spent ledgers from rows —
pooled/W/L/T/n'/exact-p(BigInt binomials)/perm/retention/rig all match
stored values: v1 scan +107 35/4/1 p1.68e-7; v1 calib +116 32/4/4
p9.71e-7; v2 scan2 +110 34/3/3 p6.17e-8; v2 calib2 +128 30/1/9
p1.49e-8; v3 scan3 +114 33/3/4 p1.14e-7; v3 calib3 +155 37/0/3
p7.28e-12; v3 conf3 +111 30/3/7 p7.01e-7; v4 scan4 +136 37/2/1
p1.42e-9. Alpha numerator verified: sum_{k>=34} C(40,k)=4598479.
Required-wins table n'28..40 recomputed exactly =
28,28,28,28,29,30,30,31,32,32,33,34,34 (matches v4 prereg).
Seeds 115001-115040 absent from all 8 ledgers (UNSCORED). Derivation
136-5=131 confirmed. (v1 scan perm stored 0 is the known 1<<40
overflow artifact; exact DP recompute 2.50e-8 documented at v1 close —
not load-bearing here.)

Rivals (compressed prompt 2362ch; raws filed; compression omissions
disclosed below): Groq REJECT F1-F10 (1st attempt ok). Gemini 3.5-flash
REJECT F1-F5 (gemma and 3.6 returned empty; ladder used).

## Groq adjudication

F1 sign calc correct, F4 derivation correct — accepted, no invalid.
F2 retention "mismatch": accept numbers, reject kernel — retention is
the FULL-FROZEN diff on UNCHANGED doors (retentionAcc), not the
changed-door means 0.8479-0.5646=0.2833; +0.3475 is the retention diff.
Compression omitted the retention definition (disclosed artifact).
F3 rig context: compression omitted nb/B13 definition; draft text
"pooled nb+B13 > rand+B13" is the operative rule. Artifact, rejected.
F5 "13 seed outcomes listed, 27 omitted": REJECTED — the 13 values are
the required-wins TABLE by n' (documentation), not seed outcomes;
seeds 115001-40 are unscored prospective seeds, gate applies to
whatever W/n' the block produces. Rival misread the compressed inline
list. F6 x2 double-counting: REJECTED — x2 is bit-identical rerun of a
deterministic computation (nondeterminism check), not 80 independent
samples; ledger taken once. F7 pooled figures: REJECTED — pooled GAP
probes (136/480=0.2833) vs accuracy LEVELS are different quantities;
407-271=136 consistent. F8 gate designed after conf3 fail: premise
ACCEPTED (disclosed in parent v4 prereg), conclusion REJECTED for
calib4 — alpha is v3's own predeclared zero-tie constant (fixed before
conf3 existed), parent preregistered before any v4 seed scored, and
v4 is judged only on fresh seeds; owner ordered v4 on that disclosed
basis. F9 unsubstantiated: Leg1 above supplies W/L/T/n' per block.
F10 fresh-seed inconsistency: REJECTED — 115001-40 ARE the fresh
calib4 seeds (prompt said so); 116001-40 are conf4's later fresh block;
no spent data enters calib4.

## Gemini adjudication

F1 "alpha/table fatal conflict": REJECTED on recomputation. Rival's
kernel sums are wrong: sum_{k>=33} C(40,k) = 23,242,039 (it adds
C(40,7)=18,643,560 to the correct 4,598,479), so p(W33;n'40)=2.11e-5 >
alpha and required wins at n'=40 is 34, as drafted. Its n'=28 row
ignores the predeclared W>=28 floor (p-only would be 26). Leg1 exact
table matches draft at every n'. Accepted residue: decimal alpha
4.182292e-6 is rounded documentation; operative value is the exact
fraction 4598479/2^40, which the driver computes.
F2: rival itself recomputes 407-271=136; retention definition omitted
by compression (see Groq F2). Rejected as discrepancy.
F3 post-hoc alpha: premise accepted (disclosed design history),
conclusion rejected — alpha was NOT reverse-engineered from the 8
blocks: it is v3's predeclared constant predating conf3, and is 4.3x
looser than the historical max p (9.71e-7); a history-fitted alpha
would have been tighter. Fresh-seed judging is the guardrail, as
disclosed. F4 multiplicity: REJECTED — calib PASS then conf PASS is
an AND-chain: joint false-pass probability <= each stage's (both must
pass on independent fresh seeds), so no Pocock-style adjustment is
needed to protect the PASS claim; FAIL rests STOP per draft, and any
v5 would need new owner order + new draft judged fresh (not an
automated within-chain inflation). F5 rig tolerance: REJECTED —
strict pooled integer inequality nb>rand IS the fully specified rule
(integers => margin >=1 exactly); no tolerance test was ever
predeclared in v1-v3 and adding one now would move a bar. Weakness
(noted by rival) is predeclared and accepted.

## Outcome

Battery R1 complete 3/3. No bars, gates, seeds, or spec text changed
by rival findings (all kernels rejected on recomputation or
compression-artifact grounds; premises already disclosed in parent).
Calib4 draft sha256
b246cee2891a218945c3ba3d3950b9760128448483f8c93a484442cf519d9bbf
(1992ch). Calib4 driver stage3-3A-calib4-driver.js 42401ch sha256
9ecc8b79772a3370c742989018152216a4f6ff77d1b3dfe265883b9d9e775a3d,
parse PASS constructed-only, never invoked. NEXT: owner countersign
recorded under owner's 2026-12-27 word (see countersign record) ->
separate fire order -> calib4 x2 seeds 115001-40.
