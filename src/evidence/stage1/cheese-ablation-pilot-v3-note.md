# Cheese ablation pilot v3 — random + targeted deletion (2026-12-16)

Exploratory reconstruction-2 from owner fragments ("deleting half the book
was the point — both randomly and targeted, like rooms within 2 of the
cheeses, or 1 cheese on its own isolated island"). Script frozen before
running: `cheese-ablation-pilot-v3.js`; ledger
`cheese-ablation-pilot-v3.json`; rerun rows bit-identical (488424c5, ~3.7 s).
Baselines reproduce v1/v2 exactly (nav 1214.5, euclid 878, navPurge 1708
medians). Same task: 900 rooms, cap 5000, seeds 301-320 paired.

## Deletion rules (book = visited-count map; excluded rooms never stored)
- randStatic: per-seed seeded shuffle, book holds random 450/900 rooms.
- target2: rooms with Chebyshev distance <=2 of ANY cheese never stored
  (~125 rooms, all cheese approaches blind).
- island: cheese[0] only — rooms Chebyshev 4..8 of it never stored (240-room
  forgotten ring); island interior (<=3) and exterior book intact.
- purge: every 250 steps reset seeded-shuffled half of recorded rooms.
Extra metrics: stallMax (longest step-gap between cheese collections,
tail included — the "chain" of unproductive wandering), revisits
(steps beyond first visits).

## Result (both mice)
| mouse | finished | median steps* | mean collected | median stall | mean revisits | vs nav-full |
|---|---|---|---|---|---|---|
| euclid full | 20/20 | 878 | 5.00 | 407 | 121 | 19-1 |
| nav full | 20/20 | 1214.5 | 5.00 | 596 | 487 | baseline |
| euclidPurge | 20/20 | 1402 | 5.00 | 710 | 741 | 8-12 |
| navPurge | 20/20 | 1708 | 5.00 | 792 | 979 | 5-15 |
| navIsland | 5/20 | 2250 | 3.75 | 2976 | 3639 | 1-19 |
| euclidIsland | 2/20 | 2637 | 3.10 | 3970 | 4156 | 1-19 |
| euclidTarget2 | 5/20 | 1017 | 3.20 | 4502 | 3577 | 4-16 |
| navTarget2 | 1/20 | 1213 | 2.75 | 4613 | 4419 | 0-20 |
| navRandStatic | 0/20 | - | 0.70 | 4993 | 4816 | 0-20 |
| euclidRandStatic | 0/20 | - | 1.05 | 4927 | 4818 | 0-20 |

*finishers only.

## Findings
1. RANDOM static half-book is the worst deletion of all: 0/20 for both mice,
   ~4,800/5,000 steps spent revisiting (mean collected <1.1). Scattered blind
   rooms trap the least-visited rule in tight revisit chains — worse than
   v2's checkerboard even-id book (3-4/20). Random holes >> regular holes.
2. TARGETED near-cheese blindness (dist<=2) breaks collection itself:
   nav 1/20, euclid 5/20 despite the euclid advantage. The mouse loops in
   the blind zone around cheese (stall chains ~4,500 steps) — deleting
   memory exactly where the goal is makes the goal unreachable in practice,
   even though the cheese room is physically enterable.
3. ISLAND (forgotten ring 4..8 around one cheese) strands that cheese:
   5/20 nav, 2/20 euclid; runs collect the other cheeses (mean 3.1-3.75)
   then stall at the ring. Isolation-by-amnesia works as designed.
4. PERIODIC random purge remains the only survivable half-deletion for both
   mice (20/20; euclidPurge 1402 < navPurge 1708 median). Deleting half the
   book *repeatedly over time* (re-learnable) vs *permanently by room*
   (unlearnable holes) is the whole difference.

Scope: reconstruction from fragments; exact lost rules unknown (ring radii,
random-page rule chosen here and filed). "Chains/lanes" fragment maps to
nothing filed; stall/revisit metrics above are the closest chain evidence
(long unproductive chains when the book has holes). No gated claim.
