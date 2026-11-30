# Inspector v1.0 barrage r8

1. **Verdict: STANDS.** The proposal is structurally sound. It correctly identifies the current "blindness" of end tallies by demanding a step-by-step trace and enforces a strict firewall between infrastructure and scientific verdict. The T26 gates are sufficient to prevent "theatre" by requiring hook logs and deterministic causality (intervention $\rightarrow$ label flip).

2. **Hardest Falsifier:** A "Ghost-Trace" scenario where the renderer consumes the same RNG seed as the loop but operates independently of the actual execution path. If the `do()` buttons trigger a re-render of a simulated state rather than a modification of the active loop state, the `INSPECTOR-OPEN` verdict becomes uninterpretable theatre. The T26a grep (renderer imports $\neq$ loop) is the only defense; if this is bypassed via shared memory or global state, the trace is a hallucination.
