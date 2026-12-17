# Cheese pilot v9b REREQ — paper-faithful TD(GVF) build, WEIGHTED ONLY (EXPLORATORY, frozen pre-run 2026-12-17)

Owner order: "run 9b just for completeness sake, draft the prereqs and
run it (with as many of our tests as you find will help the project)".
v9b is the sibling reserved in cheese-neorl-v9a-rereq.md §5: "the
paper-faithful TD(GVF) build (v9b, own rereq), NOT more hand constants
in this pilot." v9a's result (cheese-neorl-v9a-note.md): completion
rescued by hand-fixed transforms (logsoftAnti 20/20) but route
efficiency still loses paired to nav (7-13) and wfrontier (6-14);
no variant reached competitiveness, so per the pre-written rule no
post-hoc tuning was done in v9a. This pilot runs the remaining
paper-faithful step. Exploratory; licenses no Stage-1/2 claim
(Stage 1 PASS stands on the gated v4.0 track; this is a bonus pilot).

## 0. Prerequisites / lineage (the "prereqs")

- Canonical env identical to v6/v7/v8/v9a (weighted 900-room map,
  shared nav learn 5000 cheese-absent, blind 5-cheese test cap 5000,
  seeds 301-320 paired). FULL book every arm; NO ablation/deletion
  anywhere in this run (half-book ablation of TD arms is deferred,
  not silently skipped — see §7).
- Driver derived from cheese-weighted-neorl-v9a.js. Reference arms
  nav / wfrontier / neoRL-logsoftAnti reproduced verbatim and
  identity-checked field-exact against the v9a ledger
  (cheese-weighted-neorl-v9a.json). Mismatch = driver bug.
- Paper source: Leikanger, "Navigating Conceptual Space", arXiv:
  2202.09646v1 (reread filed: neorl-paper-reread-2026-12-16.md).
  Paper elements instantiated here: (i) NRES-style multi-resolution
  tile population codes over location; (ii) MULTIPLE general value
  functions learned in the BACKGROUND by TD over those codes during
  latent (cheese-absent) learning, while the learn trajectory itself
  is driven by the shared nav policy — the TD updates do not steer
  the learn walk; (iii) behavior HARVESTED as a priority-weighted
  sum over the GVFs. NOT instantiated: object-vector reference
  frames, WaterWorld agent, continuing TD during the test phase
  (weights frozen at learn end — disclosed simplification).

## 1. Question

Do GVFs actually LEARNED by TD(lambda) from the learn trajectory —
instead of the hand-fixed count transforms of v8/v9a — produce a
harvestable field that completes the blind cheese task, and does any
rescue come from the learned spatial content (vs the harvesting
architecture alone)? Mechanism null, house-style (§8 of
agents-augment: destroy contingency, keep marginals): the same
harvesting fed GVF rows permuted by a fixed derangement
(pi(k) = (k+7) mod 36). If tdgvf does not beat its shuffle, TD
content is not demonstrated whatever the completion count.

## 2. Features (NRES-style tile codes)

phi(room) = bias + one-hot tile at each of 4 scales (cell 1/2/5/10,
as v8/v9 LEVELS): 1 + 900 + 225 + 36 + 9 = 1171 dims, exactly 5
active per room. Linear weights per GVF; V_k(s) = w_k . phi(s).

## 3. GVF suite + TD(lambda) (background, learn phase only)

36 GVFs, one per cell-5 macro-tile k in 0..35. Cumulant
r_k(t) = 1 if the room at step t is in macro-tile k, else 0 — i.e.
each GVF predicts the discounted future occupancy of one macro-tile
under the learn (nav) policy. gamma = 0.99, lambda = 0.8
(accumulating traces e <- gamma*lambda*e + phi(s_t);
w += alpha * delta * e; delta = r + gamma*V(s') - V(s)).
Training sequence = the exact shared learn trajectory (recorded by
learnShared; recording seq changes no choice — identity checks in
§6 prove the book is unchanged). alpha = 0.01, chosen ARM-BLIND by
learn-phase prediction on calibration seed 999 (disjoint from test
seeds 301-320): trained on steps 0..4000, evaluated against empirical
discounted returns on steps 4000..5000 — alpha 0.01 corr 0.418 /
RMSE 4.016 vs 0.03: 0.407 / 4.018 vs 0.1: 0.308 / 4.473. gamma/lambda
are literature defaults, not tuned. Sanity disclosed: greedy
single-GVF hill-climb reached macro-tile 35 but not tile 0 from the
seed-999 step-4000 room — single-GVF climbing is unreliable, which
is why harvesting (§4) is the weighted sum over all GVFs (the paper
shape), not argmax over one GVF.

## 4. Harvesting (test phase; weights frozen)

At each test step, priorities p_k ∝ 1/(1 + live book count of
macro-tile k), normalized to sum 1 (least-visited macro-tiles get
the largest priority; counts update live as in v8/v9a tile updates).
Normalized value Vn_k(s) = 36 * (1-gamma) * V_k(s) (occupancy-rate
scale × number of GVFs, so the field is O(1) like v8/v9a scores).
Score of neighbor s: sum_k p_k * Vn_k(s) + 0.5 * (-edgeWeight/10)
(the v8 edge-cost OVF term, kept for comparability; disclosed).
Choice = argmax, ties by discovery order then room id (v8
convention). Arms differ ONLY as listed in §5.

## 5. Arms (test phase only; learn + TD training shared per seed)

References (identity-checked vs v9a ledger):
- nav, wfrontier, neoRL-logsoftAnti (v9a verbatim: log field +
  softmax beta=10 salt 3 + anti penalty).

TD arms (same frozen Vn matrix per seed; precomputed 900×36):
- tdgvf: weighted-sum harvest as §4, argmax, NO anti penalty.
- tdgvfAnti: tdgvf + v9a anti-oscillation penalty
  0.5*max(0, 1-age/50), age = test steps since last occupied
  (isolates the F3 lesson on a TD field; F3 was only tested atop
  hand fields in v9a).
- tdgvfShuffle: tdgvf harvesting but priority k reads GVF row
  pi(k) = (k+7) mod 36 (derangement). Same priorities, same value
  marginals, destroyed spatial contingency. The mechanism null.

Auxiliary diagnostics per row (choice-independent): backtracks and
distinctTestRooms (v9a). Per-seed TD diagnostics filed in ledger:
mean |delta| over the last 500 learn steps (all GVFs), median
Vn range, and learn-phase prediction corr (same protocol as the
seed-999 calibration, per test seed) — these say whether TD learned
predictive values at all in this env.

## 6. Metrics, paired tests, verification

Primary: total weighted cost to collect all 5 (finishers);
completion (finished count, mean collected) alongside (cost
undefined for non-finishers). Secondary: steps. Oracle: v6/v7 exact
min-cost tour (scale reference only). Paired cost/steps (finisher
beats non-finisher, ties omitted, descriptive sign p as v9a):
tdgvf vs nav, tdgvf vs wfrontier, tdgvf vs neoRL-logsoftAnti,
tdgvfAnti vs tdgvf, tdgvf vs tdgvfShuffle (the mechanism test),
tdgvfAnti vs tdgvfShuffle, wfrontier vs nav (replication anchor).
Verification: two full runs, canonical hash over rows+byConfig+
paired must match (wallMs excluded); identity checks: learn
identity across arms; nav/wfrontier/logsoftAnti vs v9a ledger
field-exact (incl. gotAtStep where v9a filed it).

## 7. Pre-written readings (no post-hoc moves)

- tdgvf completes >= 18/20 AND beats shuffle paired (wins > losses):
  TD-learned content rescues completion; paper shape supported in
  this simplified env. Cost standing vs references then separates
  efficiency from completion (v9a lesson: they are different claims).
- tdgvf completes but ≈ shuffle: rescue (if any) is harvesting
  architecture, NOT learned content; the TD claim fails its null.
- tdgvf traps (median backtracks in the v8-control range, distinct
  rooms low) but tdgvfAnti completes: argmax trap binds TD fields
  too; F3 generalizes beyond hand fields.
- tdgvf completes 20/20 but loses paired cost to nav/wfrontier:
  completion ≠ efficiency again; route commitment still missing.
- Nothing completes: TD-GVF harvesting in this env with these
  frozen choices is inadequate; the v9 line closes. Any constant
  change (alpha/gamma/priority shape) = new pilot, not a rerun.
Deferred (not in this run): half-book ablation of TD arms (weights
are learned on the full trajectory; a halved-book TD variant needs
its own design decision), learn-budget sweep for TD (v10 mapped
that axis for count fields), continuing TD during test.

## 8. Honesty scope

Simplified TD(GVF) instantiation in the canonical cheese env:
linear tile features (not learned NRES representations), visitation
cumulants on one modality (not multi-modal/object-vector GVFs),
frozen weights at test, hand-set harvesting priorities (paper-style
weighted sum, priorities here = inverse live tile counts). A
positive result supports "TD-learned spatial values can be
harvested to navigate"; it is not a neoRL-agent result and licenses
no Stage-2 claim. Exploratory 20-seed pilot; descriptive sign
p-values only. Files: this rereq, driver cheese-weighted-neorl-v9b.js,
ledger cheese-weighted-neorl-v9b.json, battery (raw + adjudication),
note after run.
