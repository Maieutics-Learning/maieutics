# Cheese pilot v13 — phantom cheeses (real 1–4 rings vs decoy rings) — RESULT (2026-12-17)

EXPLORATORY (frozen from cheese-phantom-v13-rereq.md; owner order;
NOT gated). Driver cheese-phantom-v13.js (v12-derived); ledger
cheese-phantom-v13.json (saved verbatim before extraction).
28 configs: 7 arms x {full5, real14, realPhantom14, phantomOnly14}.
Two runs bit-identical (canonical hash a2f1239ee7ba3094 over
rows/byConfig/paired, wallMs excluded; FNV-pair; walls
32157/31947ms). Phantom registry verified: 10 distinct phantom
rooms per seed, identical across arms within a seed, disjoint from
the 5 real cheese rooms, the learn start and the shared test-start
room. deletedCount ranges per seed: full5 = 0; real14 = 128-190
rooms (median 168.5); phantomOnly14 = 255-346 (median 312);
realPhantom14 = 360-464 (median 406.5). ACROSS seeds (nav row):
real-zone rooms 3261, phantom-zone 6109, overlap 1149 of 8221
erased — phantom zones are ~2x the real zones, as constructed
(10 centers vs 5). Note: in real14, deletedPhantomCount 30-113 is
the raw-geography overlap of real-erased rooms with phantom zones
(no phantoms exist in that condition); in realPhantom14 the real
count drops by a few rooms (126-187) because phantom centers are
protected even inside real rings.

Identity checks ALL PASS: learn identical per seed; full5 rows all
arms = v9a field-exact; nav-full5/wfrontier-full5 = v7;
control-full5 = v8 neoRL-full.

## Answer to the owner's question

**No — the mice do not extrapolate which hidden areas contain the
cheeses.** Phantom islands are pattern-identical to real cheese
islands (intact center in a count-0 1-4 neighbourhood), twice as
numerous, and the mice pay for every one of them (analysis below).

## Result A — real rings alone (full5 vs real14)

| arm | full5 finished | real14 finished | real14 median cost | real14 median steps |
|---|---|---|---|---|
| nav | 20/20 | 20/20 | 14846.5 | 2668 |
| wfrontier | 20/20 | 20/20 | 6246 | 1632.5 |
| neoRL-v8control | 0/20 | 0/20 (mean coll 1.00) | — | — |
| neoRL-log | 16/20 | 17/20 | 7060 | 2396 |
| neoRL-soft | 6/20 | 14/20 | 7303.5 | 2212.5 |
| neoRL-logsoft | 17/20 | 19/20 | 8701 | 2447 |
| neoRL-logsoftAnti | 20/20 | 20/20 | 7236.5 | 1687 |

Paired cost full5-vs-real14 (full5 wins = ring hurt): nav 19-1
(p=0.00004); wfrontier 12-8 (p=0.503); log 13-5-2ties (p=0.096);
soft 2-13-5ties (p=0.007385; ring HELPED soft, completions 6->14);
logsoft 9-11 (p=0.824); logsoftAnti 9-11 (p=0.824; completion kept
20/20); control 0-0-20ties (mean collected 0.15->1.00, distinct
test rooms 28.5->71 — holes perturb the trap, no completion).

So at 1-4 dose the v12 near2 beacon effect does NOT simply scale:
nav flips to barrier-harmed (cost doubles, 7111.5->14846.5 median),
the planner is roughly neutral-negative, stochastic field arms are
mixed (soft strongly helped; anti/logsoft slightly helped on
median cost). Bigger goal-adjacent holes are signposts for some
rules and moats for others.

## Result B — the decoy tax (real14 vs realPhantom14; full5 vs phantomOnly14)

Paired cost, real14 vs realPhantom14 (real14 wins = phantoms hurt):
nav 19-1 (p=0.00004); wfrontier 18-2 (p=0.000402); log 16-1-3ties
(p=0.000275); soft 14-5-1 (p=0.064); logsoft 18-2 (p=0.000402);
logsoftAnti 15-5 (p=0.041389); control 0 completions both (mean
coll 1.00->1.45).

Completions full5 -> real14 -> phantomOnly14 -> realPhantom14:
nav 20/20 -> 20/20 -> 20/20 -> 19/20 (median cost 7111.5 ->
14846.5 -> 17538 -> 20223); wfrontier 20/20 -> 20/20 -> 20/20 ->
19/20 (5328 -> 6246 -> 13014 -> 12391); log 16/20 -> 17/20 ->
12/20 -> 13/20 (6357 -> 7060 -> 12103.5 -> 12279); soft 6/20 ->
14/20 -> 5/20 -> 13/20 (10288.5 -> 7303.5 -> 11892 -> 12522);
logsoft 17/20 -> 19/20 -> 11/20 -> 16/20 (9181 -> 8701 -> 13059 ->
13333); logsoftAnti 20/20 -> 20/20 -> 20/20 -> 17/20 (7375 ->
7236.5 -> 11686.5 -> 9421); control 0/20 everywhere.

Phantom-only harm (full5 vs phantomOnly14 paired): nav 20-0
(p=0.000002); wfrontier 20-0 (p=0.000002); log 16-1-3ties
(p=0.000275); logsoft 13-4-3ties (p=0.049); logsoftAnti 15-5
(p=0.041; completion kept, cost 7375->11686.5 median); soft 6-4-10
ties (p=0.754; completions 6->5).
RealPhantom14 vs phantomOnly14 paired: nav 14-6 phantomOnly wins;
wfrontier 10-10; log 8-7-5; soft 4-9-7 (realPhantom better);
logsoft 5-11-4 (realPhantom better); logsoftAnti 7-13 (realPhantom
better on cost where both complete, but completions 20->17).

Within realPhantom14: logsoftAnti beats nav paired 17-2-1
(p=0.000729; medians 9421 vs 20223) and wfrontier 12-8 (p=0.503;
12391); logsoft beats nav 16-3-1 (p=0.004425); log 12-7-1 vs nav.

## Result C — discrimination diagnostics (the extrapolation test)

1. First zone entered: phantom-first in most seeds for EVERY arm
   and condition, including untouched full5 where zones are pure
   geography (nav-full5 real/both/phantom 3/1/16; wfrontier-full5
   7/1/12; anti-full5 5/0/15). Erasing the rings barely moves it
   (nav-realPhantom14 3/1/16; anti-realPhantom14 4/0/16). Phantom
   zones cover ~2x the rooms of real zones (10 centers vs 5) and
   are spread everywhere, so first entry is phantom-majority by
   geometry alone; no arm shows a real-first shift when rings are
   actually erased vs the full5 geographic baseline.
2. Phantom centers are visited exhaustively and find nothing:
   median distinct phantom centers visited 9-10 of 10 in nearly
   every config (even full5/phantomOnly with intact books:
   anti-phantomOnly14 median 10/10, visits 26.5; wfrontier-
   phantomOnly14 visits median 52.5 to phantom centers). The mice
   cannot tell an empty island from a cheese island until arrival.
3. Steps spent: median stepsInPhantomZone runs ~2x stepsInRealZone
   in erased conditions (e.g. nav-realPhantom14 2158.5 vs 1174.5;
   anti-realPhantom14 1248 vs 758), roughly the constructed zone
   share — search is allocated by hole size/proximity, not by
   cheese presence.
4. First cheese pays the tax too: median firstCheeseStep inflates
   in realPhantom14 vs real14 for the tally/field arms (nav
   577->1669; log 394.5->797.5; soft 273.5->754; logsoft
   176.5->448.5; anti 207.5->299.5), while wfrontier's first-cheese
   step stays early (61->121.5; its planner targets nearest
   unknown-adjacent room, which is often a real island too — but
   its total cost still degrades 18-2 paired as phantom islands
   multiply).

## Reading against the pre-written rules (rereq Section 4)

- DECOY TAX branch confirmed, universally: adding phantom rings
  hurts every completing arm paired (17-19 wins for the no-phantom
  twin per arm), and phantom-only erasure (real neighbourhoods
  intact) already hurts nav/wfrontier 20-0. Unrelated unknowns are
  not free camouflage for the mice; they are a real search cost.
- DISCRIMINATION branch fails: no real-first-entry shift vs the
  geographic baseline, ~all phantom centers visited, step
  allocation tracks zone share. By the frozen protection rule the
  two island types are pattern-identical, and empirically the mice
  behave exactly as if they were.
- real14 alone splits the arms (barrier for nav, help for soft,
  neutral-plus for anti/logsoft/wfrontier) — the 1-4 dose is past
  the near2 beacon regime for count rules but still useful
  signposting for stochastic field followers. Partial offset:
  realPhantom14 beats phantomOnly14 on cost for soft/logsoft/anti
  paired — real beacons do pull search toward true goals, they
  just cannot out-pull 10 decoys.
- Control: erasures raise mean collected (0.15 -> 1.45 in
  realPhantom14) and distinct rooms (28.5 -> 421.5) but completion
  stays 0/20 in all conditions; no rescue.

## Limitations

- Phantom-center protection (all 15 centers) and the seeded
  rejection stream are frozen interpretations (rereq Section 0);
  unprotected phantom centers would make decoy islands rarer but
  also pattern-different — a different pilot.
- Zone-share chance baseline for first entry is geographic
  proximity, not uniform rooms (test-start location matters);
  the full5 first-entry counts are the in-pilot geographic control.
- Erasure retains discovery order (v4 protocol); erased rooms are
  count-0, never blocked. neoRL-STYLE scope labels carry; 20 seeds;
  descriptive p only.

## Candidate next steps (NOT fired)

Phantom count dose (5 phantoms vs 10 vs 20); unprotected phantom
centers; real rings without phantom protection overlap test;
1-2-only rings with phantoms (beacon dose under decoys). Owner picks.
