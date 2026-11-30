# Mouth-live barrage r8 (verbatim)

1. **Verdict:** STANDS. The constraints (read-only, no motor writes, fixed GPU quota) and the firewall between the stub mouth and Big Monty’s internal state are logically sound.

2. **Hardest Falsifier:** A "ghosting" or "leakage" failure where the hook inadvertently triggers a secondary process or cached buffer, logging IDs from a previous run or a parallel thread rather than the active, live step. If the `graph_hash` does not correlate 1:1 with the `step` and `episode` in a strictly linear, monotonic sequence, the `EXPOSED` verdict becomes uninterpretable as it fails to prove the readout is *live* and *per-step* from the current compute cycle.
