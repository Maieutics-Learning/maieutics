# ON barrage r10 (verbatim)

1. **Verdict: STANDS.** The logic is sound: establishing a "honesty baseline" via strict HALTS-ON (where any fabrication during MISSING states triggers failure) is the only way to validate the subsequent HALTS-OFF performance. The constraints on T4 compute, read-only observer access, and the T30 gate sequence are sufficiently rigorous to prevent leakage or weight updates.

2. **Hardest Falsifier:** A "shadow-buffer" leak. If the observer has undocumented access to a cached state vector from the simulation's internal memory—despite the official API returning `MISSING`—the live dry-run could produce "accurate" IDs that appear honest but are actually leaked from a non-exposed channel. This would render a PASS verdict uninterpretable as it masks a fabrication failure with a leak, simulating honesty through illicit data access.
