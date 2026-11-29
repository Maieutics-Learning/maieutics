1. **Confounds:** Lexicographic winner selection (clean -> Q-score) masks the actual decoder performance. "Clean 12/12" is a trivial prerequisite, not a metric of success.
2. **Numbers:** $N=48$ is statistically insignificant for a complex subset-pair decoder. The seed range ($4000+k$) is irrelevant noise.
3. **Missing Controls:** No baseline comparison against a random-choice or single-head decoder. No ablation of the "subset-pair" versus "single" candidates.
4. **Killer Test:** Run the same pipeline with shuffled labels. If the "winner" remains the same or the "margin-gain" persists, the entire architecture is overfit noise.

**Verdict: NEEDS-PATCH**
**Hardest Test:** Permutation Test (Label Shuffle) to prove the subset-pair decoder is extracting signal and not just maximizing the lexicographic tie-breaker.