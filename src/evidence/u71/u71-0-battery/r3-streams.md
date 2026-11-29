# U71-0 v1.0 barrage r3-streams.md — verbatim

Angle: RNG STREAMS + SINGLE-DRAW (T0c, defect B). Focus ONLY on: explicit RNG construction + call order (context/reliability/switch-one-draw/rho/mask/cue/action/reward), byte-identical across two calls, archive hash stable, grep ban on u70GenPath/u70nGenPath on U71 path, one switch draw (oracle double-draw vs neural single-draw fix). Gaps? Hardest test?

---

1. Verdict: STANDS

2. Analysis: The proposal explicitly resolves the U70 defects by mandating a single canonical generator (`u71GenPath`), enforcing a strict RNG call order to prevent state-leakage/double-draws, and requiring byte-identical output across calls. It replaces seed-based equality with archive hash stability, ensuring the "ground truth" is frozen and shared across all future neural arms. The prohibition of `u70` path-gen greps and the requirement for a dwell-aware filter (forbidding constant-hazard) closes the gap between the generator's logic and the oracle's expectations.

3. Hardest falsifier: A binary comparison of two independent generator runs using the same seed.
Assertion: `hash(archive_run_A) === hash(archive_run_B)` AND `grep -r "u70GenPath" src/evidence/u71/` returns 0 matches. Failure of either renders the U71-0 baseline non-deterministic or contaminated.
