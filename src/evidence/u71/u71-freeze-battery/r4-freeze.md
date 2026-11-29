# Freeze battery r4 (fresh, 2026-11-28, sealed brief, <=150w)

1. VERDICT: STANDS.

2. FALSIFIER: A distribution shift in the held-out set (s+20) where the actual oracle-ctx gap exceeds the $\pm 0.05$ ceiling-shift qualifier. If the held-out oracle performance drops significantly below the training oracle (0.9445), the frozen bars (specifically `ctxAcc >= 0.85`) become unpowered/uninterpretable as they fail to distinguish between a model's inability to generalize and a fundamentally harder test set.
