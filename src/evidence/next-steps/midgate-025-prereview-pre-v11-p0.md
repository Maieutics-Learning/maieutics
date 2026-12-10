# Mid-gate 0.25 pre-review (v1.1 prereg + P0 table, 2x sealed singles, 2026-12-10)

Order: user "pre countersigning everything". Scope: pre-review + pre-countersign ONLY (design confirmation). NOT a battery-countersign, NOT a fire order, NOT a policy waiver, NOT a push order. Fire remains NOT licensed.

Method: 2x sealed artifact-only singles via root.generateText, sequential in one page_eval (briefs frozen before call; v1.1 full text + P0 full text; 150-word cap; return shape VERDICT + max 3 points + HARDEST-OBJECTION). Backend live, both on-brief.

## R1: v1.1 prereg — raw verbatim
```
VERDICT: LICENSE-AS-PATCHED

1. The P0 wrap-filter control is a mandatory prerequisite that correctly mitigates the risk of "false-monotone" results caused by corrupted data.
2. The design honesty is high; it explicitly acknowledges the "Conflict" and the high probability that the architecture is dead, preventing wasteful compute.
3. The "joint gate" scoring mechanism prevents the common failure mode of hyperparameter tuning based on single-metric success.

HARDEST-OBJECTION: If the P0 filter inverts the trajectory, the 0.25 probe is mathematically moot, yet the design allows for a "policy waiver" to potentially override a fundamental architectural failure.
```

## R2: P0 wrap-filter table — raw verbatim
```
**VERDICT: CONFIRM-AS-FILED**

1. The data consistently demonstrates a trade-off where R-high regimes (g50) lack U-install, and U-install regimes (g10e/g05i) fail the R>=10 bar.
2. The lack of inversion in R-values across gates confirms the stability of the current failure state.
3. The artifact correctly identifies that the joint requirement for R and U is unsatisfiable based on the filed evidence.

**HARDEST-OBJECTION:** The claim that a 0.25 midpoint cannot satisfy both requirements is an interpolation based on sparse data; however, the filed evidence provides no basis to contest this conclusion.
```

## Adjudication (owner)
- R1 PATCH-request (waiver could override inversion-failure): ALREADY SATISFIED in artifact — v1.1 states "If filtering inverts the ordering, 0.25 is withdrawn (no waiver can revive it)". The waiver covers the S5/Q3 Conflict only, never the inversion clause. Reviewer misread; no text change needed. Ruling: CONFIRM-as-filed (correction of reviewer error, not an adoption).
- R1 points 1-3: ACCEPT (P0 prerequisite + honesty + joint gate confirmed).
- R2: ACCEPT x3 + objection OWNED (interpolation-from-sparse-data is the file's own stated Limitation; report-only bounds/audit, not a recomputation).
- Net: v1.1 stays v1.1 (no v1.2 on this round); P0 table stays as-filed. Pre-countersign: CONFIRM-as-filed for both artifacts as DESIGNS/DIAGNOSTICS ONLY.

## Fire status
NOT licensed. Nothing may fire off this file alone. Still required, in order: battery-countersign + explicit per-kernel fire order + policy waiver. Silence = no fire. No push without explicit push order + PAT.
