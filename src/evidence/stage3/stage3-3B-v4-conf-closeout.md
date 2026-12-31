# Stage 3B v4 confirmation — PASS (×2 bit-identical, 2026-12-31)

Owner order (2026-12-31): "fire" — separate fire order after conf countersign.
Countersigned conf driver
`a3ad032dd2b89e968c311a0e9503fd600dde84cd09456c830179cf6c528d5f44`
recomputed/matched immediately before firing; fired **×1** (driver internally
runs the 40-seed block **×2 bit-identical** with a row-by-row assert) on fresh
seeds 130001–130040. Ledger
`src/evidence/stage3/stage3-3B-v4-conf-ledger.json`, canonical hash
`583ff46a` (recounted exact with driver djb2 `h*33+c`, canonicalHash field
excluded). Identity assert 120/120, GM0 `068a7f88`, G1 `16762d35`,
masterSeed 20261215, `emMode: soft-SBM-EM-missing-data`, `emIterations: 8`,
`emPriorStrength: 10`, `smoothingSweeps: 2`, `multiStarts: 4`,
`modelSelection: BIC-on-observed-door-LL`, K distribution `{3:2, 4:38}`,
observed-pair rows 1785–1880 per seed, `replication: x2-bit-identical`.

## Numbers (960 probes = 24/seed × 40)

- mean accuracy: FULL 0.83125, FROZEN-k3 0.73021, nb+B13 0.68438,
  rand+B13 0.61250.
- **Primary carrying gate (FULL vs nb+B13):** pooled **+141** PASS (>= +40);
  sign-v4 W35/L2/T3 n'=37 exact-p `704/137438953472` = 5.12227e-9 **PASS**
  (<= 4598479/2^40 = 4.18229e-6 and W>=28); exact sign-flip permutation
  p = 2.03727e-10 stored / **2.03727e-10** (`224/2^40`) exact-rational PASS.
- **Secondary K-transfer gate (FULL vs FROZEN-k3):** pooled **+97** PASS
  (>= +40); permutation p = 8.88176e-8 stored / **1.05494e-7**
  (`115992/2^40`) exact-rational PASS (< .01). Diagnostic sign-v4
  W33/L5/T2 n'=38 exact-p `584935/274877906944` = 2.12798e-6 (no sign-v4
  floor on the secondary gate by predesign; shown for completeness).
- **Rig:** pooled nb+B13 − rand+B13 = **+69** PASS.
- **Replication:** ×2 bit-identical PASS.

Stored permutation values use the inherited 1e9-scale DP (documented rounding
difference from exact-rational recomputation: 8.88176e-8 vs 1.05494e-7 on the
secondary gate; primary identical); all comparisons have the same PASS/FAIL
verdict under exact rational arithmetic. No driver defect found, no crash, no
re-fire. Every bar is verbatim from the v4 scan/calib preregs and was never
moved: scan PASS `d726caa0` was report-only, calib PASS `2b9ceba4` was calib
grade only.

## Verdict

**3B v4 conf PASS (×2 bit-identical) — 3B Transfer ESTABLISHED at claim grade,
scoped.** Under rules written before any conf seed was scored, all frozen gates
passed on fresh seeds 130001–130040: report-only scan PASS `d726caa0`,
independent calib PASS ×2 `2b9ceba4`, and independent conf PASS ×2 `583ff46a`,
with BIC selecting K=4 on 38/40 conf seeds from observed evidence alone. Scope:
this one frozen 64-room 4-cluster G1 family (4×16 rooms, adjHash `16762d35`)
under the frozen 48-step wfB walk / 24-pair probe protocol, with the builder's
starting k=3 hypothesis overridden by observed-door BIC K selection
(λ=10, R=8, 4 deterministic starts). Prior verdicts stand permanently: 3B v1
FAIL `ed098762`, v2 FAIL `4817c5c1`, v3 FAIL `2ec6f07e`, 3A v1–v4 FAILs;
3A5 ESTABLISHED claim-grade scoped. Stage 3C Novelty is not started.
