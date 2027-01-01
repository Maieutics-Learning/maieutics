# Stage 3C v1 SCAN closeout (2027-01-01) — report-only, sets no bar

Separate owner fire order "fire" after countersign of draft `7ec8c98f…` and driver
`377520ac…`. Driver hash matched pre-fire unchanged (no defects, no re-fire);
parse PASS; all 18 filed ledgers (720 unique rows, min 105001, max spent
**130040**) had zero overlap with fresh scan seeds `131001–131040`. Fired ×1
(internally ×2 bit-identical row-by-row assert). Ledger
`stage3-3C-v1-scan-ledger.json`, canonical hash **`a7fd565e`** (recounted exact
by djb2 `h*33+c` over `JSON.stringify(ledger)` minus `canonicalHash`);
identity 120/120, GM0 `068a7f88`.

**Three separate sub-claim verdicts (scan report-only sets NO bar):**

- **(i) Detection — PASS (report-only).** Matched rooms `m` total 55;
  `rateNovel = 33/55 = 0.6000`, `rateFamiliar = 0/55 = 0.0000`,
  `flagGap = +0.6000 >= +0.20`; eligible seeds 20 `>= 10`; eligible-seed sign
  `W15/L0/T5`, `n'=15`, exact binomial `p = 32/1048576 = 3.0518e-5 <= .01`
  and `W >= 8`; exact sign-flip permutation `p = 3.0518e-5 < .01` (BigInt
  corroboration `32/1048576`); sham no-novel `shamRate = 7/235 = 0.02979`,
  `rigGap = +0.57021 >= +0.20`; flagged rooms at step 40 = 39, nominated
  frontier = 127; artifact-only auditor keep 6 / retire 33 (non-evaluative
  telemetry). Licenses only a **calib draft for sub-claim (i)** at the exact same
  frozen bars on fresh `132001–132040` (×2 bit-identical), then conf on
  `133001–133040` (×2); (i) is not claim grade until conf PASS ×2.
- **(ii) Revision — FAIL (rests STOP, bars unmoved).** Primary comparison was
  strong: `FULL 0.88854`, `FROZEN k3 0.56146`, `RESET 0.78542`;
  pooled `FULL−FROZEN +314 >= +40`, sign-v4 `W35/L2/T3`, `n'=37`, exact
  `p = 5.1223e-9 <= 4.1823e-6` and `W >= 28`, exact permutation
  `p = 1.0186e-10 < .01` (BigInt `112/2^40`), guard `FULL−RESET +99 >= −24`,
  BIC K `{4:39, 5:1}`. **Rig voids the block:** `nb+BIC 0.84271` minus
  `rand+BIC 0.85729` = **`−14`**, failing frozen `> 0` (so the adaptive-k
  explorer rig reverses even though the fixed k=3 rig `nb+B13 0.53333 −
  rand+B13 0.50104 = +31` passes). Per frozen prereg, a rig fail voids the
  whole revision block; no bar, control, or builder was tuned and no calib/conf
  is licensed for (ii).
- **(iii) Exploration shift — FAIL (rests STOP, bars unmoved).** Pooled
  `FULL−FROZEN` novel first entries over 8 moves × 40 seeds = **`−1`** of 320
  (`meanFullMoves 2.250` vs `meanFrozenMoves 2.275`), vs `+48` bar;
  sign `W2/L5/T33`, `n'=7`, exact `p = 0.9375`, permutation `p = 0.65625`
  (BigInt `721554505728/2^40`); rig `nb−rand +22 > 0` passed. The predeclared
  risk realized (spent pricing 4/4 FAIL: +1/+5/−2/0): frozen wfB already
  chases newly discovered rooms, so the surprise-nominated frontier policy
  cannot beat it on this frozen window. No bar, control, cutoff, or window was
  tuned; no calib/conf is licensed for (iii).

Prior verdicts stand permanently: 3A v1–v4 FAILs, 3A5 ESTABLISHED claim-grade
scoped; 3B v1–v3 FAILs, 3B v4 ESTABLISHED claim-grade scoped. 3C v1 (i) is
report-only scan PASS; (ii) and (iii) v1 rest STOP with every bar unmoved.
Owner intent to generalize 3A and 3B remains queued after 3C.
