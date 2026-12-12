# Fresh-eyes Big-Monty-port v1.0 — staff trio (MATH/IMPL/ALT, 2026-12-04, backend live) → 3x NEEDS-PATCH → v1.1

## Raw replies (verbatim, sealed)
### MATH
1. **Statistical Coherence:** E0-100% is a binary gate, not a claim, which is sound. However, 95% Wilson is for binomial proportions; applying it to Fisher contrasts (difference of proportions) without a Delta-method or bootstrap correction for the variance of the difference is a mathematical lapse.
2. **Port-Acceptance:** Coherent. Decoupling "shape reproduction" (distributional similarity) from "accuracy" (point-estimate) allows for stability validation without performance inflation.
3. **N3 Power:** Insufficient. A grid sweep on n>=60 fresh exams lacks the power for 2-sigma separability, especially for "clean-abstain > 0.5." You are chasing a high-confidence signal with a sample size that will likely collapse into the noise floor of the calibration exams.

**Hardest Test:** N3's 2-sigma separability check on a n=60 sample-expect a Type II error (false pass) due to insufficient power.
### IMPL
1. **Verdict: NEEDS-PATCH.** While the logic is sound, the "adapter-side" implementation creates a systemic risk of silent failure if the adapter lacks a hard-stop interrupt mechanism.

2. **Control Enforcement:** P0s (determinism, jitter, etc.) are enforceable as pre-flight checks, but "zero-input" and "dead-trace" require kernel-level hookups, not just adapter-side logging, to prevent silent leakage.

3. **Firewall/Steering:** Implementable. By restricting N3 sweeps to RECORD_ONLY and disabling reflection, you prevent the model from steering its own weights.

4. **Gating:** The design lacks an explicit "Kill-Switch" for the N-series. If P0 fails, the adapter must physically block the call, not just log the failure.

5. **Hardest Trap:** **The Provenance-Log mismatch.** In v0.58.0, asynchronous logging often leads to "log-drift" where TRACE-shape rows misalign with the actual kernel execution order, rendering the audit trail useless for debugging non-deterministic spikes.
### ALT
1. **Rival Mechanism**: Time smear. The design prioritizes "shape reproduction" over accuracy, which is a classic symptom of the model learning to mimic the temporal decay/smear of the training distribution rather than the underlying signal.

2. **Killer Test**: Constant morphology probe. Feed the system a static, non-decaying signal across the entire temporal window. If the predictor still outputs a "shape" consistent with the training distribution's decay curve, the design is overfitting to the clock, not the data.

3. **Containment**: No. The design focuses on "TS-jitter" and "determinism," which manage noise/reproducibility but do not decouple the predictor from the global temporal bias.

4. **Verdict**: NEEDS-PATCH. Without a morphology-invariant baseline, your "shape reproduction" is likely just a fancy way of measuring a time-smear artifact.

## Adjudication (owner)
- MATH Wilson-difference lapse: ADOPT — Wilson per cell + Newcombe difference-CIs, Fisher as second view. N3 power: ADOPT as framing — n>=60 minimum with disclosed Type II risk, larger n if budget permits.
- IMPL kill-switch: ADOPT — N1/N2/N3 assert P0 PASS hash or refuse (physical block). Zero-input/dead-trace clarified adapter-side (no fork): clean/random reference exams + 27-dead-cell raw dumps. Provenance drift: ADOPT — per-row seqnos + capture index + monotonicity fail-closed check.
- ALT time-smear + constant-morphology probe: ADOPT — static-signal control added to P0; pairs with TS-jitter to decouple clock from data; failure filed as clock artifact.
- Patch: v1.1 section. Score: 3 adoptions (+1 clarification).
