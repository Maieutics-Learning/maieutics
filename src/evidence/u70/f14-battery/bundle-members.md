# Archival bundle: src/evidence/u70/f14-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-v11-confirm.md bytes=813 sha1=669c5f068434b0a4bf2ab244f092bf0c33376d6c
# - dc2-v11-confirm.md bytes=749 sha1=9e31dc5eb954399960264d8eda72c6fc04be7ac0
# - r1-retrain-vs-reeval.md bytes=854 sha1=1c9b0b3ae4f019783cd6a6c6b9e130b54bf96636
# - r10-alternative.md bytes=1453 sha1=5ad67b796d4934b1090a275fb6553fc4da0b9800
# - r2-metric-tests.md bytes=906 sha1=cdacc5d9d6b87f2a9ee4ad478eccb5513ac699d0
# - r3-boundary.md bytes=1129 sha1=73d189385d733ff8b164f31ea1fc8e57e018c02f
# - r4-bars.md bytes=978 sha1=455bceaa137838cd8bb0edc7c62eecd0eff6862e
# - r6-heldout-reuse.md bytes=882 sha1=5ae710e9d1741c4e630e7ea9d6aa4cec6051b8a5
# - r7-oracle-reuse.md bytes=1002 sha1=e7312c3c150f30beba43f4d09be27c6eb7bbe34b
# - r8-scope.md bytes=811 sha1=78452c4c4782c7261070ce9a8bea7d25914d4c86
# - r9-halts.md bytes=1044 sha1=4c5d6064457d10016d5c8bee20a30ee139bbcf7b
# - re1-v11-reclose.md bytes=856 sha1=78363505aadb7d1db4cbd2aa113487ed30e50cf0
# - re2-v11-reclose.md bytes=1238 sha1=eebf3174543656af8040f8c7d7f9aeed9bf0209a
# - re3-v11-reclose.md bytes=1375 sha1=9c5d2a389c5cdd3a407aab2b8cd4d9ecdb91c010
# - re4-v11-reclose.md bytes=1181 sha1=43b1da62ec6c944ff3e1e72c7608ac2f71f49cef
# Count: 15

@@@BEGIN FILE dc1-v11-confirm.md bytes=813 sha1=669c5f068434b0a4bf2ab244f092bf0c33376d6c @@@
# F14 confirm dc1

1. **STANDS.** The demand for $z \perp q$ at every trajectory step is a **category error** given the stated architecture. 

2. **RATIONALE.** The proposal explicitly defines a "read-point boundary" intervention. By design, the recurrence carries $q$ forward to maintain state consistency; the intervention occurs strictly at the output read. Demanding $z \perp q$ *during* the trajectory would necessitate a "trajectory-rewrite" (which was explicitly rejected in the proposal). 

3. **CONSISTENCY.** The validity of the intervention is verified by the T7/T8b gates, which assert that the **metric-path head inputs** (the read point) are clean-z and independent of $q$. Since the "leak" is tested and negated at the point of measurement, the internal carrying of $q$ is irrelevant to the claim.
@@@END FILE dc1-v11-confirm.md @@@

@@@BEGIN FILE dc2-v11-confirm.md bytes=749 sha1=9e31dc5eb954399960264d8eda72c6fc04be7ac0 @@@
# F14 confirm dc2

1. **CONSISTENT.** Per-seed early-HALT on the first train-clean replication mismatch is the only logically sound way to enforce $F13$ (0 mismatches). Without a failure limit, any single bit-flip in a deterministic engine is a catastrophic failure of the "exact" claim.

2. **RESIDUAL (Reviewer Error).** The "held-out-void" claim is a reviewer error. If the eval uses train weights, it is a validation check, not a void. The proposal correctly rejects this claim (r6) to maintain the integrity of the intervention.

3. **STANDS.** The proposal is technically sound. It moves the intervention from a helper function to the actual metric path, verified by T7/T8/T8b. This closes the gap between "tested helper" and "executed code."
@@@END FILE dc2-v11-confirm.md @@@

@@@BEGIN FILE r1-retrain-vs-reeval.md bytes=854 sha1=1c9b0b3ae4f019783cd6a6c6b9e130b54bf96636 @@@
# F14 battery r1 (eval-only change: does retraining vs re-evaluating filed weights smuggle anything; is replication sanity expect-0 sound)

1. **Verdict: STANDS.** The protocol isolates the variable (eval-path edit) by freezing the weights (F12-exact) and the training regime. By retraining and re-evaluating, the author establishes a "clean" baseline for the new metric, preventing the "smuggling" of performance gains from a flawed evaluation of existing weights.

2. **Hardest Falsifier:** The **Train-Clean Replication Sanity**. If the `train-clean` eval of the F12-exact retrains deviates by even one bit from the filed F12 results, the "training is identical" claim is falsified. This proves the environment/engine is unstable or the "exact" seed/stream reproduction is flawed, rendering the subsequent TRUE-shuffled deltas mathematically suspect.
@@@END FILE r1-retrain-vs-reeval.md @@@

@@@BEGIN FILE r10-alternative.md bytes=1453 sha1=5ad67b796d4934b1090a275fb6553fc4da0b9800 @@@
# F14 battery r10 (alternative: one rival mechanism for any F14 outcome plus cheapest killer test)

1. **Verdict**: NEEDS-PATCH.
2. **Hardest Test/Falsifier**: **Cross-Seed Distributional Shift (CSS).**
Since F14 relies on "F12-exact" training but changes the evaluation metric to a "TRUE" shuffle, the only way to prove the result is an inherent property of the latent state (and not a fluke of the 20-seed sample) is to test the model on a completely disjoint set of seeds (e.g., seeds 40–60) using the TRUE metric. If the "TRUE gap" collapses or shifts significantly compared to the F12-exact training seeds, the "TRUE intervention" is not capturing a generalizable mechanism, but is instead overfitting to the specific noise of the F12/F13 seed-set.

3. **Rival Mechanism**: **Residual Posterior Leakage.** The model may not be using the "TRUE" shuffled latent, but instead leveraging a high-dimensional, non-linear correlation between the partial shuffle and the remaining posterior $q$, which survives the "TRUE" removal because the GRU's hidden state still contains traces of the original trajectory.
4. **Cheapest Killer Test**: **Zero-Shot Latent Ablation.** Replace the GRU hidden state at the evaluation point with a zero-vector. If the "TRUE gap" persists, the model is using an observation-based shortcut, not the latent state. If the gap vanishes, the "TRUE" result is still vulnerable to the Residual Posterior Leakage mentioned above.
@@@END FILE r10-alternative.md @@@

@@@BEGIN FILE r2-metric-tests.md bytes=906 sha1=cdacc5d9d6b87f2a9ee4ad478eccb5513ac699d0 @@@
# F14 battery r2 (metric-path tests: do T7/T8 prove the intervention landed; what leak could survive both)

1. **Verdict: NEEDS-PATCH**

2. **Hardest Falsifier: T8-T7 Logic Gap.**
T7 asserts the output is one-hot (z-part), and T8 asserts that the `u70nEval` output matches a manual call to `u70nApplyShuffle`. However, if `u70nEval`'s internal shuffle branch is simply broken (e.g., returning a constant or a mirrored failure), and the "manual" helper is also broken in the same way, T8 passes vacuously. 

To prove the intervention *actually* landed, you need a **cross-implementation check**: compare the output of the "fixed" `u70nEval` against a known-good, independent reference implementation of the TRUE shuffle (one that doesn't rely on the `u70nApplyShuffle` helper). Without this, T7/T8 only prove the code is internally consistent in its error, not that the "partial" leak (`+ c.q[k]`) is gone.
@@@END FILE r2-metric-tests.md @@@

@@@BEGIN FILE r3-boundary.md bytes=1129 sha1=73d189385d733ff8b164f31ea1fc8e57e018c02f @@@
# F14 battery r3 (boundary: is clean-history read-point the right claim, or is trajectory-rewrite owed)

1. **Verdict:** NEEDS-PATCH.

2. **Hardest Falsifier:** The "Clean-History" claim is a logical ghost. Because the intervention occurs at the *read-point* (`u70nEval`) and not during the *trajectory-generation* (`u70nStep`), the model is being tested on its ability to ignore a corrupted latent state while relying on a history that was generated *without* that corruption. 

If the model utilizes any form of implicit state-tracking or "shadow" memory of the latent trajectory, the "clean-history" is not a control; it is a leak. To falsify the "read-point" claim, you must run a **Trajectory-Rewrite** arm: force the shuffle at every step of the trajectory generation. If the "read-point" intervention (F14) shows a gap but the "trajectory-rewrite" (Symmetry) collapses the gap to zero, the model wasn't "inferring the hidden state"—it was merely detecting the presence/absence of a specific mutation at the final read. Without the rewrite arm, you cannot distinguish between "latent inference" and "mutation detection."
@@@END FILE r3-boundary.md @@@

@@@BEGIN FILE r4-bars.md bytes=978 sha1=455bceaa137838cd8bb0edc7c62eecd0eff6862e @@@
# F14 battery r4 (bars: is gap>=0.05 fair on the TRUE metric, or does pure shuffle demand a re-derived bar)

1. **Verdict: NEEDS-PATCH**

2. **Falsifier:** The "TRUE" metric (pure shuffle) removes the posterior $q$—the very signal the model previously used to "cheat" the partial-shuffle gap. By shifting from a partial to a pure intervention, the baseline difficulty increases. Using the F11 bar ($\ge 0.05$) on the TRUE metric is an apples-to-oranges comparison; the model is now fighting a harder intervention. If the TRUE gap falls to $0.03$ while the partial was $0.06$, the model is not "failing" to learn—it is simply facing a more rigorous metric.

3. **Requirement:** A re-derived bar is mandatory. You cannot use a "partial-leak" benchmark to judge a "zero-leak" intervention. Without a baseline established specifically on the `u70nApplyShuffle` logic, the $\ge 0.05$ bar is an arbitrary number that ignores the mathematical shift in the intervention's severity.
@@@END FILE r4-bars.md @@@

@@@BEGIN FILE r6-heldout-reuse.md bytes=882 sha1=5ae710e9d1741c4e630e7ea9d6aa4cec6051b8a5 @@@
# F14 battery r6 (held-out reuse: are seeds 20..39 still valid held-out after F13 spent them)

1. **Verdict: NEEDS-PATCH.**
2. **Falsifier:** The "held-out" status of seeds 20..39 is computationally void. F13 already executed an evaluation loop over these seeds using a "partial" metric that shared the same latent-space read-point as the "TRUE" metric. Because the model weights are frozen (F12-exact), the only difference between F13 and F14 is the removal of `c.q` (the posterior) from the shuffle branch. 

If the "leak" is simply the posterior being passed through, F14 is not testing a held-out set; it is performing a post-hoc ablation on a known-spent dataset. To be a valid held-out test, the data must be unseen by the *metric* as well as the *weights*. F13 already "saw" the trajectories of seeds 20..39 to calculate the partial gap. You are re-testing the same samples.
@@@END FILE r6-heldout-reuse.md @@@

@@@BEGIN FILE r7-oracle-reuse.md bytes=1002 sha1=e7312c3c150f30beba43f4d09be27c6eb7bbe34b @@@
# F14 battery r7 (oracle reuse: is citing F13 ceiling without recompute sound)

1. **Verdict: STANDS.**
The proposal is technically sound because the oracle ceiling is a property of the *task* (the Bayesian limit of the hidden state given the observations), not a property of the *intervention* (partial vs. TRUE shuffle). Since the oracle is defined by the ground-truth context and the observation stream, the ceiling remains constant regardless of whether the neural probe is measuring a partial or a true latent intervention.

2. **Hardest Falsifier: The "Oracle-Leak" Divergence.**
Run a "Perfect Oracle" under the TRUE-shuffle intervention. If the TRUE-shuffle oracle’s `ctxAcc` or `ECE` deviates from the F13 partial-shuffle oracle by $>0.01$, the "task" has fundamentally changed, rendering the F13 ceiling invalid. If the oracle is truly an oracle of the *context*, the intervention method (how we mask the latent) should not shift the theoretical maximum performance of a Bayesian observer.
@@@END FILE r7-oracle-reuse.md @@@

@@@BEGIN FILE r8-scope.md bytes=811 sha1=78452c4c4782c7261070ce9a8bea7d25914d4c86 @@@
# F14 battery r8 (scope: any second variable smuggled in)

1. **Verdict:** NEEDS-PATCH.

2. **Hardest Falsifier:** The "Replication Sanity" check (Train-Clean vs. Filed F12) is insufficient to prove the absence of smuggled variables if the weights were modified *after* F12 but *before* the F14 run. Since F14 changes the evaluation logic (the "read point") but not the training objective, any "improvement" in results could be attributed to the new metric rather than the intervention. To falsify the claim that training is F12-exact, you must provide a **cryptographic hash (SHA-256) of the model weights** generated immediately after the F12/F13 runs and compare them to the weights used in the F14 evaluation. Without weight-level provenance, "same-engine" is a narrative claim, not a technical constraint.
@@@END FILE r8-scope.md @@@

@@@BEGIN FILE r9-halts.md bytes=1044 sha1=4c5d6064457d10016d5c8bee20a30ee139bbcf7b @@@
# F14 battery r9 (halts: what stops a bad run)

1. **Verdict:** NEEDS-PATCH.

2. **Hardest Falsifier:** The "Replication Sanity" check. You claim `train-clean` eval vs filed F12 must be bit-identical (delta = 0). However, F14 changes the `u70nEval` logic (replacing inline shuffle with a helper call). If the `train-clean` path (where `zShuffle` is false) is truly decoupled from the shuffle branch, it passes. But if any shared state or global flag in `u70nEval` is touched by the new T7/T8 logic or the refactored helper, bit-identity fails. More critically, if the "partial" vs "TRUE" distinction relies on a subtle floating-point difference in how `zoh` is assembled, the "0 mismatch" claim is a fragile proxy for training identity.

3. **Halt Logic:** The T7/T8 gates are a necessary but insufficient stop. A "bad run" (e.g., subtle weight drift during the 20 retrains) would pass T7/T8 but fail replication sanity, triggering a BROKEN state. The system lacks a "mid-wave" halt; it's all-or-nothing, risking 80 evals on corrupted weights.
@@@END FILE r9-halts.md @@@

@@@BEGIN FILE re1-v11-reclose.md bytes=856 sha1=78363505aadb7d1db4cbd2aa113487ed30e50cf0 @@@
# F14 re-close re1 (re-close T8b: can a leak pass T7+T8+T8b together)

1. **Verdict:** NEEDS-PATCH.
2. **Residual:** The "independent recompute" (T8b) fails to logically close the leak if the underlying `u70nEval` logic still relies on the same corrupted state-update sequence. While T8b verifies that the *output* of the shuffle branch matches a clean reference, it does not prove that the *input* to that branch (the trajectory state) was not already contaminated by the `+q` leak during the forward pass. If the leak is additive and persistent across the trajectory, a "pure" shuffle at the final read-point merely masks a corrupted state. T8b is a check on the *shuffler*, not a check on the *trajectory's purity*. To close this, you need a T-test asserting the state vector $\mathbf{z}$ is orthogonal to $\mathbf{q}$ at every step of the metric path.
@@@END FILE re1-v11-reclose.md @@@

@@@BEGIN FILE re2-v11-reclose.md bytes=1238 sha1=eebf3174543656af8040f8c7d7f9aeed9bf0209a @@@
# F14 re-close re2 (re-close early-HALT: does per-seed ordering stop a bad wave)

**VERDICT: NEEDS-PATCH**

1. **Residual:** The "Independent Recompute" (T8b) is logically sound but the **Early-HALT** mechanism is critically underspecified. You claim per-seed `train -> clean -> check` prevents "bad waves" without adding judgment, yet you provide no formal halting criterion (e.g., a specific threshold of failures before the entire wave is voided). Without a hard-coded failure limit, "HALT" becomes a discretionary judgment call, smuggling a second variable into the execution phase.

2. **Technical Critique:** 
    - **Replication Sanity:** Expecting exactly 0 mismatches on CPU Float64/mulberry32 is sound.
    - **Intervention:** T7/T8b effectively isolate the metric path from the helper. 
    - **Oracle:** Reusing F13's ceiling is acceptable as the intervention is eval-only.
    - **Held-out:** Seeds 20..39 remain valid provided the "no-learning-at-eval" gloss is strictly enforced via the read-point boundary.

**Hardest Falsifier:** A "pass" on T8b that still exhibits a gap $\ge 0.05$ on the TRUE metric would invalidate the C2-partial diagnosis, proving the leak is not just a coding error but a structural model failure.
@@@END FILE re2-v11-reclose.md @@@

@@@BEGIN FILE re3-v11-reclose.md bytes=1375 sha1=9c5d2a389c5cdd3a407aab2b8cd4d9ecdb91c010 @@@
# F14 re-close re3 (re-close glosses: boundary, bar-direction, independence, freshness, hashes)

1. **NEEDS-PATCH**
2. **Residual:** Metric-path verification (T7/T8/T8b). While the proposal moves from "helper-test" to "metric-path-test," it relies on a "black-box" assertion of the `u70nEval` call site. The hardest falsifier is a **silent leak**: if the inline shuffle branch is not fully excised (or if a global state variable persists the original posterior `q` across calls), T7/T8 could pass via fluke or specific seed alignment while the actual gap measurement remains contaminated. A strict byte-diff audit of the `u70nEval` function is required before any weights are processed; the "independent recompute" (T8b) is a necessary but insufficient guard against transient state leaks in the JS engine.

**Technical Critique:**
- **Causal Isolation:** F12-exact training preserves the weights, but the "TRUE intervention" is purely an eval-time shift. This is valid for isolating the intervention, provided the "read-point" boundary is strictly enforced.
- **Oracle Reuse:** Citing F13's ceiling is sound since the oracle is independent of the neural model's internal state.
- **Held-out Validity:** Seeds 20..39 are spent; however, since F14 is a re-grading of the same weights on the same data, "reuse" is not leakage—it is the definition of a controlled experiment.
@@@END FILE re3-v11-reclose.md @@@

@@@BEGIN FILE re4-v11-reclose.md bytes=1181 sha1=43b1da62ec6c944ff3e1e72c7608ac2f71f49cef @@@
# F14 re-close re4 (re-close rejections: rewrite-arm, bar-move, inverted-shuffle, heldout-void, SHA-churn, new-seed arms)

1. **NEEDS-PATCH**.
2. **Residual:** The "Independent Recompute" (T8b) is a verification of implementation, not a falsifier of the underlying claim. The hardest remainder is the **Held-out Validity Gap**. Seeds 20..39 were already "spent" in F13 to measure a partial-shuffle collapse. Using them again for F14 to measure a TRUE-shuffle collapse is a repeated-sample violation. To be scientifically sound, F14 requires a fresh, unseen held-out set to prove the intervention generalizes beyond the F13-contaminated set.

**Technical Critique:**
- **Smuggling:** Retraining F12-exact weights is safe, but re-evaluating them on the same seeds (20..39) that showed degradation in F13 creates a dependency. You are testing if the "fix" works on a dataset the model's failure was already quantified against.
- **Metric Path:** T7/T8b effectively kill the "leak" hypothesis. If T8b passes, the `+q` artifact is gone.
- **Symmetry:** The claim that "training is identical" isolates the variable to the eval-branch, which is the only valid way to close F13's failure.
@@@END FILE re4-v11-reclose.md @@@
