1. **Confounds**: Lexicographic winner selection (Clean $\rightarrow$ Q-score) masks the actual decoder performance. "Clean-only" gating creates a survivor bias; you aren't measuring a decoder, you're measuring a filter.
2. **Numerical Fail**: $N=48$ is statistically irrelevant for a 24-config blinded study. Power is nonexistent.
3. **Missing Controls**: No baseline random-decoder control. No "noise-only" input to verify the "Blocked-Unhealthy" gate isn't just a constant.
4. **Cheap Killer**: Run the same input through the "winner" decoder with a $0.1$ noise perturbation. If the subset-pair choice flips, the "nearest candidate" logic is an artifact of the quantization, not a learned representation.

**Verdict: NEEDS-PATCH**
**Hardest Test**: Permutation test on the 24-config hashed set. If the "winner" doesn't outperform a random shuffle of the same configs at $p < 0.05$, the entire pipeline is noise.