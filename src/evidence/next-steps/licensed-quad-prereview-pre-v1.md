# Licensed-quad pre-reviews — 3x single checks, all PASS (2026-12-07)

Targets: fullparity-prereg-v1.md, relational-memory-prereg-v1.md, readonly-adapter-p4gate-prereg-v1.md (all LICENSED v1.0 by user order 2026-12-07). Method: stateless root.generateText ×3 parallel, sealed briefs, ≤150-word return shape (verdict + hardest test). Kernel big-monty-fullparity-v11-cpu RUNNING at review time.

## Raw replies (verbatim, trimmed to shape)
### 1. Parity prereg — PASS
"VERDICT: PASS. The prereg rigorously isolates the transport mechanism (repo-lane) from the science logic by freezing the ctor, seeds, and datasets, while employing a fail-closed byte-check to prevent silent fallback. HARDEST TEST: A bit-exact comparison of the `qhat` value (1e-9 tolerance) against the baseline; any floating-point drift caused by different library versions in the zip install would trigger a DIVERGE verdict, killing the parity claim."

### 2. Relational-memory prereg — PASS
"VERDICT: PASS. The observed-vs-inferred split combined with the WITHHELD/SHUFFLED controls effectively isolates relational generalization from simple readout leakage or threshold-based coverage artifacts. HARDEST TEST: The B2 (Silence) check. If the WITHHELD arm shows any signal above the 1/12 random anchor, the entire relational claim is voided as a readout artifact, regardless of the INFERRED margin."

### 3. Read-only adapter P4-gate prereg — PASS
"VERDICT: PASS. The design strictly decouples proposal generation from execution and implements negative-constraint controls (null-HOLD, WITHHELD-abstain) to prevent the adapter from acting as a hidden decider. HARDEST TEST: The 'Direction check' on filed XF nulls — if the adapter recommends *any* action instead of 'HOLD' when inputs are null, the read-only claim is void and the build is terminated."

## Adjudication (mine — ACCEPT ×3, preregs stay v1.0)
- All three hardest tests are already filed as gates in the preregs (qhat 1e-9 PASS/DIVERGE rule; B2 silence VOID; XF-null direction HOLD). Reviewers add no new killer; they independently re-derived the load-bearing controls. No patch needed → no version bump (version-bound approval: license binds v1.0 as reviewed).
- Pre-countersign: CONFIRM-as-filed for all three. Post-review + post-countersign OWE at wave close (parity results; relational/adapter have no compute under this license).
- Calibration note: 3/3 PASS on first pass is a yellow flag (prior waves caught real flaws at pre-review). Mitigation filed: reviewers were handed the battery/gates inside the artifact (single-check, not blind) — PASS means coherence, not correctness. The kernel verdict (PASS vs DIVERGE) and future battery runs are the real tests; they can still fail.
