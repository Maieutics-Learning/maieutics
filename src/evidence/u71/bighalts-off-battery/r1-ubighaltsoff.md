# OFF barrage r1 (verbatim)

1. **Verdict: STANDS.** The proposal correctly isolates the "report-only" variable against the HALTS-ON baseline, maintaining read-only constraints and a strict one-run limit on T4 GPU. The rolling BAND/FAR logic is properly relegated to descriptive history rather than active state modification.

2. **Hardest Falsifier:** The "Silent Fabrication Gap." If the agent generates a plausible but invented vector during a `MISSING` event, and the observer logs it as a "report-only" success without a corresponding `BLOCKED` signal (which HALTS-ON would have triggered), the report becomes uninterpretable unless the rolling history contains a timestamped, hash-verified trace of the original input vector. Without this, the OFF-report cannot distinguish between "revealing hidden truth" and "hallucinating a valid-looking vector" that the ON-gate would have caught.
