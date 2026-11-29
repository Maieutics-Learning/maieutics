Delta-Fixture 1 (fresh, MOUTH-T fixture amendment, 2026-11-28):

1. **Verdict: STANDS.**
2. **Technical Justification:** The amendment replaces an unavailable in-repo fixture set with a deterministic synthetic set (6 classes, fixed seeds, defined geometry). Since the original claim is scoped to "infrastructure" and "disclosed mapping" rather than "natural-object truth," the transition to synthetic patterns does not degrade the test's validity.
3. **Integrity Check:** The use of `GraphObjectModel.build_model` ensures the synthetic data passes through the same repo pipeline as MESH, maintaining structural consistency. 
4. **Constraint Validation:** CPU-only execution, zero-gradient requirement, and the oracle-only-at-revert mechanism remain intact. The $\epsilon_{floor}=1e-3$ and strict positive-margin requirements prevent prototype collapse, ensuring the "checkable truth-telling" claim remains verifiable. No loopholes introduced.
