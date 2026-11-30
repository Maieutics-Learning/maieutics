# Mouth-cheap v1.0 barrage r5

1. **Verdict:** STANDS.
The logic is airtight: it isolates the "expensive" Big Rewire by first proving the plumbing (readout + health + lie-catch) on a zero-cost local stub. The T28 gates are sufficiently restrictive to prevent "channel theatre."

2. **Hardest Falsifier:** **The "Log-Only" Bypass.** 
If the `inspector` code path is modified to read the JSON receipt rather than polling the graph memory directly, the proof of a "transparent channel" collapses. If the inspector consumes the same data the human sees (JSON) rather than the raw memory state, you haven't proven a programmatic channel; you've just proven you can write a text file. T28b (the poll hook) is the only thing preventing this from being a superficial demo.
