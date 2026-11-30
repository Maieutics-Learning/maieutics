# Inspector v1.2 delta dr4

1. **Verdict: STANDS.** Moving from global rotation to adjacent-swap transitions the operator from a "destructive rewrite" to a "local perturbation." This is a weaker control but a more honest one; it tests if the system can maintain structural integrity (12/12 clean) while still registering a state-change (grave flip).

2. **Gate Utility:** The `shuffle-clean 12/12` gate remains critical. In v1.1, the 3/12 result proved the rotation was too aggressive for the alignment to survive. v1.2's success depends on proving that a minimal swap is sufficient to trigger the "flip" without collapsing the "clean" baseline.

3. **Hardest Falsifier:** A "False Clean" result where `shuffle-clean` hits 12/12 but `each op flips ≥1 grave` fails. If the adjacent-swap is too subtle to trigger a grave flip, v1.2 is effectively a no-op, proving the system is insensitive to local permutations.
