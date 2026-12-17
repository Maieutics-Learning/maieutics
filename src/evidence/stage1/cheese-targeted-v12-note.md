# Cheese pilot v12 — targeted erasures (near2 + ring) — RESULT (2026-12-16)

EXPLORATORY (frozen from cheese-targeted-v12-rereq.md; owner order
targeted erasures; NOT gated). Driver cheese-targeted-v12.js
(v11-derived); ledger cheese-targeted-v12.json. Two runs
bit-identical (canonical hash 857af10dfd14cad1; walls
17932/17346ms). 28 configs: 7 arms x {full5, near2, full1, ring}.
deletedCount verified: full* = 0; near2 = 9-10 per seed (union of
2-nearest per cheese; median 10); ring = 69-180 per seed (BFS
hop-distance 5..10 annulus recorded rooms; size varies with
cheese position/clipping at grid edges).

Identity checks ALL PASS: learn identical per seed; full5 rows
all arms = v9a field-exact; nav-full5/wfrontier-full5 = v7;
control-full5 = v8 neoRL-full.

## Result A — near2 (5 cheeses, 2 nearest rooms per cheese erased)

| arm | full5 finished | near2 finished | near2 median cost | near2 median steps |
|---|---|---|---|---|
| nav | 20/20 | 20/20 | 5345 | 979.5 |
| wfrontier | 20/20 | 20/20 | 3153 | 835 |
| neoRL-v8control | 0/20 | 0/20 (mean coll 0.45) | — | — |
| neoRL-log | 16/20 | 19/20 | 4951 | 2054 |
| neoRL-soft | 6/20 | 15/20 | 8817 | 3225 |
| neoRL-logsoft | 17/20 | 19/20 | 4292 | 1337 |
| neoRL-logsoftAnti | 20/20 | 20/20 | 4925.5 | 1229.5 |

Paired cost full5-vs-near2 (near2 wins = erasure helped): nav
4-16 (p=0.011818); wfrontier 5-15 (p=0.041389); log 6-13-1tie
(p=0.167; completion 16->19); soft 3-14-3ties (p=0.012726;
completion 6->15); logsoft 3-17 (p=0.002577); logsoftAnti
4-16 (p=0.011818); control 0-0-20ties (completion 0->0, mean
collected 0.15->0.45).
Within near2: logsoftAnti-near2 vs nav-near2 12-8, vs
wfrontier-near2 7-13 (planner still leads on cost, medians
3153 vs 4925.5); log-near2 vs nav-near2 11-9.

## Result B — ring (1 cheese, hop-distance 5..10 annulus erased)

| arm | full1 finished | ring finished | ring median cost | ring median steps |
|---|---|---|---|---|
| nav | 20/20 | 20/20 | 7452.5 | 1347.5 |
| wfrontier | 20/20 | 20/20 | 7449.5 | 1955.5 |
| neoRL-v8control | 0/20 | 1/20 | 1035 (sole finisher) | 307 |
| neoRL-log | 18/20 | 17/20 | 4949 | 1580 |
| neoRL-soft | 16/20 | 15/20 | 6615 | 2074 |
| neoRL-logsoft | 19/20 | 18/20 | 5662.5 | 1678.5 |
| neoRL-logsoftAnti | 20/20 | 20/20 | 5847.5 | 1371 |

Paired cost full1-vs-ring (full1 wins = ring hurt): nav 18-2
(p=0.000402); wfrontier 20-0 (p=0.000002); log 16-2-2ties
(p=0.001312); soft 12-7-1 (p=0.359); logsoft 15-5 (p=0.041389);
logsoftAnti 13-7 (p=0.263; completion retained 20/20);
control 0-1-19ties (p=1).
Within ring: logsoftAnti-ring vs nav-ring 12-8 and vs
wfrontier-ring 12-8 (p=0.503 both; median cost 5847.5 vs
7449.5); log-ring vs wfrontier-ring 10-10; soft/logsoft
intermediate. Anti-ring backtracks median 31 (vs log 752.5,
soft 1101.5, control 4429.5).

## Reading against the pre-written rules (rereq Section 4)

1. NEAR2 = attraction branch wins, everywhere it can act.
   Erasing the cheese's nearest rooms turns them into count-0
   beacons hugging each goal: nav's least-visited rule,
   wfrontier's unknown-adjacent targeting, and neoRL's V2 all
   get pulled into the goal neighborhood, and paired cost
   improves vs full5 for every arm (control excepted only
   because it completes nothing either way; even its mean
   collected triples 0.15 -> 0.45). Completions rise most where
   full5 was weakest (soft 6->15, log 16->19). A <=10-room
   goal-adjacent hole is a signpost, not damage, at this scale
   — the opposite sign from the untargeted half-wipe (v11),
   where erased rooms are everywhere and beacons cancel out.
2. RING = memory-barrier branch, as pre-written. Every arm
   pays paired cost vs full1 (wfrontier sweep 20-0), despite
   the annulus being walkable: the planner's known graph
   splits and it must spend steps re-knowing the annulus
   (median switches/steps up, cost 3252 -> 7449.5); tally/field
   mice cross a count-0 moat that attracts them inward but
   erases the route knowledge on the way (nav cost doubles).
   Only logsoftAnti keeps 20/20 completion, and it beats BOTH
   references paired within ring (12-8 vs nav-ring and vs
   wfrontier-ring) — the stochastic+anti combination remains
   the most deletion-robust field follower.
3. Control stays collapsed in all four conditions (full1 also
   0/20): single-cheese and both targeted holes do not rescue
   deterministic argmax on the saturating field; its sole
   ring finisher (cost 1035, 307 steps) is a near-start seed,
   not a mechanism change (median backtracks still 4429.5).

## Limitations

- near2 tie-break and ring annulus are frozen interpretations
  of the owner's shorthand (rereq Section 2 states them);
  other radii/nearest-counts would be new pilots.
- Erasure retains discovery order (v4 protocol); erased rooms
  are count-0, never blocked.
- neoRL-STYLE scope labels carry; 20 seeds; descriptive p only.

## Candidate next steps (NOT fired)

Near3/near5 dose response (does more goal-beacon erasure keep
helping or flip?); ring radius variants (thin ring d=5 only vs
thick 5..10; ring closer d=2..4); targeted erasure at START
room neighborhood (anti-beacon control). Owner picks.
