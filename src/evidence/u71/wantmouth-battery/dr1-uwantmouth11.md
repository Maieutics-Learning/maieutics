# dr1 delta U71-WANTMOUTH v1.1

Verdict: **STANDS**

Falsifier: **H-Veto Leak**. A state where $C=1$ and $M=1$, but $H=1$ (maintenance veto active), yet the system still triggers an $ASK$ packet. Under v1.1, $H=1$ must force a silent/abstain state regardless of $C/M$ values; any $ASK$ firing while $H=1$ constitutes a **FEEL-BYPASS** failure.
