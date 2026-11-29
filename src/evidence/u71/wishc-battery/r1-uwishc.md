1. **Confounds**: Lexicographic winner selection (`clean->Q-score`) masks the actual decoder performance. If "clean" is a prerequisite for the Q-score, you are measuring a filter, not a decoder.
2. **Numerical Failure**: $N=48$ is statistically insignificant for a 24-config blinded study. Power is nonexistent; results are noise-driven.
3. **Missing Controls**: No baseline "random-guess" or "majority-vote" control for the subset-pair decoder.
4. **Cheap Killer**: Run a permutation test on the `M1` winner. With $N=48$ and 21 candidates, the probability of a fluke "winner" is trivially high.

**Verdict: NEEDS-PATCH**
**Hardest Test**: Cross-validate the M1 winner against a shuffled label set. If the "winner" still outperforms the baseline on shuffled data, the architecture is capturing noise/leakage, not signal.