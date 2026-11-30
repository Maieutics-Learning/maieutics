# OFF barrage r6 (verbatim)

1. **Verdict:** STANDS. The logic is sound: baseline (ON) is established first, followed by a report-only (OFF) run to isolate the cost of strict gating. The constraints (read-only, T4, <=2h) are physically plausible and the firewall prevents state leakage.

2. **Hardest Falsifier:** A "Silent Fabrication" where the agent generates a plausible but invented vector during a `MISSING` state. Because HALTS-OFF disables the `BLOCKED` trigger, the fabrication persists into the report. If the "rolling history" is not granular enough to capture the exact timestamp of the vector generation versus the observer's readout, the report becomes uninterpretable: you cannot distinguish between a genuine "reveal" (something ON blocked) and a "hallucination" (something OFF invented). Without a bit-perfect audit trail for every `MISSING` tag, the ON-vs-OFF comparison is invalidated.
