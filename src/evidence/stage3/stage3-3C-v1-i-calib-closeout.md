# Stage 3C v1 sub-claim (i) CALIB closeout (2027-01-01) — PASS, calib grade only

Separate owner fire order "fire" after countersign of draft `86475414…` and
driver `223e4280…`. Pre-fire driver hash matched unchanged (no defects, no
patched re-fire); parse PASS; all 19 filed Stage 3 ledgers (760 unique rows,
min 105001, max spent **131040**) had zero overlap with fresh calib seeds
`132001–132040`. Fired ×1 (internally ×2 bit-identical row-by-row assert).
Ledger `stage3-3C-v1-i-calib-ledger.json`, canonical hash **`a6e4a699`**
(recounted exact by djb2 `(h<<5)+h+c` over `JSON.stringify(ledger)` minus
`canonicalHash`); identity 120/120, GM0 `068a7f88`, `bitIdentical: true`.
Verdict: **`3C-V1-I-CALIB-PASS`** — every frozen (i) bar passed at unchanged
values:

- `flagGap = rateNovel − rateFamiliar = 19/32 − 3/32 = +0.5000 >= +0.20`
  (matched rooms `m` total 32; `rateNovel = 0.59375`,
  `rateFamiliar = 0.09375`).
- Eligible seeds `12 >= 10`.
- Eligible-seed sign `W10/L0/T2`, `n'=10`: exact one-sided binomial
  `p = 1/1024 = 0.0009765625 <= .01` and `W >= 8` (dynamic alpha .01, not
  sign-v4 alpha).
- Exact sign-flip permutation `p = 0.0009765625 < .01` (frozen DP; BigInt
  exact-rational corroboration `4/4096 = 1/1024`, integer LCM 28).
- Rig `shamRate = 10/228 = 0.04386`, `rigGap = +0.54989 >= +0.20`.
- ×2 bit-identical full-ledger equality PASS; no gate, control, window, or
  cutoff changed.

Telemetry (non-evaluative): flagged rooms at step 40 = 19, nominated frontier =
78, artifact-only auditor keep 2 / retire 17.

## What this licenses and what it does not

Calib PASS is **calib grade only, not claim grade**. It licenses **only** a
confirmation draft for sub-claim (i) at the **same frozen gate bars** on new
fresh seeds `133001–133040` (×2 bit-identical), then battery → countersign →
separate fire ×2. Only a conf PASS ×2 establishes (i) detection at claim grade,
scoped to this one frozen GM0+novel-cluster family and 48-step wfB walk.

(ii) revision and (iii) exploration-shift **v1 FAILED on the scan and rest STOP
with every bar unmoved**: no calib or conf is licensed for them under this
record. Their calib-driver diagnostics (revision pooled `FULL−FROZEN +401`,
sign-v4 `W38/L0/T2`, perm `3.64e-12`, rig `nb+BIC − rand+BIC = +24`;
exploration-shift pooled `+1` of 320 vs `+48` bar, sign `W2/L3/T35`,
`p = 0.8125`) are **non-evaluative and carry no verdict or license**, because
the calib driver gates and verdicts (i) alone. Any new attempt at (ii)/(iii)
would need its own fresh prereg, battery, countersign and fire on new seeds.

Prior verdicts stand permanently: 3A5 ESTABLISHED claim-grade scoped (v1–v4
FAILs stand), 3B v4 ESTABLISHED claim-grade scoped (v1–v3 FAILs stand), 3C v1
scan `a7fd565e` report-only ((i) PASS, (ii)/(iii) FAIL). Owner intent to
generalize 3A and 3B remains queued after 3C.
