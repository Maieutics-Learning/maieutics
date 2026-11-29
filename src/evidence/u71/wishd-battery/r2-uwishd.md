1. Confounds: Mode rule is a priority cascade, not a probabilistic model. Novel depends entirely on min-dist > FAR; drift in base S1 triggers false positives or masks sick.
2. Numbers: N=48 insignificant for 5-class diagnostic. Mixture 9/12 barely above random (25%); p-value nonexistent.
3. Missing Controls: No Healthy-but-Novel control. No baseline for Mislocated vs Sick overlap.
4. Killer Test: Permutation test on FAR/GAIN. If shifting constants by 1 sigma collapses Novel/Mixture, diagnostic is overfit artifact.

Verdict: NEEDS-PATCH
Hardest Falsifier: Cross-validation with shifted-centroid torus-knot set to prove min-dist > FAR is not noise.