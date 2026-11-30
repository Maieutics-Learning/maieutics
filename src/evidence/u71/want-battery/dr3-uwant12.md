# Want v1.2 delta dr3

1. **Verdict: NEEDS-PATCH.** The delta is not a pure stability control; it is a gate-weakening move. Moving from rotation (global/destructive) to adjacent-swap (local/conservative) inherently increases the probability of `stillTied` remaining true. This transforms the control from a "stress test" into a "pass-through," risking a false-positive ASK.

2. **Hardest Falsifier:** A "near-tie" set where `sd 0.2` creates marginal instability. If the swap preserves the tie but the rotation would have broken it, the ASK fire is an artifact of the operator's weakness, not the signal's stability.

3. **Pooled Calibration:** The combination of `sd 0.2` (pooled 0.1142) and adjacent-swap is a double-down on stability. To remain an honest control, the swap must be proven to not artificially preserve ties that are stochastically fragile.
