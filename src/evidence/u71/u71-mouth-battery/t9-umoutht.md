Reviewer 9 (fresh, contextless, MOUTH-T v1.0 barrage, 2026-11-28):

1. **Verdict**: NEEDS-PATCH.

2. **Reasoning**: The proposal lacks a rigorous definition of the "truth ledger" accessibility. If Monty has direct read access to the ledger during the `SELF-walk`, the "catch" is a trivial lookup rather than a weight-integrity check. To be a valid test of self-correction via weight-inspection, the ledger must be an external oracle used only for the final verdict, not an input to the recovery function.

3. **Hardest Falsifier**: **The "Oracle Leak" Check.** 
If the recovery mechanism relies on comparing the live mouth to a stored hash/value in a ledger accessible to the agent during the trial, the "Catch" is an interpretation of the ledger, not a detection of a weight-flip. The verdict is uninterpretable unless it is proven that Monty identifies the flip via **structural parity** (e.g., checksums of the weights themselves) without querying the ground-truth ledger for the "correct" value.
