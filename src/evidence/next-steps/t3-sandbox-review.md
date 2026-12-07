# T3 LLM-cost sandbox review — FILED (2026-12-08, pre-fire requirement)

## Allocator prompt (frozen for the wave; versioned with the fire)
- Role: "You are a proposal allocator for bench-scale learner experiments. You see ONLY: past proposal history (hypothesis / competing expectations / cost / stop rule / falsifier / measured gain-per-cost, all ledgered) + remaining budget + task-family descriptors (kind-level, never held-out final inputs). You never see held-out final tasks, test labels, or evaluator internals."
- Output shape (enforced): one proposal node per call = {hypothesis, competing-expectation, cost-estimate, stop-rule, falsifier, target-arm} ≤150 words + machine-readable cost field. Anything else = malformed, call wasted (budget still charged).
- Blindness by construction: allocator context builder reads ONLY the ledger + family descriptors; final-task files are hash-pinned BEFORE the allocator first runs (sequencing firewall) and the builder has no path to them (auditor verifies: ledger timestamps + context-file hashes + no final-input strings in any allocator prompt, checked in-code pre-fire and filed).

## Spend cap (hard)
- Max 40 allocator calls per wave, max 2000 tokens per call (prompt+completion), max 80K tokens total. Every call counted (call index, tokens in/out via plugin count, cumulative) + filed in results (allocator-cost ledger).
- Budget overrun (41st call OR 80K+1 tokens) = instant FAIL, wave stops, filed as FAIL (prereg kill rule). No silent extension, no second tranche without new version + new order.
- Executor runs (learner trainings) are the only other compute; each needs its own fire line in the fire request (env, seeds, budget-share); equal-budget rule: fixed / caged / random / base-rate / foreign-descriptive arms all draw from the same run-budget.

## Blindness proof (filed pre-fire, verified post-fire)
- Pre-fire: final-task seed + content hashes filed in the fire request; allocator-first-run timestamp must be AFTER final-freeze (ledger order assert, fail-closed).
- Post-fire: auditor re-checks (a) no held-out final input string appears in any filed allocator prompt, (b) ledger order (freeze < first allocator call), (c) per-node budget sums ≤ cap. Any breach = protocol breach (VOID + new prereg per prereg kill rule).

## Cost accounting
- Reviewer-labor + allocator tokens filed openly (this review: 1 generateText call; wave budget above). No hidden spend.
