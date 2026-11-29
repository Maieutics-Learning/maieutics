# U71-2M-FULL v1.1 battery re4 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: Shuffle-gap. While probe-exemption is a technicality and unfamiliar-oracle is a descriptive check, the entire premise of the "displacement machine" relies on the gap intervention. If `train-clean` minus `train-shuffled` fails to exceed 0.05, the architecture fails to prove it is actually processing spatial displacement rather than just memorizing sequences. This is the only metric that validates the core mechanism of the v1.0 stub.
