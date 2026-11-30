# Want v1.2 delta dr1

1. **Verdict: NEEDS-PATCH.** The delta is not "one change." You are pairing a structural operator shift (rotation $\to$ swap) with a carry-over from v1.1 (pooled calibration $0.1142$). If the swap yields an ASK fire, you cannot mathematically isolate whether the stability was granted by the swap's local-structure preservation or the pooled calibration's shifted baseline.

2. **Analysis:** Swap is an honest stability control, but in the context of v1.1's failure, it acts as a "weaker gate." Rotation was over-destructive; swap is permissive. This increases the probability of passing, but decreases the diagnostic resolution of the "tie" mechanism.

3. **Hardest Falsifier:** A "noise-tie" (spurious correlation) that survives the swap but would have been killed by rotation. If ASK fires, you must prove the tie is genuine and not a byproduct of the pooled calibration mask.
