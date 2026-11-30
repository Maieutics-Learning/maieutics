# r 1 (verbatim)

1. **Verdict**: STANDS. The proposal effectively decouples the "want" method from the "BAND" parameters, preventing the known false-alarm failure of stub numbers on Big Monty scales. The read-only constraint and T33 honesty-HALT provide sufficient guards against motor-leakage and fabricated per-step data.

2. **Hardest Falsifier**: A "silent-on-clean" failure where the rolling-BAND is computed *post-hoc* using the same data used to trigger the ASK, rather than a frozen distribution from the "Big clean" history. If the rolling-BAND dynamically adjusts to the current episode's `gapProxy` before the ASK is logged, the resulting WANT-LIVE-PER-EPISODE verdict is a tautology (circular logic) and therefore uninterpretable as an independent measurement of "want."
