# Inspector v1.2 confirm dc1

CONSISTENT.

1. Adjacent-swap is a weaker but honest control; it preserves global norm/structure while introducing local perturbation, unlike the destructive nature of rotation.
2. Shuffle-clean 12/12 remains a meaningful gate because it validates that the perturbation is non-destructive to the baseline, proving the "minimal shuffle" does not corrupt the underlying data alignment.
3. Hardest falsifier: A T26d run where shuffle-clean is 12/12 but the operator fails to flip $\ge$1 grave, proving the swap is too weak to trigger the intended steering.
