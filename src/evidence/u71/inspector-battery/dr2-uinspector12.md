# Inspector v1.2 delta dr2

1. **Verdict:** STANDS.
2. **Analysis:** Adjacent-swap is an honest control. By limiting perturbation to $i, i+1$, you preserve the global manifold and local structure that rotation destroyed. It shifts the operator from "destructive rewrite" to "local jitter," making the `shuffle-clean 12/12` gate a meaningful measure of structural stability rather than a lucky survivor of a rotation wipe.
3. **Hardest Falsifier:** A "pseudo-clean" result where the adjacent-swap preserves the baseline’s clean state but fails to flip the required grave ($\ge 1$). If the swap is too conservative to trigger the steering effect seen in v1.1 (10/12 flips), v1.2 fails the T26d HALT condition despite being "clean." It proves the swap is too weak to be a functional operator.
