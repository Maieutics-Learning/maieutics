# Stage 3A v3 battery adjudication (2026-12-25)

Draft battered: stage3-3A-v3-prereg.md (half-win tie scoring predeclared
pre-compute; fresh seeds 111001/112001/113001). Legs:
- Leg1 (root reconstruction): exact from all four spent ledgers — pooled
  107/116/110/128; W/L/T 35/4/1, 32/4/4, 34/3/3, 30/1/9; v3 scores S =
  35.5/34.0/35.5/34.5 (all pass v3 sign, as disclosed); sign table recomputed
  (worst row n'=40 p=4.18e-6 hand-verified, n'=36 p=9.7e-7, n'=31 p=1.5e-8);
  seed 111001 absent from every stage3 ledger. Draft numbers exact.
- Leg2 Groq (gpt-oss-20b, raw stage3-3A-v3-battery-raw-groq.json): REJECT
  (fitted-to-pass High; disclosure Partial; pooled Medium/Low). Attempts log
  in raw (reasoning-burn empty, cap-403, http-413, then completed).
- Leg3 Gemini pool (raw stage3-3A-v3-battery-raw-gemini.json): REJECT on
  gemma-4-26b (iteration-to-pass CRITICAL). Capture sliced at 7000 chars.

## Rulings (both rivals converge on one kernel)

- CORE KERNEL — "third redesign after two FAILs = fitted-to-pass /
  iteration-to-pass": ACCEPT the factual premise (v3's tie rule was chosen
  with spent tie counts 1/4/3/9 visible; the draft says so itself), REJECT
  the conclusion that this makes v3 compute illegitimate. The safeguards are
  structural and were applied identically at v2: (1) v3 is a NEW version
  judged ONLY on fresh unscored seeds (111001+); (2) v1/v2 FAIL verdicts
  stand unaltered in every record; (3) the rule is frozen BEFORE any v3
  compute and strength is constant by construction (worst-row exact p
  4.18e-6 equals the original v1 bar; required win fraction RISES with
  ties, so the rule cannot be gamed by tie accumulation); (4) owner ordered
  the redesign explicitly (option b). A fitted-to-pass bar would lower the
  strength requirement; v3's worst-case strength is unchanged from v1.
  The residual researcher-DOF risk is real, disclosed, and accepted by the
  owner as the price of fixing an underspecified v1 gate — recorded here,
  not hidden.
- Groq "disclosure partial / rationale omitted": REJECT factually. The v3
  draft contains an explicit "Why redesign" section and an honest-disclosure
  paragraph naming all four spent-block scores. Groq's compressed prompt
  summary truncated this; draft text governs.
- Groq "pooled only scans 3-5": REJECT as misread (prompt compression).
  Rule is scan3 pooled minus 5, predeclared in the v2 prereg lineage before
  scan3 exists — standing ruling from v1/v2 batteries.
- Gemini "scan-minus-5 moving target / data-dependent": REJECT — standing
  ruling; the RULE is fixed pre-scan, only its input (scan3 pooled) is data.
  Same form as every house calib derivation since Stage 2.
- Boundary case W28/T12/L0 (both legs): ACCEPT observation. S=34 exactly;
  decided record 28-0; DP perm on such a block would be ~2^-28 scale and
  the pooled gate independently requires +105-scale magnitude. The W>=28
  floor + S>=34 + perm + pooled jointly bound degeneracy; no change made.
- Gemini "W>=28 floor tuned": ACCEPT-IN-PART — 28 is the smallest wins floor
  that keeps S>=34 attainable only with L<=12-T/2... stated plainly: the
  floor value was chosen knowing spent W values (30-35). Disclosed in draft
  via the spent-block table. No bar moved in response (floor frozen).

## Disposition

Battery COMPLETE 3/3 (Leg1 exact; both rivals REJECT on the iteration-to-pass
theme, adjudicated above; no draft patch — kernels answered on the record,
draft already discloses the informed-redesign fact both rivals attack).
V3 scan driver built parse PASS NOT RUN: stage3-3A-v3-scan-driver.js 40143ch
sha256 6ed2c1b2d3f38d5dc37aabfcf15b3fc8b30b657c6d9448025c623088465a61b6
(diffs in header). NEXT owner countersign (v3 draft sha256
25a0acf18c7e026a151adee8e1fb914600ca405cec23613e2b6ecb87a5ca8373 + driver
hash) -> separate fire order -> scan3 x1 seeds 111001-111040 report-only.
