# Cheese pilot v7 REREQ — weighted frontier planner (EXPLORATORY, pre-run draft for review)

Status: requirements draft v7.1, written 2026-12-16 BEFORE any v7 run.
v7.1 = v7.0 + framing/reporting patches P1-P4 from the sealed battery
(see cheese-v7-battery-adjudication.md); NO protocol, arm, knowledge-
model, seed, or metric change. v7.0 is the frozen reviewed artifact.
Nothing here is a result. This pilot licenses no Stage-1/Stage-2 claim.
Reviewers: judge ONLY this text. Outcomes do not exist; do not assume them.

## 1. Question and hypothesis

Pilot v6 (filed, exploratory) found: on a 900-room weighted grid after a
5000-move learn phase and a blind 5-cheese drop, a greedy least-visited
mouse (nav) paid median route cost 7111.5 vs a full-knowledge oracle
median 231.5 (~30x), and a local cheapest-edge tie-break variant was
WORSE (paired 5-15). v6's own reading: under an unknown goal location,
route minimization is exploration-bound; local cost-greed is not route
planning. v7 tests the planning version of the idea.

Hypothesis (pre-registered here): a mouse that COMMITTS to a target room
and routes to it over its learned weighted map by Dijkstra (replanned
each step) pays lower total route cost to collect all 5 cheeses than the
greedy step-by-step least-visited mouse, on identical maps and identical
learn-phase experience. Scope of the claim (battery Leg 1): no blind arm can route to cheese,
whose location is unknown until arrival. Planners here route to
EXPLORATION TARGETS (unknown rooms, else the least-visited room).
The hypothesis is therefore about committed routing to exploration
targets vs greedy local stepping - NOT goal-directed cheese routing,
which remains impossible for every arm and is a non-claim of this pilot.
Secondary: a unit-weight (step-count) planner
control separates "planning/commitment helps" from "weight-aware routing
helps".

## 2. Environment (identical to v6, paired)

- Grid 30x30 = 900 rooms, N/E/S/W adjacency. Seeds 301-320 (20 paired).
- Edge weights: undirected, integer uniform 1..10,
  mulberry32(seed*104729+77), generated room-id ascending, E edge then
  S edge. Same weighted graph for every arm within a seed.
- Start room and 5 cheese rooms: v1 placement(seed)
  (mulberry32(seed*7919+13) stream). Same for every arm within a seed.

## 3. Protocol

1. LEARN (identical for every arm): 5000 moves with the v6 nav policy
   (least-visited; ties by discovery order; choiceIndex(seed, globalStep,
   salt=1)). Cheese absent. Result per seed: one shared book (visited
   counts + discovery order), one shared end room, one shared learn cost.
   Identity assertion (checked in ledger): learnDistinctRooms, learnCost
   and testStartRoom are EQUAL across arms within each seed.
2. DROP: 5 cheeses appear at the placement rooms. If the mouse stands on
   a cheese room at the drop instant, it is collected at test step 0,
   cost 0.
3. TEST: cap 5000 moves. Mouse is blind: cheese known only on arrival.
   Books keep updating during test exactly as in v6.

## 4. Knowledge model (what planner arms may use)

- A room is KNOWN once visited (count > 0). Edge weights are known for
  every edge incident to a known room (entering a room reveals the costs
  of its outgoing corridors). Untraversed edges between two unknown
  rooms are unknown and may not be used in any path.
- Planner paths run through known rooms only, plus optionally one final
  edge into the target room (that edge is known by the rule above).
- No arm may use cheese locations, unvisited-room interior edges, or any
  information from other arms/seeds.

## 5. Arms (test phase only; learn phase is shared nav per Section 3)

- nav (baseline): v6 nav policy verbatim, salt=1, continuous global step
  counter. IDENTITY CHECK: nav rows must reproduce v6 nav rows exactly
  (same seeds, weights, placement, learn, test policy). Expected medians
  from v6: cost 7111.5, steps 1283, 20/20 finished. Any deviation voids
  the run (driver bug), it is not a result.
- frontier (unit planner control): each test step, choose a target room:
  (a) if any unknown room is reachable through known rooms, target the
  unknown room with smallest UNWEIGHTED step distance through known
  rooms (+1 for the final edge); (b) else target the least-visited known
  room (excluding current room; ties: smaller step distance, then
  discovery order, then room id). Follow the first step of a BFS
  shortest path to the target. Replan every step. Deterministic; no
  choiceIndex. Naming disclosure (battery Leg 1): when the book is
  complete (the usual case after learn, Section 7/W1), no unknown
  rooms exist and both planner arms reduce to least-visited-target
  routing variants; the names are retained for continuity with v5 and
  for the degraded-book case. Targets are restricted to rooms reachable from the
  current room through known rooms; if no unknown is reachable and no
  other known room is reachable (isolated current room), fallback: nav
  rule with salt=6 for this step.
- wfrontier (weighted planner): as frontier, but distances are Dijkstra
  COST over known edges instead of steps (path cost includes the final
  edge into an unknown target; for least-visited targets, path cost is
  the Dijkstra cost to that room). Tie-breaks: cost, then discovery
  order, then room id. Fallback salt=7. Deterministic otherwise.

Rationale for target rule: after 5000 learn moves the book usually
covers all 900 rooms (v6 nav recorded 900/900 median), so unknown-room
targeting often never fires; the live rule is then "commit to the
least-visited room and route there optimally" vs nav's greedy local
step. This is disclosed, not hidden: v7 tests route commitment under a
complete map, which is exactly the v6 reading's claim.

## 6. Metrics and comparisons (enumerated exhaustively)

Per row: seed, arm, testStartRoom, learnCost, learnDistinctRooms,
collected, allCollected, testStepsToAll, testCostToAll, gotAtStep,
gotAtCost, targetSwitches (planner arms; target changes count).
Oracle per arm-seed: exact min-cost tour from that arm's testStartRoom
(testStartRoom is identical across arms, Section 3) via Dijkstra segment
costs + 5! permutations (v6 method). costRatio = testCostToAll/oracleCost.

Comparisons (the ONLY ones interpreted):
- PRIMARY: paired cost, wfrontier vs nav (20 seeds; both-finished
  compare testCostToAll; one-finished wins; else tie).
- SECONDARY: paired cost frontier vs nav; paired cost wfrontier vs
  frontier; paired steps for the same three pairs.
Everything else (medians, ratios, target switches, per-cheese times) is
report-only description. The oracle and costRatio are scale references
only (full-knowledge bound), never evidence for or against the
hypothesis (battery Leg 1). For the three cost pairs, two-sided
sign-test p-values over decided seeds are reported descriptively
beside win/loss counts (battery Leg 4; exploratory pilot, no gate).
The reading branches below are mutually exclusive conditional
evaluations of future data, not simultaneous claims (Leg 4).

Pre-written reading:
- wfrontier wins primary paired cost (>=11 of decided seeds) AND is not
  worse than frontier: weight-aware routing helps.
- Both planners beat nav but wfrontier ≈ frontier: commitment/planning
  helps, weights add nothing.
- wfrontier loses to nav on cost: route commitment to least-visited
  targets is worse than greedy exploration even with optimal routing —
  v6's "planner" reading fails at this target rule; say so plainly.
- Steps-vs-cost divergence (planner cheaper but slower, or reverse) is
  reported as-is; cost is primary because edges have lengths.
- If planner targetSwitches are high (target changes on a large
  fraction of steps), a null result cannot be read as commitment
  failed - commitment largely never happened (battery Leg 1). Report
  switch rate beside every paired planner result.
No PASS/FAIL gate is claimed: this is an exploratory pilot. Any
threshold language in review is advisory only.

## 7. Known weaknesses (author-disclosed, reviewers please attack more)

W1. Complete-book problem: with all rooms known, "frontier" is a
    misnomer; the test becomes least-visited-target routing. A variant
    with a degraded book (v5-style deletion) would exercise true
    frontier targeting but confounds two changes at once.
W2. Knowledge model generosity: seeing all incident edge weights on
    entering a room may overstate a real mouse's senses. Alternative
    (weights known only after traversing) changes paths early in test.
W3. Determinism asymmetry: nav breaks ties with seeded pseudo-random
    choiceIndex; planners are deterministic given the book. Part of the
    policy difference under test, but a reviewer may read it as unfair.
W4. Learn phase is nav for every arm: planner arms never demonstrate
    learn-phase planning. Deliberate (isolates test-phase routing;
    guarantees identity checks), but limits the claim to test phase.
W5. Oracle tour assumes full knowledge including cheese locations; the
    ~30x v6 gap is exploration cost, not routing inefficiency. v7
    narrows only the routing part, if anything.
W6. Weights are uniform integers 1..10 on a grid; real corridor costs
    may correlate spatially. One map family, 20 seeds: rankings at this
    scale are pilot-grade, not population claims.

## 8. Implementation requirements

- Driver follows v6 script structure (mulberry32, choiceIndex, ADJ,
  placement, Dijkstra) so every shared piece is byte-comparable.
- Two full runs; canonical rows+summary hash must match (bit-identical
  rerun, house rule). Ledger records code path + this rereq version.
- Runtime target: seconds, like v6 (484/553ms). No tuning after seeing
  results: any protocol change is v7.1+ with a new frozen rereq.

## 9. What would change the author's mind

- PRIMARY paired cost clearly favors nav (author's W1 concern realized:
  commitment to least-visited targets wastes the cost savings).
- Identity checks fail (learn mismatch across arms, or nav rows differ
  from v6): run is void as a driver bug, disclosed, fixed, rerun.
- Frontier (unit) ≈ wfrontier ≫ nav: weights were never the lever;
  commitment was. That is a success for the question, not a failure.
