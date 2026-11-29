1. Confounds: TWINS lies suggests leakage/synthetic labels; novel torus-knot N=6 too small.
2. Numbers: Mixture 9/12 barely above chance for 5 classes. USEFUL mixture@4 vanity; no random-shuffle control renders 9/12 meaningless.
3. Missing Controls: No ablation on Mode rule order. No sensitivity analysis on FAR/GAIN.
4. Killer Test: Permutation test on mixture set. If random labels yield ~9/12, logic hallucination.

Verdict: NEEDS-PATCH
Hardest Test: Cross-validate Mode rule order against shuffled-label control to prove classification is not S1 artifact.