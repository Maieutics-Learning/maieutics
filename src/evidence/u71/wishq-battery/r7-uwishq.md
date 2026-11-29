1. **Confounds**: The "healthy gate" (L==2 + hash) is a circular dependency. If the system is biased toward the single-label output required for the gate, it cannot realistically "discover" the set-recall required for the wishlist. You are testing a constraint, not a capability.

2. **Numbers**: $N=48$ (24+24) is statistically insignificant for proving a systemic "blindness" vs. a stochastic failure. Margin $\ge 0.05$ is an arbitrary threshold that doesn't prove confidence, only lack of absolute uncertainty.

3. **Missing Controls**: No baseline for "unhealthy" gates. No control for prompt sensitivity (S1/S2/S3) which could trigger the "NONE" flip regardless of the Q-COMP construction.

4. **Killer Test**: Force a binary choice between two contradictory "single-label" prompts using the same $\text{g0}/\text{g1}$ weights. If it flips to "NONE" there, your "wishlist" result is a generic failure mode, not a tool-use trigger.

**Verdict: NEEDS-PATCH**
**Falsifier**: Run the same M1/M2 sequence on a non-contradictory (single-class) input. If `NONE` still flips, the effect is a prompt-leak/formatting error, not a logic-driven tool-call.