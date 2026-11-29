1. **Confounds**: Lexicographic winner selection (clean $\to$ Q-score) creates a survivor bias. "Clean" status is a prerequisite, not a variable; the $\text{margin-gain} \ge 0.05$ is an arbitrary threshold masking variance.
2. **Numbers**: $N=48$ is statistically insignificant for a 24-config blinded study. Seed counts ($4000+k$) are irrelevant noise if the sample size per arm is low.
3. **Missing Controls**: No baseline against a random-choice decoder. No ablation on the "subset-pair" candidate set (21 candidates) to prove the "pair-means" actually improve recovery over singles.
4. **Killer Test**: Run a permutation test on the $\text{margin-gain}$ across the 24 configurations. If $p > 0.05$, the "winner" is noise.

**VERDICT: NEEDS-PATCH**
**Falsifier**: Compare M1 winner against a "Random-Candidate" baseline. If the margin-gain is non-significant, the entire decoder architecture is a vanity metric.