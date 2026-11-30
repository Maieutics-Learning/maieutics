# r 9 (verbatim)

1. **Verdict:** STANDS. The proposal establishes a rigorous read-only boundary, replaces the synthetic swap with natural across-episode variation to avoid Heisenbugs, and implements a binary honesty-HALT (T34e) that prevents invented data.

2. **Hardest Falsifier:** A discrepancy where `trace_row[i] != csv_row[i]` for any episode $i \in [0, 99]$. Because the inspector is read-only and the environment is verbatim, any divergence between the trace output and the raw CSV logs indicates either an unstable hook or an invented metric, rendering the stability trace uninterpretable and triggering an immediate BLOCKED status.
