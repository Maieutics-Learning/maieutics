# Stage 3C v1 sub-claim (i) CONF COUNTERSIGNED — NO COMPUTE (2027-01-01)

Owner order (2027-01-01): "countersign" — recorded as **countersign of the built
3C v1 sub-claim (i) CONF draft + battery + driver only**, following the filed
conf draft, battery adjudication and parse/smoke-checked driver, consistent with
the filed 3B v2/v3/v4, 3C v1 scan and 3C v1 (i) calib countersign precedent.
This is **NOT a fire order**: zero conf seeds have been scored and the conf run
(×1 fire with an internal ×2 bit-identical assert) on fresh 133001–133040
requires a separate explicit owner go-ahead. The draft+battery+driver were
licensed solely by the calib PASS `a6e4a699` for (i) at the identical frozen
(i) bars; conf sets no bar. A conf PASS ×2 establishes sub-claim (i) detection
at **claim grade**, scoped to this one frozen GM0+novel-cluster family and
48-step wfB walk; a conf FAIL rests (i) v1 STOP with every bar unmoved (the
calib PASS stands as calib grade only). No PASS auto-inherits into (ii)
revision or (iii) exploration-shift, which FAILED on the scan and rest STOP
with every bar unmoved (no calib/conf for them; calib-driver diagnostics are
non-evaluative and carry no verdict or license). Prior verdicts stand: 3A5
ESTABLISHED claim-grade scoped, 3B v4 ESTABLISHED claim-grade scoped, 3A v1–v4
and 3B v1–v3 FAILs, 3C v1 scan `a7fd565e` report-only ((i) PASS, (ii)/(iii)
FAILs), 3C v1 (i) calib PASS `a6e4a699` (calib grade only).

## Hashes recomputed and matched at countersign

- Draft `src/evidence/stage3/stage3-3C-v1-i-conf-prereg-DRAFT.md` sha256
  `1554e6e00316725b437a47ded5c221bda81e69209c99d69fbada9d842f278bb6`
  (11004 bytes / 10911 chars) — matches battery adjudication and push
  `e1fb1cd9`.
- Conf driver `src/evidence/stage3/stage3-3C-v1-i-conf-driver.js` sha256
  `d93ca2cdea193990ef395dcd621e4eb5bd0ee3938d85108ec0d335b8c07c74fe`
  (80543 bytes) — matches battery adjudication and push `e1fb1cd9`; derived
  from countersigned calib driver `223e4280…` with unchanged (i) logic.

## Pre-countersign checks (re-run, all PASS)

- Parse: PASS as async function body, constructed-only, never invoked on
  reserved seeds.
- Seed cleanliness: all 20 filed Stage 3 ledgers recounted exact (djb2
  `(h<<5)+h+c`); 800 rows, 800 unique seeds, min 105001, max spent **132040**
  (`stage3-3C-v1-i-calib-ledger.json`, canonical `a6e4a699`; scan `a7fd565e`
  also exact), identity 120/120 and GM0 `068a7f88` throughout. Fresh conf
  133001–133040 has zero overlap and is strictly above every spent seed.
- Non-reserved diagnostic smoke (seeds 1–3 only, ×2 internally, in-memory, no
  ledger written): identity 120/120, GM0 `068a7f88`, ×2 bit-identical,
  canonical `ee5cadc2`, (i) gate branch exercised to FAIL
  (`3C-V1-I-CONF-FAIL`); (ii)/(iii) diagnostics only, no verdict/license.
- Battery R1 complete and adjudicated: Leg1 exact reconstruction PASS (20
  ledgers, scan `a7fd565e` and calib `a6e4a699` numbers verified, dynamic
  binomial alpha .01 not sign-v4); Groq COMPLETE 8828 chars and Gemini
  COMPLETE 5681 chars (`gemini-flash-latest` after 2 high-demand errors),
  both NEEDS-FIXES clarity-only (permutation tie-space, sham step boundary,
  bar definitions, p labels, countersign procedure). Rejected the two-stage
  sign-test rewrite and every bar/seed/control change; verbatim raws filed.
  No bar, rule, cutoff, window, seed, or prior verdict changed.

## What is licensed and what is not

Licensed: the exact draft and driver identified by the hashes above, for a
single conf fire ×1 with an internal ×2 bit-identical assert on 133001–133040
**after** a separate fire order. Not licensed: any bar change, any retroactive
tuning, any extra fire, calib/conf for (ii)/(iii), or 3A/3B generalization
(owner intent queued after 3C).
