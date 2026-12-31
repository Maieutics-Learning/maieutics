# Stage 3B v4 CALIB COUNTERSIGNED — NO COMPUTE (2026-12-31)

Owner order (2026-12-31): "countersigned" — recorded as **countersign of the
built 3B v4 calib draft and calib driver only**, following the filed draft +
battery + parse/smoke-checked driver. This is **NOT a fire order**: no reserved
seed has been scored, and calib 129001–129040 requires a separate explicit
owner go-ahead (×2 bit-identical; a PASS licenses only the conf draft at the
same bars on fresh seeds 130001–130040, ×2).

## Hashes recomputed and matched

- Draft `src/evidence/stage3/stage3-3B-v4-calib-prereg-DRAFT.md` sha256
  `2725ac6dba605deea0bdb6d48d685d7b524bfbb423701459957bf0d0a5a71e5a`
  (7191 bytes) — matches battery adjudication and push `8c5c4f98`.
- Calib driver `src/evidence/stage3/stage3-3B-v4-calib-driver.js` sha256
  `1c31c5cfdc8f26eba0135d824a64e77119140a88137e92a9d60ce0b349ef1174`
  (70935 bytes) — matches battery adjudication and push `8c5c4f98`.

## Pre-countersign checks

- Parse: PASS as async function body, constructed-only, never invoked on
  reserved seeds.
- Seed cleanliness: all 16 filed Stage 3 scan/calib/conf ledgers parsed (640
  rows, 640 unique seeds); max spent seed 128040. Fresh calib 129001–129040
  and conf 130001–130040 have zero overlap with spent seeds or all earlier
  unscored reserved blocks (120001–121040, 123001–124040, 126001–127040).
- Non-reserved diagnostic smoke (seeds 1–3 only, ×2 internally, in-memory, no
  ledger written): identity 120/120, GM0 `068a7f88`, G1 `16762d35`,
  masterSeed 20261215, `emMode: soft-SBM-EM-missing-data`, `emIterations: 8`,
  `emPriorStrength: 10`, `multiStarts: 4`,
  `modelSelection: BIC-on-observed-door-LL`, K distribution `{3:1, 4:2}`,
  `replication: x2-bit-identical`, `bitIdentical: true`,
  `verdict: 3B-V4-CALIB-FAIL` (gate branch exercised on 3 diagnostic seeds;
  canonical hash `a3b4a396`).
- Battery R1 complete (Leg1 exact reconstruction PASS; Groq COMPLETE 12120
  chars, Gemini-3.5-flash COMPLETE 6610 chars after gemma/3.6 timeouts;
  NEEDS-FIXES clarity-only patches accepted, no bar/rule/seed change; verbatim
  raws filed `stage3-3B-v4-calib-battery-raw-groq.txt` and
  `...-raw-gemini.txt`). Bars are verbatim from the v4 scan prereg; scan PASS
  `d726caa0` was report-only and set no bar.

## What is licensed and what is not

Licensed: the exact draft and driver identified by the hashes above, for a
single ×2 bit-identical calib fire on 129001–129040 **after** a separate fire
order. Not licensed: conf seeds 130001–130040, any bar change, or any
retroactive tuning. Prior verdicts stand permanently: 3B v1 scan FAIL
`ed098762`, v2 FAIL `4817c5c1`, v3 FAIL `2ec6f07e`, v4 scan PASS `d726caa0`
(report-only, not claim grade); 3A v1–v4 FAILs, 3A5 ESTABLISHED claim-grade
scoped; 3C Novelty not started.
