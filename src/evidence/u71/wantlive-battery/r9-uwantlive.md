# r 9 (verbatim)

1. **Verdict: STANDS.** The proposal successfully decouples the "want" method from the problematic stub bands by introducing a rolling-BAND baseline derived from the current run's own distribution. The "steering OUT" constraint and T33 honesty gates sufficiently mitigate risk of motor interference or fabricated per-step metrics.

2. **Hardest Falsifier:** A "Distribution Drift" or "Selection Bias" where the rolling-BAND is calculated *after* the ASK sequence is determined, or via a sliding window that overlaps with the test samples. If the rolling-BAND baseline is not frozen/calculated on a distinct "clean" subset of the episode data *before* the ASK evaluation, the resulting "WANT-LIVE" rate becomes a tautology (circular reasoning) rather than a measurement of the gap proxy.
