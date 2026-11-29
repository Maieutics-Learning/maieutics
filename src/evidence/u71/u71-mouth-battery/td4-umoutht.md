Delta-Fixture 4 (fresh, MOUTH-T fixture amendment, 2026-11-28):

1. **Verdict: STANDS.**
2. **Reasoning:** The claim is explicitly scoped to "truth-telling + self-correction infrastructure," not biological/natural-world accuracy. Replacing missing repo fixtures with synthetic patterns generated via the filed `GraphObjectModel.build_model` pipeline preserves the technical integrity of the test.
3. **Validation:** The shift to synthetic data does not loosen the bars; the "all-margins-positive" requirement and the strict `eps_floor=1e-3` maintain a high barrier against prototype collapse.
4. **Integrity:** The "lie-admission" logic (requiring $\ge 1$ held label flip) and the "oracle-only-at-revert" constraint prevent data leakage and ensure that the infrastructure's ability to detect and recover from perturbations is meaningfully tested.
5. **Conclusion:** No new loopholes introduced. The mapping is disclosed and the execution remains CPU-only/gradient-free. Amendment is technically consistent with v1.1.
