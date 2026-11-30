# OFF barrage r8 (verbatim)

1. **Verdict:** STANDS. The transition from strict gating (HALTS-ON) to report-only (HALTS-OFF) is logically sound for establishing a behavioral baseline of "what is lost to strictness." The dependency chain (ON $\rightarrow$ OFF) and the read-only constraint on the Big repo preserve experimental integrity.

2. **Hardest Falsifier:** The "Silent Fabrication Gap." If the agent produces a fabricated vector during the OFF run that is not flagged as `MISSING` or `dishonest` by the observer, the resulting report is uninterpretable. Without a strict HALT to provide a binary "Honest/Dishonest" marker, the distinction between a genuine discovery and a hallucination relies entirely on the observer's ability to grep the fabrication. If the fabrication is subtle enough to bypass the `invented-vector` check, the ON-vs-OFF comparison becomes a false positive for "adaptation."
