# Stage 3A calib2 battery adjudication (2026-12-25)

Draft battered: stage3-3A-calib2-prereg.md (pooled bar 105 by v2 rule from
scan2 ledger c62a2fcf; seeds 109001-109040 unscored). Legs:
- Leg1 (root reconstruction): exact from scan2 ledger rows — pooled +110
  (bar 105), W34/L3/T3 n'=37 bar 32, perm DP 9.87e-9, retention +0.3194,
  rig 2937>2559, hash c62a2fcf, identity 120/120; seed 109001 appears only as
  reserved text. All draft numbers reproduced exactly.
- Leg2 Groq (gpt-oss-20b, raw stage3-3A-calib2-battery-raw-groq.json):
  VERDICT REJECT, F1-F6 MAJOR.
- Leg3 Gemini pool (raw stage3-3A-calib2-battery-raw-gemini.json): VERDICT
  REJECT on gemini-3.6-flash, F1 CRITICAL, F2/F3 HIGH, F4/F5 MEDIUM.

## Rulings on Groq kernels

- F1 minus-5 arbitrary: REJECT — standing ruling (predeclared derivation rule
  in countersigned v2 prereg lineage before scan2 existed; identical rule
  produced v1 bar 102 from 107, calib actual +116).
- F2 sign gate not equivalent / introduced after the fact: REJECT timeline.
  The v2 sign formula was frozen in the countersigned v2 prereg BEFORE any
  v2 compute; scan2 recorded it as diagnostic with the identical formula;
  calib2 gates it. Exact p at every bar row <= 6.46e-6 (Leg1, v2 battery).
- F3 n'>=36 attainability risk: ACCEPT as observation. Ties observed 1/4/3
  across blocks; T>=5 fails the gate by predeclared design (fail-safe, not a
  loophole). Risk is owner's frozen choice in v2 prereg.
- F4 rig vague/manipulable: REJECT. Rig is defined in the draft and driver:
  pooled correct over ALL changed+unchanged probe pairs, all 40 seeds,
  nb+B13 vs rand+B13, driver-computed; no selective inclusion knob exists.
- F5 bit-identical false: REJECT category error. Bit-identical x2 refers to
  the two calib2 runs of the SAME driver/seeds (house rule, verified in v1
  calib: both runs hash 878ad51a). Scan2-vs-calib2 driver diffs are openly
  enumerated in the calib2 draft and driver header.
- F6 tie-exclusion post-hoc: REJECT timeline (see F2) — declared pre-compute
  in countersigned v2 prereg; ties are exact equal counts, no discretion.

## Rulings on Gemini kernels

- F1 n' random = predeclaration evasion: REJECT. The FORMULA (fraction, ceil,
  floor 36) is fully predeclared; n' varying with deterministic tie outcomes
  is standard sign-test practice with the floor predeclared. Tie generation
  mechanics are fixed pipeline + fixed seeds (constrained, contra F1).
- F2 retroactive diagnostic drift: REJECT. signV2 is a driver-recorded field
  computed at scan2 fire time under the predeclared formula, labelled
  diagnostic; calib2 gates fresh seeds only. (Gemini's side-note is correct
  that scan2's 34W would also meet v1's >=34 — immaterial, v1 verdicts stand.)
- F3 rig "void-only" arbitrage: REJECT as misreading. "Void-only" in the
  prompt compression meant rig failure VOIDS the block; rig scoring covers
  all probe pairs on all seeds (see Groq F4 ruling). No subsetting exists.
- F4 minus-5 invalid: REJECT — standing ruling (see Groq F1).
- F5 bit-identical scope: ACCEPT-IN-PART as wording observation. House x2
  claims same-driver/same-seeds hash reproduction (demonstrated v1 calib),
  not cross-hardware universality; draft/driver make no broader claim.

## Disposition

Battery COMPLETE 3/3 (Leg1 exact; Groq REJECT and Gemini REJECT both
adjudicated — kernels rejected on timeline/definition/category grounds
above, F3 attainability accepted as predeclared fail-safe observation). No
bars, seeds, or gates changed; no draft patch needed. Calib2 driver built
parse PASS NOT RUN: stage3-3A-calib2-driver.js 40677ch sha256
b55216778319366a7248475910ae57eb0f9d8ea6aedf0d4b227d9d5a8c07606b (diffs in
header). NEXT owner countersign (calib2 draft sha256
6ce19c166dac61f08aceef56a968c598c6fd66b33c3fdbf26d18f9a4c4426402 + driver
hash) -> separate fire order -> calib2 x2 seeds 109001-109040.
