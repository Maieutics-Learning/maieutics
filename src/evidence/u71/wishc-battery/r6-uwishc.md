1. **Confounds**: Lexicographic winner selection (clean $\to$ Q-score) masks the actual decoder performance. If "Clean" is a prerequisite, you aren't measuring the decoder; you're measuring a filter.
2. **Numbers**: $N=48$ is statistically insignificant for a 24-config blinded test. Margin-gain $\ge 0.05$ is arbitrary and likely noise-floor level.
3. **Missing Controls**: No baseline comparison against a random-choice decoder or a simple majority-vote ensemble. No ablation on the "pair-means" candidate set.
4. **Killer Test**: Run the same $N=48$ through a Zero-Shot Random Decoder. If the "Winner" doesn't outperform random by $>3\sigma$, the entire M1/M2 pipeline is a noise-fitting exercise.

**VERDICT: NEEDS-PATCH**
**FALSIFIER**: Permutation test on the 21 candidates. If the "nearest candidate" win-rate $\approx$ random chance, the subset-pair decoder is a hallucination.