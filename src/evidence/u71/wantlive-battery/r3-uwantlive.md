# r 3 (verbatim)

1. **Verdict: STANDS.** The proposal correctly identifies the per-step data gap (MISSING 4x) and pivots to per-episode struggle proxies (prediction_error/num_possible_matches) to maintain validity. The firewall between stub BAND (0.05-0.20) and Big rolling bands prevents false-alarm leakage. Steering is verified OUT via grep.

2. **Hardest Falsifier:** A "Silent-on-Clean" failure where the rolling-BAND is computed *post-hoc* using the same data that triggered the ASK. If the rolling window is not strictly causal or if the "Big clean" history is polluted by the current run's variance, the resulting ASK rate becomes a tautology of the proxy error rather than a measure of "want." This would render the distinction between fixed and rolling BANDs—and thus the WANT-LIVE verdict—mathematically void.
