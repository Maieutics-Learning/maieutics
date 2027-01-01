# Stage 3C v1 sub-claim (i) CONF closeout (2027-01-01) — PASS ×2 = 3C (i) ESTABLISHED at claim grade, scoped

Separate owner fire order "go for it" after countersign of draft `1554e6e0…` and
driver `d93ca2cd…`. Pre-fire driver hash matched unchanged (no defects, no
patched re-fire); parse PASS; all 20 filed Stage 3 ledgers (800 unique rows,
min 105001, max spent **132040**) had zero overlap with fresh conf seeds
`133001–133040`. Fired ×1 with an internal ×2 bit-identical row-by-row assert.
Ledger `stage3-3C-v1-i-conf-ledger.json`, canonical hash **`7fc6608a`**
(recounted exact by djb2 `(h<<5)+h+c` over `JSON.stringify(ledger)` minus
`canonicalHash`); identity 120/120, GM0 `068a7f88`, `bitIdentical: true`.
Verdict: **`3C-V1-I-CONF-PASS`** — every frozen (i) bar passed at unchanged
values in the confirmation block:

- `flagGap = rateNovel − rateFamiliar = 16/28 − 2/28 = +0.5000 >= +0.20`
  (matched rooms `m` total 28; `rateNovel = 0.57143`,
  `rateFamiliar = 0.07143`).
- Eligible seeds `11 >= 10`.
- Eligible-seed sign `W9/L0/T2`, `n'=9`: exact one-sided binomial
  `p_binomial = 1/512 = 0.001953125 <= .01` and `W >= 8` (dynamic alpha .01,
  not sign-v4 alpha).
- Exact sign-flip permutation `p_permutation = 0.001953125 < .01` (frozen DP;
  BigInt exact-rational corroboration `4/2048 = 1/512`, integer LCM 30).
- Rig `shamRate = 11/238 = 0.04622`, `rigGap = +0.52521 >= +0.20`.
- ×2 bit-identical full-ledger equality PASS; no gate, control, window, or
  cutoff changed (scan `a7fd565e`, calib `a6e4a699`, conf `7fc6608a` all used
  the identical frozen gate values).

Telemetry (non-evaluative): flagged rooms at step 40 = 21, nominated frontier =
81, artifact-only auditor keep 1 / retire 20.

## Verdict and scope

**3C v1 sub-claim (i) detection is ESTABLISHED at claim grade, scoped** to this
one frozen GM0+novel-cluster family (48 rooms 3×16 + 16-room 4th cluster attached
by exactly 3 doors at step 24, no agent-facing flag) and 48-step `wfB` walk,
under the mouse-side structural-surprise detector `s = seenNew − seenOld >= 1`
applied to entered post-intervention rooms. The chain is complete: report-only
scan PASS `a7fd565e` (`131001–131040`), calib PASS `a6e4a699`
(`132001–132040`, calib grade only), conf PASS `7fc6608a` (`133001–133040`,
×2-internal). This does **not** establish arbitrary novelty, creativity,
revision, exploration shift, or any build stage B1–B5.

(ii) revision and (iii) exploration-shift **v1 FAILED on the scan and rest STOP
with every bar unmoved**: no calib or conf is licensed for them, and their FAILs
stand permanently. Their conf-driver diagnostics are non-evaluative and carry no
verdict or license (revision pooled `FULL−FROZEN +381`, sign-v4 `W38/L0/T2`,
perm `3.64e-12`, but rig `nb+BIC − rand+BIC = −34` fails `> 0`, consistent with
the scan rig void; exploration-shift pooled `−11` of 320 vs `+48` bar, sign
`W1/L5/T34`, `p = 0.984375`, consistent with the scan FAIL). Any new attempt at
(ii)/(iii) would need its own fresh prereg, battery, countersign and fire on new
seeds.

Prior verdicts stand permanently: 3A5 ESTABLISHED claim-grade scoped (v1–v4
FAILs stand), 3B v4 ESTABLISHED claim-grade scoped (v1–v3 FAILs stand). 3C is
now settled: (i) ESTABLISHED claim-grade scoped, (ii)/(iii) v1 FAILs standing.
Owner intent to generalize 3A and 3B remains queued next.
