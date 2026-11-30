# Inspector v1.2 delta dr3

1. **Verdict: STANDS.** Adjacent-swap is a weaker but more honest control than rotation. Rotation is a global coordinate shift that destroys local alignment by construction; adjacent-swap preserves the norm and global structure while perturbing displacement mapping. It moves the needle from "destructive" (v1.1) to "stable perturbation" (v1.2).

2. **Gate Validity:** The shuffle-clean 12/12 gate remains meaningful. In v1.1, the 3/12 failure proved the operator was too aggressive. Requiring 12/12 now ensures the shuffle is sufficiently minimal to avoid collateral data corruption while still testing if the system can detect a localized swap.

3. **Hardest Falsifier:** A "Near-Identity" collision. If the seed $i$ targets a region of the 72 rows with low entropy or redundant values, the adjacent-swap may result in a state identity ($\text{state}_{t} = \text{state}_{t+1}$). If T26d passes despite a null-op shuffle, the test is a false positive for stability.
