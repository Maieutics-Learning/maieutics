# re4 mouth-detailed v1.1 re-close

1. **Verdict: STANDS.**
The transition from v1.0 (passive observation) to v1.1 (active source patch) correctly addresses the "missing by construction" failure. By shifting the requirement from "finding a hidden log" to "forcing a log via `has_detailed_logger=True`," the proposal creates a verifiable causal link between the patch and the resulting data. The "Steering OUT" constraint and T32d gates prevent the experiment from mutating into an unauthorized training run.

2. **Hardest Falsifier:**
The presence of `_add_detailed_stats` calls in the execution trace without corresponding entries in the final CSV/JSON. If the code executes the logging function but the output remains empty or truncated, an "EXPOSED" verdict becomes uninterpretable, as it would prove the logger is either broken, suppressed by a higher-level override, or writing to a volatile memory address not captured by the read-only hooks.
