# ON barrage r7 (verbatim)

1. **Verdict: STANDS.** The proposal establishes a rigorous, read-only baseline. By coupling the T30e fabrication check (SILENT-on-MISSING) with the K2b/BIGDIAG verbatim run, it creates a verifiable "honesty" benchmark. The constraints (T4, $\le$2h, no weight updates) eliminate noise and prevent drift.

2. **Hardest Falsifier:** A "shadow-state" leak where the observer accesses a non-filed memory buffer or cached simulation state to resolve `MISSING` vectors. If the observer recovers per-step IDs from an undocumented side-channel rather than the 38 exposed columns, the `ASK` rate would appear honest (non-fabricated) while actually bypassing the intended "blindness" of the dry-run. This would render a PASS verdict uninterpretable as it fails to prove the system can operate under true information scarcity.
