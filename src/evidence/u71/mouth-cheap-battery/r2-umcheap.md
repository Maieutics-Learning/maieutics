# Mouth-cheap v1.0 barrage r2

1. **Verdict:** STANDS. The proposal is logically sound, physically plausible (local CPU/numpy-equivalent JS), and properly gated. It successfully isolates the "cheap" channel verification from the "big" compute risks, ensuring the inspector's polling mechanism is validated before any expensive rewire is attempted.

2. **Hardest Falsifier:** **T28b (Readback Hook) Failure.** If the inspector's log shows it is reading the JSON receipt *after* the process exits, rather than polling the graph memory *during* the same execution step, the "transparent channel" is actually just a standard file-write. This would render a MOUTH-CHEAP-OPEN verdict uninterpretable as "channel theatre," because the proven path would be `Mouth → Disk → Inspector` rather than the required `Mouth → Memory → Inspector`.
