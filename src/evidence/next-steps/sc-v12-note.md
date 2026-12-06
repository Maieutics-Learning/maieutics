# Structured-clean — COMPLETE 61/63, test-richness effect, no teaching effect (2026-12-06, pre-licensed Task-3)

Kernel: `big-monty-structured-clean-v12-cpu` (149964671, CPU, COMPLETE; v11 TypeError on _ct_run arity, owned, fresh slug v12). Arms: A = filed12 + random K12 (es1000); ST = filed12 + structured K12 (es1300, template ramp + ±10 noise). Tests: E5 48 + 12 structured holdouts (es1400). Same ctor/seeds/pipeline, recalibrated sets per arm.

## Numbers
- Base 61/63 (2 known p0 cosmetics). Disjoint/teach/train/roster gates PASS both arms.
- Random clean: A 1/12, ST 1/12 (structured teaching doesn't help random tests).
- Structured clean: A 12/12, ST 12/12, sets all {chess,clean,wiki} size 3 (structured teaching adds nothing over random — coverage identical).
- Chess-late 4/12 both arms. Overall clean 13/24 per arm (1 random + 12 structured).

## Verdict
Test-richness effect, NOT learning: the ramp template matches everything (all kinds exceed -qhat), so structured tests are covered regardless of roster. Critical contrast ST-structured (12/12) vs A-structured (12/12) is null — no teaching effect. Random tests stay 1/12 in both arms. Together with CT + K-sweep + shuffle: clean memory installs (null → -242) but never generalizes as learnable structure here; set coverage is driven by stimulus richness / threshold noise, not stored knowledge.

Claim ceiling stays computational demonstration. Next: cross-family (queued, needs fresh families) + port-back (fork or overlay lane).
