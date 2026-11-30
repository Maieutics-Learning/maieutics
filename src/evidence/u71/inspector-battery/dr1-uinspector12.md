# Inspector v1.2 delta dr1

1. **Verdict: STANDS.** Adjacent-swap is a weaker but honest control. By constraining perturbation to $i, i+1$, you preserve the global topology and norm that rotation destroyed. This transforms the shuffle from a "destructive rewrite" into a "local perturbation," making the 12/12 shuffle-clean gate a meaningful measure of stability rather than a fluke of alignment.

2. **Hardest Falsifier:** A "Ghost-Symmetry" failure. If $T26d$ passes but the baseline clean 12/12 is achieved via a seed that accidentally aligns with the adjacent-swap indices (e.g., seed $\pmod{11}$ hitting a null-zone), the "pass" is an artifact of the seed, not the operator. To falsify, run a $\text{seed}+1$ variance check; if the shuffle-clean rate drops sharply, the control is tuning-to-pass, not stable.
