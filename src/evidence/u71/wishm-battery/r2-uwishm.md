# WISH-M battery r2 (fresh, sealed brief, <=150w)

1. **Verdict: NEEDS-PATCH**.

2. **Technical Critique**: The "crutch check" (M1 vs M2) is conceptually flawed. You are comparing a labeled menu choice (M1) against a blinded operation index (M2). This does not test for a "crutch" (dependence on framing); it tests for **consistency of preference across different interface modalities**. If Monty picks Arm C in M1 and Op-Index-2 in M2, the "NOT-CRUTCH" verdict is meaningless because the model's internal state may have shifted between trials, or the translator's prompt-cache behavior differs between "Menu" and "Blinded" modes.

3. **Hardest Falsifier**: **Translator Leakage**. Since the translator handles the JSON $\rightarrow$ English rendering for both M1 and M2, any subtle shift in the frozen prompt's "invocation checklist" or the append-only transcript could smuggle M1's context into M2's execution, rendering the `FREE-PICK` a mirrored reflection of the `MENU-PICK` rather than an independent derivation.
