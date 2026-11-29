# WISH-M battery r5 (fresh, sealed brief, <=150w)

1. **Verdict: NEEDS-PATCH**. 

2. **Falsifier**: The "blinded" M2 trial is conceptually flawed. If the translator prompt for M1 contains the menu (labels A-D) and the translator for M2 merely removes those labels while passing the same JSON indices to the same LLM-translator, the model's internal state/context window—or the prompt's implicit structure—can leak the mapping. Since the "Translator" is an LLM rendering English from JSON, it can easily "smuggle" the M1 pick into the M2 result by recognizing the underlying operation's effect on the JSON output, rendering the NOT-CRUTCH verdict a tautology of the translator's consistency rather than a measure of Monty's revealed preference.

3. **Technical Gap**: No mechanism ensures the "menuless" trial is truly blinded at the inference level; it is merely "label-less" at the prompt level.
