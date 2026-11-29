# U71-0 v1.0 barrage r5-filter.md — verbatim

Angle: DWELL-AWARE FILTER DERIVATION (T0e, defect A). Focus ONLY on: augmented (context,dwell-age) state or equivalent semi-Markov filter derived from generator law, age init/increment/reset + transition equations documented, constant-hazard filter explicitly forbidden, synthetic known-state brute-force recompute strict === on pinned cases. Is the derivation checkable? Hardest falsifier?

---

1. Verdict: STANDS.

2. Analysis: The derivation is checkable because it mandates a move from a constant-hazard (memoryless) model to a semi-Markov filter that explicitly tracks `dwell-age`. The proposal closes the "oracle gap" by requiring the filter to be derived directly from the generator's transition law, specifically documenting the age increment/reset logic. The prohibition of constant-hazard filters and the requirement for strict `===` equality against a brute-force recompute of synthetic known-states prevents the "approximate" or "misspecified" oracles seen in U70. Spatial and temporal validity are enforced via the locked event order (lagged context for cues, current context for rewards).

3. Hardest falsifier: `T0e` (Filter Correctness).
Assertion: `(u71Oracle(known_state_seq) === brute_force_recompute(known_state_seq))`
Grep: `grep -r "constant-psw" src/evidence/u71/` (Must return 0 hits).
