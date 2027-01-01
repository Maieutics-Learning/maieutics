# Stage 3C v1 sub-claim (i) CALIB COUNTERSIGNED — NO COMPUTE (2027-01-01)

Owner order (2027-01-01): "go for it" — recorded as **countersign of the built
3C v1 sub-claim (i) CALIB draft + battery + driver only**, following the filed
calib draft, battery adjudication and parse/smoke-checked driver, consistent with
the filed 3B v2/v3/v4 and 3C v1 scan countersign precedent. This is **NOT a fire
order**: zero calib seeds have been scored and the calib run (x1 fire with an
internal x2 bit-identical assert) on fresh 132001–132040 requires a separate
explicit owner go-ahead. The draft+battery+driver were licensed solely by the
report-only scan PASS a7fd565e for (i) at the identical frozen (i) bars; calib
sets no bar. A calib PASS licenses only a conf draft at those same bars on
133001–133040 (x2); a calib FAIL rests (i) v1 STOP with every bar unmoved. No
PASS auto-inherits into (ii) revision or (iii) exploration-shift, which FAILED
on the scan and rest STOP with every bar unmoved (no calib/conf for them).
Prior verdicts stand: 3A5 ESTABLISHED claim-grade scoped, 3B v4 ESTABLISHED
claim-grade scoped, 3A v1–v4 and 3B v1–v3 FAILs, 3C v1 scan (i) PASS
report-only, (ii)/(iii) FAILs.

## Hashes recomputed and matched at countersign

- Draft `src/evidence/stage3/stage3-3C-v1-i-calib-prereg-DRAFT.md` sha256
  `8647541421150775dc3a2ffd40cb885095d97eaa75f6fcfcf` (8605 bytes /
  8514 chars) — matches battery adjudication and push `477afa41`.
- Calib driver `src/evidence/stage3/stage3-3C-v1-i-calib-driver.js` sha256
  `223e42805dc7251ffb016d936e1f4b112c8eb27998efd1a47abdb27f5be004f5`
  (80527 bytes / 80525 chars) — matches battery adjudication and push
  `477afa41`; derived from scan driver `377520ac…` with unchanged (i) logic.

## Pre-countersign checks (re-run, all PASS)

- Parse: PASS as async function body, constructed-only, never invoked on
  reserved seeds.
- Seed cleanliness: all 19 filed Stage 3 ledgers recounted exact (djb2
  `(h<<5)+h+c`); 760 rows, 760 unique seeds, min 105001, max spent **131040**
  (`stage3-3C-v1-scan-ledger.json`, canonical `a7fd565e`), identity 120/120
  and GM0 `068a7f88` throughout. Fresh calib 132001–132040 has zero overlap
  and is strictly above every spent seed.
- Non-reserved diagnostic smoke (seeds 1–3 only, x2 internally, in-memory, no
  ledger written): identity 120/120, GM0 `068a7f88`, x2 bit-identical,
  canonical `22bd027f`, (i) gate branch exercised to FAIL
  (`3C-V1-I-CALIB-FAIL`); (ii)/(iii) diagnostics only, no verdict/license.
- Battery R1 complete and adjudicated: Leg1 exact reconstruction PASS (19
  ledgers, scan numbers verified, dynamic binomial alpha .01 not sign-v4);
  Groq COMPLETE 8260 chars NEEDS-FIXES clarity-only; Gemini ladder WAIVED
  (8 attempts high-demand/timeouts/quota; verbatim raws filed). Rejected the
  claimed 32/2^20 binomial inconsistency (correct:
  `C(15,15)/2^15 = 32/2^20 = 3.0518e-5`), accepted wording patches only. No
  bar, rule, cutoff, window, seed, or prior verdict changed.

## What is licensed and what is not

Licensed: the exact draft and driver identified by the hashes above, for a
single calib fire x1 (internally x2 bit-identical) on 132001–132040 **after** a
separate fire order. Not licensed: any bar change, any retroactive tuning, any
extra fire, calib/conf for (ii)/(iii), or 3A/3B generalization (owner intent
queued after 3C).
