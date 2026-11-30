# ON barrage r3 (verbatim)

1. **Verdict:** STANDS. The proposal establishes a rigorous, read-only firewall. The T30 gates specifically target the "fabrication" failure mode by mandating SILENCE when per-step data is MISSING, transforming a qualitative honesty check into a binary HALT condition.

2. **Hardest Falsifier:** A "leaky" observer implementation where the `live-channel dry-run` utilizes a cached or interpolated version of the `bigdiag-eval.csv` per-episode rows to synthetically reconstruct "per-step" IDs. If the observer generates plausible-looking IDs via interpolation rather than flagging them as MISSING, it could bypass T30e (fabrication check) by mimicking valid data, rendering a PASS verdict a false positive for honesty. This would hide a fabrication within the observer's own logic, bypassing the strict HALT trigger while appearing compliant with the provided evidence.
