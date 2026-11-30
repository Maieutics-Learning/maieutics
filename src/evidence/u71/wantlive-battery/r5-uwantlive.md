# r 5 (verbatim)

1. **Verdict: STANDS.** The proposal effectively isolates the "want" logic from motor control, acknowledges the failure of stub BAND values on Big scale, and implements a rigorous T33 honesty-HALT to prevent fabricated per-step data.

2. **Hardest Falsifier:** A "leakage" of stub BAND (0.05-0.20) into the rolling-BAND calculation. If the rolling-BAND is not derived purely from the current run's `prediction_error` and `num_possible_matches` distributions, but instead "smooths" toward the stub values, the resulting WANT-LIVE-PER-EPISODE verdict becomes a measurement of the stub's bias rather than the agent's actual struggle. This would render the "fixed-vs-rolling" comparison an artifact of the implementation rather than an empirical observation of the model's behavior on T4.
