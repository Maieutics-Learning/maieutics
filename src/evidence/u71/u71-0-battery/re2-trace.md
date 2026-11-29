# U71-0 v1.1 re-close re2-trace.md — verbatim

Angle: V1.1 RETENTION INTEGRITY — calTrace/calBins. Focus ONLY on: per-row calBins 10x[n,acc,meanConf] + mce + meanConf + N + calTrace [conf_t,hit_t] (conf 4dp, hit iff ctx correct, length T, masked included), bins-sum-T + trace-length-T in T0g/G0. Is retention auditable and re-binnable? Hardest falsifier?

---

1. **Verdict**: STANDS.

2. **Analysis**: Retention integrity is auditable and re-binnable. By requiring `calTrace` (per-trial `conf` and `hit`) and the 10x `calBins` matrix to be stored per-row in the ledger, the system ensures the aggregated ECE/MCE are not "black box" numbers. The requirement that `bins-sum-T` and `trace-length-T` match the total trial count $T$ in $G0$ prevents truncation or masking of failed trials. Since `conf` is 4dp and `hit` is binary, any third-party auditor can independently re-bin the `calTrace` to verify the `calBins` and resulting ECE.

3. **Hardest falsifier**: A "Bin-Trace Mismatch" test: Randomly sample $N$ rows from the ledger; for each row, re-calculate the 10-bin distribution using only the `calTrace` array. If the re-calculated `[n, acc, meanConf]` for any bin deviates from the stored `calBins` by $>1e-4$, or if `sum(n_b) != T`, the audit fails.
