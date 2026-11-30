# Inspector v1.3 delta dr4

1. **Verdict: STANDS.** Dropping intactness-to-report does not "smuggle" a pass because the baseline (12/12) and the cut (10/10) remain hard gates. Specificity is settled by the per-class reporting; if the operator cannot maintain 12/12 under shuffle, the failure is documented descriptively rather than gating the entire run.

2. **Hardest Falsifier:** A "perfect" steering operator who maintains 12/12 baseline *and* 12/12 shuffle-clean while flipping the required graves. If such an operator exists, the delta's rationale (that steering necessarily moves some cleans) is falsified, and the v1.3 "fix" is merely a concession to a limitation that isn't actually universal.

3. **Logic Check:** Since v1.1 and v1.2 already proved the 3/12 and 4/12 failures, the transition to descriptive reporting for those specific metrics removes the impossible constraint while preserving the competence floor (baseline 12/12).
