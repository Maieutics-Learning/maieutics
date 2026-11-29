# U71-2M-FULL v1.1 battery r6 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: Shuffle-gap. If `train-clean` and `train-shuffled` both hit `ctx>=0.85` but the delta is `<0.05`, the system is not utilizing the displacement chain for memory (it is simply memorizing nodes), rendering the "displacement machine" claim void regardless of the other bars.
