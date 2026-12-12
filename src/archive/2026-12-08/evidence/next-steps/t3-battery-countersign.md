# T3 battery-countersign — CONFIRM-as-patched (2026-12-08, pre-fire)

Pre-review single (fresh-eyes, before fire): LICENSE-WITH-CHANGES (hardest flaw = frozen-final blindness insufficient if proxy metrics correlate via shared training data/leakage; cheapest fix = OOD foreign-seed hold-out; plus δ=0.25 needs power justification).
Adjudication:
- OOD foreign-seed baseline: ACCEPT as descriptive arm (kernel implements: one foreign-distribution hold-out set, same budget, reported with CIs, NO bar — verdict bars unchanged; if allocator beats base-rates internal but fails foreign, filed as overfitting-to-distribution, not a pass). Prereg stays v1.0; change lives in execution + this countersign (same pattern as rel P1/P2).
- δ=0.25 CI-lower bar: REJECT as bar move (program-wide convention across T3/T4, gameplan-set; moving on reviewer opinion alone = tuning-to-reviewers). ADOPT as constraint: file power analysis with results (n required for CI-lower ≥0.25 at observed variance; report achieved power whether or not the bar is met).
- Split reporting (choice vs gain), SHUFFLED/stale controls, equal-budget anti-strawman: reviewer CONFIRMS these as sufficient — recorded.
Kernel/fire request must implement: foreign-seed descriptive arm + per-node budget ledger + power-analysis filing + proxy-gaming split + overrun-instant-FAIL + no live code execution. Post-fire owed: results + note (T2 checkpoint) → post-review + probe → countersign → push on order.

## Fire license (battery only; sandbox review separate)
Battery sufficient as patched above. Fire still needs LLM-cost sandbox review + explicit fire order (run-everything order covers the order once sandbox is filed).
