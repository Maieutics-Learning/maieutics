# T3v2 fire request — QUEUED (2026-12-08 logpush-continue countersigned order)

Order: countersigned logpush-continue + pool open covers local-executor fire
(battery-countersign + sandbox filed, prereg v1.1 LICENSED-as-patched). Zero
Kaggle pool spend (local page_eval executor).

## Build (surgery on src/tinynn/t3contest.js)
- Harness: src/tinynn/t3v2contest.js (new file). Frozen prompt per sandbox review;
  blindness by construction; metered per-call token ledger (prompt+completion in-code,
  40/80K caps, overrun=FAIL); freeze hashes + freeze<first-call ledger; no final
  strings in prompts (auditor asserts pre-fire).
- Bed: assoc-recall, ATTN h32/m64/600, fresh armBase/freeze seeds (new, filed at
  build). Pilot-calibration (filed at build): hard-300 fixed<=0.70 AND random<=0.65
  or bed redesigns (no δ move). Equal budget all arms, disjoint train pools.
- Config space ≥8 (lr × attnAuxW × bindW × depth); workers same steps/arm.
- Arms: fixed / random / caged-v2 / shuffled-history (must-not-beat) / base-rate×2 /
  null HOLD / stale-vs-fresh matched / foreign-seed descriptive (no bar).
- Metrics: means + Newcombe CIs + choice novelty/choice-win/gain-win + controls +
  metered ledger + blindness proof + power filing. Variation: per-config frequencies.

## Executor lines (local)
- build t3v2contest.js → pilot hard-300 (fixed+random only, file numbers; gate bed)
- freeze finals (hashes) → run full contest (trains + ≤40 allocator calls metered) →
  file t3v2-contest-results.json + t3v2-contest-note.md → post-review + probe →
  countersign → push on order.

## Pilot + v1.2 amendment 2026-12-08
- Hard-5: fixed 0.6379 PASS, random 0.7279 MISS -> reset + refreeze hard-6 (single freeze, pre-allocator).
- Hard-6 fixed: 0.5354. Ceiling +0.11 < 0.25 -> prereg v1.2 (delta_T3=0.05 + significance x3). Random hard-6 next.
