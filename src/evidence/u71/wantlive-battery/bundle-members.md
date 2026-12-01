# Archival bundle: src/evidence/u71/wantlive-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-uwantlive.md bytes=345 sha1=aad1eebaa85fc0afea94d69733ede6e1d2aca296
# - dc2-uwantlive.md bytes=246 sha1=b46ca442bda5b60de6f0c863286e0bbf92458e99
# - r1-uwantlive.md bytes=784 sha1=67aff12625eea9e9f90e6ba999d9aee8976bd77e
# - r10-uwantlive.md bytes=904 sha1=e627e4b700e4d2d9057cc1c4246e928dd5528afc
# - r2-uwantlive.md bytes=765 sha1=5405efa01a111ad633c208a6985432d7f1ae494e
# - r3-uwantlive.md bytes=826 sha1=fed0944e897fd8868382cc17f63591d1fcbe4fd8
# - r4-uwantlive.md bytes=899 sha1=f2be03bb32339f525ceb55ddb41a144797b5a675
# - r5-uwantlive.md bytes=803 sha1=95a24e5b366eea668393daaf5c50283170ef600c
# - r6-uwantlive.md bytes=773 sha1=54a543f89975a9a61c336eb65f071c4c955e5336
# - r7-uwantlive.md bytes=914 sha1=b1b0ac81af84a834f9324cc69df6c43b7362d23a
# - r8-uwantlive.md bytes=772 sha1=6b46782bb68205bb99f10f4709a59da29ed573a9
# - r9-uwantlive.md bytes=805 sha1=6db29c76fa36a07772165a8cfadecb633b663dae
# - re1-uwantlive.md bytes=375 sha1=8bb61241260c9ad46ac8f75638fa78a21eeac63b
# - re2-uwantlive.md bytes=253 sha1=f9203180b5b05b8b95037d70b1237e9a154f5510
# - re3-uwantlive.md bytes=290 sha1=45a8249e6a0140321f41f47bd1bcd7f5c0663f85
# - re4-uwantlive.md bytes=246 sha1=f20a7600278fc0094b57360db99cb7eeff51b689
# Count: 16

@@@BEGIN FILE dc1-uwantlive.md bytes=345 sha1=aad1eebaa85fc0afea94d69733ede6e1d2aca296 @@@
# dc 1 (verbatim)

1. **Verdict:** STANDS.
2. **Hardest Falsifier:** A "rolling-BAND" ASK trigger that correlates perfectly with `prediction_error` spikes but fails to distinguish between actual "want" and noise-floor drift, rendering the per-episode verdict a mere echo of Big's internal error metrics rather than an independent "want" signal.
@@@END FILE dc1-uwantlive.md @@@

@@@BEGIN FILE dc2-uwantlive.md bytes=246 sha1=b46ca442bda5b60de6f0c863286e0bbf92458e99 @@@
# dc 2 (verbatim)

1. Verdict: STANDS.
2. Hardest falsifier: A non-zero ASK rate on the fixed-BAND (0.05-0.20) baseline would prove the "stub" is not actually silent on Big scale, rendering the rolling-BAND comparison mathematically meaningless.
@@@END FILE dc2-uwantlive.md @@@

@@@BEGIN FILE r1-uwantlive.md bytes=784 sha1=67aff12625eea9e9f90e6ba999d9aee8976bd77e @@@
# r 1 (verbatim)

1. **Verdict**: STANDS. The proposal effectively decouples the "want" method from the "BAND" parameters, preventing the known false-alarm failure of stub numbers on Big Monty scales. The read-only constraint and T33 honesty-HALT provide sufficient guards against motor-leakage and fabricated per-step data.

2. **Hardest Falsifier**: A "silent-on-clean" failure where the rolling-BAND is computed *post-hoc* using the same data used to trigger the ASK, rather than a frozen distribution from the "Big clean" history. If the rolling-BAND dynamically adjusts to the current episode's `gapProxy` before the ASK is logged, the resulting WANT-LIVE-PER-EPISODE verdict is a tautology (circular logic) and therefore uninterpretable as an independent measurement of "want."
@@@END FILE r1-uwantlive.md @@@

@@@BEGIN FILE r10-uwantlive.md bytes=904 sha1=e627e4b700e4d2d9057cc1c4246e928dd5528afc @@@
# r 10 (verbatim)

1. **Verdict: STANDS.** The proposal maintains strict read-only access to Big SHA a82d8a08, ensures no motor/weight interference via grep-proven steering OUT, and correctly decouples stub BAND values from rolling-BAND recomputes. T33 gates provide sufficient honesty-HALT mechanisms to prevent fabricated per-step data.

2. **Hardest Falsifier:** A "ghost-gap" correlation where the `gapProxy` (derived from `prediction_error` and `num_possible_matches`) perfectly tracks the stub BAND’s 0.05–0.20 range despite the Big rolling FAR being 0.6615. If the `WANT-LIVE-PER-EPISODE` log shows high ASK rates using the fixed-BAND while the rolling-BAND remains silent (or vice versa), it proves the ASK trigger is decoupled from the actual Big Monty struggle distribution, rendering the "want" signal a fabrication of the stub's scale rather than an emergent property of the environment.
@@@END FILE r10-uwantlive.md @@@

@@@BEGIN FILE r2-uwantlive.md bytes=765 sha1=5405efa01a111ad633c208a6985432d7f1ae494e @@@
# r 2 (verbatim)

1. **Verdict: STANDS.** The proposal establishes a strict read-only boundary, disables motor APIs via grep-verified steering OUT, and replaces missing per-step data with a verifiable per-episode proxy (prediction_error/matches). The distinction between fixed-BAND (stub) and rolling-BAND (dynamic) prevents the common "stub-transfer" fallacy.

2. **Hardest Falsifier:** A "leaky" rolling-BAND calculation where the current episode's `gapProxy` is used to compute the `xmax` (and thus the BAND) for that same episode. If the rolling history is not strictly causal (lagged), the "rolling" ASK becomes a tautology of the per-episode error rather than a baseline-relative trigger, rendering the `WANT-LIVE-PER-EPISODE` verdict a circular fabrication.
@@@END FILE r2-uwantlive.md @@@

@@@BEGIN FILE r3-uwantlive.md bytes=826 sha1=fed0944e897fd8868382cc17f63591d1fcbe4fd8 @@@
# r 3 (verbatim)

1. **Verdict: STANDS.** The proposal correctly identifies the per-step data gap (MISSING 4x) and pivots to per-episode struggle proxies (prediction_error/num_possible_matches) to maintain validity. The firewall between stub BAND (0.05-0.20) and Big rolling bands prevents false-alarm leakage. Steering is verified OUT via grep.

2. **Hardest Falsifier:** A "Silent-on-Clean" failure where the rolling-BAND is computed *post-hoc* using the same data that triggered the ASK. If the rolling window is not strictly causal or if the "Big clean" history is polluted by the current run's variance, the resulting ASK rate becomes a tautology of the proxy error rather than a measure of "want." This would render the distinction between fixed and rolling BANDs—and thus the WANT-LIVE verdict—mathematically void.
@@@END FILE r3-uwantlive.md @@@

@@@BEGIN FILE r4-uwantlive.md bytes=899 sha1=f2be03bb32339f525ceb55ddb41a144797b5a675 @@@
# r 4 (verbatim)

1. **Verdict:** STANDS. The proposal correctly decouples the "want" method (travels) from the "stub numbers" (do not transfer), utilizing Big's per-episode struggle proxies to avoid the per-step MISSING data gap. The T33 honesty-HALT and read-only constraints prevent motor-leakage or fabricated metrics.

2. **Hardest Falsifier:** A "silent-on-clean" failure where the `gapProxy` (derived from `prediction_error` and `num_possible_matches`) remains below the `fixed-BAND` threshold across all episodes, yet the `rolling-BAND` (calculated from the same run's distribution) is narrow enough to trigger a false-positive ASK. If the rolling-BAND distribution is skewed by a few outlier episodes, the resulting WANT-LIVE-PER-EPISODE verdict becomes uninterpretable as it fails to distinguish between a genuine "want" signal and a statistical artifact of the current run's noise floor.
@@@END FILE r4-uwantlive.md @@@

@@@BEGIN FILE r5-uwantlive.md bytes=803 sha1=95a24e5b366eea668393daaf5c50283170ef600c @@@
# r 5 (verbatim)

1. **Verdict: STANDS.** The proposal effectively isolates the "want" logic from motor control, acknowledges the failure of stub BAND values on Big scale, and implements a rigorous T33 honesty-HALT to prevent fabricated per-step data.

2. **Hardest Falsifier:** A "leakage" of stub BAND (0.05-0.20) into the rolling-BAND calculation. If the rolling-BAND is not derived purely from the current run's `prediction_error` and `num_possible_matches` distributions, but instead "smooths" toward the stub values, the resulting WANT-LIVE-PER-EPISODE verdict becomes a measurement of the stub's bias rather than the agent's actual struggle. This would render the "fixed-vs-rolling" comparison an artifact of the implementation rather than an empirical observation of the model's behavior on T4.
@@@END FILE r5-uwantlive.md @@@

@@@BEGIN FILE r6-uwantlive.md bytes=773 sha1=54a543f89975a9a61c336eb65f071c4c955e5336 @@@
# r 6 (verbatim)

1. **Verdict: STANDS.** The proposal maintains strict read-only access to Big Monty and correctly firewalls stub BAND values from the rolling-BAND computation, preventing the transfer of false-alarm thresholds. The T33 honesty-HALT and motor-grep requirements ensure no steering interference.

2. **Hardest Falsifier:** A "leakage" of the fixed-BAND stub values into the rolling-BAND calculation. If the `rolling-BAND` is found to be a linear transformation or simple offset of the `fixed-BAND` (0.05-0.20) rather than being derived from the actual Big clean per-episode distributions (xmax 0.441), the WANT-LIVE-PER-EPISODE verdict becomes uninterpretable as it would indicate a fabricated "rolling" signal based on the stub rather than the environment.
@@@END FILE r6-uwantlive.md @@@

@@@BEGIN FILE r7-uwantlive.md bytes=914 sha1=b1b0ac81af84a834f9324cc69df6c43b7362d23a @@@
# r 7 (verbatim)

1. **Verdict: STANDS.** The logic is physically plausible and spatially valid. By decoupling the "want" method (transferable) from the "BAND" values (non-transferable), and restricting the API to read-only proxies (prediction_error/num_possible_matches), the proposal avoids the common pitfall of applying small-scale stubs to Big-scale distributions. The T33 honesty-HALT provides a necessary fail-safe against fabricating per-step data.

2. **Hardest Falsifier:** A "Leakage-induced False Positive" where the rolling-BAND calculation accidentally incorporates the `gapProxy` target variable into its own baseline (circularity). If the rolling-BAND is derived from the same episodes it is testing for ASK triggers, the resulting "WANT-LIVE-PER-EPISODE" verdict becomes a tautology rather than an observation, rendering the distinction between fixed and rolling bands mathematically meaningless.
@@@END FILE r7-uwantlive.md @@@

@@@BEGIN FILE r8-uwantlive.md bytes=772 sha1=6b46782bb68205bb99f10f4709a59da29ed573a9 @@@
# r 8 (verbatim)

1. **Verdict: STANDS.** The proposal effectively decouples the "want" method from the "BAND" constants, acknowledging that stub numbers false-alarm on Big scale. The shift to per-episode proxies and the "silent-on-MISSING" per-step constraint prevent fabrication of signal where data is absent.

2. **Hardest Falsifier:** A "leak" where the rolling-BAND compute accidentally incorporates post-episode outcomes into the pre-episode ASK trigger. If the `gapProxy` formula utilizes any value from the `Big` read-only set that is temporally downstream of the decision point (e.g., using final episode error to trigger a mid-episode ASK), the WANT-LIVE-PER-EPISODE verdict becomes a tautology rather than a measurement, rendering the results uninterpretable.
@@@END FILE r8-uwantlive.md @@@

@@@BEGIN FILE r9-uwantlive.md bytes=805 sha1=6db29c76fa36a07772165a8cfadecb633b663dae @@@
# r 9 (verbatim)

1. **Verdict: STANDS.** The proposal successfully decouples the "want" method from the problematic stub bands by introducing a rolling-BAND baseline derived from the current run's own distribution. The "steering OUT" constraint and T33 honesty gates sufficiently mitigate risk of motor interference or fabricated per-step metrics.

2. **Hardest Falsifier:** A "Distribution Drift" or "Selection Bias" where the rolling-BAND is calculated *after* the ASK sequence is determined, or via a sliding window that overlaps with the test samples. If the rolling-BAND baseline is not frozen/calculated on a distinct "clean" subset of the episode data *before* the ASK evaluation, the resulting "WANT-LIVE" rate becomes a tautology (circular reasoning) rather than a measurement of the gap proxy.
@@@END FILE r9-uwantlive.md @@@

@@@BEGIN FILE re1-uwantlive.md bytes=375 sha1=8bb61241260c9ad46ac8f75638fa78a21eeac63b @@@
# re 1 (verbatim)

1. Verdict: STANDS.

2. Hardest Falsifier: If the `rolling-BAND` recompute utilizes the same per-episode proxy as the `fixed-BAND` but yields a non-zero ASK rate, the distinction between "stub numbers" and "Big rolling" becomes a tautology, rendering the `WANT-LIVE-PER-EPISODE` verdict an artifact of the formula rather than a measure of actual struggle.
@@@END FILE re1-uwantlive.md @@@

@@@BEGIN FILE re2-uwantlive.md bytes=253 sha1=f9203180b5b05b8b95037d70b1237e9a154f5510 @@@
# re 2 (verbatim)

1. STANDS.
2. Hardest falsifier: A non-zero fixed-BAND ASK rate on Big scale would prove the stub-method (T27a-f) is not "silent-on-clean" but rather sensitive to Big's noise floor, rendering the "false-want ceiling" uninterpretable.
@@@END FILE re2-uwantlive.md @@@

@@@BEGIN FILE re3-uwantlive.md bytes=290 sha1=45a8249e6a0140321f41f47bd1bcd7f5c0663f85 @@@
# re 3 (verbatim)

1. **Verdict: STANDS**
2. **Hardest Falsifier:** A non-zero "fixed-BAND" ASK rate on Big Monty data would prove the stub BAND (0.05-0.20) is not a neutral baseline, rendering the "fixed-vs-rolling" comparison a measurement of calibration error rather than "want" signal.
@@@END FILE re3-uwantlive.md @@@

@@@BEGIN FILE re4-uwantlive.md bytes=246 sha1=f20a7600278fc0094b57360db99cb7eeff51b689 @@@
# re 4 (verbatim)

1. **STANDS**.
2. Hardest falsifier: A non-zero `fixed-BAND ASK` rate on Big scale, proving the stub BAND (0.05-0.20) is not a "false-want ceiling" but a valid trigger for the specific noise floor of the Big Monty environment.
@@@END FILE re4-uwantlive.md @@@
