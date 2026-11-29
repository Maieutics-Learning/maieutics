1. Confounds: TWINS lies implies data leakage or synthetic mirroring. If twins are used for sick-baseline, the model is learning identity, not pathology.
2. Numerical Failure: Mixture accuracy (9/12) is barely above random chance for 5 classes. Novelty detection (5/6) is statistically insignificant (N=6).
3. Missing Controls: No baseline comparison against a simple k-NN or random forest using the same 6-dist features. No ablation on the mode rule order.
4. Cheap Killer: Permute labels of the novel set. If min-dist > FAR still triggers novel regardless of topology, the diagnostic is a distance-metric fluke.

Verdict: NEEDS-PATCH
Hardest Test: Cross-validate FAR/GAIN thresholds on a blind hold-out set; frozen S1 is overfitting trap.