# Inspector v1.3 delta dr2

1. **Verdict: STANDS.**
Dropping intactness-to-report does not "smuggle" a pass; it acknowledges a physical impossibility. If baseline 12/12 (no intervention) and per-class reports (specificity) are both present, the failure of "intactness" under rotation/shuffle is a property of the data transformation, not a failure of the operator. The delta correctly decouples *competence* (baseline) from *transformation artifacts* (shuffle/zero).

2. **Hardest Falsifier:**
A "perfect" operator who maintains 12/12 intactness *despite* the rotation/shuffle. If such an operator exists, the failure is operator-dependent, and the v1.3 gate is too lenient. However, v1.1/v1.2 data suggests this is mathematically impossible given the current shuffle-clean logic.

3. **Steering Logic:**
No operator can keep 12/12 under active shuffle-clean. The only way to maintain 12/12 is the baseline (zero intervention). Therefore, the baseline is the only valid proxy for competence.
