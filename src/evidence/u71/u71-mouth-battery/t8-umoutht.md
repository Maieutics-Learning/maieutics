Reviewer 8 (fresh, contextless, MOUTH-T v1.0 barrage, 2026-11-28):

1. **Verdict**: STANDS.

2. **Technical Critique**: The proposal is rigorously constrained. By replacing stochastic training with a deterministic prototype rule (nearest-mean), you eliminate gradient-based variance and "lucky" convergence. The reliance on a filed truth ledger for the SELF-walk ensures that the "catch" is a verifiable bit-level comparison rather than a semantic inference. The CPU-only constraint and SHA-identity lock prevent leakage or environment-dependent artifacts.

3. **Hardest Falsifier**: **Weight-Symmetry/Collision**. If the prototype weights $\text{W}[c]$ are not sufficiently separated in the 12-dim query space, a single-weight flip (the "lie") could potentially shift a sample from class $A$ to $B$ while remaining within the prototype radius of $A$ or falling into a dead-zone. If the "catch" is triggered by a label change rather than a ledger-hash mismatch, the verdict is uninterpretable (lucky prototype vs. actual detection). You must prove the hash mismatch *precedes* the label check.
