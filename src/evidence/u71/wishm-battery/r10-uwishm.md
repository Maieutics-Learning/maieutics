# WISH-M battery r10 (fresh, sealed brief, <=150w)

1. **Verdict: NEEDS-PATCH**. 

2. **Technical Critique**: The "crutch-check" logic is flawed. You are comparing a labeled menu choice (M1) against an index-shuffled operation (M2). If the "best add-on" is identified by margin-gain or success rate, the index-shuffling in M2 does not actually blind the model to the *operation*; it only blinds it to the *label*. If the operation itself (e.g., "second-look") produces a distinct numerical signature in the JSON output, the model is not making a "free" choice—it is simply identifying the operation's effect.

3. **Hardest Falsifier**: **Translator Smuggling**. Since the translator renders the JSON to English for the final "pick," any leakage of the M1 winner into the translator's prompt or the append-only transcript during the M2 phase would render the `NOT-CRUTCH` verdict uninterpretable. You must prove the translator is stateless between M1 and M2.
