# WISH-M battery r3 (fresh, sealed brief, <=150w)

1. **Verdict: NEEDS-PATCH**. 

2. **Hardest Falsifier**: **Translator Leakage**. Since the "Translator" is a frozen prompt processing JSON to render English, there is no technical firewall preventing the translator from interpreting the JSON `label` or `arm_id` (from M1) and smuggling that context into the "menuless" M2 prompt. If the translator is the same entity/prompt-chain for both phases, the "blinded" M2 is an illusion; the model is merely reacting to a translated prompt-history, rendering the `NOT-CRUTCH` verdict a tautology of the translator's memory rather than a revealed preference of the core model.

3. **Technical Critiques**:
    - **M2 Validity**: Shuffling operation indices (0..3) does not guarantee blindness if the underlying operation's effect on the output is distinguishable.
    - **Margin-Gain**: Descriptive margins are non-falsifiable fluff unless the delta $\Delta$ is pre-registered against a significance threshold.
    - **Gate Logic**: The "Healthy Gate" is a runtime check, not a structural guarantee; it doesn't prevent state-leakage between M1 and M2.
