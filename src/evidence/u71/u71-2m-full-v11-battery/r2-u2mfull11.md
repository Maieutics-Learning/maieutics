# U71-2M-FULL v1.1 battery r2 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: Shuffle-gap. If the `train-clean` minus `train-shuffled` gap $\le 0.05$ (or is negative), the "displacement machine" hypothesis is falsified; the system is merely memorizing nodes/labels regardless of spatial continuity, rendering the "gap intervention" logic and the subsequent `TRAIN-FIXED` verdict meaningless.
