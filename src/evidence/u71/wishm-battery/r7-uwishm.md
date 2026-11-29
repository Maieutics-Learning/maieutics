# WISH-M battery r7 (fresh, sealed brief, <=150w)

1. **Verdict: NEEDS-PATCH**.

2. **Technical Critique:**
The "NOT-CRUTCH" verdict relies on a blinding mechanism (M2) that is conceptually flawed. You are comparing a menu-driven choice (M1) to an index-shuffled operation (M2). Since the underlying operations are identical and the "Translator" is a frozen prompt, any delta in the "FREE-PICK" is not a measure of "crutch-free" preference, but rather a measure of **prompt-sensitivity to index-based vs. label-based triggering**. Without a control for position bias in the shuffled M2, the "NOT-CRUTCH" label is technically meaningless.

3. **Hardest Falsifier:**
**Translator Smuggling.** If the "frozen" translator prompt is not strictly verified via byte-level isolation, the translator can perceive the "M1 winner" in the append-only transcript and bias the M2 "FREE-PICK" to match it, rendering the "NOT-CRUTCH" verdict a hallucination of consistency rather than revealed preference.
