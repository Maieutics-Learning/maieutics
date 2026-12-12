# Fresh-eyes A4 post-review single (2026-12-06, on run note)

Prompt (verbatim single-check pattern). Reply verbatim as returned (harness truncates at 2000 chars — ends mid-sentence, owned):

**Review: A4 Run Note**

**Verdict: TECHNICAL PASS / EMPIRICAL FAILURE**
The implementation of the conformal set-valued readout is verified as functional, but the result is a null finding. The system is successfully abstaining, but it is doing so because it possesses no discriminative power over the substrate.

**Critical Flaws & Confounds:**
1.  **Calibration Void:** The "clean" category ECE of 0.5833 is a catastrophic failure of calibration. The author acknowledges "no clean support exists to calibrate with," yet includes this in the Stage-2 Platt fit. Calibrating a model on a null set is mathematically unsound; the resulting probabilities for "clean" are stochastic noise.
2.  **Coverage Collapse:** Coverage of 4/24 (16.67%) against a target $\alpha=0.25$ (75% coverage) is a massive under-coverage. While the author claims "honest abstention," the fact that coverage ties the permutation arm (noise) proves the `qhat` is not capturing a signal—it is simply failing to capture anything.
3.  **The "Singleton" Gap:** Zero singletons and zero single-corrects in the set-valued readout indicate the model cannot isolate a correct hypothesis even when it doesn't abstain. The transition from "empty set" to "multi-set" is jumping straight to noise.

**Numbers That Don't Prove the Claim:**
- **Coverage 4/24 vs. Permutation 4/24:** This is the "smoking gun." The author claims the mechanism works, but the data shows the mechanism is indistinguishable from a random shuffle. You have successfully built a thermometer that reads "room temperature" regardless of whether it's in an oven or a freezer.
- **Mean size 0.417:** In a conformal set, a mean size $< 1$ with high "empty" rates (19/24) combined with zero singletons suggests the $\hat{q}$ threshold is effectively acting as a hard-cutoff for a signal that doesn't exist.

**Missing Controls:** [truncated by harness cap]

## Adjudication (2026-12-06)
1. Calibration void → PARTIAL-as-misread. Platt was fit on fam ONLY; clean ECE is reported diagnostic (note says so). The reviewer's "included in the fit" premise is wrong; the "clean probabilities are noise" conclusion is already filed. No change.
2. Under-coverage vs 75% nominal → ACCEPT and sharpen: 4/24 vs 75% nominal = exchangeability violation made visible (cal = fam, test = late+clean; clean has no roster support). Filed here as the mechanism reading; no rerun (the number is the finding).
3. Singleton gap → ACCEPT as restatement of the filed zero-single-correct. No new content.
4. Thermometer / hard-cutoff → ACCEPT as colorful agreement with SIGNAL-ABSENT. No adoption.
5. Synthetic-positive baseline (cut off, inferred) → ACCEPT as valid, DEFER: queued as a future methodology check, not owed for a descriptive null (permutation arm already decides real-vs-noise negatively).

Disposition: CONFIRM. Note stands as filed; no rerun, no patch. A4 CLOSED.
