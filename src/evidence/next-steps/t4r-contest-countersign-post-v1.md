# T4r contest countersign-post — CONFIRM (2026-12-08, close)

## Verdict under countersign
VALUE PROP UNPROVEN (prereg v1.2 bar: C/D > B+random+mimic+Cperm at significance AND
≥0.05; C misses four of five, loses significantly to shuffled C−Cperm −0.0325;
variation proof FAIL → RETRIEVAL cap). Retire v1.2, shapes stay as tools.

## Evidence pointers
- Results: `t4r-contest-results.json` (64 trains, 21/40 calls, 13802 tokens TRUE).
- Note: `t4r-contest-note.md` (means, contrasts, choice, deviations, interpretation).
- Pilot: `t4r-pilot-results.json` + fire-request pilot section (24 trains, 0 calls).
- Ledger: frozenAt 2026-12-07T16:38:06.757Z < firstCall 16:56:44.935Z; storeAudit PASS.

## Post-review (CHALLENGE → adjudicated CONFIRM)
- Reviewer raised 3 points: (1) controls-clearing-floor means C-specific failure not
  value-prop failure — REJECTED (the value prop IS this planner vs its ablations;
  Cperm/lenctl are C's ablations; substance agrees C failed); (2) seed variance
  dwarfs signal, contrasts are artifacts — PARTIAL (variance filed as headline;
  Newcombe pooled CIs symmetric; direction replicates T3v1 third wave); (3) deviations
  should VOID — REJECTED (no blindness/overrun/live-code breach; A-arm descriptive;
  null-HOLD cross-referenced; program convention files identically in T3v2).
- Ruling: CONFIRM. No overturning point survives; verdict stands as filed.

## Probe (durability re-analysis, deterministic)
- 20/20 PASS: 8 arm-means reproduce from counts, C−B Newcombe recompute byte-matches,
  freeze<first-call TRUE, call/token caps hold, all arms n=8. Runner: execute_js over
  the durable JSON (no page state). Full per-run finals in `scratch/t4r-contest-full.json`
  (regenerable from window.__t4r).

## Close-out
- T4r wave CLOSED 2026-12-08: UNPROVEN, CONFIRM, probe PASS. ARC-1 spawn queue
  (S-install probe, T3v2, T4r) now fully closed except S-install kernel
  (150293111 v12 RUNNING at last poll — separate lane, own close-out).
- WEAK-license: none. No downstream spend unlocked. Push needs order + PAT.
