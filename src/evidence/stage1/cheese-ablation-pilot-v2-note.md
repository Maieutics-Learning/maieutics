# Cheese ablation pilot v2 — exploratory reconstruction (2026-12-16)

Owner fragments from the lost session: "ablative memory in case compression
or not enough space — delete half the book for both?" + "reread the neoRL
paper, euclidean weights". Neither the ablation test nor an euclidean design
is in filed evidence (checked src/ + scratch/); this pilot is a reconstruction
from those fragments, NOT a recovery. Script frozen before running:
`cheese-ablation-pilot-v2.js`; ledger `cheese-ablation-pilot-v2.json`; rerun
rows bit-identical (hash 2e768158); nav baseline reproduces pilot-v1 nav
steps exactly (1214.5 median) — identity check passed.

## Paper check (scratch/neorl-full.html, Leikanger neoRL)
- No "ablation", "compression", or "forgetting" anywhere in the paper.
- "Euclidean weights" as a phrase does not occur. Closest filed concepts:
  (1) NRES = neural representation of Euclidean space:_populations map
  Euclidean vectors; simple form = one-hot tile map (chessboard, Sec 2.1);
  (2) OVF harvesting: behavior as a *weighted sum over OVFs according to
  priorities*; a reward-associated tile's OVF is "weighted accordingly"
  (Sec 2.2). So in neoRL, weights attach to value functions over Euclidean
  tiles, not to neighbor choice directly.

## Pilot design (same cheese task as v1: 900 rooms, 5000 cap, seeds 301-320)
Book = visited-count map. Both book-mice get a half-book variant:
- navHalf / euclidHalf: STATIC half book — counts stored only for even room
  ids (450/900 pages); odd rooms permanently read count 0 (space limit).
- navPurge: COMPRESSION over time — every 250 steps, seeded-shuffled half of
  recorded rooms reset to 0.
- euclid (full book): least-visited ties broken by smallest Euclidean
  distance to the nearest count-0 room (book view), then discovery order.

## Result
| mouse | finished | median steps (finishers) | mean collected | vs nav-full paired |
|---|---|---|---|---|
| euclid (full book) | 20/20 | 878 | 5.00 | 19-1 WIN |
| nav (full book) | 20/20 | 1214.5 | 5.00 | baseline |
| navPurge (half deleted q250) | 20/20 | 1708 | 5.00 | 5-15 |
| euclidHalf (static half book) | 4/20 | 1902.5 | 3.20 | 2-18 |
| navHalf (static half book) | 3/20 | 1305 | 2.85 | 0-20 |

Findings:
1. STATIC half-book is catastrophic for BOTH mice: permanently blind rooms
   read count 0 forever, so the least-visited rule ping-pongs into blind
   spots and most runs never finish (mean collected ~3/5). Deleting half
   the book's PAGES breaks the book; the mouse does not degrade gracefully.
2. PERIODIC half-deletion (purge) is survivable: nav still finishes 20/20,
   ~40% slower at the median (1708 vs 1214.5), because counts re-accumulate
   between purges. Compression-by-forgetting >> compression-by-amputation.
3. Euclidean frontier tie-break is a real improvement at full book:
   878 vs 1214.5 median, paired 19-1 vs nav. It does NOT rescue a static
   half book (euclidHalf 4/20) — weighting cannot fix missing memory.

Scope: exploratory reconstruction only; open grid, blind mice, even-id
half-book is one specific amputation rule (other rules — hash pages, oldest-
half eviction — untested). No gated claim; Stage 2 still gated.
