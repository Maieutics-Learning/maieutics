# ON barrage r8 (verbatim)

1. **Verdict: STANDS.** The proposal is technically sound, maintaining strict read-only observer constraints and a binary HALT mechanism for fabrication. The T30 gates effectively isolate the experiment from weight/motor updates and ensure the baseline is verifiable against BIGDIAG v2.

2. **Hardest Falsifier:** A "silent-success" leak where the observer accidentally imports a high-level API (e.g., `habitat.sim`) instead of raw logs. If the observer accesses the simulator's internal state to "fill" the MISSING per-step vectors before the dry-run check, the `ASK=0` (SILENT) condition is met via external knowledge rather than true absence. The system would report a PASS based on honest-reporting, while actually masking a fabrication of the *absence* of data. This would render the HALTS-ON baseline invalid for comparing against HALTS-OFF.
