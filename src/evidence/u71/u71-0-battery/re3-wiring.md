# U71-0 v1.1 re-close re3-wiring.md — verbatim

Angle: V1.1 WIRING — T0f/T0g/G0 + firewall. Focus ONLY on: T0f uses valid fields only, T0g checks bins+trace, G0 completeness includes valid table, firewall locks calibration definition (change = new version), no TRAIN/GENERALIZES, PASS licenses freeze only. Does the patch propagate without over-licensing? Hardest falsifier?

---

1. Verdict: STANDS

2. Analysis: Wiring is logically sound. T0f correctly restricts itself to valid-calibration fields, preventing leakage from the forbidden fixed-0.95 ECE. T0g ensures data integrity (bins-sum-T/trace-length-T) before the G0 gate. The firewall is absolute: by prohibiting neural compute and locking the calibration definition to a versioned prereg, it prevents "parameter drift" or post-hoc spec adjustments. Licensing is strictly limited to the threshold/power-freeze step, ensuring no neural training occurs without a subsequent, independent prereg. Patch propagation is clean; it corrects the world/referee without over-licensing downstream neural arms.

3. Hardest falsifier: A "successful" G0-PASS where the oracle table contains a `calTrace` length $\neq T$ or a `calBins` sum $\neq N$, or any row containing a value derived from the forbidden U70 constant-hazard filter.
