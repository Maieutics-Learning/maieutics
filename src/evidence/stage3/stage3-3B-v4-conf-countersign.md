# Stage 3B v4 CONF COUNTERSIGNED — NO COMPUTE (2026-12-31)

Owner order (2026-12-31): "countersign" — recorded as **countersign of the
built 3B v4 conf draft and conf driver only**, following the filed draft +
battery + parse/smoke-checked driver. This is **NOT a fire order**: no reserved
seed has been scored, and conf 130001–130040 requires a separate explicit owner
go-ahead (×2 bit-identical; a PASS establishes 3B Transfer at claim grade,
scoped to this one frozen 64-room 4-cluster G1 family and 48-step walk /
24-pair probe protocol; a FAIL leaves v4 resting STOP at calib grade with all
bars unmoved).

## Hashes recomputed and matched

- Draft `src/evidence/stage3/stage3-3B-v4-conf-prereg-DRAFT.md` sha256
  `5372ff1bd2e238ea559cb8c45f895b2a55146888e146767b2cf7770810cdbc0a`
  (8694 bytes / 8638 chars) — matches battery adjudication and push `cbe9a2fc`.
- Conf driver `src/evidence/stage3/stage3-3B-v4-conf-driver.js` sha256
  `a3ad032dd2b89e968c311a0e9503fd600dde84cd09456c830179cf6c528d5f44`
  (71702 bytes / 71674 chars) — matches battery adjudication and push
  `cbe9a2fc`.

## Pre-countersign checks

- Parse: PASS as async function body, constructed-only, never invoked on
  reserved seeds.
- Seed cleanliness: all 17 filed Stage 3 scan/calib/conf ledgers parsed (680
  rows, 680 unique seeds); max spent seed 129040. Fresh conf 130001–130040 has
  zero overlap with spent seeds or all earlier unscored reserved blocks
  (120001–121040, 123001–124040, 126001–127040, 128001–129040).
- Non-reserved diagnostic smoke (seeds 1–3 only, ×2 internally, in-memory, no
  ledger written): identity 120/120, GM0 `068a7f88`, G1 `16762d35`,
  `emMode: soft-SBM-EM-missing-data`, `emIterations: 8`,
  `emPriorStrength: 10`, `multiStarts: 4`,
  `modelSelection: BIC-on-observed-door-LL`, K distribution `{3:1, 4:2}`,
  `replication: x2-bit-identical`, `bitIdentical: true`,
  `verdict: 3B-V4-CONF-FAIL` (gate branch exercised on 3 diagnostic seeds;
  canonical hash `f069aba7`).
- Battery R1 complete (Leg1 exact reconstruction PASS; Groq COMPLETE 11083
  chars, Gemini-flash-latest COMPLETE 7817 chars after gemma high-demand and
  3.6/3.5 timeouts; NEEDS-FIXES clarity-only patches accepted, Groq
  alpha/comparison/rig/gaming objections rejected, no bar/rule/seed change;
  verbatim raws filed `stage3-3B-v4-conf-battery-raw-groq.txt` and
  `...-raw-gemini.txt`). Bars are verbatim from the v4 scan/calib preregs;
  scan PASS `d726caa0` was report-only and calib PASS `2b9ceba4` is calib
  grade only — neither moved a bar.

## What is licensed and what is not

Licensed: the exact draft and driver identified by the hashes above, for a
single ×2 bit-identical conf fire on 130001–130040 **after** a separate fire
order. Not licensed: any bar change, any retroactive tuning, or any extra fire.
Prior verdicts stand permanently: 3B v1 scan FAIL `ed098762`, v2 FAIL
`4817c5c1`, v3 FAIL `2ec6f07e`, v4 scan PASS `d726caa0` (report-only), v4
calib PASS `2b9ceba4` (calib grade only); 3A v1–v4 FAILs, 3A5 ESTABLISHED
claim-grade scoped; 3C Novelty not started.
