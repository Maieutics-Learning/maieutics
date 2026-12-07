# Fresh-eyes pre-review on T1 prereg — single (2026-12-08, user-ordered tools use)

Scope: pre-review BEFORE the T1-local analysis runs (post-review + countersign owed at
close). Artifact reviewed: t1-retrieval-prereg-v1.md v1.0 (LICENSED local-only).

## Raw reply (verbatim)
1. **Verdict:** PASS-WITH-CHANGES.
2. **Required Changes:**
    - **Explicit Null-Hypothesis:** Define the exact statistical threshold for "SIGNAL-ABSENT" vs "SIGNAL" to prevent post-hoc moving of the $\delta=0.25$ bar.
    - **Leakage Audit:** Specify the exact "family tags" used for retrieval and prove they are not identical to the labels used in the "held-out winner" judging phase.
3. **Hardest Flaw:** Tautological Leakage. The retrieval mechanism uses family tags to select proposals for a held-out run from the *same* family. If the "winner" is family-dependent, Arm C will "predict" the winner via simple label matching, not memory retrieval, rendering the SHUFFLED control the only—and perhaps insufficient—guardrail.
4. **Cheapest Fix:** Implement a "Cross-Family" constraint: retrieval is only permitted from runs of *different* families/kinds that share the same failure-mode/tag, forcing the system to generalize rather than match.

## Adjudication (ours — ACCEPT/REJECT/PARTIAL per point)
- P1 explicit null-hypothesis: ACCEPT. Filed "SIGNAL else ABSENT" allowed post-hoc
  bar drift. Patched: VOID (controls-fail) / SIGNAL-ABSENT (controls-hold + CI
  includes 0 or lower < δ/2) / SIGNAL pilot (lower ≥ δ/2) / CONFIRM (lower ≥ δ twice
  running) / INCONCLUSIVE (never upgraded).
- P2 leakage audit + cross-family fix: ACCEPT as PARTIAL. Tautology risk real and
  already named in the prereg pre-mortem; SHUFFLED guards gaming, not label-match.
  Patched: query-tags vs outcome-labels filed side-by-side + TAUTOLOGY flag rule;
  secondary Cxf arm (different-family / same-failure-mode, same budget) beside
  same-family C (the licensed repeated-task claim) — report both, never average.
  Full replacement by cross-family-only REJECTED (repeated-task memory IS same-family
  by the cold-start rule; generalization is the second question, not the first).
- Reviewer error check: none material — thin-n pilot declaration respected; "untested"
  correctly not filed as flaw. Score: 1 round, 2 adoptions (P1, P2), 0 rejects of substance.

## Result
T1 prereg v1.0 → v1.1 (this adjudication carries the 2026-12-08 license forward;
version-bound: v1.1 binds + pre-review ruling). Pre-countersign: CONFIRM-as-patched.
Post-review + countersign owed at analysis close. No authority granted beyond local
zero-spend analysis. Claim ceiling unchanged.
