# Cheese pilot v11 REREQ — ablative memory: random half-book deletion after learn (EXPLORATORY, frozen pre-run 2026-12-16)

Owner order: start the ablative memory test — randomly delete half
the rooms after the learn, before the test — with neoRL and the
other mice. Protocol is the v4 deletion (as in v8), now applied to
the rescued neoRL variants from v9a on the weighted map.
Exploratory; licenses no Stage-1/2 claim. No battery (v9a pattern;
identities below carry the verification load).

## 1. Question

What does one-shot deletion of half the learned room counts cost
each mouse type on the weighted 900-room map — and does the neoRL
NRES tile aggregation rescue its variants (deleted rooms reappear
as tile-unknown, reactivating the V2 frontier field) the way it
could not rescue the frozen v8 control arm?

## 2. Environment and learn (identical v6-v10)

30x30 grid (900), seeds 301-320 paired. Edge weights uniform int
1..10, mulberry32(seed*104729+77). Placement = v1 placement(seed).
LEARN: 5000 moves shared nav policy (salt=1), cheese absent, one
shared book + end room for every config in a seed (identity:
learnCost/learnDistinct/testStartRoom identical per seed).

## 3. Ablation condition (v4-identical, from v8 Section 3)

After learn, branch the book per config. half configs: recorded
rooms (count>0, ascending id) shuffled by descending Fisher-Yates
with mulberry32(seed*31337+5000); first floor(recorded/2) (=450,
since learn records 900/900) counts reset to 0. Discovery order,
position, global step retained. full configs: book untouched.
One-shot, applied once before the drop. deletedCount recorded per
row (0 full, 450 half expected).

## 4. Drop and test (identical v9a)

Drop 5 cheeses at placement rooms (collect at test step 0 if
standing on one). Test cap 5000 moves, blind. Primary metric:
total weighted cost to collect all 5; completion alongside
(finished count, mean collected). Secondary: steps. Oracle: exact
min-cost tour from shared test start (scale reference only).
Diagnostics: backtracks, distinctTestRooms (v9a definitions).

## 5. Arms (test phase only; learn shared)

7 arms x 2 conditions (full/half) = 14 configs:
- nav (v6/v7 verbatim), wfrontier (v7 planner on the branch book:
  known = counts>0, so the half book fragments the known region;
  v7.1 fallback rules apply).
- neoRL-STYLE chain verbatim from v9a (NRES tiles rebuilt from the
  BRANCH book, so deleted rooms count as unknown): neoRL-v8control
  (sat+argmax), neoRL-log, neoRL-soft (sat+softmax beta10),
  neoRL-logsoft, neoRL-logsoftAnti (log+softmax+anti penalty).
  Same scope label as v8/v9a: simplified fixed-transform fields,
  NOT the paper's TD-learned GVFs.

## 6. Pre-written readings

Prior filed anchors on this map/protocol: nav-half cost/steps =
v4 exact (median steps 3479.5, 20/20); wfrontier-half 17/20
median cost 8607 (v8); neoRL-v8control-half 1/20, mean collected
2.70 vs full 0.15 — ablation HELPED the collapsing control in v8.
- Full-twin degradation (paired full-vs-half per arm, completion
  and cost): the ablation price per mouse type.
- Aggregation rescue test: neoRL-half variants degrading less
  (paired) than nav-half/wfrontier-half degradation, or beating
  them within-half — the NRES-redundancy result v8 could not
  support at control-only scope.
- Control paradox check: does neoRL-v8control-half again beat its
  own full twin (unknown-gradient rescue), and do the fixed
  variants keep their v9a full-book completion under deletion?
No post-hoc arm/constant changes; new constants = new pilot.

## 7. Verification

Driver cheese-ablative-v11.js derived from v9a driver (ablation
block re-added v8-verbatim; configs crossed full/half). Two full
runs bit-identical (canonical rows+byConfig+paired hash, wallMs
excluded). Identity checks in ledger: learn identity per seed;
ALL full rows vs v9a ledger field-exact (incl. gotAtStep,
backtracks, distinctTestRooms); nav-full/wfrontier-full vs v7;
neoRL-v8control-full vs v8 neoRL-full; nav-half steps/start vs
v4 navHalf. Files: this rereq, driver, ledger
cheese-ablative-v11.json, note after run.
