1. **Confounds**: Lexicographic winner selection (`clean -> Q-score`) creates a dependency where Q-performance is ignored if clean-rates differ. "No abstain on E" forces a nearest-candidate win, introducing a floor effect/bias toward the center of the candidate distribution.
2. **Numbers**: $N=48$ is statistically insignificant for a 24-config blinded test with a margin-gain requirement of $0.05$. Power is nonexistent.
3. **Missing Controls**: No baseline comparison against a random-choice decoder or a simple majority-vote baseline.
4. **Killer Test**: Run the same seed/config sequence through a "Null Decoder" (random selection from the 21 candidates). If the M1 "winner" doesn't outperform random by $\ge 3\sigma$, the entire architecture is noise.

**VERDICT: NEEDS-PATCH**
**HARD TEST**: Permutation test on the 24-config M2 phase; if the "winner" is not statistically distinct from a random shuffle of configurations, the result is a fluke.