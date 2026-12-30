# Stage 3B v2 COUNTERSIGNED — NO COMPUTE (2026-12-30)

Owner order (2026-12-30): "Go for it", following the filed v2 draft + battery +
parse/smoke-checked scan driver and the stated requirement of countersign then a
separate fire order. Recorded as **countersign of the built v2 draft and scan
driver only**. This is **NOT a fire order**: no reserved seed has been scored,
and scan 122001–122040 requires a separate explicit owner go-ahead. If the owner
intended to authorize the scan as well, that is not how this order is recorded;
the protocol's double gate stays intact.

## Hashes recomputed and matched

- Draft `src/evidence/stage3/stage3-3B-v2-prereg-DRAFT.md` sha256
  `47d6df7da8d499be251c94a40335c0fc12dbb442510ccdc6434bd9eac6faceb6`
  (11262 bytes) — matches battery adjudication and push `ed2095e7`.
- Scan driver `src/evidence/stage3/stage3-3B-v2-scan-driver.js` sha256
  `7eaefbc35ade64f0737ecd0c200d7ca7f0e770e7d5e31c97e79b16eea68e0115`
  (57920 bytes) — matches battery adjudication and push `ed2095e7`.

## Pre-countersign checks

- Parse: PASS as async function body, constructed-only, never invoked on
  reserved seeds.
- Seed cleanliness: all 13 filed Stage 3 ledgers parsed; max spent seed
  119040; v2 blocks 122001–122040 / 123001–123040 / 124001–124040 have zero
  overlap with spent seeds or v1's unscored reserved blocks 120001–121040.
- Non-reserved diagnostic smoke (seeds 1–3 only, in-memory, no ledger written):
  identity 120/120, GM0 `068a7f88`, G1 `16762d35`, masterSeed 20261215, K
  distribution `{3:2, 4:1}`, `smoothingSweeps: 2`,
  verdict `3B-V2-SCAN-REPORT-ONLY`.
- Battery R1 (Leg1 exact, Groq, Gemini-3.5) complete; 5 clarity fixes patched
  before countersign; no bar moved. Full spent-block pricing and structural
  tie disclosure filed in `stage3-3B-v2-battery-adjudication.md`.

## What is licensed and what is not

Licensed: the exact draft and driver identified by the hashes above, for a
single report-only scan on 122001–122040 **after** a separate fire order (×1;
sets no bar). Not licensed: calib/conf seeds, any bar change, or any retroactive
tuning. Prior verdicts stand permanently: 3B v1 scan FAIL `ed098762` (v1 rests
STOP, bars unmoved), 3A v1–v4 FAILs, 3A5 ESTABLISHED claim-grade scoped; 3C
Novelty not started.
