# Cheese pilot v12 REREQ — targeted erasures: near2 (5 cheeses) + ring (1 cheese) (EXPLORATORY, frozen pre-run 2026-12-16)

Owner order: add targeted erasures — (A) 5 cheeses, the 2 closest
nodes to each cheese removed; (B) 1 cheese, a large ring erased
(all nodes between 5 and 10 minimum connections from the cheese).
Erasure = learned tally count reset to 0 (memory ablation in the
v4/v11 sense), NOT a wall: rooms remain walkable, discovery order
retained. Exploratory; licenses no Stage-1/2 claim.

## 1. Environment and learn (identical v9a/v11)

30x30 grid, seeds 301-320 paired, edge weights uniform int 1..10
seeded, v1 placement. Shared nav learn 5000 moves (cheese absent),
one book + end room per seed for all configs (identity-checked).
At 5000 moves the book is complete (900/900 recorded, every seed).

## 2. Conditions (branch book after learn, before drop)

- full5: untouched book, 5 cheeses dropped (v9a/v11-full anchor).
- near2: for EACH of the 5 cheeses, find the 2 nearest rooms to
  the cheese room by BFS hop distance (minimum connections on the
  grid graph), excluding the cheese room itself; ties at equal
  distance broken by seeded random keys mulberry32(seed*104729 +
  cheeseRoom*131 + 7000) drawn in room-id order. Erase the UNION
  across the 5 cheeses (<=10 rooms; overlaps possible). Only
  recorded rooms count in deletedCount (book complete, so this
  is the union size). Cheese rooms themselves are never erased.
- full1: untouched book, only the FIRST placement cheese dropped.
- ring: only the first placement cheese dropped; erase every
  recorded room with BFS hop distance d from the cheese room in
  [5, 10] inclusive (thick annulus; interior d<=4 and exterior
  d>=11 untouched). deletedCount = recorded rooms in the annulus.

Test: blind, cap 5000 moves, collect at arrival (step 0 if
standing on a dropped cheese). Primary metric total weighted cost
to collect all dropped cheeses (1 for full1/ring, 5 otherwise);
completion alongside. Oracle per seed: exact min-cost tour for
5-cheese configs; Dijkstra distance for 1-cheese configs.
Diagnostics backtracks/distinctTestRooms as v9a/v11.

## 3. Arms

7 arms x 4 conditions = 28 configs: nav, wfrontier, neoRL-
v8control, neoRL-log, neoRL-soft, neoRL-logsoft, neoRL-
logsoftAnti (definitions verbatim v9a/v11, incl. tile rebuild
from branch book). neoRL-STYLE scope label carries.

## 4. Pre-written readings

- near2 vs full5 (paired per arm): two rival mechanisms —
  erased neighbors read as least-visited/unknown, ATTRACTING
  nav (count-0 rule), wfrontier (unknown-adjacent targeting)
  and neoRL (V2 switches on locally), which could hold or even
  improve completion; versus tally corruption at the goal
  hurting route memory. Either outcome is a result; watch
  completion first (only <=10 rooms erased of 900).
- ring vs full1 (paired per arm): the annulus is a memory
  barrier, not a wall. Planner known-graph splits into inner
  disk / ring / exterior components; field/t tally mice see a
  count-0 moat that is attractive to visit-count rules — the
  question is whether crossing INTO the intact interior disk
  (where the cheese sits with its near rooms remembered) is
  faster or slower than open-field search. Completion +
  steps-to-cheese carry the reading; cost secondary (1 target).
- Cross-condition: near2/full5 retains 5-cheese completion
  pressure; ring/full1 isolates search-to-single-goal under a
  structured hole. No cross-condition cost comparisons claimed.

## 5. Verification

Driver cheese-targeted-v12.js derived from v11 driver (erase
block generalized to near2/ring; cheese list per condition).
Two runs bit-identical (canonical hash, wallMs excluded).
Identities: learn per seed; full5 rows vs v9a field-exact (all
arms, incl. gotAtStep/backtracks/distinct); nav-full5/
wfrontier-full5 vs v7; control-full5 vs v8. deletedCount ranges
reported from ledger (full*=0, near2 in 1..10, ring = annulus
recorded count per seed's cheese geometry).
Files: this rereq, driver, ledger cheese-targeted-v12.json,
note after run.
