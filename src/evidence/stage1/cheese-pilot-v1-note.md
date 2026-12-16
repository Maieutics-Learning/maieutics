# Cheese pilot v1 — exploratory (2026-12-16, owner-ordered, NOT a gated verdict)

Question (owner): 900 rooms, 5000 steps, 5 cheeses — which mouse takes the
shortest path to collect all cheeses?

Setup (frozen in `cheese-pilot-v1.js` before running): 30x30 grid (900 rooms,
N/E/S/W adjacency), cap 5000 moves, seeds 301-320 paired (same start + cheese
placement per seed across arms; mice do NOT know cheese locations). Arms are
the Stage-1 mice: nav = greedy least-visited with visited-count map +
discovery-order ties; nb = non-backtracking random; rand = uniform random.
Reference: oracle = exact shortest tour (BFS distances, 5! permutations,
full knowledge). Ledger `cheese-pilot-v1.json`; rerun rows bit-identical
(hash ae3d0468 both runs); wall 17 ms.

## Result
| mouse | completed (<=5000) | median steps to all 5 | mean | median x oracle | paired |
|---|---|---|---|---|---|
| nav (map) | 20/20 | 1214.5 | 1267.6 | 21.0x | vs nb 17-3, vs rand 20-0 |
| nb (non-backtracking) | 17/20 | 2907 | 2940.2 | 43.4x | vs rand 14-5-1 |
| rand (coin flips) | 12/20 | 3627* | 3639.0* | 67.6x | - |
| oracle (knows all) | 20/20 by construction | 67.5 | - | 1x | range 42-74 |

*rand/nb medians over completers only; 8 rand and 3 nb runs hit the 5000 cap
incomplete (mean collected rand 4.45/5, nb 4.85/5).

Answer: the map mouse (nav) is fastest by a wide paired margin (~2.4x nb,
~3x rand median), and the only mouse that always finishes. But every mouse
is exploration-bound: nav's median is still 21x the oracle shortest tour
(67.5 steps) because no mouse knows where the cheese is. "Shortest path to
collect all cheeses" with full knowledge is the oracle tour, not any mouse.

Scope: open grid, no walls/obstacles, no sensing radius, cheese known only
on arrival. Pilot only — licenses no Stage-1/2 claim. Script + ledger filed
here so the run survives (the lost-sessions cheese work was never filed).
