# Stage 3B v1 SCAN closeout — report-only FAIL (2026-12-29)

Fired ×1 report-only on a separate owner fire order ("go for it") after the
2026-12-29 countersign. Driver
`src/evidence/stage3/stage3-3B-v1-scan-driver.js` sha256
`51c7a44d8870360cf1c4bf19b3962f708c9cc1b525665213609493467ed9db7c`
(56291 bytes) unchanged from countersign, zero defects, no patched re-fire.
Ledger `src/evidence/stage3/stage3-3B-v1-scan-ledger.json`, canonical hash
`ed098762` (driver djb2 `h*33+c`, recounted exact excluding the
canonicalHash field). Seeds 119001–119040 spent. Identity assert 120/120 and
GM0 `068a7f88` passed; G1 masterSeed `20261215`, G1 adjHash `16762d35`
(matches predeclared value). `verdict: "3B-V1-SCAN-REPORT-ONLY"`.

## Measured results (960 probe answers per 40-seed block)

| Quantity | Value |
|---|---|
| mean FULL / FROZEN-k3 / nb+B13 / rand+B13 | 0.7365 / 0.7604 / 0.6823 / 0.6521 |
| pooled FULL − FROZEN-k3 | **−23** (bar +40 → FAIL) |
| pooled FULL − nb+B13 | **+52** (bar +40 → PASS) |
| sign FULL − FROZEN-k3 (W/L/T, n', exact-p) | 9 / 17 / 14, n'=26, p=0.96224 → FAIL |
| sign FULL − nb+B13 (W/L/T, n', exact-p) | 22 / 11 / 7, n'=33, p=0.04007 → FAIL |
| exact sign-v4 alpha (BigInt) | 4598479/2^40 = 4.182292286714073e-6, W≥28 |
| DP perm p FULL − FROZEN-k3 | stored 0.93050 (exact rational 0.93837) → FAIL |
| DP perm p FULL − nb+B13 | stored 0.0055688 (exact rational 0.0057253) → PASS <.01 |
| rig pooled nb+B13 − rand+B13 | +29 > 0 → PASS |
| selected K distribution (FULL, relative eigengap) | K=2: 20, K=3: 12, K=4: 8 (0 fallbacks) |

Exact-rational permutations used scale 1/24 with BigInt sign-flip DP
(2^40 = 1099511627776 total sign assignments), matching the driver's 1e9-scale
DP to within the disclosed rounding difference; neither value is near a
decision boundary. BigInt sign-v4 numerators: FULL−FROZEN 64574877/2^26,
FULL−nb 344212906/2^33.

## Verdict and reading

The predeclared scan gates FAIL: FULL does not beat FROZEN-k3 (pooled −23,
9 wins vs 17 losses) and does not clear the sign-v4 gate against nb+B13
(exact-p 0.04007, W=22 < 28), even though the pooled +52 and permutation check
on that bundled control pass and the rig check passes. The disclosed diagnostic
risk realized on the full block: the relative-eigengap rule selected K=4 on
only 8/40 seeds (K=2 on 20, K=3 on 12), so the adaptive builder mostly picked
a smaller cluster count than G1's true 4. This is a FAIL of the predeclared
K-selection rule on G1, not a reason to move any bar.

Per the frozen prereg: scan is report-only and sets NO bar; 3B v1 **rests STOP**
with every bar, gate, and rule unmoved, no retroactive tuning and no silent
v2. Seeds 120001–120040 (calib) and 121001–121040 (conf) remain unscored and
unlicensed — no further 3B runs are implied. Stage 3A standing is untouched
(3A5 ESTABLISHED claim-grade scoped: calib5 PASS `98f32fa6`, conf5 PASS
`c5605796`; v1–v4 FAIL verdicts permanent). Stage 3C Novelty not started.
