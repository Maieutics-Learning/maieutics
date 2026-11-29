Re-close 4 (fresh, contextless, MOUTH-T v1.1 reclose, 2026-11-28):

1. **Verdict: STANDS.** 
The transition from random weights (v1.1) to a deterministic nearest-mean prototype (vT1.0) removes the "truth-triviality" gap. By enforcing a `detect $\rightarrow$ localize $\rightarrow$ revert` sequence via hash-constants before accessing the oracle ledger, the proposal eliminates "ledger-leak" (where Monty simply reads the answer rather than verifying the weight state).

2. **Hardest Falsifier:** 
**Prototype Collapsed-Margin.** If the chosen "held" fixtures are topologically similar to the "train" prototypes, a `MOUTH-TRUTH` verdict represents mere interpolation/memorization of a small set rather than a functional truth-representation. To be interpretable, the prototype separation $\epsilon$ must be verified against the *held* set's margins, not just the train set's means. If the margin is negligible, the "Truth" is a lucky prototype, not a robust representation.
