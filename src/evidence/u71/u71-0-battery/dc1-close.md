# U71-0 v1.1 confirm dc1-close.md — verbatim

1. **Verdict: STANDS.** The proposal is logically closed and runnable. It successfully decouples the task/oracle correction from neural training, treats U70 as a legacy reference rather than a baseline, and enforces strict data integrity via archive hashing and the G0-HALT gate. The inclusion of the F12 v1.1 valid-calibration definition removes the previous ambiguity regarding ECE/MCE calculations.

2. **Falsifier:** A "Pass" verdict is overturned if `T0d` (shared-path) reveals any divergence in archive hashes across arms, or if any `calTrace` length $\neq T$. Either result proves the canonical generator is not actually canonical, rendering the oracle table uninterpretable and the version unrunnable.
