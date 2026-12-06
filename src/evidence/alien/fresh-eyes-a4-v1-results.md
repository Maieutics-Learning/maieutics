# Fresh-eyes A4 pre-review single (2026-12-06, on prereg v1.0)

Prompt (verbatim single-check pattern): "You are a ruthless ML reviewer. No prior conversation exists; judge ONLY the lab report below. Be blunt, terse, technical. No ELI5, no padding. Point at: confounds, numbers that don't prove what the author thinks, missing controls, and the one cheapest next experiment." Report = A4 prereg v1.0 full text + seq0 excerpt (first 1800 chars) + N3/E5 regime numbers.

Reply (verbatim as returned; harness truncates at 2000 chars — the final line ends mid-sentence for that reason, owned, not the reviewer):

**REVIEW: A4 Prereg v1.0 (seq0)**

**Verdict:** Methodology is a theoretical wrapper around a failed signal. The "conformal forensics" layer is mathematically sound but practically irrelevant if the underlying margin rule is non-discriminative.

**Technical Critiques:**

1.  **Signal Collapse (The N3/E5 Problem):** The author acknowledges margins are "tiny everywhere" (0.02-0.04) and the rule "silences known-good answers." This indicates a lack of class separation. Applying conformal risk control to a signal with zero variance/discriminatory power will result in a trivial system that either abstains entirely or accepts everything to meet the coverage guarantee.

2.  **Coverage Paradox:** Reported coverage of 4/24 on "fresh material" is abysmal. Attempting to "calibrate" this via Stage-2 logit-probability maps is a waste of compute; you cannot calibrate a signal that doesn't exist.

3.  **Circular Logic:** The "Hardest Flaw" (sampling tricks) is admitted but ignored for this round. If the signal gap is gameable by sampling, the ECE (Expected Calibration Error) and reliability curves are meaningless, as they measure the calibration of a flawed proxy, not the truth of the generation.

4.  **Missing Controls:** There is no mention of a **baseline random-chance control** or a **shuffled-label control**. Without these, the 4/24 coverage cannot be distinguished from noise.

5.  **Spatial/Temporal Validity:** The transition from N3/E5 (failure) to A4 (testing the failure) is documented, but the "fresh Chennai material" is an underspecified dataset. There is no evidence that the "frozen window-disjoint" sets actually prevent data leakage.

**Numbers that don't prove the claim:**
*   **0.02-0.04 margins:** These numbers prove the "doubt channel" is currently a flat line. They do *not* prove the channel is viable; they prove it is currently dead.
*   **4/24 coverage:** This is a failure metric, not a baseline for calibration.

**Cheapest Next Experiment:**
Run a **Permutation Test [truncated by harness cap]**

## Adjudication (owner of verdict: assistant, 2026-12-06)
1. Signal collapse → PARTIAL. Correct that conformal on a flat signal yields trivial sets — that is exactly what the descriptive round is built to reveal, not to fix. Adoption: triviality guard (report mean prediction-set size alongside coverage; all-empty/all-full filed as the finding).
2. Coverage paradox → PARTIAL, same root as (1). ECE is diagnostic-only, never a repair. Adoption: label ECE/reliability explicitly diagnostic-only in v1.1.
3. Circular logic → REJECT as blocker. The sampling-trick flaw is already filed as the void condition against any detection/deployment claim; this round makes none. No change (guard stands as written).
4. Missing shuffled control → ACCEPT. Adoption: permutation arm (shuffled labels, same exams, report coverage + mean set size vs real) — doubles as the reviewer's cheapest experiment.
5. Chennai validity → PARTIAL. Material is filed (`scratch/pgn-chennai2024.pgn`, 20,009 B, sha `151bc7cd…`) with fail-closed in-kernel disjointness (`e5_clean_disjoint`). Adoption: cite artifact + gate name in v1.1 so a contextless reader can verify.

Disposition: patch prereg to v1.1 with the four adoptions, countersign CONFIRM-as-patched, fire under the owner's "fire after fresh eyes" order.
