# Cheese weighted pilot v6 — weighted edges + wander-then-drop (2026-12-16)

Exploratory reconstruction from the owner's description: "dropping a
cheese in after wandering, 900 rooms, 5000 steps, weights on the edges so
they have different lengths (costs room to room), then putting 5 cheeses
down, and see how each mouse minimizes the route to the cheeses."
NOT a gated verdict; licenses no Stage-1/2 claim. Script frozen before
running: `cheese-weighted-pilot-v6.js`; ledger
`cheese-weighted-pilot-v6.json`; two runs bit-identical (canonical
rows+summary hash f16d4e31; walls 484/553ms).

Reconciliation with filed pilots: v1 = 900 rooms / 5000 cap / 5 cheeses
blind race (unit grid, cheese present from start); v4/v5 = learn 5000
wandering then drop cheeses (unit grid). WEIGHTED EDGES appear in none of
them — the new element here. Owner did not specify weight distribution,
learn-phase length in moves vs cost, or whether mice can feel edge costs;
assumptions frozen in the script header: uniform integer weights 1..10 per
undirected edge (seeded per seed, same map all arms); learn = 5000 moves
with cheese absent; all 5 cheeses dropped at once at v1 placement rooms;
test = continue blind from phase-1 final room, cap 5000 moves. Primary
metric = total weighted cost to collect all 5; steps secondary; oracle =
exact min-cost tour from each arm-seed test start (Dijkstra, 5!).

Arms: nav (least-visited, ignores weights), navCost (least-visited, then
cheapest adjacent edge, then discovery order), nb, rand.

## Result (test phase; all cheeses dropped after 5000-move learn)
| mouse | finished | median cost (finishers) | median steps | cost x oracle | mean collected |
|---|---|---|---|---|---|
| nav | 20/20 | 7111.5 | 1283 | 30.5x | 5.00 |
| navCost | 20/20 | 8540 | 1549 | 39.3x | 5.00 |
| nb | 15/20 | 17538 | 3248 | 75.6x | 4.75 |
| rand | 6/20 | 19912 | 3676.5 | 93.8x | 3.90 |

Paired on cost (and identically on steps): nav vs nb 20-0, nav vs rand
20-0, navCost vs nb 19-1, navCost vs rand 20-0, nav vs navCost 5-15,
nb vs rand 14-3-3. Median oracle cost ~231.5 (nav test starts). Learn
phase sanity: median learn cost ~27.5k for every arm (5000 moves x mean
weight 5.5); nav/navCost recorded all 900 rooms, nb 865, rand 764.

Identity check: nav ignores weights, so its test steps must reproduce v4
navFull exactly — median 1283 and mean 1385.0 match v4 to the digit.

## Findings
1. Weighted terrain does not change the top ranking: exploring with a
   map (nav) still beats wandering rules 20-0 paired on route COST.
2. Local cost-greed HURTS: navCost loses to plain nav 5-15 paired and
   costs ~20% more at median. Preferring the cheapest adjacent edge among
   equally-unvisited rooms channels the mouse into cheap corridors and
   slows frontier expansion. When the goal location is UNKNOWN, "minimize
   route cost" is not achievable by greedy cheap steps — it needs
   planning over the learned weighted map (e.g. Dijkstra to the nearest
   unknown room = weighted frontier; v5's chain idea in weighted form).
   That planner arm is the natural v7 if the owner wants it.
3. Everyone remains exploration-bound: finishers pay ~30-94x the oracle
   tour cost because no mouse knows where the cheese is. The oracle is a
   full-knowledge reference, not a mouse strategy.

Scope: unit assumptions above (weight range 1..10 uniform is a choice,
not owner-specified); grid only; exploratory pilot, unpushed.
