# WISH-M battery r1 (fresh, sealed brief, <=150w)

1. **Verdict**: NEEDS-PATCH.

2. **Critique**: The "crutch check" logic is flawed. You are comparing a labeled menu (M1) against a blinded operation (M2). If the model's "revealed preference" is driven by the specific numeric margin-gain of an operation, the labels in M1 are irrelevant noise, and the result is a tautology, not a crutch-check. If the model picks A in M1 (because it says "Repair Kit") and Operation 2 in M2 (because it’s the same math), you call it `NOT-CRUTCH`, but you haven't proven the label didn't influence the M1 pick—only that the underlying operation is consistent.

3. **Hardest Falsifier**: **Translator Smuggling.** Since the translator is the only entity rendering English, any "blindness" in M2 is purely surface-level. If the translator prompt or the JSON `label` field leaks the arm's identity into the context window during the M2 trial, the "menuless" condition is void. The verdict becomes uninterpretable because you cannot distinguish between a "free-pick" and a "leaked-label-pick."
