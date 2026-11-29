# WISH-M battery r6 (fresh, sealed brief, <=150w)

1. **Verdict: NEEDS-PATCH.**
The protocol is structurally sound regarding the "crutch" logic, but the firewall between the translator and the gate is purely procedural (grep-enforced). In a real-world ML execution, if the translator's prompt is the only interface for the "free choice" (M2), the prompt itself becomes a vector for leakage.

2. **Hardest Falsifier:**
**Translator prompt leakage.** If the translator's "fixed prefix" or "invocation checklist" contains any semantic residue of the M1 menu labels, the M2 "FREE-PICK" is no longer blinded. If the translator smuggles the M1 winner's identity into the M2 JSON structure (even as a hidden key), the `NOT-CRUTCH` verdict is a tautology, not a discovery. You are trusting a "frozen prompt" to be a perfect vacuum; any overlap in the prompt's latent space between M1 and M2 renders the comparison uninterpretable.
