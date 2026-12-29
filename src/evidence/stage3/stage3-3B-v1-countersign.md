# Stage 3B v1 countersign (2026-12-29)

Owner word in chat (2026-12-29): "countersigned". It names the built 3B v1
draft + scan driver below, following the standing sequence (draft → battery →
driver parse check → countersign → separate fire order). **This word is NOT a
fire order.** No reserved seed (119001–121040) has been scored.

Checks performed before recording, all passed:

- 3B v1 prereg: `src/evidence/stage3/stage3-3B-v1-prereg-DRAFT.md`
  sha256 `8da52776ab62e02d04610611330c6bfa4acfac1bead9e6b50c910ddf350935cd`
  (8320 bytes). Bars fixed before compute and unmoved since the patched draft:
  G1 (N=64, 4×16, masterSeed `20261215`) FULL K by relative eigengap in
  {2,3,4,5} vs FROZEN-k3, nb+B13, rand+B13; balanced 24-pair probes/seed
  (960/block); fixed scan gates +40 pooled of 960 on BOTH FULL−FROZEN-k3 and
  FULL−nb+B13, sign-v4 exact one-sided p <= 4598479/2^40 = 4.182292286714073e-6
  AND W >= 28 decided (ties excluded), exact DP permutation p < .01 on both,
  rig nb+B13 > rand+B13 void-only; ×2 bit-identical for later claim blocks;
  identity 120/120 + GM0 `068a7f88` + G1 adjHash `16762d35`.
  Seeds scan 119001–119040, calib 120001–120040, conf 121001–121040.
  Scan 119001–119040 is report-only and sets NO bar; calib/conf bars must be
  written and countersigned in their own drafts before those seeds fire.
- 3B v1 scan driver: `src/evidence/stage3/stage3-3B-v1-scan-driver.js`
  sha256 `51c7a44d8870360cf1c4bf19b3962f708c9cc1b525665213609493467ed9db7c`
  (56291 bytes). Parse PASS constructed-only at countersign (async function
  body); never invoked on any reserved seed. Derived from countersigned 3A
  conf5 driver `ab2ed6f8...`: frozen GM0 prefix verbatim (identity 120/120 +
  GM0 `068a7f88`), appended G1 section (wfB salt 12 with inherited stay-put
  crash fix from `907eb46e`, induced-subgraph normalized Laplacian relative
  eigengap K-selection with fallback K=3, `kmeansMultiK`, balanced 24-pair
  lexicographic probes from `mulberry32(777000+seed)`), 3B v1 scan logic,
  `verdict: "3B-V1-SCAN-REPORT-ONLY"`.
- Seed cleanliness: seeds 119001–121040 absent from all 24 filed Stage 3
  ledgers; max spent seed across the Stage 3 chain = 118040. In-memory smoke
  test at build used only non-reserved diagnostic seeds 1–3, wrote no ledger
  (identity 120/120, GM0 `068a7f88`, G1 `16762d35`, selected K `{2:1,3:1,4:1}`).
  Disclosed risk stands: K != 4 on 2/3 diagnostics, so the scan may FAIL;
  bars and rule remain unmoved, and a scan FAIL rests STOP with no retroactive
  tuning.

Basis: battery R1 COMPLETE 3 effective legs on the patched draft (Leg1 exact
arithmetic; Groq 4 empty attempts then 3858 chars; Gemini-3.6-flash 9015 chars,
gemma high-demand, Gemini-3.5 empty). Eight real defects were patched before
driver build and no bars moved; rival errors rejected. Raws verbatim in
`stage3-3B-v1-battery-raw-groq.txt`, `-gemini.txt`, `-gemini35.txt`;
adjudication in `stage3-3B-v1-battery-adjudication.md`.

Scope: 3B v1 scan only. Stage 3A verdicts stand untouched (3A5 ESTABLISHED
claim-grade scoped: calib5 PASS `98f32fa6`, conf5 PASS `c5605796`; v1–v4
FAIL verdicts permanent). Stage 3C not started. Countersign is NOT a fire
order: scan 119001–119040 fires ×1 report-only only on a separate explicit
owner fire order.
