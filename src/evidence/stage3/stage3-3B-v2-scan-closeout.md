# Stage 3B v2 scan — report-only FAIL (2026-12-30)

Owner order (2026-12-30): "Fire" — separate fire order after countersign.
Countersigned driver `7eaefbc35ade64f0737ecd0c200d7ca7f0e770e7d5e31c97e79b16eea68e0115`
recomputed/matched immediately before firing; fired **×1** on seeds
122001–122040. Ledger `src/evidence/stage3/stage3-3B-v2-scan-ledger.json`,
canonical hash `4817c5c1` (recounted exact with driver djb2 `h*33+c`,
canonicalHash field excluded). Identity assert 120/120, GM0 `068a7f88`, G1
`16762d35`, masterSeed 20261215, `smoothingSweeps: 2`, K distribution
`{3:17, 4:20, 5:3}` with 0 fallbacks.

## Numbers (960 probes = 24/seed × 40)

- mean accuracy: FULL 0.77917, FROZEN-k3 0.75833, nb+B13 0.66146,
  rand+B13 0.64583.
- **Primary carrying gate (FULL vs nb+B13):** pooled **+113** PASS (>= +40);
  sign-v4 W31/L6/T3 n'=37 exact-p `2835200/137438953472` =
  2.06288e-5 **FAIL** (> 4598479/2^40 = 4.18229e-6, though W>=28 passes);
  exact sign-flip permutation p = 9.01608e-7 stored / **9.61489e-7**
  exact-rational (scale 24, `1057168/2^40`) PASS (< .01).
- **Secondary K-transfer gate (FULL vs FROZEN-k3):** pooled **+20**
  **FAIL** (< +40); sign-v4 W18/L7/T15 n'=25 exact-p
  `726206/33554432` = 0.0216426 (diagnostic only, not a v2 gate here);
  permutation p = 0.0309945 stored / **0.0335221** exact-rational
  (`36857970688/2^40`) **FAIL** (>= .01).
- **Rig:** pooled nb+B13 − rand+B13 = **+15** PASS.

Stored permutation values use the inherited 1e9-scale DP (documented rounding
difference from exact-rational recomputation: 0.0309945 vs 0.0335221 and
9.01608e-7 vs 9.61489e-7); both comparisons have the same PASS/FAIL verdict
under exact rational arithmetic. No driver defect found, no crash, no re-fire.

## Verdict

**3B v2 scan FAIL (report-only).** The primary carrying gate failed its
sign-v4 exact-p bar (2.06e-5 vs 4.18e-6), and the secondary K-transfer gate
failed both pooled (+20 vs +40) and permutation (0.0335 vs <.01). The rig
passed and FULL beat nb+B13 by +113 pooled with a strong permutation p, so the
bundled machinery advantage showed up again but the stricter sign-level bar
was not met on this seed block.

Per the frozen 3B v2 prereg: this scan sets **no bar**, **no rule was tuned**,
and **3B v2 rests STOP with every bar unmoved**. calib 123001–123040 and conf
124001–124040 remain unscored and unlicensed. Prior verdicts stand permanently:
3B v1 scan FAIL `ed098762` (v1 rests STOP), 3B v2 scan FAIL `4817c5c1`, 3A
v1–v4 FAILs, 3A5 ESTABLISHED claim-grade scoped. Stage 3C Novelty not started.
