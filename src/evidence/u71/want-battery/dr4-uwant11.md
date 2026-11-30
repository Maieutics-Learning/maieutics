# Want v1.1 delta dr4

1. **Calibration honesty**: Yes. By moving from individual seed-tuning to pooled-gap calibration (reported SD), you eliminate the "look-ahead" bias of per-query adjustment. The 0.08-0.12 target is an honest target for the filed 0.094 margin.
2. **Generic vs. Memorized**: If ASK $\ge 9/12$ occurs, it is generic. Since thresholds are frozen and only the input distribution (gap) shifted to match the filed scale, any "hit" is a result of the model's inherent sensitivity to that margin, not a tuning of the decision boundary.
3. **Verdict**: **STANDS**. The delta is a pure input-distribution shift to test the frozen logic.

**Hardest Falsifier**: A result of $0/12$ ASK (SILENT) despite the margin-match. This would prove the v1.0 failure was not a "gap mismatch" but a fundamental lack of sensitivity/signal at the $\sim 0.09$ scale, rendering the frozen FEEL thresholds permanently obsolete for this target.
