# Cheese pilot v9c — clean TD(GVF), both traps fixed — RESULT (2026-12-17)

EXPLORATORY (frozen from cheese-neorl-v9c-rereq.md; owner order
"solve both traps and run a clean unbroken version of 9b"; v9b
stands as filed; NOT gated, licenses no Stage-1/2 claim).
Driver cheese-weighted-neorl-v9c.js (derived from v9b; TD training
identical; harvesting fixes: edge term removed, anti amplitude =
per-seed fieldSD/SDk, softmax-T variant, goal-tile variant);
ledger cheese-weighted-neorl-v9c.json. Repeat runs bit-identical
(canonical rows+byConfig+paired sha256 545645543f5f9fbd; walls
55747/58872/53414ms). Battery before firing:
generateText PARTIAL (tie-breaking hole adopted as rereq patch),
Groq rival contained-in-design, Gemini quota OWED
(cheese-v9c-battery-raw.md + cheese-v9c-battery-adjudication.md).

Identity checks ALL PASS: learn identical across arms; nav /
wfrontier / neoRL-logsoftAnti reproduce v9a rows field-exact
(incl. gotAtStep); per-seed TD diagnostics reproduce the v9b
ledger's tdgvf rows exactly (same learned values, only harvesting
changed). fieldSD per seed range 0.005616-0.023098.

## Result (20 seeds paired; full book; cost primary, completion alongside)

| arm | finished | median cost (finishers) | median steps | mean collected | median backtracks | median distinct test rooms |
|---|---|---|---|---|---|---|
| nav (ref) | 20/20 | 7111.5 | 1283 | 5.00 | 65 | 716.5 |
| wfrontier (ref) | 20/20 | 5328 | 1376 | 5.00 | 93 | 738.5 |
| neoRL-logsoftAnti (ref) | 20/20 | 7375 | 1891.5 | 5.00 | 39.5 | 804.5 |
| tdPure (no anti) | 0/20 | — | — | 1.25 | 4197.5 | 255 |
| tdPureAnti (PRIMARY) | 17/20 | 8638 | 1537 | 4.85 | 0 | 749 |
| tdPureSoftAnti | 18/20 | 14139 | 2611 | 4.90 | 358 | 805 |
| tdGoalAnti | 12/20 | 12442.5 | 2271 | 4.20 | 2 | 696.5 |
| tdShuffleAnti (null) | 0/20 | — | — | 2.60 | 4 | 447 |

Paired cost (descriptive sign p; finisher beats non-finisher):
tdPureAnti vs tdShuffleAnti 17-0-3 (p=0.000015); tdPureAnti vs
tdPure 17-0-3 (p=0.000015); tdPureSoftAnti vs tdPureAnti 9-11
(p=0.824); tdGoalAnti vs tdPureAnti 7-13 (p=0.263); tdPureAnti vs
nav 6-14 (p=0.115); tdPureAnti vs wfrontier 3-17 (p=0.002577);
tdPureAnti vs neoRL-logsoftAnti 7-13 (p=0.263; steps paired
10-10); wfrontier vs nav 17-3 (p=0.002577, replication).

## Reading against the pre-written rules (rereq Section 5)

1. BOTH TRAPS CONFIRMED SEPARATELY, BOTH FIXES WORK. tdPure (edge
   term removed, argmax, no anti) still fails every seed:
   0/20, median 4197.5 backtracks, distinct 9-404 per seed,
   mean collected 1.25 — the argmax trap is real without the
   edge term (now as large looping/pacing rather than the v9b
   2-room cheapest-edge cycle). Adding field-scaled anti
   (tdPureAnti) rescues completion to 17/20 with backtracks
   median 0 and distinct 749. Literal note: 17/20 is ONE short
   of the rereq's preregistered ">=18/20" wording in readings
   1-2; the bar is not moved post-hoc — this is a near-clean
   rescue by the primary arm, with the softmax variant carrying
   the literal 18/20 at far worse cost (reading 3).
2. TD CONTENT NOW DEMONSTRATED (the question v9b could not
   answer). tdShuffleAnti — identical harvesting architecture,
   priorities and anti amplitude, GVF rows deranged — finishes
   0/20 (mean collected 2.60, wanders 447 distinct rooms without
   finishing). tdPureAnti beats it paired 17-0-3 (p=0.000015).
   The v9b floor-bound null is unbound: at matched scales the
   learned spatial content, not the harvesting machinery, drives
   completion.
3. STOCHASTIC / CONCENTRATED HARVESTING NOT NEEDED, BOTH COSTLIER.
   tdPureSoftAnti finishes 18/20 but median cost 14139 vs 8638
   (paired cost vs primary 9-11) with 358 median backtracks;
   tdGoalAnti finishes 12/20 (paired 7-13 vs primary, cost
   12442.5). The paper-shape weighted sum + argmax + field-scale
   anti (primary) is the best TD arm here on both completion
   breadth-adjusted cost and steps.
4. COMPLETION ≠ EFFICIENCY, AGAIN. Primary loses paired cost to
   nav (6-14), wfrontier (3-17) and logsoftAnti (7-13; steps
   10-10 vs logsoftAnti). The TD mouse now finishes reliably
   (17/20, collected 5 on 17 seeds and 4 on 3) but wanders
   expensively — route commitment is partial (749 distinct
   rooms, median 1537 steps vs nav 1283). Edge-blindness
   contributes (field-only harvesting ignores edge weights by
   design, trap-1 fix): recorded as limitation, not tuned here.

## Limitations carried

- Same simplified TD(GVF) instantiation as v9b (linear tile
  features, visitation cumulants, frozen weights, hand
  inverse-count priorities); NOT the paper agent.
- Edge term removed entirely: TD arms are step-cost-aware only
  through the learn policy, blind to edge weights at test.
- Anti amplitude formula (fieldSD) and window (50, v9a form) are
  frozen choices, not optimized; sensitivity untested (new
  pilot if probed).
- Exploratory 20-seed pilot; descriptive sign p-values only.

## Candidate next steps (NOT fired; owner order needed)

Scale-matched edge reintroduction at field scale (edge penalty
proportional to fieldSD, not 0.5 raw) to attack the efficiency
gap; anti-window/amplitude sensitivity; half-book ablation of
tdPureAnti; learn-budget sweep for TD. Each = new pilot.
