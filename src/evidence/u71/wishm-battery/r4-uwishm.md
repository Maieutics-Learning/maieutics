# WISH-M battery r4 (fresh, sealed brief, <=150w)

1. **Verdict:** NEEDS-PATCH.

2. **Hardest Falsifier:** **Translator-mediated leakage.** Since the translator is the sole interface for "English" but receives the JSON output (including labels and margins), there is no programmatic guarantee that the translator cannot smuggle M1 menu labels or "suggested" preferences into the M2 free-choice prompt. If the translator's "fixed prefix" or "invocation checklist" contains any stateful memory or implicit bias toward the M1 winner, the `NOT-CRUTCH` verdict becomes a tautology of the translator's prompting rather than Monty's revealed preference.

3. **Technical Gap:** The "blinded" M2 requirement is enforced via `grep` on the prompt, but not via a clean-slate session reset or a verified stateless translator. Without a hard-reset guarantee between S2 and S3, the "blindness" is superficial.
