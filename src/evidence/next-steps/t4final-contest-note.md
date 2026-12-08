# T4-final last-word contest note (v1.1, 2026-12-08)

## Verdict: MIDDLE (beats-some), capped at RETRIEVAL — neither PROVEN nor DEAD

Planner C beats the default spread B (+0.1169, both analyses significant) but
loses to modal repetition (−0.0144 pooled-sig), ties shuffled (+0.016, run-ns)
and mimic (+0.010, run-ns), and never varies (H=0.353, static loop). The B-win
is retrieval-and-repeat of one good static config, not iterative planning.

## Numbers (hard-300 finals; means of 16 run-means; pooled n=4800/arm)

| arm | mean | vs C (pooled Newcombe) | vs C (run Welch t) |
|---|---|---|---|
| B spread | 0.8529 | +0.1169 [+0.1058,+0.1281] sig, floor PASS | t=2.12 df=16.4 p=.0494, point ≥.05 PASS |
| MODAL ceiling | 0.9842 | −0.0144 [−0.0205,−0.0084] modal wins pooled-sig | p=.25 ns |
| shuffled | 0.9535 | +0.0163 [+0.0086,+.024] sig, floor MISS | p=.59 ns |
| mimic | 0.9602 | +0.0096 [+.0022,+.017] sig, floor MISS | p=.67 ns |

Pooled-vs-run disagreement on shuffled/mimic (pooled-sig, run-ns) is itself the
finding: the effect is real-but-tiny and seed-dominated, exactly the T4r shape
at higher power. Base 0.2433; margMaj 0. Ledger: 30/40 calls, 20154+2543=22697
tokens TRUE, freeze 2026-12-07T17:51:33Z < first call 18:09:55Z, audit PASS.

## Why each leg fell

- **B-leg holds.** Trap-avoidance + concentration (the T3v2-demonstrated skill):
  B's aw=0 traps sit ~0.49; C's locked {1,0,T,.005} avoids them. Both analyses
  significant; run-level p=.0494 is hairline but the point (+0.117) clears the
  floor with margin.
- **Shuffled/mimic legs fail the floor and run-level.** Same multiset, same
  order-insensitivity: permuting C's history (shuffled) or replaying its picks
  (mimic) lands within ±0.017 pooled and ns at run level. Order carries nothing —
  fourth wave saying so (T3v1, T3v2 tie, T4r shuffled-wins, now tie at n=4800).
- **Modal leg fails outright.** The planner's concentration pick {1,0,T,.005} is
  slightly worse than pilot-best repetition {0.5,0,T,.005}. Searching the
  36-space bought trap-avoidance over the spread mean, not the best point.
- **Variation fails (H=0.353 < 1.0).** Run 0 VOID, run 1 explorer, runs 2–15 the
  identical config — a static loop. Per prereg this caps any win at RETRIEVAL.

## What this settles

PROVEN needed all three legs + variation: fails three of four. DEAD needed
C-vs-B inside ±0.03 with both CIs excluding +0.05: point +0.117 kills it — the
idea is not dead; where the bed has headroom (traps in the spread), choosing
beats defaulting, and both analyses agree. Middle bucket: REAL-BUT-SMALL,
retrieval-capped. The boundary interpretation stands: planning earns its keep
iff headroom exists AND the choice is better than the best-known static config;
nothing here shows order-sensitivity (the planning part) adding anything over
repeat-a-good-config. No retry per prereg. Idea status: scoped, not retired,
not proven.

## Provenance

Prereg v1.1 LICENSED-as-patched; harness src/tinynn/t4finalcontest.js
(RUNS=16, HARDP=4, freeze v=t4final-fire-v1.0); executor lines in page
(T4F.trainRun per arm, T4F.verdict); post-review + probe + countersign-post
filed alongside. No Kaggle spend (local executor).
