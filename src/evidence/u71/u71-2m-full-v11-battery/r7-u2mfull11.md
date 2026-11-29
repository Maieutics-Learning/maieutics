# U71-2M-FULL v1.1 battery r7 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: **Shuffle-gap**. If the gap (train-clean vs. train-shuffled) is $\le 0.05$ while ctxAcc remains $\ge 0.85$, the system is not utilizing the displacement chain for navigation but is instead relying on node-memorization or sequence-independent triggers. This would render the "displacement machine" hypothesis null, making the subsequent heldout/unfamiliar results uninterpretable as "generalization" because the mechanism for spatial processing was never proven active in the training set.
