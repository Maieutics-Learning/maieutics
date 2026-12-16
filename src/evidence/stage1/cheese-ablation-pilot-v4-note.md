# Cheese ablation pilot v4 — learn 5000, delete half, THEN test (2026-12-16)

Exploratory reconstruction-3 from the owner's clarification: "Run through
5000 steps, then randomly delete half the book. Then test the mouse..."
— i.e. one-shot amputation AFTER a learning phase, explicitly NOT the
periodic purge ((v2/v3) and NOT static half-pages from the start. Script
frozen before running: `cheese-ablation-pilot-v4.js`; ledger
`cheese-ablation-pilot-v4.json`; rerun rows bit-identical (5f6b1156).

## Protocol
- Phase 1 (learn): mouse roams 900-room grid 5000 moves, FULL book, cheese
  absent. Both mice recorded all 900 rooms (median recordedBefore = 900).
- Deletion (half arms only): recorded rooms shuffled seeded
  (mulberry32(seed*31337+5000)); first half (450) reset to count 0. Once.
  Full-book control arms skip deletion. Position/discovery/cheese-state
  otherwise retained.
- Phase 2 (test): 5 cheeses spawn at pilot-v1 placement(seed) rooms
  (seeds 301-320); mouse continues from its phase-1 final room, blind,
  cap 5000 test steps. Steps reported are phase-2 only.

## Result
| mouse | book after learning | finished test | median test steps | mean | paired vs own full |
|---|---|---|---|---|---|
| navFull | intact (900) | 20/20 | 1283 | 1385.0 | baseline |
| navHalf | half deleted (450) | 20/20 | 3479.5 | 3248.7 | 0-20 |
| euclidFull | intact (900) | 20/20 | 1680 | 1638.3 | baseline |
| euclidHalf | half deleted (450) | 20/20 | 3227.5 | 3113.7 | 2-18 |

## Findings
1. Timing of the same deletion is everything. Half-book deleted AFTER
   5000 steps of learning: both mice still finish 20/20 — the surviving
   half-book plus re-learning during the test carries them. Half-book
   imposed FROM THE START (v2 even-pages / v3 random pages): 0-4/20.
   A learned-then-amputated book degrades gracefully; a never-complete
   book does not.
2. The cost is still large and universal: median test steps roughly
   2.7x (nav 1283->3479.5) and 1.9x (euclid 1680->3227.5); navHalf loses
   all 20 paired seeds to navFull. Half the map's counts gone = the mouse
   must re-sweep the forgotten random half before it can trust its map.
3. Euclid's fresh-book advantage (878 vs 1214.5 in pilot v1) does not
   appear here at full book (1680 vs nav 1283): phase-2 start position is
   wherever phase-1 roaming ended (policy-dependent), and with a complete
   even book the frontier tie-break has little left to decide. Pilot
   scope note, not a gated euclid verdict either way.

Scope: reconstruction from the owner's clarified sequence; exact lost
protocol (test start point, spawn timing) chosen as above and filed.
No gated claim.
