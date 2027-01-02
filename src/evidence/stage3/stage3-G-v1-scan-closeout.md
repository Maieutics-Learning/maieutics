# Stage 3 G-v1 generalized suite — SCAN FIRED = ALL THREE SCAN FAIL (report-only, 2027-01-02)

Separate owner fire order **"fire"** after countersign `2037a060` (countersign of draft `65e0fa26…` + driver `84d47efe…`). Driver sha256 matched pre-fire unchanged: `84d47efe7a3481197efc8194ab9497c36f4d6b0ec8d6e17402e205010855b323` (93142 B, 1777 lines), no defects, no re-fire, no patch. Fired **×1 (internally ×2 bit-identical)** on fresh seeds `134001–134040` (G-3A), `135001–135040` (G-3B), `136001–136040` (G-3C(i)), all strictly above max spent `133040` and disjoint from all 21 prior ledgers.

Ledger: `stage3-G-v1-scan-ledger.json`, canonicalHash **`83f1c194`** (djb2 `(h<<5)+h+c`, recomputed 21/21 prior ledgers exact and `83f1c194` exact on this ledger). `identityMatched = 120`, `gm0Hash = 068a7f88`, `g2Hash = aaced5e0`, `g2MasterSeed = 20261221`, `g2Attempts = 2`, 181 edges, degMean 4.525, `bitIdentical = true`, `replication = x2-bit-identical`.

Execution note: the first live-page fire hit the 15s frozen-page responsiveness guard (80-room × 4-start EM × 40 seeds × 3 challenges ×2 internal ≈ 69 s). The preview was hard-reloaded (`page_refresh`), and the **exact unchanged driver** was run once in the killable sandboxed worker (wall 69127 ms). No DOM/random/wall-clock input enters the driver; ×2-internal bit-identical assert passed inside the run. No re-fire, no code or bar change.

## G-3A — Adaptation on G2: SCAN FAIL (report-only, sets no bar)
12 changed + 12 unchanged doors/seed = 480 + 480 over 40 seeds. Mean FULL changed 0.695833, FROZEN 0.608333.
- Pooled FULL−FROZEN changed **`+42` of 480** → FAIL vs frozen `≥ +100`.
- sign-v4 **`W22/L9/T9`**, `n'=31`, exact one-sided binomial `p = 0.0147247` → FAIL vs `p ≤ 4598479/2^40 = 4.182292e-6` AND `W ≥ 28`.
- Exact sign-flip DP permutation `0.0055802` (exact-rational BigInt corroboration `7169666560/2^40 = 0.0065208`) → PASS `< .01`.
- Retention FULL−FROZEN unchanged mean `+0.10625` → PASS `≥ −0.05`; rig nb `651` > rand `618` → PASS.
- Verdict `G-3A-SCAN-FAIL`. **No calib or conf licensed; G-3A generalized rests STOP with bars unmoved.**

## G-3B — Transfer to G2: SCAN FAIL (report-only, sets no bar)
24 balanced pairs/seed = 960 over 40 seeds. Selected K `{3:2, 4:32, 5:6}` (0 fallback). Mean FULL 0.723958, FROZEN-k3 0.686458, nb+B13 0.629167, rand+B13 0.608333.
- Primary FULL−nb+B13 pooled **`+91` of 960** → PASS `≥ +40`; permutation `0.0000376` (BigInt exact-rational `42973216/2^40 = 0.0000391`) → PASS `< .01`; but sign-v4 **`W28/L7/T5`**, `n'=35`, exact `p = 0.0002541` → **FAIL** vs `4.182292e-6` / `W ≥ 28` (`W` met; exact-p short). Primary gate FAIL.
- Secondary FULL−FROZEN-k3 pooled **`+36` of 960** → **FAIL** `≥ +40` (short by 4); permutation `0.0129953` (BigInt exact-rational `16313497488/2^40 = 0.0148370`) → **FAIL** `< .01`. Secondary gate FAIL.
- Rig nb−rand pooled `+20` → PASS `> 0`.
- Verdict `G-3B-SCAN-FAIL`. **No calib or conf licensed; G-3B generalized rests STOP with bars unmoved.**

### Exact-rational permutation note
Driver `exactPermP` uses `Math.round(diff * 1e9)` and `>= obs`, so floating rounding splits sum ties. Exact integer scaling (`×12` for 12-probe G-3A changed diffs, `×24` for 24-probe G-3B diffs) counts exact sum ties with `>=`, giving slightly higher p-values; every PASS/FAIL verdict is identical under both computations.

## G-3C(i) — Novelty detection on G2: SCAN FAIL (report-only, sets no bar)
Step-24 novel 16-room 6th cluster (rooms 80–95, 3 attachment doors to one of the 5 G2 clusters).
- `matchedRooms = 0`, `pooledFlagNovel = 0`, `pooledFlagFamiliar = 0`, `eligibleSeeds = 0` → FAIL `≥ 10`; `flagGap = 0` → FAIL `≥ +0.20`; sign `W0/L0/T0`, `exactP = 1` → FAIL `≤ .01` / `W ≥ 8`; permutation `1` → FAIL `< .01`; `shamRooms = 184`, `shamFlag = 13`, `shamRate = 0.070652`, `rigGap = -0.070652` → FAIL `≥ +0.20`.
- Mechanism of the zero-eligible result (measured from the 40 rows): `enteredFull` ranges 71–80 of 96 rooms, but `novelSupply = 0` on **every** seed. On the larger 80-room G2 base, the wfB frontier policy spends all 24 post-change steps discovering remaining base rooms and never reaches the 3 attachment doors into the novel cluster. The same frontier bias already produced `novelSupply = 0` on 29 of 40 seeds in the original 64-room 3C v1 conf (`a6e4a699`), where 11/40 seeds were still eligible; 80 base rooms raises that to 40/40 ineligible. This is a scope failure of the fixed 48-step protocol on G2, not a harness defect and not a ground-truth leak.
- Verdict `G-3C-I-SCAN-FAIL`. **No calib or conf licensed; G-3C(i) generalized rests STOP with bars unmoved.** (ii)/(iii) remain telemetry-only diagnostics with no gate/verdict; their v1 FAILs stand permanently STOP.

## Standing verdicts after this scan
All three generalized SCANs are report-only FAILs and set no bar; CALIB blocks `137/138/139001–040` and CONF blocks `140/141/142001–040` remain unscored. Original-scope 3A v5 PASS (`98f32fa6` + `c5605796`), 3B v4 PASS (`d726caa0` + `2b9ceba4` + `583ff46a`), 3C (i) PASS (`a7fd565e` + `a6e4a699` + `7fc6608a`), and every prior 3A v1–v4 / 3B v1–v3 / 3C (ii)/(iii) FAIL stand untouched with bars unmoved. No build stage B1–B5 or P0–P5 is licensed.
