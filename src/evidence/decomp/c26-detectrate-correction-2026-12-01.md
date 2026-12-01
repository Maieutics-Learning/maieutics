# c26/c05 detectRate correction record (2026-12-01, reads-only reanalysis)

Status: APPEND-ONLY CORRECTION. Original ledgers, drivers, preregs, and verdict
files are UNCHANGED. This file recomputes one field from raw filed timestamps
and states the consequences. No new compute was run (no trains, no sims).

## Method

Driver `src/evidence/decomp/newai-selfu64h-f1-driver.js`, function `f1Exam`
(lines 141-153):
- `hits` = triggers with bin-offset `tt = pt % 50` satisfying `tt + 1 <= 20`
  (20-slot post-switch window; `step - b[w] in [0,20]`).
- `detectRate` (filed) = (bins among the three 50-slot bins containing ANY
  trigger) / 3 — including triggers OUTSIDE the hit window, including triggers
  the same ledger classifies as false alarms.
- Prereg `self-u64h-f1-prereg-v1.1.md` lines 49-50 FILE the intended definition:
  "detectRate (windows with ≥1 hit / 3)". The implementation contradicts the
  prereg. The prereg definition is taken as authoritative for this correction.

Corrected detectRate per seed = (bins with >=1 IN-WINDOW trigger) / 3, same
2/3 per-seed threshold, same 15/20 quorum bar (prereg line 55-56).
Recomputation was done from raw `triggers` + `rule.b` in each filed ledger.
Cross-check: recomputed `hits` match filed `hits` EXACTLY on all 100 ledgers
(60 c26 + 40 c05, 0 mismatches), validating the window reading.

## Results

| Set | Seeds | driverHash | Filed quorum (det>=2/3) | Corrected quorum | B0=0 seeds |
|---|---|---|---|---|---|
| F1 c26 discovery | 0-19 | f2cc36e6f631 | 18/20 | **9/20** | 10/20 |
| Q3 c26 v1.1 | 60-79 | f2cc36e6f631 | 18/20 | **14/20** | 7/20 |
| F2 c26 transport | 80-99 | f2cc36e6f631 | 18/20 | **14/20** | 5/20 |
| F1 c05 discovery | 0-19 | f2cc36e6f631 | 19/20 | **13/20** | 0/20 |
| Q3 c05 | 20-39 | (none filed) | 18/20 | **11/20** | 0/20 |

Required quorum is 15/20. Under the prereg definition, NONE of the five sets
meets quorum. Recomputed detail: `scratch/c26-recompute.json`,
`scratch/c05-recompute.json` (worker-local scratch, regenerable from ledgers).

Concrete examples (match filed ledger contents exactly):
- Q3 c26 s62: triggers [28,115], only slot-28 in-window → filed det 0.6667,
  corrected 1/3. B0=0.
- F2 c26 s82: triggers [43,81,111], only slot-43 in-window, other two filed as
  false alarms → filed det 1.0, corrected 1/3.
- F1 c26 s4: triggers [24,59,87,127] → filed det 1.0, corrected 1/3.

## Dispositions (factual consequences; formal amendments need owner order)

- F1 c26 (F1-FOUND): discovery quorum 18/20 was a gate for CANDIDATE status.
  Corrected 9/20 < 15/20. The candidate qualification is UNSUPPORTED on the
  filed bar. Other F1 c26 measurements (FA 1.2, direction, canned) stand as
  measured; they do not by themselves qualify a candidate.
- Q3 c26 v1.1 (Q3-VALIDATED CLEAN): quorum gate 18/20 PASS becomes 14/20 FAIL
  (<15/20 REQUIRED). The VALIDATED claim is WITHDRAWN pending new evidence.
  FA/null/canned/dose/narrowing gates stand as measured (FA uses `falseAlarms`,
  unaffected; direction uses rec rates, unaffected).
- F2 (F2-FAILS-TO-GENERALIZE): quorum 18/20 PASS becomes 14/20 FAIL, IN ADDITION
  to the already-failed directional transport bar. Verdict UNCHANGED (already
  failed); scope note stands (c26 P0 validity question is now fully reopened,
  F2 adds no independent information about it either way).
- F1/Q3 c05: same implementation bug applies (shared scoring function, same
  driverHash where filed). F1 c05 19/20 → 13/20; Q3 c05 (already Q3-KILLED on
  direction+null) 18/20 → 11/20. No verdict changes (Q3 c05 already killed;
  F1 c05 was discovery-only). Q3-c05 ledgers carry no driverHash/stackHash/
  examHash (provenance gap, noted for R1 standards).
- Zero-B0 degeneracy (separate issue, NOT fixed by this correction): elev rule
  `mean(last2) > 2*B0 AND min(last2) > B0` with B0=0 (mean signal over pass
  slots 0..7) reduces to a positivity test. Observed B0=0: F1 c26 10/20,
  Q3 c26 7/20, F2 5/20, c05 sets 0/20. No prereg specified a minimum valid
  baseline or degenerate disposition. Baseline policy must be frozen BEFORE any
  re-validation (see R1 proposal in adjudication memo).

## What this correction does NOT do

- Does not modify any filed ledger, driver, prereg, or verdict file.
- Does not re-tune, re-threshold, or re-run anything.
- Does not promote the corrected numbers to new verdicts. Formal amended
  verdicts (or a c26-R1 re-validation track) need owner order + fresh preregs.
