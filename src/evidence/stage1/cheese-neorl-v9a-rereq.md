# Cheese pilot v9a REREQ — fixed neoRL variants, WEIGHTED ONLY, no ablation (EXPLORATORY, frozen pre-run 2026-12-16)

Owner order: "run fixed neoRL variants on weights only first."
So: v6/v7 weighted 900-room map, shared nav learn, blind 5-cheese
drop, test cap 5000 — and NO ablation branch anywhere in this run
(ablation comes later, only if ordered). Exploratory; licenses no
Stage-1/2 claim.

## 1. Question

The v8 neoRL-STYLE arm collapsed on the full book (neoRL-full 0/20,
mean collected 0.15; cheese-everything-v8-note.md). Diagnosis filed
there (labeled inference): deterministic argmax over a smoothed,
saturating novelty field traps at local peaks and oscillates.
v9a tests the three candidate fixes from the v8 note, one at a time
and combined, on the weighted map with the full book:

- F1 log field: replace saturating -avg/(1+avg) with unsaturated
  -ln(1+avg)/3 per level (same lam weights, same per-room avg).
- F2 softmax harvesting: sample choice with p proportional to
  exp(10 * (score - maxScore)) instead of argmax (beta=10 frozen,
  applied to raw score units, no per-variant rescaling — disclosed
  confound: log scores have larger gaps, so softmax is sharper on
  the log field at the same beta).
- F3 anti-oscillation: subtract 0.5 * max(0, 1 - age/50) from a
  candidate's score, age = test steps since that room was last
  occupied during the test phase (never-occupied-in-test rooms:
  penalty 0; test start room counts as occupied at test step 0).

## 2. Environment and learn (identical to v6/v7/v8)

30x30 grid (900 rooms), seeds 301-320 paired. Edge weights uniform
int 1..10, mulberry32(seed*104729+77). Placement = v1 placement(seed).
LEARN: 5000 moves shared v6/v7 nav policy (salt=1), cheese absent,
one shared book + end room for every arm in a seed. NO deletion,
NO ablation: every arm starts the test with the full learned book
(deletedCount = 0 in every row).

## 3. Drop and test

Drop 5 cheeses at placement rooms (collect at test step 0 if standing
on one). Test cap 5000 moves, blind (known only on arrival). Primary
metric: total weighted cost to collect all 5 (finishers); completion
(mean collected, finished count) reported alongside because cost is
undefined for non-finishers. Secondary: steps. Oracle: v6/v7 exact
min-cost tour from shared test start (scale reference only).

## 4. Arms (test phase only; learn shared)

References (verbatim v7/v8 policies, no ablation):
- nav, wfrontier (identity-checked against v7 ledger rows).

neoRL-STYLE arms: NRES tile levels cell 1/2/5/10, lam [1,.5,.25,.1],
tile counts + unknown counts rebuilt from the full book at test
start, updated live (v8 code verbatim). Per candidate neighbor s:
V1 per F1 choice (sat = v8 -avg/(1+avg); log = -ln(1+avg)/3),
V2 = sum lam * unknownFraction, V3 = -edgeWeight/10,
score = V1 + V2 + 0.5*V3, minus F3 penalty where enabled.
NOTE: on the full book V2 is identically 0 at test start and stays
0 (no unknown rooms), so in this weights-only test the arms differ
only through V1 transform, harvesting rule, and F3. That is the
test as ordered; V2's contribution returns only in a later
ablation/degraded-book run.

- neoRL-v8control: sat field + argmax (ties discovery, then id).
  IDENTITY: must reproduce v8 ledger neoRL-full rows field-exact
  (collected, allCollected, testStepsToAll, testCostToAll,
  gotAtStep, testStartRoom, learnCost). Mismatch = driver bug.
- neoRL-log: log field + argmax.
- neoRL-soft: sat field + softmax, beta=10, seeded per arm-seed
  stream mulberry32(seed*104729 + 9100 + armSalt), armSalt: soft=1,
  logsoft=2, logsoftAnti=3; one draw per test step, cumulative in
  ADJ order (N,E,S,W).
- neoRL-logsoft: log field + softmax.
- neoRL-logsoftAnti: log field + softmax + F3 penalty (A=0.5,
  window 50). F3 is tested only on top of logsoft (not isolated);
  disclosed limitation.

Auxiliary diagnostics per row (choice-independent): backtracks
(moves returning to the room occupied one step earlier) and
distinctTestRooms. These check the oscillation mechanism directly.

## 5. Pre-written readings (no post-hoc moves)

- log-only rescues, soft-only does not: saturation gradient was binding.
- soft-only rescues, log-only does not: argmax determinism was binding.
- only the combination rescues: both were binding.
- logsoftAnti > logsoft paired: residual oscillation on top of F1+F2.
- nothing rescues completion: frozen priorities/field shape still
  inadequate even after the three fixes; next step would be the
  paper-faithful TD(GVF) build (v9b, own rereq), NOT more hand
  constants in this pilot. Any constant change = new pilot.
"Rescues" judged on completion first (finished count + mean
collected vs control), then paired cost among/with completion
counted as in v8 pairedWin (finisher beats non-finisher).

## 6. Verification

Driver cheese-weighted-neorl-v9a.js derived from cheese-everything
-v8.js (same generation/learn/oracle code; ablation branch removed;
pickNeoRL generalized by cfg flags v1Mode/choice/anti). Two full
runs; canonical hash over rows+byConfig+paired must match (wallMs
excluded). Identity checks in ledger: learn identity across arms;
nav/wfrontier vs v7; neoRL-v8control vs v8 neoRL-full.
Files: this rereq, driver, ledger cheese-weighted-neorl-v9a.json,
note after run.
