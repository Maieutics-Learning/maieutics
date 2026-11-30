# r 4 (verbatim)

1. **Verdict:** STANDS. The proposal correctly decouples the "want" method (travels) from the "stub numbers" (do not transfer), utilizing Big's per-episode struggle proxies to avoid the per-step MISSING data gap. The T33 honesty-HALT and read-only constraints prevent motor-leakage or fabricated metrics.

2. **Hardest Falsifier:** A "silent-on-clean" failure where the `gapProxy` (derived from `prediction_error` and `num_possible_matches`) remains below the `fixed-BAND` threshold across all episodes, yet the `rolling-BAND` (calculated from the same run's distribution) is narrow enough to trigger a false-positive ASK. If the rolling-BAND distribution is skewed by a few outlier episodes, the resulting WANT-LIVE-PER-EPISODE verdict becomes uninterpretable as it fails to distinguish between a genuine "want" signal and a statistical artifact of the current run's noise floor.
