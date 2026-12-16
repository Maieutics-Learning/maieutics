# Stage 1 v1.2.2 draft note (2026-12-16)

Owner order: "go ahead and do the draft if you think it is better" —
adjudicator ruling: YES, better (the T*=287 rig void is a measured
failure in filed ledgers, not reviewer opinion; the nav-calibration
amendment measurably resolved the rig in wave 2).

## Drafted
- Spec: `stage1-mini-prereg-v1.2.2.md` (PROPOSED DRAFT, licenses
  nothing). Byte-identical to countersigned v1.2.1 except item 10 +
  Step-0/claim/fire-template updates: T* = floor(0.5 x median NAV
  cover) on probe seeds 2001–2010; filed probe median nav 97 /
  median rand 564.5 -> T*=48; STOP if median nav < 80. v1.2.1 was
  countersigned but never fired (no compute spent under it); v1.2.2
  supersedes it on countersign.
- Driver: `stage1-driver-v1.2.2.js` (15276B, DRAFT — freeze at
  countersign, NOT run). Asserted transform of v1.3 driver: vvis rows,
  ARI-vs-rand report-only gate-invisible, output
  `stage1-wave1-v122.json` (filed ledgers preserved). Parse-checked via
  AsyncFunction constructor (parse only, body never executed).

## Review of the draft
- Fresh-eyes single check (generateText, sealed, artifact-only): PASS.
  Endorses nav-calibration (item 10), ARI degeneracy conventions,
  label-free LPA tie, twin control, exact permutation, rig check, and
  the gated-vs-reported split (items 8–9). No findings to patch.
- Gemini leg: still owed (429 quota block 2026-12-16; see
  `stage1-v121-battery-adjudication.md` addenda). One capped retry
  pre-countersign remains recommended, owner call.

## Next
Owner countersign of v1.2.2 (separate utterance) -> driver frozen ->
explicit fire order -> wave -> `stage1-wave1-v122.json`.
Verdict precedence unchanged: VOID (rig/twin) > FAIL (gated bar missed
on resolving rig) > PASS. Report-only ARI-vs-rand never gates.
