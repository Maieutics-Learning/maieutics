# Cheese pilot v9c REREQ — clean TD(GVF), both traps fixed (EXPLORATORY, frozen pre-run 2026-12-17)

Owner order: "solve both traps and run a clean unbroken version of
9b". v9b result stands as filed (cheese-neorl-v9b-note.md) under
its frozen rereq; this is a NEW pilot (v9c) per that rereq's own
rule ("any constant change = new pilot") and per the v9b addendum.
Exploratory; licenses no Stage-1/2 claim.

## 0. The two traps being fixed (diagnosed in v9b addendum)

- TRAP 1 (scale): the v8 edge term 0.5*(-w/10) (range 0.05-0.5)
  swamped the TD field (neighbor differences ~0.0003-0.0004;
  cross-room SD 0.007-0.013). A pure argmin-edge control with no
  TD reproduced the v9b trap almost seed-for-seed. FIX: edge term
  REMOVED from all TD arms (field-only harvesting; TD values are
  per-step occupancy, so taking expensive edges is a disclosed
  limitation the cost metric will expose).
- TRAP 2 (argmax 2-cycle): deterministic best-neighbor choice on
  a smooth field paces between two rooms (v8 diagnosis, confirmed
  on TD fields in v9b: tdgvfAnti's penalty, the one term scaled
  comparably to the edge term, broke the cycle). FIXES at field
  scale, no hand constants: anti-pacing penalty amplitude set to
  the harvested field's own per-seed SD (formula below), plus a
  softmax variant with temperature = the same SD, plus a
  goal-concentrated variant (priority on the single least-visited
  macro-tile — the blind analogue of the paper's anticipated-
  reward weighting).

## 1. Unchanged from v9b (identity-checkable)

Canonical env (weighted 900 rooms, shared nav learn 5000
cheese-absent, full book, blind 5-cheese test cap 5000, seeds
301-320 paired); TD training identical (36 visitation GVFs,
features 1171d, gamma .99, lambda .8, alpha .01, background along
the shared trajectory, frozen at learn end). Per-seed TD
diagnostics (tdPredCorr, tdVnMedian, tdMeanAbsDeltaLast500) must
reproduce the v9b ledger's tdgvf rows exactly — proof the learned
values are the same and only harvesting changed. Reference arms
nav / wfrontier / neoRL-logsoftAnti verbatim from v9a,
identity-checked field-exact vs the v9a ledger.

## 2. Harvesting scales (frozen formulas, per seed)

F(s) = sum_k p_k * Vn_k(s), p_k ∝ 1/(1+live tile count_k)
(v9b formula, edge term removed). fieldSD = SD of F over all 900
rooms at test-start priorities (from the snapshot book), frozen
for the seed. SDk[g] = SD of Vn_g over all rooms, per GVF.
Anti penalty: A * max(0, 1-age/50), age = test steps since that
candidate ROOM was last occupied during the test phase (v9a form;
never-occupied-in-test rooms: penalty 0; test start room counts
as occupied at test step 0); A = fieldSD for weighted-sum arms (same
number for tdPureAnti and tdShuffleAnti, so the null differs
only in row alignment), A = SDk[g] for tdGoalAnti.
Argmax ties (all TD arms): discovery order, then room id (the
v9b pickTD convention). TD-diagnostic identity vs the v9b ledger
is computed in-ledger after the run (like the v9a identities);
it is never used to select seeds or correct fields.
Softmax: p ∝ exp((score-max)/T), T = fieldSD, score includes the
anti penalty (v9a form), seeded mulberry32(seed*104729+9100+11),
one draw per test step in ADJ order.

## 3. Arms (test phase only)

References: nav, wfrontier, neoRL-logsoftAnti (v9a verbatim).
- tdPure: weighted-sum F, argmax, NO anti, NO edge. (Scale fix
  alone: isolates whether argmax trap persists without the edge
  term.)
- tdPureAnti (PRIMARY): F + anti (A=fieldSD), argmax.
- tdPureSoftAnti: F + anti, softmax (T=fieldSD, salt 11).
- tdGoalAnti: harvest Vn_g only, g = argmin live tile count
  (ties: lowest tile id), + anti (A=SDk[g]), argmax.
- tdShuffleAnti: tdPureAnti harvesting with GVF rows deranged
  pi(k)=(k+7)%36 (mechanism null at matched scale; the v9b null
  was floor-bound by the traps, this one is not).

Diagnostics per row: backtracks, distinctTestRooms (a trap-free
run should look like the refs: distinct in the hundreds,
backtracks in the tens). TD diagnostics as v9b.

## 4. Metrics and paired tests

Primary weighted cost (finishers), completion alongside; steps
secondary; oracle scale-only. Paired cost (descriptive sign p,
finisher beats non-finisher): tdPureAnti vs tdShuffleAnti
(mechanism test), tdPureAnti vs tdPure (anti effect at scale),
tdPureSoftAnti vs tdPureAnti, tdGoalAnti vs tdPureAnti,
tdPureAnti vs nav / wfrontier / neoRL-logsoftAnti,
wfrontier vs nav (replication anchor).

## 5. Pre-written readings (no post-hoc moves)

- tdPure traps (distinct < 50) but tdPureAnti completes >= 18/20:
  both traps confirmed and fixed at field scale; clean rescue.
- tdPureAnti completes >= 18/20 AND beats tdShuffleAnti paired
  (wins > losses): TD-learned content drives the rescue (the
  question v9b's floor-bound null could not answer).
- tdPureAnti completes but ≈ tdShuffleAnti: harvesting
  architecture (anti + weighted visitation priorities) drives
  it; TD content not demonstrated even unbroken.
- Only tdPureSoftAnti or tdGoalAnti completes: stochastic /
  concentrated harvesting is additionally required; weighted-sum
  argmax remains inadequate even scale-matched.
- Nothing completes: TD fields in this env are inadequate
  harvesting substrate even with both traps fixed; v9 line
  stays closed. No further constant tuning under this pilot.
- Completion without cost competitiveness vs nav/wfrontier
  repeats the v9a separation (completion ≠ efficiency) and
  will be reported as such, not as failure or success overall.

## 6. Verification and scope

Two full runs; canonical hash over rows+byConfig+paired must
match (wallMs excluded). Identities: learn across arms; refs vs
v9a field-exact (incl. gotAtStep); TD diagnostics vs v9b ledger.
Scope: same simplified TD(GVF) instantiation as v9b (linear tile
features, visitation cumulants, frozen weights, hand priorities)
with harvesting fixes above; NOT the paper agent (its harvesting
is anticipated-reward on told coordinates — tdGoalAnti is the
closest blind analogue here). Exploratory 20-seed pilot;
descriptive sign p only. Files: this rereq, driver
cheese-weighted-neorl-v9c.js, ledger cheese-weighted-neorl-v9c.json,
battery (raw + adjudication), note after run, index Bonus v9c box.
