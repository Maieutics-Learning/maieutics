# Archival bundle: src/evidence/u71/wishc-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-uwishc11.md bytes=210 sha1=ac8f45f30f490b9ecad4d3621b80bc946b3764ca
# - dc2-uwishc11.md bytes=298 sha1=1a7242b85b3f6d33cdb5c86eb5796cc5d3e439b4
# - r1-uwishc.md bytes=820 sha1=f73e54c9b67b16592c15c71939c2708da3a844c2
# - r10-uwishc.md bytes=914 sha1=1282542d8749bc45f463781e2b5c2bce793f8c79
# - r2-uwishc.md bytes=914 sha1=96fc6b4bb4974a7e6a0ac903bf1156ba24a4bc64
# - r3-uwishc.md bytes=867 sha1=02f5a9868a6f5f9a487b7896cba13df22cc87758
# - r4-uwishc.md bytes=782 sha1=a42b75231aea71f1a59c086d5cc9a04c915319e0
# - r5-uwishc.md bytes=833 sha1=b26b2389671accc79d37b3daa18d0a9e48efcd8b
# - r6-uwishc.md bytes=885 sha1=ef25d4db4116e904eb518063f9dd7742d89dcd03
# - r7-uwishc.md bytes=952 sha1=332692b599f1dfee980e3c2d9057f96869cb170a
# - r8-uwishc.md bytes=804 sha1=59461f74099a076c9da93f50aab88e58b9e949a2
# - r9-uwishc.md bytes=820 sha1=ce1d0dfb941c740fe179c9e607df72730665dea4
# - re1-uwishc11.md bytes=448 sha1=1a52dd5aca0ab64018b1c7330f2b06eaab359465
# - re2-uwishc11.md bytes=219 sha1=787a2b33076d1aefa4e948785da0c140f6d6fe4a
# - re3-uwishc11.md bytes=311 sha1=de549f78fa9d26eb9a4ff45720812062d76ad7be
# - re4-uwishc11.md bytes=239 sha1=5d9c0219a4134c8ef41c150bd474d0862daa3891
# Count: 16

@@@BEGIN FILE dc1-uwishc11.md bytes=210 sha1=ac8f45f30f490b9ecad4d3621b80bc946b3764ca @@@
1. CONSISTENT.
2. The "thin-n" risk is mitigated by the 12/12 clean bar and null-comparison stringency. Since no gate-leak or specification breach is identified in the residuals, the current adjudication holds.
@@@END FILE dc1-uwishc11.md @@@

@@@BEGIN FILE dc2-uwishc11.md bytes=298 sha1=1a7242b85b3f6d33cdb5c86eb5796cc5d3e439b4 @@@
1. CONSISTENT.
2. The probe's stringency is anchored by the null-comparison and clean 12/12 bar; the "permissive" margin is a tie-break, not a primary classifier, meaning it cannot independently introduce a false positive if the residuals are priced. No structural leakage or spec-break identified.
@@@END FILE dc2-uwishc11.md @@@

@@@BEGIN FILE r1-uwishc.md bytes=820 sha1=f73e54c9b67b16592c15c71939c2708da3a844c2 @@@
1. **Confounds**: Lexicographic winner selection (`clean->Q-score`) masks the actual decoder performance. If "clean" is a prerequisite for the Q-score, you are measuring a filter, not a decoder.
2. **Numerical Failure**: $N=48$ is statistically insignificant for a 24-config blinded study. Power is nonexistent; results are noise-driven.
3. **Missing Controls**: No baseline "random-guess" or "majority-vote" control for the subset-pair decoder.
4. **Cheap Killer**: Run a permutation test on the `M1` winner. With $N=48$ and 21 candidates, the probability of a fluke "winner" is trivially high.

**Verdict: NEEDS-PATCH**
**Hardest Test**: Cross-validate the M1 winner against a shuffled label set. If the "winner" still outperforms the baseline on shuffled data, the architecture is capturing noise/leakage, not signal.
@@@END FILE r1-uwishc.md @@@

@@@BEGIN FILE r10-uwishc.md bytes=914 sha1=1282542d8749bc45f463781e2b5c2bce793f8c79 @@@
1. **Confounds**: Lexicographic winner selection (Clean $\rightarrow$ Q-score) masks the actual decoder performance. "Clean-only" gating creates a survivor bias; you aren't measuring a decoder, you're measuring a filter.
2. **Numerical Fail**: $N=48$ is statistically irrelevant for a 24-config blinded study. Power is nonexistent.
3. **Missing Controls**: No baseline random-decoder control. No "noise-only" input to verify the "Blocked-Unhealthy" gate isn't just a constant.
4. **Cheap Killer**: Run the same input through the "winner" decoder with a $0.1$ noise perturbation. If the subset-pair choice flips, the "nearest candidate" logic is an artifact of the quantization, not a learned representation.

**Verdict: NEEDS-PATCH**
**Hardest Test**: Permutation test on the 24-config hashed set. If the "winner" doesn't outperform a random shuffle of the same configs at $p < 0.05$, the entire pipeline is noise.
@@@END FILE r10-uwishc.md @@@

@@@BEGIN FILE r2-uwishc.md bytes=914 sha1=96fc6b4bb4974a7e6a0ac903bf1156ba24a4bc64 @@@
1. **Confounds**: Lexicographic winner selection (clean $\to$ Q-score) creates a survivor bias. "Clean" status is a prerequisite, not a variable; the $\text{margin-gain} \ge 0.05$ is an arbitrary threshold masking variance.
2. **Numbers**: $N=48$ is statistically insignificant for a 24-config blinded study. Seed counts ($4000+k$) are irrelevant noise if the sample size per arm is low.
3. **Missing Controls**: No baseline against a random-choice decoder. No ablation on the "subset-pair" candidate set (21 candidates) to prove the "pair-means" actually improve recovery over singles.
4. **Killer Test**: Run a permutation test on the $\text{margin-gain}$ across the 24 configurations. If $p > 0.05$, the "winner" is noise.

**VERDICT: NEEDS-PATCH**
**Falsifier**: Compare M1 winner against a "Random-Candidate" baseline. If the margin-gain is non-significant, the entire decoder architecture is a vanity metric.
@@@END FILE r2-uwishc.md @@@

@@@BEGIN FILE r3-uwishc.md bytes=867 sha1=02f5a9868a6f5f9a487b7896cba13df22cc87758 @@@
1. **Confounds**: Lexicographic winner selection (Clean $\rightarrow$ Q-score) creates a selection bias. "Clean-only" gating masks failure rates of the subset-pair decoder; you aren't measuring robustness, only survivors.
2. **Numbers**: $N=48$ is statistically insignificant for a 24-config blinded study. Power is nonexistent. $k$ summation is window dressing for low-sample variance.
3. **Missing Controls**: No baseline random-choice control for the "nearest candidate" logic. No ablation of the "relook" mechanism.
4. **Killer Test**: Run the same 48 samples through a random-choice selector. If the "winner" decoder does not statistically outperform random chance at $p < 0.05$, the entire M1/M2 framework is noise.

**Verdict: NEEDS-PATCH**
**Hardest Falsifier**: Permutation test on the 24-config hashed set to prove the "winner" isn't just the luckiest seed.
@@@END FILE r3-uwishc.md @@@

@@@BEGIN FILE r4-uwishc.md bytes=782 sha1=a42b75231aea71f1a59c086d5cc9a04c915319e0 @@@
1. **Confounds**: Lexicographic sorting (clean $\to$ Q-score) masks the actual performance of the subset-pair decoder. If clean is 12/12, Q-score is a tie-breaker, not a metric.
2. **Numbers**: $N=48$ is statistically insignificant for a 24-config blinded study. Power is nonexistent; results are noise.
3. **Missing Controls**: No baseline for the "nearest candidate wins" mechanism. No comparison against a random-choice subset-pair decoder.
4. **Killer Test**: Run the same $N$ with a random-assignment decoder. If the "Winner" remains statistically indistinguishable from random noise, the architecture is a hallucination.

**VERDICT: NEEDS-PATCH**
**HARD TEST**: Permutation test on $N=48$; prove the "M1 winner" outperforms a random seed across all 24-configs with $p < 0.05$.
@@@END FILE r4-uwishc.md @@@

@@@BEGIN FILE r5-uwishc.md bytes=833 sha1=b26b2389671accc79d37b3daa18d0a9e48efcd8b @@@
1. **Confounds**: Lexicographic winner selection (clean -> Q-score) creates a massive selection bias. "Clean-only" gating ignores the noise floor of the 12/12 requirement.
2. **Numbers**: N=48 is statistically insignificant for a 24-config blinded study. Margin-gain $\ge 0.05$ is arbitrary and lacks a confidence interval.
3. **Missing Controls**: No baseline for "nearest candidate wins" (E subset-pair). No random-chance baseline for the subset-pair decoder.
4. **Killer Test**: Run a permutation test on the labels. If the "winner" doesn't significantly outperform a random shuffle of the 21 candidates across the 4000+k seeds, the architecture is noise.

**VERDICT: NEEDS-PATCH**
**FALSIFIER**: Replace "nearest candidate wins" with a random candidate selector; if $\Delta$ performance $< 2\sigma$, the decoder is a random walk.
@@@END FILE r5-uwishc.md @@@

@@@BEGIN FILE r6-uwishc.md bytes=885 sha1=ef25d4db4116e904eb518063f9dd7742d89dcd03 @@@
1. **Confounds**: Lexicographic winner selection (clean $\to$ Q-score) masks the actual decoder performance. If "Clean" is a prerequisite, you aren't measuring the decoder; you're measuring a filter.
2. **Numbers**: $N=48$ is statistically insignificant for a 24-config blinded test. Margin-gain $\ge 0.05$ is arbitrary and likely noise-floor level.
3. **Missing Controls**: No baseline comparison against a random-choice decoder or a simple majority-vote ensemble. No ablation on the "pair-means" candidate set.
4. **Killer Test**: Run the same $N=48$ through a Zero-Shot Random Decoder. If the "Winner" doesn't outperform random by $>3\sigma$, the entire M1/M2 pipeline is a noise-fitting exercise.

**VERDICT: NEEDS-PATCH**
**FALSIFIER**: Permutation test on the 21 candidates. If the "nearest candidate" win-rate $\approx$ random chance, the subset-pair decoder is a hallucination.
@@@END FILE r6-uwishc.md @@@

@@@BEGIN FILE r7-uwishc.md bytes=952 sha1=332692b599f1dfee980e3c2d9057f96869cb170a @@@
1. **Confounds**: Lexicographic winner selection (`clean -> Q-score`) creates a dependency where Q-performance is ignored if clean-rates differ. "No abstain on E" forces a nearest-candidate win, introducing a floor effect/bias toward the center of the candidate distribution.
2. **Numbers**: $N=48$ is statistically insignificant for a 24-config blinded test with a margin-gain requirement of $0.05$. Power is nonexistent.
3. **Missing Controls**: No baseline comparison against a random-choice decoder or a simple majority-vote baseline.
4. **Killer Test**: Run the same seed/config sequence through a "Null Decoder" (random selection from the 21 candidates). If the M1 "winner" doesn't outperform random by $\ge 3\sigma$, the entire architecture is noise.

**VERDICT: NEEDS-PATCH**
**HARD TEST**: Permutation test on the 24-config M2 phase; if the "winner" is not statistically distinct from a random shuffle of configurations, the result is a fluke.
@@@END FILE r7-uwishc.md @@@

@@@BEGIN FILE r8-uwishc.md bytes=804 sha1=59461f74099a076c9da93f50aab88e58b9e949a2 @@@
1. **Confounds:** Lexicographic winner selection (clean $\rightarrow$ Q-score) masks actual decoder efficacy. If "clean" is a prerequisite, the Q-score is a conditional artifact, not a performance metric.
2. **Numbers:** $N=48$ is statistically irrelevant for a 24-config blind test. Margin-gain $\ge 0.05$ is arbitrary and lacks a significance baseline.
3. **Missing Controls:** No baseline random-choice decoder or "all-abstain" control to calibrate the "no abstain on E" constraint.
4. **Killer Test:** Run the same $N=48$ protocol using a random seed-shuffled label map. If the "winner" remains stable or the margin-gain persists, the result is noise-fitting.

**VERDICT: NEEDS-PATCH**
**FALSIFIER:** Permutation test on labels; if result $\approx$ artifact, the subset-pair decoder is a random walk.
@@@END FILE r8-uwishc.md @@@

@@@BEGIN FILE r9-uwishc.md bytes=820 sha1=ce1d0dfb941c740fe179c9e607df72730665dea4 @@@
1. **Confounds:** Lexicographic winner selection (clean -> Q-score) masks the actual decoder performance. "Clean 12/12" is a trivial prerequisite, not a metric of success.
2. **Numbers:** $N=48$ is statistically insignificant for a complex subset-pair decoder. The seed range ($4000+k$) is irrelevant noise.
3. **Missing Controls:** No baseline comparison against a random-choice or single-head decoder. No ablation of the "subset-pair" versus "single" candidates.
4. **Killer Test:** Run the same pipeline with shuffled labels. If the "winner" remains the same or the "margin-gain" persists, the entire architecture is overfit noise.

**Verdict: NEEDS-PATCH**
**Hardest Test:** Permutation Test (Label Shuffle) to prove the subset-pair decoder is extracting signal and not just maximizing the lexicographic tie-breaker.
@@@END FILE r9-uwishc.md @@@

@@@BEGIN FILE re1-uwishc11.md bytes=448 sha1=1a52dd5aca0ab64018b1c7330f2b06eaab359465 @@@
1. VERDICT: NEEDS-PATCH.
2. HOLE: The "uniform-21 with teeth" baseline is insufficient to prevent leakage given the exact permutation p descriptive. If p is known or recoverable, the E-subset-pair candidates are effectively cherry-picked, rendering the n=12 graph sample size statistically irrelevant. The margin 0.05 tie-break is too permissive for N=48 node gloss; it fails to distinguish true signal from stochastic noise in the E-floor pricing.
@@@END FILE re1-uwishc11.md @@@

@@@BEGIN FILE re2-uwishc11.md bytes=219 sha1=787a2b33076d1aefa4e948785da0c140f6d6fe4a @@@
1. NEEDS-PATCH.
2. Sample size n=12 is statistically insignificant for a permutation-based descriptive analysis; the risk of a False Positive is too high to validate the E-floor price against a uniform-21 NULL baseline.
@@@END FILE re2-uwishc11.md @@@

@@@BEGIN FILE re3-uwishc11.md bytes=311 sha1=de549f78fa9d26eb9a4ff45720812062d76ad7be @@@
1. NEEDS-PATCH.
2. Sample size n=12 is statistically insignificant for claiming robustness across a graph-gloss set; the E-floor pricing mechanism introduces a latent bias that risks over-fitting to the specific 21-candidate subset, rendering the "clean-only" gate a tautology rather than a rigorous validation.
@@@END FILE re3-uwishc11.md @@@

@@@BEGIN FILE re4-uwishc11.md bytes=239 sha1=5d9c0219a4134c8ef41c150bd474d0862daa3891 @@@
1. NEEDS-PATCH.
2. Sample size (n=12) is statistically insignificant for a 48-node graph complexity; the E subset-pair validity is likely an artifact of overfit or noise rather than a robust signal, regardless of the NULL-uniform baseline.
@@@END FILE re4-uwishc11.md @@@
