# Stage 3B v3 battery adjudication + spent-block pricing (2026-12-30) — NO COMPUTE ON RESERVED SEEDS

Owner standing order (2026-12-30): "Lets continue on 3B until we get a working
variant." Battery R1 ran on the complete uncompressed v3 prereg draft
(`stage3-3B-v3-prereg-DRAFT.md`, 11745 bytes at filing; sha256
`07433a89efdfce62efd9c1f6c8cb16b94c1fc04390f772f9190b79ce4fa4a18d4`).
**No seed >= 125001 has been scored. Countersign and a separate fire order are
still required.** Every gate bar is unchanged from v1/v2; no bar moved.

## Battery legs

- **Leg 1 (this agent, exact reconstruction):** PASS (details below).
- **Groq (`openai/gpt-oss-20b`):** WAIVED — live key returned `auth-403`
  (`needsRePaste`, `providerLink`); verbatim raw filed
  `stage3-3B-v3-battery-raw-groq.txt`.
- **Gemini ladder:** WAIVED — `gemma-4-26b-a4b-it`, `gemini-3.6-flash`,
  `gemini-3.5-flash`, `gemini-3.7-flash` returned high-demand; `gemini-flash-latest`
  and `gemini-3.8-flash` timed out >60000ms; `gemini-2.5-flash` retired for new
  users. Verbatim raw filed `stage3-3B-v3-battery-raw-gemini.txt`.

### Leg 1 exact reconstruction

- Probes: balanced 24-pair set/seed = 12 positive (3 intra × 4 clusters) +
  12 negative (2 cross × 6 cluster pairs) = 24; 24 × 40 = 960/block.
- Pooled +40 of 960 = +1 correct probe/seed average (~+4.17% accuracy),
  unchanged from v1/v2.
- sign-v4: alpha numerator `sum_{k>=34} C(40,k) = 4598479`,
  `4598479/2^40 = 4.182292286714073e-6`; exact required wins for n'=28..40 =
  `26,27,28,28,29,30,30,31,32,32,33,34,34` (recomputed exactly), plus the
  explicit W >= 28 floor.
- All 14 filed Stage 3 scan/calib/conf ledgers parsed: max spent seed =
  **122040** (3B v2 scan), min 105001. v3 blocks 125001–125040,
  126001–126040, 127001–127040 are mutually disjoint and above spent 122040
  and above v1 reserved 120001–121040 and v2 reserved 123001–123040.
- GM0 48 rooms 3×16 masterSeed 20261214 adjHash `068a7f88`; G1 64 rooms
  4×16 p_in .22 / p_out .022 masterSeed 20261215 adjHash `16762d35`.

## Full spent-block pricing (seeds 119001–119040 and 122001–122040 only; no fresh seed touched)

Pricing 1–4 (tau-regularised / relative eigengap, K=3,4,5 spectral ensembles,
all-discovered spectral embedding, modularity local-moving) all failed to beat
v2 on both gates; priced tables are summarized in the v3 draft and raw JSON
files remain in `scratch/` (private working notes; not part of the shipped
evidence). Pricing 5–6 introduced **missing-data soft SBM EM** over observed
door rows of visited rooms and fixed an initial harness leak (reading true
adjacency of unvisited rooms) before any decision; the leak-free bit-identical
result (hash `45522fb1`) uses only `ev.doors` of visited rooms.

Robustness grid (144 variants, both spent blocks, exact sign-v4 + exact-rational
permutation): for v2's adaptive-K initialization with K=selK, **all 16**
combinations λ∈{2,5,10,20} × R∈{4,6,8,12} passed both v2 gates on both spent
blocks. Chosen fixed pre-compute point **λ=10, R=8**:

| Spent block | FULL−FROZEN pooled / perm | FULL−nb+B13 pooled / perm | sign-v4 vs NB (W/L/T, exact-p) | Rig nb>rand |
|---|---|---|---|---|
| v1spent 119001–119040 | +56 / 0.00029 | +131 / 4.9e-8 | 32/3/5, 4.9e-8 PASS | PASS |
| v2spent 122001–122040 | +62 / 2.4e-7 | +155 / 2.0e-10 | 36/2/2, 2.0e-10 PASS | PASS |

Every priced variant is a **FULL-side** change only; the frozen explorer,
FROZEN-k3, nb+B13, rand+B13, probes, GM0 prefix, gates, and seed blocks are
unchanged. Spent-block success is not evidence about fresh seeds: v2 passed
its priced spent block and then FAILED on its fresh scan (`4817c5c1`).

## Accepted clarity fixes (patched into draft before driver build; no bars moved)

1. Explicit statement that the first soft-EM pricing harness's unvisited-room
   adjacency leak was caught and fixed before any decision (bit-identical
   leak-free confirmation).
2. Explicit deterministic label compaction/merge/split rules and lowest-label
   tie-break.
3. Explicit scope sentence: Gate 2 without sign-v4 vs FROZEN certifies
   distributional K-transfer plus the bundled system result of Gate 1, not
   per-seed sign dominance over FROZEN-k3.

## Driver build (parse + non-reserved smoke test, NOT FIRED)

`src/evidence/stage3/stage3-3B-v3-scan-driver.js` derived from v2 scan driver
(`7eaefbc35ade64f0737ecd0c200d7ca7f0e770e7d5e31c97e79b16eea68e0115`) with
frozen GM0 prefix verbatim (identity 120/120, GM0 `068a7f88`). Minimal diffs:
`v3SoftSbmEM` (missing-data soft SBM EM, K=selected K, λ=10, R=8) replacing
v2's R=2 majority smoothing on FULL only; seeds 125001–125040; mode/scope/
verdict strings + EM diagnostics. Parse PASS constructed-only; in-memory
smoke on **non-reserved diagnostic seeds 1–3 only**, no ledger written, no
reserved seed scored:
- Draft sha256 `07433a89efdfce62efd9c1f6c8cb16b94c1fc04390f772f9190b79ce4fa4a18d4` (11745 bytes).
- Driver sha256 `8e7c2e9ba65293f88bd05799c5ae30fe04526d5be37879b919e2481d8bfa6709` (63547 bytes).
- Smoke (diagnostic seeds 1–3 only): identity 120/120, GM0 `068a7f88`, G1
  `16762d35`, masterSeed 20261215, `emMode: soft-SBM-EM-missing-data`,
  `emIterations: 8`, `emPriorStrength: 10`, `smoothingSweeps: 2`, K distribution
  `{3:2, 4:1}`, `verdict: 3B-V3-SCAN-REPORT-ONLY`.

## Standing verdicts (unchanged)

3B v1 scan FAIL `ed098762`; 3B v2 scan FAIL `4817c5c1`; 3A v1–v4 FAILs;
3A5 ESTABLISHED claim-grade scoped. 3C Novelty not started. Awaiting owner
countersign naming v3 draft + driver hashes, then a separate fire order ->
scan 125001–125040 ×1 report-only.
