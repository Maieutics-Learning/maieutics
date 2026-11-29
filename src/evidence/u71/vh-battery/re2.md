# VH re-close re2 (verbatim, 2026-11-28)

1. **STANDS**. Patching pooled means over 20 seeds satisfies the variance requirement; H2 blind-lock prevents leakage.

2. **The seed-overlap audit (T16b)**: Reliance on named ranges is a fragile proxy for true independence if the underlying sampler is pseudo-random with a shared state/global seed across the F10 members. Without a bit-level collision check or unique entropy source per member, T16b remains a formalist gesture rather than a rigorous audit.
