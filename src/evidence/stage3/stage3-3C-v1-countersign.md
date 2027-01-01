# Stage 3C v1 SCAN COUNTERSIGNED — NO COMPUTE (2027-01-01)

Owner order (2027-01-01): "go for it" — recorded as **countersign of the built
3C v1 scan draft and scan driver only**, following the filed draft + battery +
parse/smoke-checked driver, consistent with the filed 3B v2/v3/v4 countersign
precedent ("go for it" / "countersign" before a separate fire). This is **NOT a
fire order**: no reserved 3C seed has been scored, and the report-only scan
131001–131040 requires a separate explicit owner go-ahead. A scan sets no bar;
each of the three sub-claims (i) detection, (ii) revision, (iii) exploration
shift has its own frozen gates and stands alone on fresh seeds. Any PASS licenses
only a calib draft at the same frozen bars (132001–132040 ×2) then conf
(133001–133040 ×2); any FAIL rests that sub-claim version STOP with every bar
unmoved. Prior verdicts stand permanently: 3A v1–v4 FAILs, 3A5 ESTABLISHED
claim-grade scoped; 3B v1–v3 FAILs, 3B v4 ESTABLISHED claim-grade scoped.

## Hashes recomputed and matched

- Draft `src/evidence/stage3/stage3-3C-v1-prereg-DRAFT.md` sha256
  `7ec8c98f7c2336ddee2b9896ecd81e0bb2cf2cab808306c5b64aae20b56e59c7`
  (14794 bytes / 14671 chars) — matches battery adjudication and push `ca9b9c20`.
- Scan driver `src/evidence/stage3/stage3-3C-v1-scan-driver.js` sha256
  `377520acac8fa8de1fee535ba81e1a2b99564bd9c6fdcd154b80614e86ba2cd0`
  (81020 bytes / 81018 chars) — matches battery adjudication and push
  `ca9b9c20`; unchanged by the accepted draft clarity patches.

## Pre-countersign checks

- Parse: PASS as async function body, constructed-only, never invoked on
  reserved seeds.
- Seed cleanliness: all 18 filed Stage 3 ledgers parsed (720 rows, 720 unique
  seeds, 18 distinct canonical hashes); min 105001, max spent **130040**
  (`stage3-3B-v4-conf-ledger.json`); every ledger asserts identity 120/120 and
  GM0 `068a7f88`. Fresh scan 131001–131040 has zero overlap with every spent
  seed and is strictly above every filed seed (including earlier unscored
  reserved blocks ≤107140 and earlier 3C reservations 105101/106101/107101).
- Non-reserved diagnostic smoke (seeds 1–3 only, ×2 internally, in-memory, no
  ledger written): identity 120/120, GM0 `068a7f88`, ×2 bit-identical,
  canonical hash `dfbe4a76`, all three sub-claim gate branches exercised to
  FAIL (`3C-V1-SCAN-I-FAIL`, `II-FAIL`, `III-FAIL`).
- Battery R1 complete and adjudicated (Leg1 exact reconstruction PASS;
  Groq COMPLETE 8879 chars, Gemini-3.5-flash COMPLETE 7858 chars after gemma
  4/3.6 short high-demand errors; NEEDS-FIXES clarity-only patches accepted,
  post-hoc bar/control changes rejected; verbatim raws filed). No bar, rule,
  cutoff, window, seed, or prior verdict changed.
- Disclosed spent pricing (4 × 40 spent seeds, NOT fresh evidence): (i) 4/4
  PASS, (ii) 4/4 PASS, (iii) 4/4 FAIL; main predeclared risk is that frozen wfB
  already chases newly discovered rooms, so no bar was tuned to rescue (iii).

## What is licensed and what is not

Licensed: the exact draft and driver identified by the hashes above, for a
single report-only scan fire ×1 on 131001–131040 **after** a separate fire
order. Not licensed: any bar change, any retroactive tuning, or any extra fire.
No 3A/3B generalisation is licensed here; owner intent to generalize 3A and 3B
remains queued after 3C.
