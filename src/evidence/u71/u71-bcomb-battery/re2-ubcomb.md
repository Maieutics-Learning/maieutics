# U71-B-COMB battery re2 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: A "Trunk-Leak" failure of T12e (frozen-trunk hash mismatch). If the B-linker training modifies the M-single trunk weights, the synergy analysis (B vs M/F) becomes uninterpretable as the "frozen" baseline is lost, rendering the comparison to separate arms invalid.
