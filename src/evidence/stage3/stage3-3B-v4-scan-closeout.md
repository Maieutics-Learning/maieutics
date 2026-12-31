# Stage 3B v4 scan — report-only PASS (2026-12-31)

Owner order (2026-12-31): "fire" — separate fire order after countersign.
Countersigned driver `77e0c066df250946bdb5bc608b67d48624126343db493610f4a0779364a4a716`
recomputed/matched immediately before firing; fired **×1** on seeds 128001–128040.
Ledger `src/evidence/stage3/stage3-3B-v4-scan-ledger.json`, canonical hash
`d726caa0` (recounted exact with driver djb2 `h*33+c`, canonicalHash field
excluded). Identity assert 120/120, GM0 `068a7f88`, G1 `16762d35`,
masterSeed 20261215, `emMode: soft-SBM-EM-missing-data`, `emIterations: 8`,
`emPriorStrength: 10`, `smoothingSweeps: 2`, `multiStarts: 4`,
`modelSelection: BIC-on-observed-door-LL`, K distribution `{3:3, 4:37}`
(0 fallbacks), observed-pair rows 1785–1880 per seed.

## Numbers (960 probes = 24/seed × 40)

- mean accuracy: FULL 0.84583, FROZEN-k3 0.74688, nb+B13 0.66875,
  rand+B13 0.62500.
- **Primary carrying gate (FULL vs nb+B13):** pooled **+170** PASS (>= +40);
  sign-v4 W35/L2/T3 n'=37 exact-p `704/137438953472` =
  5.12227e-9 **PASS** (<= 4598479/2^40 = 4.18229e-6 and W>=28);
  exact sign-flip permutation p = 3.56522e-10 stored /
  **4.22006e-10** (`464/2^40`) exact-rational PASS (< .01).
- **Secondary K-transfer gate (FULL vs FROZEN-k3):** pooled **+95** PASS
  (>= +40); permutation p = 8.94492e-7 stored / **1.18399e-6**
  (`1301808/2^40`) exact-rational PASS (< .01). Diagnostic sign-v4
  W31/L5/T4 n'=36 exact-p `443704/68719476736` = 6.45674e-6 (no sign-v4
  floor on the secondary gate by predesign; shown for completeness).
- **Rig:** pooled nb+B13 − rand+B13 = **+42** PASS.

Stored permutation values use the inherited 1e9-scale DP (documented rounding
difference from exact-rational recomputation: 8.94492e-7 vs 1.18399e-6 and
3.56522e-10 vs 4.22006e-10); both comparisons have the same PASS/FAIL verdict
under exact rational arithmetic. No driver defect found, no crash, no re-fire.

## Verdict

**3B v4 scan PASS (report-only).** All frozen v1–v4 bars passed on fresh seeds
128001–128040, including the sign-v4 exact-p gate that stopped v2 and v3. BIC
model selection over K in {3,4,5} on observed-door soft SBM fits chose K=4 on
37/40 seeds from the mouse's own evidence (v3's eigengap rule chose K=4 on 16/40
and scored +30 vs FROZEN-k3 with perm 0.0333 on its fresh scan). Spent-block
pricing with wide margins (+71/+81/+79 vs FROZEN, +146/+174/+179 vs nb) had
already failed to predict fresh performance twice, so this scan PASS is not
claim grade by itself.

Per the frozen v4 prereg: this scan sets **no bar**, **no rule was tuned**, and
it licenses only the predeclared calib draft at the **same bars** on fresh
seeds 129001–129040 (×2 bit-identical), followed by conf at the same bars on
fresh seeds 130001–130040 (×2 bit-identical). Only PASS at both calib ×2 and
conf ×2 establishes 3B Transfer at claim grade. Prior verdicts stand
permanently: 3B v1 FAIL `ed098762`, v2 FAIL `4817c5c1`, v3 FAIL `2ec6f07e`,
3A v1–v4 FAILs, 3A5 ESTABLISHED claim-grade scoped. Stage 3C Novelty not started.
