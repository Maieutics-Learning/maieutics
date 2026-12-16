# Cheese pilot v8 REREQ — EVERYTHING test: weighted edges + neoRL-style arm + half-book ablation (EXPLORATORY, frozen pre-run 2026-12-16)

Owner order: add a neoRL agent (NRES + OVF) into the weighted test;
next tests are ablative-memory tests; get one combined test with
everything. This rereq freezes that combined pilot BEFORE running.
Exploratory only; licenses no Stage-1/2 claim. Battery: not re-run for
v8 by owner order (v7 battery pattern applies to v7; v8 neoRL
instantiation choices below are the exposed flank — see Limitations).

## 1. Question

In ONE paired test on the v6/v7 weighted map: (a) does a neoRL-style
NRES+OVF-harvesting mouse collect blind-dropped cheeses by route cost
competitively with greedy nav and Dijkstra planner wfrontier?
(b) What does one-shot half-book ablation (v4 protocol) cost each
mouse type when the map is weighted and cheese drops after learning?

## 2. Environment and learn phase (identical to v7)

30x30 grid (900), seeds 301-320 paired. Edge weights uniform int 1..10,
mulberry32(seed*104729+77) E-then-S generation. Start/cheese placement
= v1 placement(seed). LEARN: 5000 moves of shared v6/v7 nav policy
(salt=1, continuous global step), cheese absent, ONE shared book
(counts + discovery order) and end room for every config in a seed.
Identity assertion: learnCost, learnDistinct (pre-ablation) and
testStartRoom identical across configs per seed (ledger-checked).

## 3. Ablation condition (v4-identical)

After learn, branch the book per config. half configs: recorded rooms
(count>0, ascending id) shuffled by descending Fisher-Yates with
mulberry32(seed*31337+5000) (j=floor(rng()*(k+1))); first
floor(recorded/2) (450 when 900 recorded) counts reset to 0. Discovery
order, position, global step retained. full configs: book untouched.
One-shot only, applied once before the drop (v4 protocol, not purge).

## 4. Drop and test

Drop 5 cheeses at placement rooms (collect at test step 0 if standing
on one). Test cap 5000 moves, blind (known only on arrival). Primary
metric: total weighted route cost to collect all 5. Secondary: steps.
Oracle: v6/v7 exact min-cost tour from the shared testStartRoom
(scale reference only).

## 5. Arms (test phase only; learn is shared nav for every config)

Configs (arm x condition): nav-full, nav-half, wfrontier-full,
wfrontier-half, neoRL-full, neoRL-half.
- nav: v6/v7 nav policy verbatim (salt=1). IDENTITY CHECKS: nav-full
  rows must reproduce v7 ledger nav rows field-exact; nav-half test
  steps must reproduce v4 ledger navHalf stepsToAllPhase2 per seed
  (same learn, same deletion shuffle, weights do not affect nav).
  Mismatch = driver bug, run void for that check (disclosed).
- wfrontier: v7 Dijkstra-cost planner verbatim incl. salts 7 fallback,
  known = branch counts>0 (ablated book fragments the known region;
  reachable-restriction + fallback rules from v7.1 apply).
- neoRL (neoRL-STYLE instantiation, frozen simplifications below):
  NRES = multi-resolution tile maps, cell sizes 1, 2, 5, 10 rooms
  (tile grids 30x30, 15x15, 6x6, 3x3; 30 divisible by all sizes).
  Per level: tile visit totals and tile unknown-room counts, built
  from the branch book at test start and updated live on every move.
  Three OVF fields scored per candidate neighbor room s:
    OVF1 novelty-avoidance: V1(s) = sum_l lam_l * ( -avg_l/(1+avg_l) ),
      avg_l = tileCount_l(s)/tileRooms_l (per-room mean count).
    OVF2 frontier attraction: V2(s) = sum_l lam_l * (unknown_l(s)/tileRooms_l).
    OVF3 step-cost: V3(s) = -edgeWeight(current,s)/10.
  Level weights lam = [1.0, 0.5, 0.25, 0.1] for cells [1,2,5,10].
  Harvesting: score(s) = 1.0*V1 + 1.0*V2 + 0.5*V3 (priorities frozen,
  untuned). Argmax wins; ties by discovery order, then room id.
  Deterministic (no choiceIndex).
  LIMITATION (load-bearing honesty): this is NOT the paper's agent.
  The paper LEARNS multiple TD general value functions over NRES maps
  latently and harvests weighted sums by priority; here OVF fields are
  fixed bounded transforms of tile counts / unknown fractions / step
  cost, with frozen hand-set priorities. It instantiates the NRES +
  OVF-harvesting ARCHITECTURE SHAPE, not learned GVFs. Any result
  reading must carry this label.

## 6. Metrics and comparisons

Per row: seed, config, arm, condition, testStartRoom, learnCost,
learnDistinctPreAblation, deletedCount, collected, allCollected,
testStepsToAll, testCostToAll, oracleCost, costRatio, gotAtStep,
gotAtCost, targetSwitches (wfrontier only; neoRL null).
Comparisons interpreted (all paired per seed, cost primary):
(a) within full: neoRL vs nav, neoRL vs wfrontier, wfrontier vs nav
    (last = v7 replication, expected 17-3);
(b) ablation cost: each arm full vs its half twin;
(c) within half: neoRL-half vs nav-half, neoRL-half vs wfrontier-half.
Descriptive sign-test p for cost pairs a-c. Steps reported beside cost;
no gate claimed (exploratory pilot). Pre-written readings:
- neoRL-full near wfrontier: tile-field harvesting competitive here.
- neoRL-half degrades far less than nav-half/wfrontier-half: coarse
  NRES levels survive half ablation (aggregation redundancy) — the
  ablation-interest result. Watch: level-1 (room) counts are ablated
  identically, so redundancy comes only from coarser levels retaining
  aggregate signal after rebuild from surviving counts.
- neoRL-half collapses like nav-half (v4: median steps 3479.5):
  aggregation does not save it at these priorities. Either outcome is
  a result; no threshold moves post-hoc.

## 7. Implementation and verification

Driver cheese-everything-v8.js follows v7 structure (mulberry32,
choiceIndex, ADJ, placement, weights, heap Dijkstra, oracle permute).
Two full runs; canonical rows+summary hash must match. Ledger records
identityChecks (learn identity, nav-full vs v7, nav-half vs v4 steps),
byConfig medians, paired cost/steps + descriptive sign p. Runtime
target seconds-to-a-minute. Files: driver + ledger here; note after run.
