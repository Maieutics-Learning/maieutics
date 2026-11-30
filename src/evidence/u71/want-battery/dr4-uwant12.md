# Want v1.2 delta dr4

1. **Verdict: STANDS.** The swap is an honest stability control. Rotation (v1.1) is a global transformation that destroys the very local symmetries T27b is designed to detect. An adjacent-swap preserves the local neighborhood, testing if the "tie" is a robust structural feature or a fluke of the specific coordinate sequence.

2. **Complexity:** This is one change. The pooled calibration (sd 0.2) is a carried dependency from v1.1, not a concurrent variable. The delta is strictly the operator shift: `Rotation` $\to$ `Adjacent-Swap`.

3. **Hardest Falsifier:** A "stable-but-shifted" tie. If the tie survives the swap but the ASK fails to fire, the failure is in the T27b logic (the detector), not the shuffle. Conversely, if ASK fires on a swap but fails on a rotation, it proves the tie was structurally real but spatially sensitive.
