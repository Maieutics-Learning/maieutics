# U71-0 v1.0 barrage r7-retention.md — verbatim

Angle: RETENTION + LEDGER COMPLETENESS (T0g + Sec5 report). Focus ONLY on: full-length arrays, no NaN, switch list matches ctx diffs, per-seed ledger + pooled table + driver/spec hashes, per-condition fields (ctxAcc/valid ECE/MCE/calTrace/delay median-mean/censored/FA-100/rhoAcc-MAE/masked-mislead-low/unfam/nSwitches). Anything missing that would make recompute unauditable? Hardest falsifier?

---

1. **Verdict**: STANDS.

2. **Analysis**: Ledger completeness is secured via the mandatory archive of realized arrays (ctx, dwell-age, rho, etc.) and the requirement for hash-based equality over seed-based equality. The mapping from generator $\rightarrow$ archive $\rightarrow$ oracle ensures a closed loop. T0g specifically closes the loop on data integrity (NaNs/length), and the per-seed ledger requirement prevents aggregate-only reporting (which would hide outliers or corrupted paths). The transition from U70 to U71 is a hard break; no U70 numbers can leak into the corrected table, making the recompute fully auditable from the frozen codebase.

3. **Hardest Falsifier**: A cross-arm hash mismatch or a T0b failure.
`assert (all_arms.map(arm => arm.archive_hash).unique().length == 1)`
If any single arm's archived path hash differs from others for the same seed/condition, the oracle is non-canonical and U71-0 must HALT.
