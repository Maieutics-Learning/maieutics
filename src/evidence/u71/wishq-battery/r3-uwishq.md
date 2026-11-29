1. **Confounds**: The "Healthy Gate" (12 clean L==2) is a circular dependency. Using the same architecture to both fail the Q-COMP (by construction) and then "solve" it via M2 search creates a leakage path where the model may simply be pattern-matching the failure state rather than utilizing the tool.

2. **Numerical Failure**: `N=48` (24+24) across 6 graphs is statistically insignificant. A sample size of 6 for the Q trial cannot distinguish between a structural "blindness" and stochastic noise/jitter ($N(0, 0.02)$).

3. **Missing Controls**: No baseline for "Sane-M". You lack a control group using a known-capable head to prove that the "NONE" result in M1/M2 is due to the "impossible" question and not a failure of the translator or the 5-key JSON air-gap.

4. **Cheapest Killer Test**: Run a **Symmetry Probe**. Swap the $c0$ plane and $c1$ sphere-patch labels. If the model's "confident-wrong" response remains identical, it is blind to the geometry and merely overfitting the prompt's "impossible" framing.

**Verdict: NEEDS-PATCH**
**Hardest Test**: A randomized "Possible-Question" set (single object) interleaved with Q-COMPs; if the model cannot maintain 100% accuracy on single-objects while failing Q-COMPs, the "blindness" is actually general incompetence.