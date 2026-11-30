# r 2 (verbatim)

1. **Verdict: STANDS.** The proposal establishes a strict read-only boundary, disables motor APIs via grep-verified steering OUT, and replaces missing per-step data with a verifiable per-episode proxy (prediction_error/matches). The distinction between fixed-BAND (stub) and rolling-BAND (dynamic) prevents the common "stub-transfer" fallacy.

2. **Hardest Falsifier:** A "leaky" rolling-BAND calculation where the current episode's `gapProxy` is used to compute the `xmax` (and thus the BAND) for that same episode. If the rolling history is not strictly causal (lagged), the "rolling" ASK becomes a tautology of the per-episode error rather than a baseline-relative trigger, rendering the `WANT-LIVE-PER-EPISODE` verdict a circular fabrication.
