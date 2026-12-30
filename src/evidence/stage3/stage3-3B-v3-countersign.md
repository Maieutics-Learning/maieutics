# Stage 3B v3 COUNTERSIGNED — NO COMPUTE (2026-12-30)

Owner order (2026-12-30): "go for it", following the filed v3 draft + battery +
parse/smoke-checked scan driver and the stated requirement of countersign then a
separate fire order. Recorded as **countersign of the built v3 draft and scan
driver only**. This is **NOT a fire order**: no reserved seed has been scored,
and scan 125001–125040 requires a separate explicit owner go-ahead. If the owner
intended to authorize the scan as well, that is not how this order is recorded;
the protocol's double gate stays intact.

## Hashes recomputed and matched

- Draft `src/evidence/stage3/stage3-3B-v3-prereg-DRAFT.md` sha256
  `07433a89efdfce62efd9c1f6c8cb16b94c1fc04390f7729190b79ce4fa4a18d4`
  (11745 bytes) — matches battery adjudication and push `cc246be0`.
- Scan driver `src/evidence/stage3/stage3-3B-v3-scan-driver.js` sha256
  `8e7c2e9ba65293f88bd05799c5ae30fe04526d5be37879b919e2481d8bfa6709`
  (63547 bytes) — matches battery adjudication and push `cc246be0`.

## Pre-countersign checks

- Parse: PASS as async function body, constructed-only, never invoked on
  reserved seeds.
- Seed cleanliness: all 14 filed Stage 3 ledgers parsed (560 rows); max spent
  seed 122040; v3 blocks 125001–125040 / 126001–126040 / 127001–127040 have
  zero overlap with spent seeds or v1/v2 unscored reserved blocks
  120001–121040 / 123001–124040.
- Non-reserved diagnostic smoke (seeds 1–3 only, in-memory, no ledger written):
  identity 120/120, GM0 `068a7f88`, G1 `16762d35`, masterSeed 20261215,
  `emMode: soft-SBM-EM-missing-data`, `emIterations: 8`,
  `emPriorStrength: 10`, `smoothingSweeps: 2`, K distribution `{3:2, 4:1}`,
  verdict `3B-V3-SCAN-REPORT-ONLY`.
- Battery R1 complete (Leg1 exact reconstruction PASS; Groq auth-403 and Gemini
  ladder high-demand/timeouts WAIVED with verbatim raws); 3 clarity fixes
  patched before driver build; no bar moved. All spent-block pricing and the
  leak-fix disclosure are filed in `stage3-3B-v3-battery-adjudication.md`.

## What is licensed and what is not

Licensed: the exact draft and driver identified by the hashes above, for a
single report-only scan on 125001–125040 **after** a separate fire order (×1;
sets no bar). Not licensed: calib/conf seeds, any bar change, or any retroactive
tuning. Prior verdicts stand permanently: 3B v1 scan FAIL `ed098762` (v1 rests
STOP, bars unmoved), 3B v2 scan FAIL `4817c5c1` (v2 rests STOP, bars unmoved),
3A v1–v4 FAILs, 3A5 ESTABLISHED claim-grade scoped; 3C Novelty not started.
