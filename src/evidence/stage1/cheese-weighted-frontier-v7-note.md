# Cheese weighted frontier pilot v7 — RESULT (2026-12-16, fiery)

EXPLORATORY (frozen from cheese-weighted-frontier-v7-rereq-v7.1.md,
battery-adjudicated, owner fire order 2026-12-16; NOT gated, licenses
no Stage-1/2 claim). Driver: cheese-weighted-frontier-v7.js; ledger:
cheese-weighted-frontier-v7.json. Two runs bit-identical (canonical
hash e2b3a6c7; walls 4756/4746ms). Battery legs at fire time: round-2
generateText PASS filed; Gemini owed (quota), Groq transport-missing
(auth-403) — disclosed in ledger batteryNote.

Identity checks (rereq Section 5): learnIdentityAcrossArms = true
(identical learnCost/learnDistinct/testStartRoom per seed);
navVsV6.allMatch = true (nav arm reproduces every v6 nav row field-
exact: testStartRoom, learnCost, learnDistinctRooms, collected,
testStepsToAll, testCostToAll, oracleCost). Run is valid as frozen.

## Result (test phase, 20/20 finished for every arm)
| mouse | median cost | mean cost | median steps | median x oracle | median target switches |
|---|---|---|---|---|---|
| nav | 7111.5 | 7623.6 | 1283 | 30.5x | n/a |
| frontier (unit planner) | 6793 | 7126.9 | 1249 | 29.6x | 842 |
| wfrontier (Dijkstra planner) | 5328 | 5241 | 1376 | 23.6x | 752 |

Paired COST (primary): wfrontier vs nav 17-3 (descriptive sign
p=0.002577); frontier vs nav 10-10 (p=1); wfrontier vs frontier 16-4
(p=0.011818). Paired STEPS: wfrontier vs nav 10-10; frontier vs nav
11-9; wfrontier vs frontier 9-11 (frontier fewer steps).

## Reading (pre-written rules, rereq Section 6)
- PRIMARY branch met: wfrontier wins paired cost vs nav AND beats the
  unit planner on cost -> weight-aware routing helps.
- Commitment alone buys nothing paired: frontier vs nav is 10-10 on
  cost (median slightly lower, paired even). The two levers separate:
  routing-to-target (either planner) does not beat greedy nav on cost;
  routing by WEIGHTED cost does.
- COST/STEPS DIVERGENCE: wfrontier is cheapest but not fastest in
  steps (10-10 vs nav; median steps 1376 vs 1283). Cheap corridors can
  be step-longer. Cost was pre-registered primary (edges have lengths).
- SWITCH CAVEAT (rereq P4): median target switches 752-842 over
  ~1250-1380 test steps - targets change on over half of steps, so the
  mechanism is repeated global re-routing toward the current
  least-visited region, not long literal commitment. Read the win as
  "global weighted routing each step", not "commitment".
- Scope unchanged: complete book 900/900 for all arms (frontier naming
  caveat, W1), test-phase planners only (W4), exploratory pilot.

Next candidates (owner order needed): degraded-book variant exercising
true frontier targeting (W1 sequel); traversed-edges-only knowledge
model (W2 variant). Neither licensed by this run.
