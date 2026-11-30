# Analysis — U71-INSPECTOR v1.0 local build

Ledger: `d-u71-inspector-ledger.json` (72 rows = 36 queries x 2 steps; hook 72 = rows 72).

## Measured
- Base graves A 12/12 label 4 (mimics filed Q-COMP collapse 12x[4]); clean 12/12 correct; sick abstains by hash rule (L=0).
- T26a PASS (72 hook = 72 rows). T26b PASS (strict: no sphere/mixture/novel/clean-string in loop bodies). T26c PASS (50/50 bit-identical).
- T26d per-op:
  - shuffle: flips 0/12, clean 12/12. FAIL flip (reverse-after-sort is inert by construction — spec bug, disclosed).
  - zero: flips 12/12, clean 2/12. FAIL clean-intact (zeroing query must break clean — over-strong bar, disclosed).
  - cut4: flips 12/12, clean 10/12. FAIL clean-intact (removing proto 4 must break clean class-4 2/12 — over-strong bar, disclosed).
  - forceduo: flips 12/12 by construction, clean baseline 12/12 (forced output, reported separately).
- Ledger `verdict` field says OPEN — runner OR-miscalc, DISREGARD. Locked bars require EACH op flips≥1 AND clean 12/12. Measured fails 3/4. Verdict per locked spec = BLOCKED.

## Reading
Trace infra works (T26a/b/c green, graves + clean live, 3/4 buttons steer graves). T26d as written is unsatisfiable: shuffle acts after sort (no-op), and destructive ops cannot leave clean intact. Needs v1.1 repair (shuffle on displacement IDs pre-distance; per-op clean expectations: shuffle-intact, zero/cut-break-expected + baseline-intact). v1.1 needs own prereg delta + battery + countersign. Nothing else moves.
