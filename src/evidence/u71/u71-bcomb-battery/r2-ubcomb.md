# U71-B-COMB battery r2 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: A failure of T12e (frozen-trunk hash) or T12b (initBase lineage). If the B-trunk hash shifts during linker training or deviates from the M-single baseline, the "combination" is no longer a controlled mix of two frozen components but a new joint-optimization. This would render B incomparable to M (age reference) and F (frozen linker), making any observed synergy or interference an artifact of leakage/drift rather than the intended architectural interaction.
