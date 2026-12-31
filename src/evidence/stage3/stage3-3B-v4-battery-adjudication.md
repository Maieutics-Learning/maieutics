# Stage 3B v4 battery adjudication + spent-block pricing (2026-12-31) — NO COMPUTE ON RESERVED SEEDS

Owner standing order (2026-12-30/31): "Lets continue with things until we pass
3B." Battery R1 ran on the complete uncompressed v4 prereg draft
(`stage3-3B-v4-prereg-DRAFT.md`, post-patch 11927 bytes; sha256
`3545ab67c1033e92058a390485fb4032e0494c821275d7d421e6295fbd032de1`).
**No seed >= 128001 has been scored. Countersign and a separate fire order are
still required.** Every gate bar is unchanged from v1/v2/v3; no bar moved.

## Battery legs

- **Leg 1 (this agent, exact reconstruction):** PASS (details below).
- **Groq (`openai/gpt-oss-20b`):** WAIVED — attempt 1 returned 4000 completion
  tokens with empty `outputs` (reasoning exhaustion); attempt 2 returned `auth-403`
  (`needsRePaste`, `providerLink`). Verbatim raw filed
  `stage3-3B-v4-battery-raw-groq.txt`.
- **Gemini ladder:** COMPLETE on `gemini-3.6-flash` (4858 chars,
  `NEEDS-FIXES` with 3 clarity findings); `gemma-4-26b-a4b-it` timed out at
  45s. Verbatim raw filed `stage3-3B-v4-battery-raw-gemini.txt`.

### Leg 1 exact reconstruction

- Probes: balanced 24-pair set/seed = 12 positive (3 intra × 4 clusters) +
  12 negative (2 cross × 6 cluster pairs) = 24; 24 × 40 = 960/block.
- Pooled +40 of 960 = +1 correct probe/seed average, unchanged from v1/v2/v3.
- sign-v4: alpha numerator `sum_{k>=34} C(40,k) = 4598479`,
  `4598479/2^40 = 4.182292286714073e-6`; conditional p =
  `sum_{k>=W} C(n',k) 0.5^{n'}` over decided seeds `n' = W + L` against that
  fixed alpha, plus W >= 28; required wins for n'=28..40 =
  `26,27,28,28,29,30,30,31,32,32,33,34,34` (recomputed exactly).
- All 15 filed Stage 3 scan/calib/conf ledgers parsed: max spent seed =
  **125040** (3B v3 scan), min 105001. Fresh v4 blocks 128001–128040,
  129001–129040, 130001–130040 are mutually disjoint, above spent 125040,
  and above all v1/v2/v3 reserved ranges (120001–121040, 123001–124040,
  126001–127040).
- GM0 48 rooms 3×16 masterSeed 20261214 adjHash `068a7f88`; G1 64 rooms
  4×16 p_in .22 / p_out .022 masterSeed 20261215 adjHash `16762d35`.

## Full spent-block pricing (119001, 122001, 125001 only; no fresh seed touched)

All pricing used the leak-free observation rule `v3ObsPairs` (observed door
rows of visited rooms only; pairs with both endpoints unvisited excluded,
never treated as absent). Alternative families priced: v3 single-start EM with
eigengap K (reproduces v3's filed numbers on all 3 blocks); oracle-K4 fixed
diagnostic (rejected as a rule because K must be inferred from data; plateau
~0.815 mean accuracy across λ 0.1..20 × R 8..40); BIC with spectral-only init;
BIC with smooth-only init; observed-adjacency spectral init with eigengap K;
multi-start EM with eigengap K; chosen **BIC K + 4-start EM (λ=10, R=8)**.

Chosen v4 rule on all three spent blocks (exact-rational permutation corroboration):

| Spent block | K chosen (of 40) | FULL−FROZEN pooled / exact perm | FULL−nb+B13 pooled / exact perm | sign-v4 vs NB (W/L/T, exact-p) | Rig |
|---|---|---|---|---|---|
| v1spent 119001–119040 | {3:3, 4:37} | +71 / 1.354e-5 | +146 / 2.743e-9 | 34/3/3, 6.166e-8 PASS | PASS |
| v2spent 122001–122040 | {3:2, 4:38} | +81 / 2.290e-7 | +174 / 4.366e-11 | 35/1/4, 5.384e-10 PASS | PASS |
| v3spent 125001–125040 | {3:4, 4:36} | +79 / 1.281e-7 | +179 / 4.948e-10 | 35/3/2, 3.339e-8 PASS | PASS |

The driver itself was re-run on all three spent blocks and reproduced those
exact tables before any fresh seed was touched. Spent-block PASS is not
evidence about fresh seeds: v2 and v3 both passed spent pricing and then FAILED
on their fresh scans.

## Gemini-3.6 findings + accepted clarity patches (no rule/bar/seed change)

1. **F1 — sign-v4 definition clarity (accepted):** made explicit that
   `p = sum_{k=W}^{n'} C(n',k) 0.5^{n'}` is evaluated over the observed decided
   seeds `n'=W+L` against the fixed 40-trial-tail alpha `4598479/2^40`, plus
   `W>=28`. The driver already implemented exactly this; no statistical
   contradiction, wording patched.
2. **F2 — `nObs` ambiguity (accepted):** clarified as the total count of
   unique evaluated room pairs in `v3ObsPairs` (number of observed pair rows),
   not the number of visited rooms. Matches driver `rows.length`.
3. **F3 — scan FAIL handling (accepted):** added explicit sentence that a scan
   FAIL terminates the version with no calib/conf fires.
4. **Clarity (self-patch):** FROZEN-k3's arm description now states it uses
   the FULL walker's evidence, matching the driver.

## Driver build (parse + non-reserved smoke test, NOT FIRED)

`src/evidence/stage3/stage3-3B-v4-scan-driver.js` derived from countersigned v3
scan driver (`8e7c2e9b...`) with frozen GM0 prefix verbatim (identity 120/120,
GM0 `068a7f88`). Minimal diffs: `v4KmeansK`, `v4ObsSpectralInit`, `v4SbmLL`,
`v4FitForK`, `v4SelectBIC` (BIC over K∈{3,4,5}, 4 deterministic starts,
unchanged v3 `v3SoftSbmEM` λ=10 R=8) replacing v3's single-start EM with
eigengap K on FULL only; seeds 128001–128040; mode/scope/diagnostics.
Parse PASS constructed-only; in-memory smoke on **non-reserved diagnostic
seeds 1–3 only**, no ledger written, no reserved seed scored:
- Draft sha256 `3545ab67c1033e92058a390485fb4032e0494c821275d7d421e6295fbd032de1` (11927 bytes).
- Driver sha256 `77e0c066df250946bdb5bc608b67d48624126343db493610f4a0779364a4a716` (69360 bytes).
- Smoke (seeds 1–3 only): identity 120/120, GM0 `068a7f88`, G1 `16762d35`,
  masterSeed 20261215, `emMode: soft-SBM-EM-missing-data`, `emIterations: 8`,
  `emPriorStrength: 10`, `multiStarts: 4`,
  `modelSelection: BIC-on-observed-door-LL`, K distribution `{3:1, 4:2}`,
  `verdict: 3B-V4-SCAN-REPORT-ONLY`.

## Standing verdicts (unchanged)

3B v1 scan FAIL `ed098762`; 3B v2 scan FAIL `4817c5c1`; 3B v3 scan FAIL
`2ec6f07e`; 3A v1–v4 FAILs; 3A5 ESTABLISHED claim-grade scoped. 3C Novelty
not started. Awaiting owner countersign naming v4 draft + driver hashes, then
a separate fire order -> scan 128001–128040 ×1 report-only.
