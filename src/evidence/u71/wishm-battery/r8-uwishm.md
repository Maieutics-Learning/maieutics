# WISH-M battery r8 (fresh, sealed brief, <=150w)

1. **Verdict: NEEDS-PATCH**.

2. **Technical Critique**:
- **Logic Gap**: The "crutch check" (M1 vs M2) is conceptually flawed. M2 uses the same underlying operations as M1 but replaces "menu labels" with "indices." Because the operations are identical, any "pick" in M1 is mathematically guaranteed to be the "pick" in M2 if the model is consistent. This doesn't test for a "crutch"; it merely tests if the model can map an index to an operation.
- **Leakage**: The translator, while "read-only," is the sole interface for the final pick. There is no formal mechanism to prevent the translator from biasing the "free-choice" output based on the M1 result, as the same agent/process likely handles the sequence.
- **Resolution**: The "NOT-CRUTCH" verdict is a tautology of the harness, not a measure of preference.

3. **Hardest Falsifier**: **Translator Smuggling**. If the translator prompt or state persists between M1 and M2, the "free pick" is contaminated by the "menu pick," making the NOT-CRUTCH verdict a measure of prompt-leakage rather than revealed preference.
