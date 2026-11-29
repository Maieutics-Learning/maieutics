1. **Confounds**: Lexicographic winner selection (Clean $\rightarrow$ Q-score) creates a selection bias. "Clean-only" gating masks failure rates of the subset-pair decoder; you aren't measuring robustness, only survivors.
2. **Numbers**: $N=48$ is statistically insignificant for a 24-config blinded study. Power is nonexistent. $k$ summation is window dressing for low-sample variance.
3. **Missing Controls**: No baseline random-choice control for the "nearest candidate" logic. No ablation of the "relook" mechanism.
4. **Killer Test**: Run the same 48 samples through a random-choice selector. If the "winner" decoder does not statistically outperform random chance at $p < 0.05$, the entire M1/M2 framework is noise.

**Verdict: NEEDS-PATCH**
**Hardest Falsifier**: Permutation test on the 24-config hashed set to prove the "winner" isn't just the luckiest seed.