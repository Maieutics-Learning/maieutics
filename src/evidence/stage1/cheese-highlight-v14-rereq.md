# Cheese pilot v14 REREQ — told-highlighted cheeses on realPhantom14 (EXPLORATORY, frozen pre-run 2026-12-17)

Owner order: same as v13 (delete the ring + decoys), except this
time tell the mice exactly which room each cheese is in — highlight
the room, not how to get there. Owner question: would that be too
easy? This pilot also probes how cheese/rooms/mouse actually work
in the simulation (what each arm can DO with a highlighted room).

Frozen translations of "highlight" (the shorthand made exact BEFORE
the run; each arm receives the same information — the set H of the
5 real cheese room IDs, minus collected ones — expressed through
its native decision mechanism; no route, path, or edge weights are
given beyond what each arm already had in v13):

- Common scaffold unchanged: grid adjacency and (for the planner)
  true edge weights on known edges were already simulator-known in
  v6-v13. Told adds ONLY cheese room identity. H updates on
  collection (collected rooms leave H).
- nav-told: among neighbours, minimise BFS hop distance to the
  nearest room in H (unweighted grid distance — direction only),
  then the original rule (min count, disc tiebreak, seeded choice).
- wfrontier-told: if any H room is reachable in the known graph
  (Dijkstra dist finite), route directly to the nearest such room
  by weighted dist (first step toward it). Otherwise (cheese
  islands are isolated: centre known, d=1..4 ring count-0, so no
  known path exists) pick the reachable unknown-adjacent frontier
  room minimising (hop distance to nearest H room, then weighted
  candCost) lexicographically, and step toward its known
  predecessor as v13. As ring rooms are entered they become known
  and the known component bridges to the island.
- neoRL-told (all 5 variants): add a finite highlight slope to the
  existing field score: score -= 0.1 * hopDist(neighbour, H).
  Argmax/softmax/anti-pacing otherwise verbatim. 0.1/hop is a
  frozen translation into field units (toward-vs-away neighbour
  differs by 0.2), NOT owner-specified; coefficient sensitivity is
  a stated limitation.

## 1. Environment and learn (identical v9a-v13)

30x30 grid, seeds 301-320 paired, edge weights uniform int 1..10
seeded mulberry32(seed*104729+77), v1 placement. Shared nav learn
5000 moves, cheese absent (book complete 900/900), one book +
test-start room per seed for all configs (identity-checked).
Cheese rooms were explored during learn with no cheese present and
no marker — as established in v13 discussion, told knowledge is
injected at test time only, via H above.

## 2. Conditions (branch book after learn, before drop; 5 cheeses always)

- realPhantom14: v13 verbatim (erase d=1..4 rings around 5 real
  cheeses + 10 phantom centres; all 15 centres protected).
  Untold anchor.
- realPhantom14Told: identical erasures (same phantom lists per
  seed); policies additionally given H via the native mechanisms
  above.

Test: blind apart from H, cap 5000 moves, collect at arrival.
Primary metric total weighted cost to collect all 5; completion
alongside. Oracle per seed: exact min-cost 5-cheese tour (scale
reference). Diagnostics as v13: zone steps, phantom-centre visits,
firstZoneEntry, firstCheeseStep/Cost, backtracks, distinct rooms.

## 3. Arms

7 arms x 2 conditions = 14 configs: nav, wfrontier, neoRL-v8control,
neoRL-log, neoRL-soft, neoRL-logsoft, neoRL-logsoftAnti.
neoRL-STYLE scope label carries.

## 4. Pre-written readings (incl. the "too easy?" question)

- wfrontier-told: if near-oracle cost is reached, highlighting +
  existing weight map trivialises this map — told is "too easy"
  FOR THE PLANNER, modulo the disconnected-island crossing (it
  must spend frontier steps entering the ring before any known
  route to the centre exists). If it still pays large phantom/
  ring costs, the known-graph restriction is the binding limit.
- nav-told: hop-greedy should reach the nearest highlighted cheese
  in exactly its BFS hop distance (no walls exist), so STEPS are
  near a greedy-tour lower bound by construction; COST may still
  be poor because the hop rule ignores edge weights (secondary
  key is visit count, not weight). Steps-vs-cost divergence here
  measures weight-blindness, not search difficulty.
- neoRL-told: open. A 0.1/hop slope may (a) rescue the control
  trap by giving a persistent gradient, (b) be drowned by tile
  field / unknown-fraction terms, or (c) help argmax arms but
  barely move softmax arms. Any of these is a result about how
  field followers integrate a highlighted target.
- Phantom diagnostics under told: stepsInPhantomZone and
  phantomCenterVisits should collapse toward en-route crossings
  only if H is actually used; if they stay at v13 levels, the arm
  is not using the highlight (mechanism cannot express it).
- Untold anchor must reproduce v13 realPhantom14 rows field-exact;
  told-vs-untold paired cost per arm is the headline comparison.

## 5. Verification

Driver cheese-highlight-v14.js derived from v13 driver (told
mechanisms above; untold paths untouched). Two runs bit-identical
(canonical FNV-pair hash, wallMs excluded). Identities: learn per
seed; realPhantom14 untold rows vs v13 field-exact (incl. zone
diagnostics); nav/wfrontier-full5-style anchors N/A this pilot
(no full5 configs) — v13 anchor substitutes.
Files: this rereq, driver, ledger cheese-highlight-v14.json,
note after run. Exploratory; licenses no Stage-1/2 claim.
