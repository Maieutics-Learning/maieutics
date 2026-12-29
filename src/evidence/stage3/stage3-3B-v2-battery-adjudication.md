# Stage 3B v2 battery adjudication + spent-block pricing (2026-12-29) — NO COMPUTE ON RESERVED SEEDS

Owner order (2026-12-29): "Go for more 3B?" — a new 3B version on fresh seeds
after 3B v1 scan FAIL (`ed098762`, 3B v1 rests STOP with every bar unmoved).
Battery R1 ran on the complete uncompressed v2 prereg draft
(`stage3-3B-v2-prereg-DRAFT.md`, 9458 chars at battery time, 11200 chars after
the accepted clarity patches below). **No reserved seed (>= 122001) has been
scored. Countersign and a separate fire order are still required.**

## Battery legs

- **Leg 1 (this agent, exact reconstruction):** 24 probes/seed × 40 = 960;
  12 positive (3 intra per cluster × 4) + 12 negative (2 cross per cluster pair
  × 6) = 24; +40 of 960 = +1 probe/seed average (~+4.17% accuracy); sign-v4
  numerator `sum_{k>=34} C(40,k) = 4598479`,
  `4598479/2^40 = 4.182292286714073e-6`; exact required wins n'=28..40 =
  `26,27,28,28,29,30,30,31,32,32,33,34,34` (recomputed exactly); all 13 filed
  Stage 3 ledgers parsed: max spent seed = 119040, min = 105001, so v2 blocks
  122001–122040, 123001–123040, 124001–124040 are mutually disjoint and above
  both spent 119040 and v1 reserved 120001–121040. G1 masterSeed 20261215
  differs from GM0 20261214; G1 adjHash `16762d35` (filed at v1 scan).
- **Groq (`openai/gpt-oss-20b`):** first attempt truncated mid-table (2406
  chars); 3 empty retry attempts, then a plain-prose retry on the same full
  draft returned 8832 chars, NEEDS-FIXES. Raw verbatim:
  `stage3-3B-v2-battery-raw-groq.txt`.
- **Gemini ladder:** `gemma-4-26b-a4b-it` timed out >60000ms (95 chars);
  `gemini-3.6-flash` high demand (192 chars); `gemini-3.5-flash` returned
  8375 chars, NEEDS-FIXES. Raws verbatim:
  `stage3-3B-v2-battery-raw-gemini.txt` and `-gemini35.txt`.

## Full spent-block pricing (seeds 119001–119040 only; no fresh seed touched)

Absolute eigengap K∈{3,4,5} selected `{3:22, 4:16, 5:2}`. Each row is a
candidate FULL builder on the spent v1 scan block; `F3` = fixed K=3, `F4` =
fixed K=4, `FA` = absolute eigengap K∈{3,4,5}; `R` = majority-refinement
sweeps over observed doors. `pooledVs*` are correct-probe gaps out of 960;
`perm` = exact sign-flip permutation p; `sign` = W/L/T and exact one-sided
binomial p (v1 sign bar = p <= 4.182292286714073e-6 AND W >= 28).

| Variant | mean acc | pooled vs F3 | pooled vs NB | perm vs F3 | perm vs NB | sign vs F3 | sign vs NB |
|---|---|---|---|---|---|---|---|
| F3R0 (v1 FROZEN-k3) | 0.76042 | 0 | +75 | 1 | 5.19e-5 | 0/0/40 | 28/7/5 (2.54e-4) |
| F3R1 | 0.76875 | +8 | +83 | 0.0481 | 2.65e-5 | 11/4/25 | 28/6/6 |
| F3R2 | 0.76667 | +6 | +81 | 0.0995 | 3.93e-5 | 11/5/24 | 28/6/6 |
| F3R3 | 0.76771 | +7 | +82 | 0.0683 | 3.88e-5 | 12/5/23 | 28/6/6 |
| F4R0 (fixed K=4) | 0.75417 | −6 | +69 | 0.639 | 1.80e-3 | 18/19/3 | 26/11/3 |
| F4R1 | 0.77083 | +10 | +85 | 0.280 | 1.78e-4 | 18/17/5 | 29/7/4 |
| F4R2 | 0.77708 | +16 | +91 | 0.167 | 9.29e-5 | 18/13/9 | 29/6/5 |
| F4R3 | 0.77917 | +18 | +93 | 0.140 | 8.13e-5 | 19/13/8 | 29/6/5 |
| **FAR0** (absolute K, R=0) | 0.78437 | +23 | +98 | 0.0232 | 1.56e-6 | 13/4/23 | 32/3/5 (2.09e-7) |
| FAR1 | 0.79271 | +31 | +106 | 0.00497 | 6.58e-7 | 17/6/17 | 31/3/6 |
| **FAR2 (v2 chosen)** | **0.79479** | **+33** | **+108** | **0.00324** | **5.90e-7** | **17/5/18 (8.45e-3)** | **32/3/5 (2.09e-7)** |
| FAR3 | 0.79688 | +35 | +110 | 0.00222 | 5.55e-7 | 18/5/17 | 32/3/5 (2.09e-7) |

Selector pricing (R=0): v1 relative K∈{2,3,4,5} −23 vs F3; relative
K∈{3,4,5} +24; absolute K∈{3,4,5} +23; fixed K=4 −6. Coverage is not the
bottleneck: visited+frontier labels cover 62.15/64 rooms on average (min 57).
K=3 breakdown on spent block: pos 9.0/12, neg 9.25/12 (total 18.25/24); K=4:
pos 7.7/12, neg 10.4/12 (total 18.1); K=5: 17.25/24. R=2 was chosen as a
modest fixed pre-compute value before seeing any fresh seed; R=1/R=3 are
nearby and disclosed, not selected by scan results.

**Structural disclosure confirmed by pricing:** FAR2 ties FROZEN-k3 on 18/40
spent seeds (K=3 selected), so v1's sign-v4 W>=28 vs FROZEN is unreachable
whenever K=3 is picked on >12 seeds. Hence v2's primary carrying gate is FULL
vs nb+B13 (same pooled/sign-v4/perm bars), with FULL vs FROZEN-k3 as a
pooled+perm secondary K-transfer gate. In the spent block FAR2 would pass Gate
1 (+108, sign p 2.09e-7, W32, perm 5.90e-7) and Gate 2 (+33, perm 0.00324),
while sign-v4 vs F3 would fail (p 8.45e-3) — exactly the disclosed scope.

## Accepted fixes (patched into draft before driver build; no bars moved)

1. **Eigenvalue indexing (Gemini-3.5, real ambiguity):** explicitly discard
   eigenvalues <= 1e-9 (including trivial zero) before indexing `mu_1..mu_m`;
   `mu_0 := 0` is a synthetic gap baseline, not an eigenvalue. Matches v1's
   priced selector verbatim.
2. **Synchronous buffer semantics (Gemini-3.5):** majority refinement reads
   from immutable `lab_old`, writes `lab_new`, then swaps; room iteration order
   is irrelevant. Added isolated-room rule (`bestV=0` → keep current label),
   addressing Groq's edge-case finding.
3. **Gate hierarchy / scope alignment (Gemini-3.5 + Groq):** added explicit
   sentence that passing Gate 2 without sign-v4 vs FROZEN certifies
   distributional K-transfer plus bundled-system advantage, NOT per-seed sign
   dominance; added scoped transfer sentence on GM0 state not crossing to G1.
4. **Glosses (Groq):** defined pooled, W, sign-v4, exact sign-flip permutation
   DP, and clarified Gate 3 applies to both comparisons (no redundant/ambiguous
   secondary-only reading); clarified Rig's 960 total probes (24/seed × 40).
5. **Selector rationale (Groq + Gemini-3.5):** stated why K-selection uses
   v1's unregularised Laplacian while embedding uses the tau-regularised one
   (deliberate continuity so v2 differs from v1 only in K rule + refinement).

## Rejected rival findings

- Groq: "all comparisons involve same explorer type within each pair" — false
  for FULL vs nb+B13; the bundled-control limitation is already disclosed.
- Groq: "v2 seeds start at 122001 while reserved max is 121040 is misleading /
  overlap ambiguity" — false; all ranges are explicitly disjoint, and the
  exact ledger recount confirms zero overlap.
- Groq: "gates do not isolate GM0's stored theory/labels" — the driver asserts
  GM0 identity but G1 runs from scratch with no GM0 state; clarified wording
  accepted, premise of residual state transfer rejected.
- Groq: "standardise Rig probe set to 960" — already 960 pooled; wording fixed.
- Gemini-3.5: "elevate K-transfer gate to mandatory co-primary" — declined as
  a bar move; structural tie disclosure + explicit scoped-claim language
  addresses the concern without retroactively changing frozen gates.

## Driver build (parse + non-reserved smoke test, NOT FIRED)

`src/evidence/stage3/stage3-3B-v2-scan-driver.js` derived from v1 scan driver
(`51c7a44d...`) with frozen GM0 prefix verbatim (identity 120/120, GM0
`068a7f88`). Minimal diffs: absolute-eigengap K∈{3,4,5} selector;
`obsAdjacency` + `smoothLabels(..., 2)` applied to FULL model only; seeds
122001–122040; mode/scope `3B-V2-SCAN-REPORT-ONLY`; summary K distribution and
both comparisons. Parse PASS as async function body constructed-only;
in-memory smoke on **non-reserved diagnostic seeds 1–3 only**, no ledger
written, no reserved seed scored:
- Patched draft sha256 `47d6df7da8d499be251c94a40335c0fc12dbb442510ccdc6434bd9eac6faceb6` (11262 bytes).
- Driver sha256 `7eaefbc35ade64f0737ecd0c200d7ca7f0e770e7d5e31c97e79b16eea68e0115` (57920 bytes).
- Smoke (diagnostic seeds 1–3 only): identity 120/120, GM0 `068a7f88`, G1
  `16762d35`, masterSeed 20261215, `smoothingSweeps: 2`, K distribution
  `{3:2, 4:1}`, mode `3B-V2-SCAN`, verdict `3B-V2-SCAN-REPORT-ONLY`.
- Disclosed risk: as in the spent-block pricing, adaptive K will tie
  FROZEN-k3 on seeds where K=3 is selected, so sign-v4 W>=28 vs FROZEN is
  structurally unreachable if K=3 occurs on >12 seeds; Gate 2 intentionally
  omits sign-v4 and is judged on pooled + permutation only.

## Status

3B v2 DRAFT (patched) + battery 3 effective legs + scan driver parse/smoke
PASS. Awaiting owner countersign naming draft + driver hashes, then a separate
fire order. No 3B v2 seed scored. Stage 3A standing untouched (3A5 ESTABLISHED
claim-grade scoped; v1–v4 FAIL verdicts stand). Stage 3B v1 FAIL `ed098762`
stands. Stage 3C not started.
