# Cheese frontier pilot v5 — frontier-facing mice (2026-12-16)

Exploratory reconstruction from the owner's logic: "If there doesn't seem
to be a direct known path to the cheese, the path MUST be found in the
unknown regions. If the memory of the cheese room was deleted, the cheese
MUST be in one of the unknown regions." Script:
`cheese-frontier-pilot-v5.js`; ledger `cheese-frontier-pilot-v5.json`;
rerun rows bit-identical (f0dc5108). Nav/euclidLocal arms reproduce v4
medians exactly (identity preserved across the fix below).

## Bug found by first run, fixed, disclosed
First v5 run: frontier mice at full book collected ~1 cheese then stalled
~4991 steps (0/20) — collected cheese flags were never cleared, so the
mouse oscillated back to the cheese it had just eaten. One-line fix
(delete flag on collect), rerun. All numbers below are the fixed run;
nav/euclidLocal rows unchanged by the fix (they do not read flags).

## Protocol
Phase 1: 5000 moves, cheese present but OBSERVED only (flags recorded,
collection deferred) — this is what gives the mouse a cheese memory that
deletion can wipe. Deletion conditions on a snapshot (seeds 301-320):
full | halfRandom (one-shot half counts+their flags, as v4) |
cheeseWiped (only the 5 cheese rooms' counts+flags deleted).
Phase 2: collect blind, cap 5000, from phase-1 final room.
Frontier rules (test phase; learn phase uses frontier-seeking too):
remembered cheese reachable by BFS over KNOWN rooms (count>0) -> follow
that path (chain: BFS parent chain; euclid: BFS-distance gradient);
else target UNKNOWN rooms (count==0 — deleted rooms are unknown by
construction): euclid = nearest unknown by Euclidean distance, greedy
step; chain = shortest known-room chain to an unknown room, all-room BFS
fallback if the known region is fragmented; no unknowns -> least-visited.

## Result (median test steps, finishers; all 20/20 after fix)
| mouse | full (flags 5) | halfRandom (flags ~2) | cheeseWiped (flags 0) |
|---|---|---|---|
| nav | 1283 | 3479.5 | 1108.5 |
| euclidLocal (v4 tie-break) | 1680 | 3227.5 | 159 |
| euclidFrontier | 62.5 | 477.5 | 62.5 |
| chainFrontier | 61 | 494 | 61 |

Paired vs navHalf: both frontier mice 20-0 in every condition.

## Findings
1. The owner's syllogism works literally. cheeseWiped: unknown set = the
   5 cheese rooms exactly, so frontier targeting walks straight cheese to
   cheese — median 61-62.5 steps, oracle-tour scale (pilot-v1 oracle
   median 67.5 from a different start room; not a seed-paired claim).
2. halfRandom (the v4 damage): frontier mice 477.5/494 median vs navHalf
   3479.5 and euclidLocalHalf 3227.5 — a ~7x rescue, 20/20 paired.
   Known-path-to-remembered-cheese existed at test start in only 3-5/20
   seeds after random half deletion (known region fragmented), so most
   of the rescue comes from the unknown-region branch — exactly the
   "cheese MUST be in the unknown regions" case.
3. At full book, frontier mice (~62) crush nav (1283) because remembered
   cheese + known-BFS paths turns collection into sequential shortest
   paths. This arm uses cheese memory from learning; nav/euclidLocal
   baselines ignore flags by design (v4 protocol) — not an apples-to-
   apples mouse-vs-mouse claim, it is "memory + frontier logic" vs
   "blind least-visited". Filed as such.
4. Euclid vs chain frontier: statistically indistinguishable here
   (477.5 vs 494 half; 62.5 vs 61 full/wiped). At 30x30 open grid with
   half the rooms unknown, nearest-unknown-by-Euclidean and shortest
   known-chain-to-unknown pick near-identical targets. Differentiation
   would need walls/fragmentation where straight-line and path distance
   diverge — untested, parked.

Scope: exploratory reconstruction; phase-1 cheese-observation protocol is
our reconstruction of the owner's logic (v4 had cheese absent in phase 1).
No gated claim.
