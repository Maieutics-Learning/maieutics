1. Confounds: Twin-sick controls contaminated by lies (label noise/adversarial drift), rendering 12/12 sick baseline void.
2. Numerical Failure: 9/12 USEFUL mixture@4 is 75% on n=12. Margin of error dwarfs effect. Coincidence, not proof.
3. Missing Controls: No baseline k-NN or random-forest locus classifier. Frozen S1 implies overfitting.
4. Logical Gap: Mode rule prioritizes hash->sick; if hash corrupted, whole chain collapses.

Verdict: NEEDS-PATCH
Killer Test: Permutation test on novel set. If mode maintains ~83% on randomized coordinates, novel detection is FAR-threshold artifact.