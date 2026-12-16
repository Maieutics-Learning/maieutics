# Cheese everything pilot v8 — RESULT (2026-12-16, fiery)

EXPLORATORY combined test (frozen from cheese-everything-v8-rereq.md;
weighted map + neoRL-STYLE arm + v4 half-book ablation in one paired
run; NOT gated, licenses no Stage-1/2 claim). Driver
cheese-everything-v8.js; ledger cheese-everything-v8.json. Two runs
bit-identical (canonical hash 6fe2738a; walls 12405/12424ms).

Identity checks ALL PASS: learn identical across configs;
nav-full reproduces v7 nav rows field-exact; wfrontier-full
reproduces v7 wfrontier rows field-exact; nav-half test steps +
starts reproduce v4 navHalf exactly (stepsToAllPhase2/phase2Start,
20/20 seeds). The combined harness is sound; failures below are
arm failures, not driver drift.

## Result (20 seeds paired; cost primary)
| config | finished | median cost | median steps | mean collected |
|---|---|---|---|---|
| nav-full | 20/20 | 7111.5 | 1283 | 5.00 |
| nav-half | 20/20 | 19597 | 3479.5 | 5.00 |
| wfrontier-full | 20/20 | 5328 | 1376 | 5.00 |
| wfrontier-half | 17/20 | 8607 (finishers) | 2338 | 4.85 |
| neoRL-full | 0/20 | — | — | 0.15 |
| neoRL-half | 1/20 | 4524 (sole finisher) | 1230 | 2.70 |

Paired cost (descriptive sign p): wfrontier-full vs nav-full 17-3
(p=0.002577, v7 replication holds inside v8); nav-full vs nav-half
20-0 (p=0.000002); wfrontier-full vs wfrontier-half 13-7 (p=0.263;
3 half runs unfinished count as losses); neoRL-full vs nav-full 0-20;
neoRL-full vs wfrontier-full 0-20; neoRL-half vs nav-half 1-19;
neoRL-half vs wfrontier-half 1-16-3ties. Steps pairings mirror cost
except wfrontier-full vs nav-full steps 10-10 (v7 divergence holds).

## Reading against pre-written rules (rereq Section 6)
1. neoRL-STYLE ARM COLLAPSES AS FROZEN. neoRL-full collects 0 cheeses
   in 17/20 seeds (1 in the other 3, at steps 73/110/155), then nothing
   for ~4900 steps. Mechanism (INFERENCE from score structure +
   collected timing, labeled as such): deterministic argmax over a
   SMOOTHED, SATURATING field (-avg/(1+avg) per tile) creates local
   peaks; the mouse climbs to a peak and oscillates (least-bad neighbor
   back-and-forth) because counts at the peak saturate and scores
   barely move. Nav's exact-count rule with randomized ties cannot
   trap this way. This is a failure of THIS frozen instantiation
   (fixed transforms + hand priorities + argmax), NOT a verdict on the
   paper's TD-learned GVF neoRL agent, which was not implemented.
2. ABLATION (half book, v4 protocol): nav pays ~2.7x steps / ~2.8x
   median cost and still finishes 20/20 (v4 result replicated on the
   weighted map, steps exact). wfrontier degrades less in paired cost
   (13-7) but loses 3 seeds to non-completion. neoRL paradox: ablation
   HELPS neoRL (unknown-tile gradient gives the field somewhere to
   climb to: mean collected 0.15 -> 2.70) yet it remains uncompetitive
   (1-19 vs nav-half). Aggregation-redundancy rescue hypothesis: NOT
   supported at these priorities — coarse levels do not save it.
3. v7 headline replicates inside the combined harness: weighted
   Dijkstra routing beats greedy nav on cost 17-3, ties on steps.

## Limitations carried
- neoRL arm = simplified frozen transforms (rereq Section 5
  limitation); priorities untuned by design (no post-hoc tuning now).
- Complete-book learn (900/900) for full configs; half configs are the
  only true-frontier exercise. Exploratory pilot scale (20 seeds).
- No fresh-eyes battery was run on v8 by owner order (v7 battery
  pattern not repeated here); the neoRL instantiation choices are the
  exposed flank, disclosed above.

## Candidate next steps (NOT fired; owner order needed)
v9a: neoRL fix variants — unsaturated log-count OVF1, softmax
sampling instead of argmax, anti-oscillation eligibility (recent-room
penalty decaying over ~50 steps). v9b: proper TD(lambda) GVFs over
NRES tiles (paper-faithful learning) — bigger build, own rereq.
Degraded-book frontier and traversed-only knowledge variants from
v7.1 residuals remain available as separate pilots.
