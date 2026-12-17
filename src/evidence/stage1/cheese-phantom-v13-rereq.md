# Cheese pilot v13 REREQ — phantom cheeses: real 1–4 rings vs decoy rings (EXPLORATORY, frozen pre-run 2026-12-17)

Owner order: "they all have explored the cheese room before, so this
time, 5 cheeses. Delete the nodes between 1 to 4 connections away.
Then create 10 phantom cheeses (so no cheese actually there) and
delete the nodes between 1 to 4 connection away from the phantom
cheeses. Never delete the room that any of the cheeses are in, the
phantom cheeses never exist, they are solely there to delete other
'unknowns' that are unrelated to the task. See if the mice can
extrapolate which 'hidden' areas contain the cheeses?"

Interpretations frozen here (owner shorthand made exact BEFORE the run):

- Erasure = v4/v11/v12 protocol: learned tally count reset to 0.
  Rooms remain walkable, discovery order retained; the mouse
  re-learns counts by revisiting.
- "Between 1 to 4 connections away" = BFS hop distance d with
  1 <= d <= 4 on the grid graph (minimum connections), inclusive.
  The center room itself (d=0) is never in its own ring.
- Phantom centers: 10 distinct rooms per seed drawn by seeded
  rejection sampling — rng mulberry32(seed*104729 + 31337), room =
  floor(rng()*900), rejecting any room already drawn and any room
  in the exclusion set {the 5 real cheese rooms, the learn start
  room, the shared test-start room}. Same phantom list for every
  arm/condition of that seed. Nothing is ever dropped at a phantom.
- Protection: NO cheese room is ever erased. The 5 real cheese
  rooms are protected in every condition (even inside another
  ring). The 10 phantom center rooms are likewise protected in
  conditions that use phantoms (decoy intact islands, pattern-
  matched to real cheese islands). Frozen choice, disclosed.
- All mice explored the cheese rooms during the shared 5000-move
  learn (book complete 900/900), so cheese/phantom center rooms
  hold normal learned counts; only their 1–4 neighborhoods are
  hidden (count 0).

## 1. Environment and learn (identical v9a/v11/v12)

30x30 grid, seeds 301-320 paired, edge weights uniform int 1..10
seeded mulberry32(seed*104729+77), v1 placement. Shared nav learn
5000 moves, cheese absent, one book + test-start room per seed for
all configs (identity-checked).

## 2. Conditions (branch book after learn, before drop; 5 cheeses always)

- full5: untouched book (v9a/v11/v12 anchor).
- real14: erase union of d=1..4 rings around the 5 REAL cheeses
  (protected centers removed from the union).
- phantomOnly14: erase union of d=1..4 rings around the 10 phantom
  centers only; real neighborhoods intact (decoy-cost control).
- realPhantom14: erase real14 union phantom14 unions (protected
  centers removed). The owner's exact scenario.

Test: blind, cap 5000 moves, collect the 5 real cheeses at arrival
(step 0 if standing on one). Primary metric total weighted cost to
collect all 5; completion alongside. Oracle per seed: exact
min-cost 5-cheese tour from the shared test-start room (as v9a+).

Zone diagnostics per row (zones are geographic, computed per seed;
overlap rooms belong to both): deletedRealCount /
deletedPhantomCount / deletedOverlapCount (recorded rooms actually
zeroed, by zone); stepsInRealZone / stepsInPhantomZone (test-move
arrivals in each raw zone); firstZoneEntry {type real|phantom|both|
null, step, room} (first arrival in either zone); phantomCenterVisits
and distinctPhantomCentersVisited (arrivals at phantom centers —
false-target visits, since nothing is there); firstCheeseStep /
firstCheeseCost (from gotAtStep/gotAtCost minima, null if none).
plus v9a diagnostics backtracks/distinctTestRooms/targetSwitches.

Note the geometry: a raw 1..4 diamond is up to 40 rooms interior
(4+8+12+16); 5 real + 10 phantom centers give up to ~600 raw zone
rooms before clipping/overlap/protection — a large hidden fraction,
unlike v12 near2 (<=10 rooms). Deleted counts are reported from the
ledger, not assumed.

## 3. Arms

7 arms x 4 conditions = 28 configs: nav, wfrontier, neoRL-v8control,
neoRL-log, neoRL-soft, neoRL-logsoft, neoRL-logsoftAnti (definitions
verbatim v9a/v11/v12, incl. tile rebuild from branch book).
neoRL-STYLE scope label carries (simplified fixed transforms, NOT
the paper's TD-learned GVFs).

## 4. Pre-written readings

- full5 vs real14 (paired per arm): does hiding the goal
  neighbourhood help or hurt? v12 near2 (<=10 rooms) HELPED every
  completing arm (goal-beacon effect: count-0 neighbours attract
  least-visited/frontier/field rules). real14 is the dose-up version
  (up to ~200 rooms): beacon branch predicts help persists or grows;
  barrier branch (v12 ring) predicts the larger hole flips to harm,
  since route knowledge near the goal is gone and the intact cheese
  island must be reached through a count-0 moat.
- real14 vs realPhantom14 (paired per arm) = THE DECOY TAX: phantom
  holes are unrelated unknowns by construction. If mice cannot
  discriminate, cost/steps degrade by the search wasted in phantom
  zones (stepsInPhantomZone, phantomCenterVisits large) while
  completion may hold. If mice discriminate, degradation is small
  relative to phantom zone share (~2/3 of erased rooms).
- full5 vs phantomOnly14 (paired per arm): decoy cost alone, real
  neighbourhoods intact. Any harm here is pure phantom distraction
  with no real-hole confound.
- Discrimination diagnostics (choice-independent): firstZoneEntry
  type shares (real/both vs phantom) against the erased-room shares
  as the chance baseline; stepsInRealZone vs stepsInPhantomZone per
  collected cheese; phantomCenterVisits (arriving at a phantom
  center and finding nothing = failed extrapolation tax). Pattern
  note: by the protection rule, real and phantom centers are both
  intact islands in holes, so pattern alone cannot discriminate —
  discrimination, if present, must show as earlier real-zone entry
  than zone-share chance predicts, beyond what count-0 attraction
  to the NEAREST holes explains. No post-hoc discrimination metric
  is invented after seeing data.
- Control arm expected collapsed (v8-v12 pattern); carried for
  continuity, no rescue predicted from holes alone.

## 5. Verification

Driver cheese-phantom-v13.js derived from v12 driver (erase block
generalized to real/phantom 1..4 unions; phantom centers per seed;
zone diagnostics). Two runs bit-identical (canonical hash over
rows/byConfig/paired, wallMs excluded). Identities: learn per seed;
full5 rows vs v9a field-exact (all arms, incl. gotAtStep/backtracks/
distinct); nav-full5/wfrontier-full5 vs v7; control-full5 vs v8.
deletedCount: full5 = 0; other conditions reported exactly from
ledger (real14 / phantomOnly14 / realPhantom14 ranges). Phantom
registry: phantomRooms recorded per row; checks in note: 10
distinct per seed, disjoint from real cheeses/learn start/test
start, identical across arms within a seed.
Files: this rereq, driver, ledger cheese-phantom-v13.json, note
after run. Exploratory; licenses no Stage-1/2 claim; no clustering
claim (cheese pilots do not measure clustering).
