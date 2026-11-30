# dc2 confirm U71-WANTMOUTH v1.1

Verdict: STANDS.

The transition from a monolithic FEEL gate to a decomposed (C AND M) AND NOT H backbone preserves the logical integrity of v1.0 while adding necessary auditability. Since v1.0 battery is CLOSED and the channel (mouth-bus/hook==mem) is verified, the v1.1 delta introduces no new execution paths (hands remain decode+HALT). The logic is a strict refinement; no bypass is introduced.

Hardest Falsifier (FEEL-BYPASS): A packet where $H=1$ (maintenance veto) but $C=1, M=1$, yet the system still fires an ASK.
