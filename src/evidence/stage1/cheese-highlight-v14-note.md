# Cheese pilot v14 — told-highlighted cheeses on realPhantom14 — RESULT (2026-12-17)

EXPLORATORY (frozen from cheese-highlight-v14-rereq.md; owner order
"same as before (ring + decoys), except tell the mice exactly
which room each cheese is in. Highlight the room, not how to get
there"; NOT gated). Driver cheese-highlight-v14.js (v13-derived);
ledger cheese-highlight-v14.json (saved verbatim before
extraction). 14 configs: 7 arms x {realPhantom14 untold (v13
anchor), realPhantom14-told}. Two runs bit-identical (canonical
FNV-pair hash b349d6caec0671a4; walls 12469/12882ms).

Identity checks ALL PASS: learn identical per seed; untold
realPhantom14 rows = v13 field-exact (incl. zone diagnostics,
firstZoneEntry, gotAtStep).

## Result — told vs untold on identical erased books

| arm | untold finished | told finished | told median cost | told median steps | cost ratio vs oracle |
|---|---|---|---|---|---|
| nav | 19/20 | 20/20 | 329 | 65.5 | 1.496 |
| wfrontier | 19/20 | 20/20 | 399 | 91 | 1.7415 |
| neoRL-v8control | 0/20 | 19/20 | 2465 | 592 | 11.223 |
| neoRL-log | 13/20 | 20/20 | 2834.5 | 687.5 | 11.776 |
| neoRL-soft | 13/20 | 20/20 | 2784.5 | 632 | 11.228 |
| neoRL-logsoft | 16/20 | 20/20 | 3035.5 | 702 | 14.004 |
| neoRL-logsoftAnti | 17/20 | 20/20 | 2328.5 | 508.5 | 10.186 |

Paired cost untold-vs-told (told wins): nav 20-0 (p=0.000002);
wfrontier 20-0 (p=0.000002); control 19-0-1tie (p=0.000004);
log 20-0; soft 20-0; logsoft 20-0; logsoftAnti 20-0 (all
p=0.000002). Phantom diagnostics under told collapse: median
phantomCenterVisits 0 for nav/wfrontier/control/log (0-1.5 for
the stochastic arms), distinct phantom centres visited 0-1
(vs 9 untold); backtracks collapse (nav 369.5->0; control
3748->122; anti 62->12). The sole told failure anywhere is
control seed 312 (0 collected).

Within told: every neoRL arm loses paired cost 0-20 vs both
nav-told and wfrontier-told. nav-told vs wfrontier-told
(descriptive, from saved ledger; not a frozen pair): nav wins
cost 18-2 and steps 20-0 — the weight-blind hop-greedy beats
the weighted planner when both are told, at 1.496x oracle
median cost vs the planner's 1.7415x. Told anti beats told
logsoft paired 20-0 and told log 17-3.

## Answering "would that be too easy?"

For two of seven arms, yes — and for the other five, no. The
split is exactly the mechanisms:

1. nav-told / wfrontier-told: search is abolished. Both 20/20
   at ~1.5-1.7x oracle cost, zero phantom-centre visits. Not
   literally free — nav-told still ignores edge weights
   (1.496x oracle) and wfrontier-told cannot route through its
   known graph to a cheese island whose 1-4 ring is count-0
   (it must enter frontier ring rooms, then bridge), and its
   target order is greedy-nearest, not the optimal tour. But
   the decoys stop mattering entirely: stepsInPhantomZone
   drops from ~2000 to 15.5-24 (en-route crossings only).
2. neoRL-told (all variants): the 0.1/hop highlight slope
   rescues completion everywhere (control 0/20 -> 19/20 is
   the headline) but efficiency stays ~10-14x oracle cost,
   500-700 median steps, hundreds of distinct rooms visited.
   The field still wanders; the slope only biases it. First
   zone entered remains phantom-majority (geography: routes
   cross phantom zones en route) yet phantom CENTRES are
   avoided (0-1 distinct visited) — the highlight is used for
   targeting, just noisily.
3. The mechanics lesson the owner asked about: telling is
   not one thing. The same highlighted room set H is
   (a) a coordinate to step toward (nav: trivialises),
   (b) a target for graph search (planner: trivialises,
   modulo known-graph disconnection at the ring), and
   (c) a slope added to a noisy field (neoRL: helps a lot,
   trivialises nothing). "Highlight the room" only becomes
   behaviour through each mouse's native decision rule.

## Limitations

- Told mechanisms are frozen translations (rereq Section 0),
  especially the neoRL 0.1/hop coefficient; other coefficients
  or lexicographic field overrides would be new pilots.
- Told injects cheese identity at test time; learning still
  had no cheese and no marker (v13 discussion). This pilot
  does not test learning-to-use-highlights.
- Grid adjacency + planner edge weights remain
  simulator-known scaffold as in v6-v13; told adds room IDs
  only. neoRL-STYLE scope labels carry; 20 seeds;
  descriptive p only.

## Candidate next steps (NOT fired)

Highlight dose: tell only SOME cheeses (1 of 5); highlight with
wrong/decoy rooms included (H = real + phantom centres: told
the islands, not which are real); picture-taking variant
(per-room feature on arrival). Owner picks.
