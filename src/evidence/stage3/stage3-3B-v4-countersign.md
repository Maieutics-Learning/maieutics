# Stage 3B v4 COUNTERSIGNED — NO COMPUTE (2026-12-31)

Owner order (2026-12-31): "countrersigned, was groq working earlier?" — recorded as
**countersign of the built 3B v4 draft and scan driver only**, plus an answer to
the Groq-status question. This is **NOT a fire order**: no reserved seed has been
scored, and scan 128001–128040 requires a separate explicit owner go-ahead. Groq
answer: yes, it was working in earlier sessions (through the 3A fresh-eyes check
on 2026-12-29 and the 3B v2 battery, e.g. `stage3-3B-v2-battery-raw-groq.txt`
11426 bytes and `stage3-3A-freshcheck-raw-groq.txt` 2833 + 4105 bytes); the
current `needsRePaste` auth-403 state first appeared on the 3B v3 battery
(2026-12-30) and recurred on the 3B v4 battery (2026-12-31), where attempt 1
returned `ok:true` with 4000 completion tokens and empty `outputs` (reasoning
exhaustion) and attempt 2 returned `auth-403` / `needsRePaste`
(`https://console.groq.com/keys`). Verbatim raws:
`stage3-3B-v4-battery-raw-groq.txt` and `stage3-3B-v3-battery-raw-groq.txt`.

## Hashes recomputed and matched

- Draft `src/evidence/stage3/stage3-3B-v4-prereg-DRAFT.md` sha256
  `3545ab67c1033e92058a390485fb4032e0494c821275d7d421e6295fbd032de1`
  (12002 bytes / 11927 chars) — matches battery adjudication and push `73bae75e`.
- Scan driver `src/evidence/stage3/stage3-3B-v4-scan-driver.js` sha256
  `77e0c066df250946bdb5bc608b67d48624126343db493610f4a0779364a4a716`
  (69384 bytes / 69360 chars) — matches battery adjudication and push `73bae75e`.

## Pre-countersign checks

- Parse: PASS as async function body, constructed-only, never invoked on
  reserved seeds.
- Seed cleanliness: all 15 filed Stage 3 scan/calib/conf ledgers parsed (600 rows,
  600 unique seeds); max spent seed 125040. Fresh v4 blocks 128001–128040 /
  129001–129040 / 130001–130040 have zero overlap with spent seeds or all prior
  unscored reserved blocks (120001–121040, 123001–124040, 126001–127040).
- Non-reserved diagnostic smoke (seeds 1–3 only, in-memory, no ledger written):
  identity 120/120, GM0 `068a7f88`, G1 `16762d35`, masterSeed 20261215,
  `emMode: soft-SBM-EM-missing-data`, `emIterations: 8`,
  `emPriorStrength: 10`, `multiStarts: 4`,
  `modelSelection: BIC-on-observed-door-LL`, K distribution `{3:1, 4:2}`,
  `verdict: 3B-V4-SCAN-REPORT-ONLY` (smoke canonical hash `f8e7e883`).
- Battery R1 complete (Leg1 exact reconstruction PASS; Groq WAIVED with verbatim
  raw; Gemini ladder COMPLETE on `gemini-3.6-flash`, 4 clarity-only patches
  accepted, no bar or rule moved; verbatim raws filed). Spent-block pricing
  (119001/122001/125001 only) and all rejected alternatives are disclosed in
  `stage3-3B-v4-battery-adjudication.md`. Index brace-escape fix pushed
  (`33d65d0c` + `7ce8356e`); live page clean, no perchanceErrors.

## What is licensed and what is not

Licensed: the exact draft and driver identified by the hashes above, for a
single report-only scan on 128001–128040 **after** a separate fire order (×1;
sets no bar). Not licensed: calib/conf seeds, any bar change, or any retroactive
tuning. Prior verdicts stand permanently: 3B v1 scan FAIL `ed098762`, 3B v2 scan
FAIL `4817c5c1`, 3B v3 scan FAIL `2ec6f07e` (each rests STOP, bars unmoved),
3A v1–v4 FAILs, 3A5 ESTABLISHED claim-grade scoped; 3C Novelty not started.
