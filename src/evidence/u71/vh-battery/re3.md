# VH re-close re3 (verbatim, 2026-11-28)

1. **STANDS**. Patches resolve the seed-leakage and the H2 look-ahead bias; pooled means over 20 seeds provide sufficient variance control to neutralize the previous "held-gap" misread.

2. **The "Worst-Seed" descriptive.** While the median is stable, reporting the worst-seed as a descriptive metric without a formal bound on the tail (e.g., a lower confidence bound) leaves the result vulnerable to a single catastrophic seed. You've neutralized the mean-shift, but you haven't proven the tail isn't just noise.
