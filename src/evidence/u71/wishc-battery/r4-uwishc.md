1. **Confounds**: Lexicographic sorting (clean $\to$ Q-score) masks the actual performance of the subset-pair decoder. If clean is 12/12, Q-score is a tie-breaker, not a metric.
2. **Numbers**: $N=48$ is statistically insignificant for a 24-config blinded study. Power is nonexistent; results are noise.
3. **Missing Controls**: No baseline for the "nearest candidate wins" mechanism. No comparison against a random-choice subset-pair decoder.
4. **Killer Test**: Run the same $N$ with a random-assignment decoder. If the "Winner" remains statistically indistinguishable from random noise, the architecture is a hallucination.

**VERDICT: NEEDS-PATCH**
**HARD TEST**: Permutation test on $N=48$; prove the "M1 winner" outperforms a random seed across all 24-configs with $p < 0.05$.