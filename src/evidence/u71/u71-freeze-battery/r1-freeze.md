# Freeze battery r1 (fresh, 2026-11-28, sealed brief, <=150w)

1. VERDICT: STANDS. 

The proposal establishes a rigid, non-parametric lock on performance metrics derived from the U71-0 oracle. By grounding the bars in a combination of oracle headroom (e.g., ctxAcc 0.85 vs 0.9445) and U70 precedents (F14/G1), the framework prevents "goalpost shifting" during the U71-1 arms. The F0-HALT gate effectively decouples the freeze from training, ensuring the environment is immutable before compute begins.

2. FALSIFIER: **The "Oracle-Shift" Divergence.** 
If the canonical single-draw dwell-25 generation for the held-out set (s+20) yields a baseline `ctxAcc` significantly lower than the training-oracle `ctxAcc` (specifically a gap >0.05), the frozen bars become "unpowered." In this scenario, the probe/gap requirements (0.70/0.05) may become mathematically impossible to achieve relative to the new distribution, rendering the frozen bars a "death sentence" regardless of model quality.
