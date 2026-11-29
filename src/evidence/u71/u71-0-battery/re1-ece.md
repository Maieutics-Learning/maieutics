# U71-0 v1.1 re-close re1-ece.md — verbatim

Angle: V1.1 PATCH CORRECTNESS — valid ECE/MCE. Focus ONLY on: 10 equal-width bins on max-prob, empty bins 0, ECE=sum(n/N)|acc-conf|, MCE=max, meanConf + full table, 6dp/4dp, tolerance 1e-4, old fixed-0.95 forbidden. Does v1.1 match filed F12 v1.1 and close r10 without smuggling a bar? Hardest falsifier?

---

1. Verdict: STANDS.

2. Analysis: v1.1 correctly implements the F12 v1.1 valid-calibration patch. It mandates 10 equal-width bins on max-prob, treats empty bins as 0, and uses the specific ECE sum formula $\sum (n/N)|acc-conf|$. MCE is correctly defined as the maximum bin error. The inclusion of `meanConf` and the full 10-bin table, 6dp for ECE/MCE, 4dp for bins, and the 1e-4 tolerance matches the filed requirements. It explicitly forbids the old fixed-0.95 field and avoids "smuggling" neural bars by keeping the oracle table purely descriptive. It closes r10 by replacing the misspecified oracle with a dwell-aware filter.

3. Hardest falsifier: A ledger row where $\sum n_b \neq N$ or a `calTrace` length $\neq T$ for a single seed; such a mismatch triggers G0-HALT regardless of the calculated ECE value.
