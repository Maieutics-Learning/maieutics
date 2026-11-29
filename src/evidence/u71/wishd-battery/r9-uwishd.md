1. Confounds: TWINS lies suggests synthetic bias. Frozen S1 FAR/GAIN on novel torus-knot circular; baseline moving target.
2. Numbers: 9/12 USEFUL insignificant (p>0.05 vs random for 5-class mode). 11/12 clean trivial.
3. Missing Controls: No baseline k-NN/Random Forest on same 6-dist features. No ablation of hash->sick priority.
4. Killer Test: Permutation test on 6 novel samples. If novel trigger is just distance threshold from frozen S1, cannot generalize.

Verdict: NEEDS-PATCH
Hardest Test: OOD shift in novel torus-knot geometry to see if min-dist > FAR collapses into mislocated.