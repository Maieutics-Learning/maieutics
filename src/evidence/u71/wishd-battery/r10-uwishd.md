1. Confounds: TWINS lies uncontrolled variance in sick cohort; novel torus-knot N=6 too small.
2. Numerical Failure: Mixture 9/12 negligible. Base rate 25% (12/48); random/bised prior similar.
3. Missing Controls: No baseline mislocated vs mixture. No ablation of hash-rule. No sensitivity on FAR/GAIN.
4. Logic Gap: Mode rule heuristic chain, not learned model. Best-single wrong is circular definition of mislocated.

Verdict: NEEDS-PATCH
Hardest Test: Cross-validation on independent non-twin sick cohort with N>=100 to determine if mixture detection is noise-fitting.