Reviewer 4 (fresh, contextless, MOUTH-T v1.0 barrage, 2026-11-28):

1. **Verdict**: NEEDS-PATCH.

2. **Hardest Falsifier**: **Prototype Overlap vs. Decision Boundary.** Since you are using a nearest-mean classifier on small fixture sets (4-8 objects), the "Truth" verdict is uninterpretable without a formal proof of class separability in the 12-dim projection. If prototypes are not linearly separable or if the "lie" (single-weight flip) does not actually shift the sample across the decision boundary, the "catch" is a trivial identity check of the weight matrix, not a functional correction of a labeling error. You must prove the weight-flip *caused* the mislabeling; otherwise, you are just hashing a file, not testing a "mouth" that speaks.
