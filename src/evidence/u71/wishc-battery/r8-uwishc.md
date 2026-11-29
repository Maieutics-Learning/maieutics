1. **Confounds:** Lexicographic winner selection (clean $\rightarrow$ Q-score) masks actual decoder efficacy. If "clean" is a prerequisite, the Q-score is a conditional artifact, not a performance metric.
2. **Numbers:** $N=48$ is statistically irrelevant for a 24-config blind test. Margin-gain $\ge 0.05$ is arbitrary and lacks a significance baseline.
3. **Missing Controls:** No baseline random-choice decoder or "all-abstain" control to calibrate the "no abstain on E" constraint.
4. **Killer Test:** Run the same $N=48$ protocol using a random seed-shuffled label map. If the "winner" remains stable or the margin-gain persists, the result is noise-fitting.

**VERDICT: NEEDS-PATCH**
**FALSIFIER:** Permutation test on labels; if result $\approx$ artifact, the subset-pair decoder is a random walk.