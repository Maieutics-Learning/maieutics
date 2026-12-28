# Stage 3A v5 battery adjudication (2026-12-27) — R1 complete 3/3, no bars moved

Leg1 (this agent, exact): recomputed all 9 spent ledgers from rows —
pooled/W/L/T/n'/exact-p(BigInt)/perm/retention/rig match stored
values (series pooled 107/116/110/128/114/155/111/136/124; mean
122.33, sample SD 15.47, min 107, max 155). Sign-randomised
per-seed-diff null SD of one block pooled, averaged over the 9
blocks = 24.6 (bar 100 = 4.07 null SD). Calib-minus-scan swings
+9/+18/+41/-12 recomputed. Seeds 116001-118040 absent from all 9
ledgers (UNSCORED).

Rivals (compressed prompt 2671ch; raws filed verbatim incl. Groq's
output truncating mid-F11): Groq REJECT F1-F11(truncated) (attempt 1
ok). Gemini-3.6 REJECT F1-F5 (gemma empty; ladder used).

## Groq adjudication

F1 "+100 = 2.5/seed wrong (100/12=8.33)": REJECTED — denominator is
40 seeds (100/40=2.5 correct probes per seed, of 12 probes/seed);
rival divided by the wrong quantity. F2-F5 undefined terms (identity
assert, rig nb/rand, STOP): compression artifacts, disclosed — in
the full chain identity assert = reproducing the 120 stage-1 rows,
rig compares nb-policy vs rand-policy pooled correct probes, STOP =
chain rests with bars unmoved; all defined in parent preregs/drivers
the draft inherits by reference. F6/F10 "scan5 never fired yet used":
REJECTED — prospective chain language; scan5 fires report-only later
in the chain (after countersign), diagnostics exist from that point.
F7 "draft acknowledges vulnerability, no mitigation": REJECTED —
rival quotes the prompt's invitation-to-attack list as if a draft
claim; the draft's mitigations are the precommitment itself (fixed
bar before any v5 seed scored, scan cannot move bars either way),
fresh-seed judging, and standing prior verdicts. F8/F9 probe counts
(480 vs 1440/2880): REJECTED — 480 is PER BLOCK (40 seeds x 12);
three blocks are three separate predeclared blocks, and x2 is a
bit-identical determinism rerun, not new samples. F11 truncated
mid-word in model output; no kernel to adjudicate, noted.

## Gemini adjudication

Audit checks: calib4 exact-p recomputation correct (742/2^38 =
2.6994e-9); alpha check contains rival's recurring slip (sums
k>=28 as 4,598,479 — that sum is k>=34; Leg1 BigInt: 4,598,479).
F1 "mean is 116.78, sum=1051": REJECTED on recomputation — the nine
values sum to 1101 (107+116+110+128+114+155+111+136+124), mean
122.33, SD 15.47, distance (122.33-100)/15.47 = 1.44 SD as drafted.
Rival's own sum is wrong by 50. Its null-SD audit (point 4): accepts
100/24.6=4.07 but prefers probe-level theoretical SD 10.95; REJECTED
as kernel — probes within a seed are correlated (one maze), seeds
are the independent units, so sign-randomisation over per-seed diffs
(the draft's stated generator, same unit as the DP perm gate) is the
correct null; the probe-level figure would only make the bar look
more stringent (9.1 SD). F2 post-hoc bar / F5 cross-version
multiplicity (fatal): premises ACCEPTED (bar chosen with spent
history visible; fifth version), conclusions REJECTED for the v5
verdict scope, same adjudication as v4 battery: the bar is anchored
below the worst spent block and as an effect floor (+2.5/seed,
>4 null SD), predeclared before any v5 seed scored, and v5 is
judged only on fresh seeds with all prior FAILs standing in the
record — iteration history is disclosed in the paper itself, and
any v5 PASS will be scoped as 3A5-on-fresh-seeds, not a retroactive
rescue of v1-v4. No alpha-spending across versions is this program's
established method (v2-v4 batteries adjudicated identically); the
owner orders each new version explicitly. F3 scan-asymmetry /
opportunistic abort: REJECTED — bars cannot move from scan5 either
way (predeclared), and the chain's public record (drafts, countersigns
in chat, pushed commits) makes a silent abort visible as a chain that
simply stops; owner STOP authority exists by design in every version.
F4 seed reassignment: rival itself concludes permissible/no-invalidate
— agreed, disclosed in draft.

## Outcome

Battery R1 complete 3/3. No bars, gates, seeds, or spec text changed
(all rival kernels rejected on recomputation, misread denominators/
units, compression artifacts, or disclosed-design premises already
adjudicated in v2-v4). V5 draft sha256
4db3b61f45d348fce9b521ba5221d32c3a5e377ef5e89b21217bc60cf02076ce
(3944ch). V5 scan driver stage3-3A-v5-scan-driver.js 41808ch sha256
84e2538581a37316ecb4488afb0b85e7509e7702f1340ceea9af329857b5e477,
parse PASS constructed-only, never invoked. NEXT: owner countersign -> scan5 x1 report-only
116001-40 -> calib5 draft (fixed pooled >=100) -> battery -> driver
-> countersign -> fire x2 -> conf5 same values -> verdict.
