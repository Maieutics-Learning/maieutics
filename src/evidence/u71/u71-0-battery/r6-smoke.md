# U71-0 v1.0 barrage r6-smoke.md — verbatim

Angle: IDENTIFIABILITY SMOKE DESCRIPTIVE (T0f + Sec5). Focus ONLY on: oracle beats reactive baseline per planned condition as descriptive headroom check, NO thresholds/bars/verdicts here, conditions only where corrected generator supports them (ordinary/masked/misleading/low-rho/post-switch/unfamiliar), grace-10 locked with 5/15 sensitivity. Does T0f smuggle a bar or leave headroom unfalsifiable? Hardest test?

---

1. **Verdict**: STANDS.

2. **Analysis**: T0f (identifiability smoke) is correctly positioned as a descriptive headroom check rather than a prescriptive bar. By requiring the oracle to beat the reactive baseline across planned conditions *before* the neural freeze, it ensures the task is solvable and the "signal" exists. Because it explicitly forbids the use of U70 numbers and requires a full recompute of the oracle table without setting neural thresholds, it avoids smuggling a bar. Headroom is falsifiable: if the oracle fails to beat the reactive baseline in any specified condition, G0-HALT triggers, rendering the task unrunnable for neural arms.

3. **Hardest falsifier**: `grep -r "u70Oracle" src/evidence/u71/` || `assert(u71Oracle.beats(reactiveBaseline).all(conditions) == true)`. If any condition shows oracle $\le$ reactive baseline, or if U70 oracle logic is detected in the U71 path, the system HALTs.
