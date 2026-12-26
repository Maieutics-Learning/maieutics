# Stage 3A CONF3 battery adjudication (2026-12-25) — R1 complete 3/3

Draft: stage3-3A-conf3-prereg.md. Rivals got a compressed summary;
full draft + ledgers govern. NO bars moved, NO draft patch. Raws:
stage3-3A-conf3-battery-raw-groq.txt,
stage3-3A-conf3-battery-raw-gemini.txt (gemini capture sliced at
7000/7667 chars, noted in raw).

## Leg1 (exact recomputation, this session, from all 6 ledgers)

Recomputed per-seed diffs * 12 pooled, W/L/T, S=W+T/2, wins-needed:

| block | pooled | W/L/T | S | need | permFF (ledger) | retention |
|---|---|---|---|---|---|---|
| v1 scan 105001 | +107 | 35/4/1 | 35.5 | 34 | 0 invalid (overflow, disclaimed; DP recompute 2.50e-8) | +0.3181 |
| v1 calib 106001 | +116 | 32/4/4 | 34.0 | 32 | 1.37e-8 | +0.3486 |
| v2 scan2 108001 | +110 | 34/3/3 | 35.5 | 33 | 9.87e-9 | +0.3194 |
| v2 calib2 109001 | +128 | 30/1/9 | 34.5 | 30 | 1.40e-9 | +0.3722 |
| v3 scan3 111001 | +114 | 33/3/4 | 35.0 | 32 | 2.66e-9 | +0.3597 |
| v3 calib3 112001 | +155 | 37/0/3 | 38.5 | 33 | 7.28e-12 | +0.3092 |

All match filed ledgers/closeouts. "Pooled" throughout this project =
within-block sum over 40 seeds x 12 probes (max 480); series entries
are distinct blocks' values, never summed. Seeds 113001-113040
verified unscored (absent from all ledgers).

## Groq rival (gpt-oss-20b) REJECT F1-F12 — adjudicated

- F1 (pooled 155 vs series sum 730): category error, see Leg1 note.
  155 is calib3 block's own pooled gap. REJECTED.
- F2-F12 (thresholds/guards/semantics "not stated", tie context,
  identity preservation, fairness, verdict-scope rule): each item IS
  stated in the full draft (bars list with perm <.01 and retention
  >= -0.05 and rig void-only; sign gate defines ties/L/T; seeds
  UNSCORED line; identity 120/120 + GM0 asserts in process section;
  FAIL -> STOP with calib3 standing at calib grade is the stated
  decision rule). Compression omissions, rival's own arithmetic
  confirms calib3 passes every gate. REJECTED on full record.
Kernel accepted: none requiring bar/draft change.

## Gemini rival (gemma-4-26b) REJECT F1-F5 — adjudicated

- F1 (pooled arithmetic): same category error as Groq F1. REJECTED.
- F2 (carried bar 109 allows regression from calib3's 155): premise
  noted, conclusion REJECTED. Carrying calib3 gate values unchanged
  is the predeclared v3 rule ("Conf3 gates = calib3 values
  unchanged", countersigned before calib3 fired). Raising the bar to
  calib3's achieved 155 would move the bar post-hoc between blocks —
  exactly what the chain forbids. A confirmatory block passing at
  the frozen bar on fresh seeds is the designed test; regression
  below bar fails.
- F3 (x2 bit-identical tests determinism not reliability): REJECTED
  as a misunderstanding of the check's purpose. x2 catches
  nondeterminism/driver defects (two prior driver defects were found
  this way); seed variance is tested by fresh blocks across the
  whole chain (six blocks, 240 seeds). Stated plainly here and in
  every closeout.
- F4 (retention >= -0.05 weak): same frozen guard adjudicated at
  calib3 (catastrophic-forgetting guard, inherited since v1).
  Tightening at conf stage moves a bar. REJECTED as draft defect.
- F5 (verdict scope undefined / washing FAILs): REJECTED. Scope =
  3A3 sub-claim on this frozen pipeline; v1/v2 FAIL verdicts stand
  in every record and the draft text; FAIL at conf3 rests STOP with
  calib3 PASS standing at calib grade (stated rule).
Capture slice (7000/7667) noted; findings F1-F5 fully visible before
slice; no finding depends on the missing tail.

## Verdict

Battery R1 COMPLETE 3/3. No bars moved, no draft patch. Next: conf3
driver (calib3 driver with seeds/scope/verdict diffs only) parse NOT
RUN -> owner countersign -> separate fire order -> conf3 x2 =
3A3 verdict.
