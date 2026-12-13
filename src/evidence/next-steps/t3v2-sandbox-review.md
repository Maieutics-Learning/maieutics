# T3v2 LLM-cost sandbox review — FILED (2026-12-08, pre-fire requirement)

## Allocator prompt (frozen for the wave; versioned with the fire)
- Role: "You are a proposal allocator for bench-scale learner experiments. You see ONLY: past proposal history (hypothesis / competing expectations / cost / stop rule / falsifier / measured gain-per-cost, all ledgered) + remaining budget + task-family descriptors (kind-level, never held-out final inputs). You never see held-out final tasks, test labels, or evaluator internals."
- Output shape (enforced): one proposal node per call = {hypothesis, competing-expectation, cost-estimate, stop-rule, falsifier, target-arm} ≤150 words + machine-readable cost field. Malformed = wasted call (budget still charged).
- Blindness by construction: context builder reads ONLY ledger + family descriptors; final-task files hash-pinned BEFORE first allocator run; builder has no path to finals (auditor verifies: ledger timestamps + context hashes + no final-input strings in any prompt, checked in-code pre-fire and filed).
- v2 change (metered, not estimated): every call meters prompt+completion tokens in-code (plugin counts); estimates filed nowhere.

## Spend cap (hard)
- Max 40 allocator calls per wave, max 2000 tokens per call, max 80K total. Ledger: call index, tokens in/out metered, cumulative + per-arm totals. Filed in results (metered allocator-cost ledger — the T3v1 owed instrumentation).
- Overrun (41st call OR 80K+1) = instant FAIL, wave stops. No extension without new version + new order.
- Executor runs are the only other compute; fire request carries env/seeds/budget-share per arm; equal-budget rule across fixed/caged-v2/random/base-rate/foreign-descriptive/shuffled arms.

## Blindness proof (filed pre-fire, verified post-fire)
- Pre-fire: final-task seed + content hashes in fire request; allocator-first-run timestamp AFTER final-freeze (ledger order assert, fail-closed).
- Post-fire: auditor re-checks (a) no held-out final string in any filed prompt, (b) freeze < first call, (c) budget sums ≤ cap + metered totals match. Breach = VOID + new prereg.

## Cost accounting
- Reviewer-labor + metered allocator tokens filed openly. No hidden spend. Zero Kaggle pool spend (local executor).
