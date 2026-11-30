# Want v1.1 delta dr2

1. **Verdict: STANDS.** The delta is a pure-input shift. By freezing FEEL thresholds and maintaining the v1.0 logic, you have isolated the variable to the query margin. The transition from synthetic gaps (0.34+) to margin-matched gaps (0.094) is the only path to trigger the ASK condition without altering the decision boundary.

2. **Calibration Honesty:** Pooled-gap calibration is honest provided the $\sigma$ is applied globally to the stream ($9300+k$) rather than per-seed. Since the filed $Q$ is $\sim 0.094$ and the target band is $0.05\text{--}0.15$, the "luck" of individual seeds is marginalized by the $N=12$ composite requirement.

3. **Hardest Falsifier:** The "Lucky Seed" Hypothesis. If $\text{ASK} \ge 9/12$ is achieved, the falsifier is that the pooled-gap calibration was insufficient and specific seeds in the $9300+k$ range naturally fell into the $0.05\text{--}0.15$ window regardless of the $\sigma$ scaling. This is mitigated if clean/sick remain $0/12$.
