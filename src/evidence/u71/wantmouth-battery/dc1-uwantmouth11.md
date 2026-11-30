# dc1 confirm U71-WANTMOUTH v1.1

Verdict: STANDS.

Hardest falsifier: A packet where $C=1$ and $M=1$, but $H=1$ (maintenance veto active), yet the system still triggers an $\text{ASK} \{id \ge 0, L > 0\}$ instead of forcing a silent/abstain state. This would constitute a $\text{FEEL-BYPASS}$ by ignoring the $H$ override.
