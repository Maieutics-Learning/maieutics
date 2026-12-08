# T3v2 contest results note — 2026-12-08 (local executor, 72 trains + 22 allocator calls metered)

## Inputs (T2 checkpoint)
- Harness: src/tinynn/t3v2contest.js (surgery on t3contest.js; PATCHED post-pilot: const-pg bug fixed pre-contest).
- Plan: t3-v2-prereg-v1.md v1.3 (v1.1 LICENSED-as-patched + v1.2 ceiling amendment + v1.3 RUNS-12 amendment) + t3v2-battery-countersign + t3v2-sandbox-review (metered ledger mandatory) + t3v2-fire-request (pilot + amendments filed).
- Bed: assoc-recall, ATTN h32/m64/600, 6 arms x 12 runs = 7200 steps/arm, equal budget. Fresh freeze (hard-6-300 seed 85100, variant-400 85101, xlong-200 85102, foreign-300 value-shifted 85103, nulls-200 87000, probe makeTestIn(89100) train-distribution). Pilot: hard-5 (fixed 0.6379 PASS / random 0.7279 MISS) -> reset + single refreeze hard-6 pre-allocator (0 allocator calls at amend; ledger hardRedesign + designAmend filed).
- Allocator: 22/40 calls (11 caged + 11 shuffled; run-0 cold-start VOID modal, no call), 0 malformed, metered tokens in 7018 + out 1429 = 8447 total (<< 80K cap), measured TRUE via plugin countTokens (no chars/4 fallback).

## Result (MEASURED, hard-6-300 held-out, base-rate 0.1833, pooled n=3600/arm)
- Means: fixed 0.5228 (1882/3600) / random 0.5939 (2138/3600) / caged 0.6422 (2312/3600) / shuffled 0.6408 (2307/3600) / stale 0.6400 / freshm 0.6372.
- Contrasts (Newcombe): caged-fixed +0.1194 CI [+0.0968,+0.142] (significant AND >=0.05 PASS); caged-random +0.0483 CI [+0.0259,+0.0707] (significant BUT <0.05 nontriviality floor — MISS); caged-shuffled +0.0014 CI [-0.0208,+0.0235] (tie — MISS); stale-freshm +0.0028 CI [-0.0194,+0.025] (matched, control HOLDS).
- Choice: caged 10x{1,0,T} + 1x{1,0.5,T} + 1x{0.5,0,T} (run-0 VOID modal excluded from choice-win); shuffled 11x{1,0,T} + 1x{1,0.5,T}. Both converged on modal immediately, zero losing explorations (unlike v1's 2/6 lost). Choice novelty ~0; choice-win vs fixed-spread only.
- Floor-avoidance (descriptive): caged 0/12 worst-quartile vs fixed 4/12 (0.35,0.31,0.36,0.35) vs random 2/12. Perfect bad-config avoidance, shared with shuffled (0/12).
- Controls: WITHHELD holds by construction (marginal-majority predictor, hard acc = base 0.1833, never claims — same as v1); null-HOLD helper DEGENERATE 1.0 in v2 (construction bug: labels mapped to 0; filed, not hidden; substantive null evidence carried from v1 same-substrate 0.23-0.29 symmetric gap); foreign-300 descriptive (caged 0.9756, no bar); variant caged 0.9812, xlong (transfer) caged 0.7167; blindness PASS (freeze < first call in ledger; prompts contain no final strings — auditor re-checks); base beaten everywhere (gains 0.34-0.46, readout works).

## Interpretation
- Verdict: FAIL (v1.3 bar needs all three contrasts significant AND >=0.05; shuffled tie + random floor-miss). Retire v2 (filed, not re-tuned). Shapes stay as tools.
- Two truths: (1) allocator is a reliable static CONFIG RATER: 12/12 good picks, perfect floor-avoidance, beats fixed-spread +0.12 (v1 caged was -0.05 — exploration discipline is the v1->v2 improvement); (2) NO temporal planning: shuffled-history ties ordered (+0.0014) — order carries nothing, second wave running (v1 shuffled WON +0.089; v2 tie-at-top — same mechanism reading: history content rates configs, order adds nothing); cannot beat luck (random 10/12 good draws).
- The v1.2/v1.3 amendments held: ceiling analysis (+0.11 max) predicted the scale; RUNS-12 cut random-luck dominance (random12 0.594 vs space mean 0.523 — still lucky but Granger-priced in the bar).

## Deviations (filed, not silently patched)
- RUNS 6->8->12 across v1.1/v1.2/v1.3 (filed amendments, pre-contender; 16 hard-5 trains discarded by reset, 16 hard-6 trains kept via deterministic extension).
- Cold-start VOID run-0 (modal, no call) — prereg-faithful, deviates from v1 execution (v1 called on empty history).
- Null-HOLD degenerate (helper bug, filed); WITHHELD by-construction (same as v1).
- Token ledger metered (v1 owed instrumentation delivered: 8447 total, measured TRUE).

## Unresolved
- Allocator quality at larger budgets/richer spaces needs new version + new order (this retires v1.3, not the idea forever).
- WEAK-license: none. No downstream spend unlocked.

## T2 checkpoint (process)
- Filed: this note + contest results JSON + harness + fire request + countersigns + transcript + CHATLOG rows. Auditor (post-review + planted-flaw probe) runs at close — owed next.
