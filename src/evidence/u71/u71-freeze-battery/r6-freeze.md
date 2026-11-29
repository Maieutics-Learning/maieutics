# Freeze battery r6 (fresh, 2026-11-28, sealed brief, <=150w)

1. Verdict: STANDS.

2. Falsifier: A distribution shift between the U71-0 oracle pool and the U71-1 held-out mapping (s+20) that exceeds the 0.05 ceiling-shift qualifier. If the held-out oracle `ctxAcc` drops significantly below the training oracle, the frozen bars (specifically `ctxAcc >= 0.85` and `probe >= 0.70`) become unpowered, effectively turning a "pass" into a fluke of seed selection rather than a reflection of neural capability.
