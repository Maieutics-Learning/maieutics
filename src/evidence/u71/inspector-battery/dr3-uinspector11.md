# Inspector v1.1 delta dr3

1. **Verdict: STANDS.** The delta resolves the T26d deadlock by shifting shuffle to pre-distance displacement, decoupling the permutation from the sort order. This allows the "clean" baseline to remain intact (12/12) while satisfying the grave-flip requirement.

2. **Pricing:** Honest. By explicitly gating "zero-break" as a potential failure and "cut4-break" as an expected class-4 flip, you avoid smuggling a general PASS. The logic acknowledges that destructive operations cannot preserve purity across all classes, preventing a "magic" pass.

3. **Hardest Falsifier:** A "clean" baseline that fails to maintain 12/12 under the new pre-distance shuffle. If the shuffle—now acting as a query vector rotation—induces a distance collapse or collision that flips a grave in a "clean" sample, the v1.1 spec is violated and the build must HALT.
