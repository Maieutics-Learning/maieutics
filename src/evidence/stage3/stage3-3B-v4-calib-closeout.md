# Stage 3B v4 calibration — PASS (×2 bit-identical, 2026-12-31)

Owner order (2026-12-31): "fire" — separate fire order after calib countersign.
Countersigned calib driver
`1c31c5cfdc8f26eba0135d824a64e77119140a88137e92a9d60ce0b349ef1174`
recomputed/matched immediately before firing; fired **×1** (driver internally
runs the 40-seed block **×2 bit-identical** with a row-by-row assert) on fresh
seeds 129001–129040. Ledger
`src/evidence/stage3/stage3-3B-v4-calib-ledger.json`, canonical hash
`2b9ceba4` (recounted exact with driver djb2 `h*33+c`, canonicalHash field
excluded). Identity assert 120/120, GM0 `068a7f88`, G1 `16762d35`,
masterSeed 20261215, `emMode: soft-SBM-EM-missing-data`, `emIterations: 8`,
`emPriorStrength: 10`, `smoothingSweeps: 2`, `multiStarts: 4`,
`modelSelection: BIC-on-observed-door-LL`, K distribution `{3:2, 4:38}`,
observed-pair rows 1785–1880 per seed, `replication: x2-bit-identical`.

## Numbers (960 probes = 24/seed × 40)

- mean accuracy: FULL 0.81979, FROZEN-k3 0.75000, nb+B13 0.67292,
  rand+B13 0.62396.
- **Primary carrying gate (FULL vs nb+B13):** pooled **+141** PASS (>= +40);
  sign-v4 W33/L3/T4 n'=36 exact-p `7807/68719476736` = 1.13607e-7 **PASS**
  (<= 4598479/2^40 = 4.18229e-6 and W>=28); exact sign-flip permutation
  p = 8.80391e-9 stored / **9.10950e-9** (`10016/2^40`) exact-rational PASS.
- **Secondary K-transfer gate (FULL vs FROZEN-k3):** pooled **+67** PASS
  (>= +40); permutation p = 9.46291e-6 stored / **1.07479e-5**
  (`11817432/2^40`) exact-rational PASS (< .01). Diagnostic sign-v4
  W30/L7/T3 n'=37 exact-p `13130672/137438953472` = 9.55382e-5 (no sign-v4
  floor on the secondary gate by predesign; shown for completeness).
- **Rig:** pooled nb+B13 − rand+B13 = **+47** PASS.
- **Replication:** ×2 bit-identical PASS.

Stored permutation values use the inherited 1e9-scale DP (documented rounding
difference from exact-rational recomputation: 9.46291e-6 vs 1.07479e-5 and
8.80391e-9 vs 9.10950e-9); all comparisons have the same PASS/FAIL verdict
under exact rational arithmetic. No driver defect found, no crash, no re-fire.

## Verdict

**3B v4 calib PASS (×2 bit-identical).** This is **calib grade, NOT claim
grade**: a report-only scan PASS (`d726caa0`) and an independent calibration
PASS (`2b9ceba4`) at unchanged frozen bars with BIC selecting K=4 on 38/40
seeds from observed evidence. Per the frozen v4 prereg, this licenses only the
conf draft at the **same bars** on fresh seeds 130001–130040 (×2 bit-identical).
**3B Transfer is established only if conf also passes ×2 on fresh seeds.**
Any FAIL at conf rests STOP with every bar unmoved and no tuning; any prior
FAIL stands permanently: 3B v1 `ed098762`, v2 `4817c5c1`, v3 `2ec6f07e`,
3A v1–v4 FAILs, 3A5 ESTABLISHED claim-grade scoped. Stage 3C Novelty not started.
