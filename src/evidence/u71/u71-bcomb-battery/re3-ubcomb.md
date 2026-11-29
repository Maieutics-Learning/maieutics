# U71-B-COMB battery re3 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Falsifier**: A failure of T12e (frozen-trunk hash) or T12b (trunk lineage consistency), where the B-trunk is not bit-identical to the M-single trunk. If the "frozen" trunk accumulates any gradient or undergoes an undocumented weight shift during linker training, the synergy/interference delta between B and M/F becomes confounded by drift, rendering the "best-two" comparison mathematically invalid.
