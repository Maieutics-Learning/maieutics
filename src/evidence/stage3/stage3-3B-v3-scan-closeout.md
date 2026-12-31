# Stage 3B v3 scan — report-only FAIL (2026-12-30/31)

Owner order (2026-12-30): "fire?" — separate fire order after countersign.
Countersigned driver `8e7c2e9ba65293f88bd05799c5ae30fe04526d5be37879b919e2481d8bfa6709`
recomputed/matched immediately before firing; fired **×1** on seeds 125001–125040.
Ledger `src/evidence/stage3/stage3-3B-v3-scan-ledger.json`, canonical hash
`2ec6f07e` (recounted exact with driver djb2 `h*33+c`, canonicalHash field
excluded). Identity assert 120/120, GM0 `068a7f88`, G1 `16762d35`,
masterSeed 20261215, `smoothingSweeps: 2`, `emMode: soft-SBM-EM-missing-data`,
`emIterations: 8`, `emPriorStrength: 10`, K distribution
`{3:19, 4:16, 5:5}` with 0 fallbacks.

## Numbers (960 probes = 24/seed × 40)

- mean accuracy: FULL 0.78958, FROZEN-k3 0.75833, nb+B13 0.65417,
  rand+B13 0.62604.
- **Primary carrying gate (FULL vs nb+B13):** pooled **+130** PASS (>= +40);
  sign-v4 W31/L7/T2 n'=38 exact-p `15965872/274877906944` =
  5.80835e-5 **FAIL** (> 4598479/2^40 = 4.18229e-6, though W>=28 passes);
  exact sign-flip permutation p = 9.02175e-7 stored /
  **9.02328e-7** exact-rational PASS (< .01).
- **Secondary K-transfer gate (FULL vs FROZEN-k3):** pooled **+30**
  **FAIL** (< +40); sign-v4 W22/L12/T6 n'=34 exact-p
  `1043243132/17179869184` = 0.0607247 (diagnostic only, not a v3 gate here);
  permutation p = 0.0323808 stored / **0.0333016** exact-rational
  **FAIL** (>= .01).
- **Rig:** pooled nb+B13 − rand+B13 = **+27** PASS.

Stored permutation values use the inherited 1e9-scale DP (documented rounding
difference from exact-rational recomputation: 0.0323808 vs 0.0333016 and
9.02175e-7 vs 9.02328e-7); both comparisons have the same PASS/FAIL verdict
under exact rational arithmetic. No driver defect found, no crash, no re-fire.

## Verdict

**3B v3 scan FAIL (report-only).** The primary carrying gate failed its
sign-v4 exact-p bar (5.81e-5 vs 4.18e-6), and the secondary K-transfer gate
failed both pooled (+30 vs +40) and permutation (0.0333 vs <.01). The rig
passed and FULL beat nb+B13 by +130 pooled with a strong permutation p, so the
bundled machinery advantage showed up again — but once more a design priced
with wide margins on spent blocks 119001–119040 and 122001–122040 (+56/+62 vs
FROZEN, +131/+155 vs nb, sign-v4 PASS on both) did not carry to fresh seeds.

Per the frozen 3B v3 prereg: this scan sets **no bar**, **no rule was tuned**,
and **3B v3 rests STOP with every bar unmoved**. calib 126001–126040 and conf
127001–127040 remain unscored and unlicensed. Prior verdicts stand permanently:
3B v1 scan FAIL `ed098762`, 3B v2 scan FAIL `4817c5c1`, 3A v1–v4 FAILs, 3A5
ESTABLISHED claim-grade scoped. Stage 3C Novelty not started.
