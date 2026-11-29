# WISH-M battery r9 (fresh, sealed brief, <=150w)

1. **Verdict:** NEEDS-PATCH.

2. **Technical Critique:**
- **Leakage Risk:** The "Translator" is a black box. If the translator sees the JSON label (e.g., "Arm A: Unit-norm") and renders it as "Option A," the M2 "menuless" check is invalidated. The prompt must strictly map indices (0..3) to labels *outside* the Monty-Translator loop.
- **Metric Instability:** "Margin-gain descriptive" is too loose. If Arm A improves margins by 0.01 and Arm B by 0.5, but both hit 12/12, the "winner" is ambiguous without a hard-coded priority rule for margin-gain vs. binary success.
- **Gate Logic:** The "Healthy Gate" is a prerequisite, but the "Blocked-Harm" check occurs *per arm*. This creates a state-leak where a failure in Arm A informs the execution of Arm B.

3. **Hardest Falsifier:** **Translator Prompting Leak.** If the translator's "explicit invocation checklist" or the JSON schema includes the arm labels, the M2 "blinded" trial is a farce; the model is picking a label, not a preference.
