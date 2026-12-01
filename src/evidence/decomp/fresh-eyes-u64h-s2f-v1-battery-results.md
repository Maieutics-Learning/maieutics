# Fresh-eyes S2F prereg v1.0 battery — 10+4+2 (CLOSED, 2 adoptions → v1.1)

Premise: src/evidence/decomp/self-u64h-s2f-prereg-v1.0.md.
Date: 2026-12-01. Review: self + red-team, plain-string + anti-fiction.
Score: 14 STANDS + 2 NEEDS-PATCH, both adopted.

## Barrage 10
B1 (scorer corrected, 60/60): STANDS.
B2 (B0 current-run): STANDS.
B3 (fresh s220-239; E1 54500 new paired, disjoint): STANDS.
B4 (12<=40 cap): STANDS.
B5 (all 12 member sigs in closed verbatim set): STANDS (checked each).
B6 (c24 marginN/k1 vs c26c marginN/k2 distinct cells): NEEDS-PATCH — state
  explicitly they are distinct cells (same signal, different k), keep-both
  a priori, SAME/BETTER decided on s220 numbers. Adopt.
B7 (F1-F12 frozen, F9/F10 keep stated): STANDS.
B8 (source-table hash-pin, no re-fit): STANDS.
B9 (W0-before-W1, twins EXISTING s200, examHash): STANDS.
B10 (bars conjunction full>part, FA<3): STANDS.

## Red-team 4
R1 (post-data cell on s220): STANDS (matrix frozen here).
R2 (c24 member unused in any mush — wasted exams): NEEDS-PATCH — add F13
  veto-c24-p01 (primary c24; same keep rule as F1). No extra exams (reads-only).
  Adopt.
R3 (F11 weak-maj may be silent — allowed): STANDS (silent informative).
R4 (stream pairing for Jaccard): STANDS (same ebase + arm offset).

## Confirm 2
C1 (cell-set gate): STANDS.
C2 (keep-alive/SAME/BETTER verbatim): STANDS.

## Adjudication → v1.1
- B6: c24/c26c distinct-cells sentence added.
- R2: F13 veto-c24-p01 added (13 frozen combinators).
Canonical: src/evidence/decomp/self-u64h-s2f-prereg-v1.1.md.
Next: W0, W1 (40 trains s220-239 + 480 exams), S2F-M frozen table.
Limitation: self-review correlated; code-checks at W0.
