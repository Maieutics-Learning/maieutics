# Freeze battery r8 (fresh, 2026-11-28, sealed brief, <=150w)

1. VERDICT: STANDS.

2. FALSIFIER: A distribution shift in the held-out set (s+20) where the actual `held-oracle-ctx` drops below 0.80. Because the bars are absolute (ctxAcc >=0.85) rather than relative to the oracle's performance on that specific seed-set, the frozen bars would become an impossible standard, rendering the neural arms "unpowered" (guaranteed failure) regardless of model quality.
