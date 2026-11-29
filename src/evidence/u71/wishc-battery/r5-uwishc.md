1. **Confounds**: Lexicographic winner selection (clean -> Q-score) creates a massive selection bias. "Clean-only" gating ignores the noise floor of the 12/12 requirement.
2. **Numbers**: N=48 is statistically insignificant for a 24-config blinded study. Margin-gain $\ge 0.05$ is arbitrary and lacks a confidence interval.
3. **Missing Controls**: No baseline for "nearest candidate wins" (E subset-pair). No random-chance baseline for the subset-pair decoder.
4. **Killer Test**: Run a permutation test on the labels. If the "winner" doesn't significantly outperform a random shuffle of the 21 candidates across the 4000+k seeds, the architecture is noise.

**VERDICT: NEEDS-PATCH**
**FALSIFIER**: Replace "nearest candidate wins" with a random candidate selector; if $\Delta$ performance $< 2\sigma$, the decoder is a random walk.