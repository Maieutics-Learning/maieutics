# U71-B-COMB battery r1 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: A "Trunk Hash Drift" where the B-trunk (M-single lineage) is modified by the linker training process despite the "frozen" claim. If the B-trunk hash at $T_{final}$ differs from the M-single source hash, the "linker-only" training claim is invalidated, making any lift over M/F an artifact of joint optimization rather than additive synergy, rendering B incomparable to the frozen-trunk F-baseline.
