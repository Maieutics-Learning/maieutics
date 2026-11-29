Delta-Fixture 2 (fresh, MOUTH-T fixture amendment, 2026-11-28):

1. **Preservation of Claim**: The shift to synthetic patterns (6 classes) via `GraphObjectModel.build_model` maintains the infrastructure-only scope. Since "natural-object truth" was explicitly excluded from the approved claim, substituting repo-absent fixtures with deterministic synthetic patterns does not invalidate the checkable truth-telling property.

2. **Technical Rigor**: The pipeline remains CPU-only/no-gradient. The use of `eps_floor=1e-3` and strict positive margins on held labels prevents prototype collapse, ensuring the "truth" is mathematically grounded in the disclosed mapping.

3. **Loophole Analysis**: The "lie-admission" criteria (requiring $\ge 1$ held label shift) prevents trivial/null trials. The `oracle-only-at-revert` mechanism ensures the recovery image is not leaked during the trial, preserving the integrity of the self-correction test.

4. **Verdict**: **STANDS**. The amendment is technically sound and logically consistent with the v1.1 constraints.
