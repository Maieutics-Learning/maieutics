# Fresh-eyes S2E prereg v1.0 battery — 10+4+2 (CLOSED, 2 adoptions → v1.1)

Premise: src/evidence/decomp/self-u64h-s2e-prereg-v1.0.md.
Date: 2026-12-01. Review: self + red-team, plain-string + anti-fiction.
Score: 14 STANDS + 2 NEEDS-PATCH, both adopted.

## Barrage 10
B1 (scorer corrected, 60/60): STANDS.
B2 (B0 current-run): STANDS.
B3 (fresh s200-219; E1 54400 new paired): STANDS.
B4 (24<=40 cap): STANDS.
B5 (new signals >=0, flatN/minNcol well-posed): STANDS.
B6 (rankBot elev fires when pick BAD — direction documented): STANDS.
B7 (S2E-M reads-only exploratory, S2F frozen-check): STANDS.
B8 (ledger/pointers/piHist): NEEDS-PATCH — marginSN undefined in base list
 (max(sn)-min(sn) stated in inventory but not in frozen signals). Adopt: add
 marginSN = max(sn)-min(sn) (>=0) to frozen signals.
B9 (W0-before-W1, twins EXISTING s180, examHash): STANDS.
B10 (DIMINISHING descriptive only, not a validity verdict): STANDS.

## Red-team 4
R1 (post-data cell on s200): STANDS (matrix frozen here).
R2 (flatN 1/(1+slope) — B0 near 1 when flat, elev well-posed): STANDS.
R3 (pickLiftS can be negative — B0 risk): NEEDS-PATCH — rectify:
 pickLiftS = max(0, s[pi]-min(s)) verbatim regretS pattern. Adopt.
R4 (stream pairing for Jaccard): STANDS.

## Confirm 2
C1 (cell-set gate): STANDS.
C2 (keep-alive/SAME/BETTER verbatim SIB v1.1): STANDS.

## Adjudication → v1.1
- B8: marginSN frozen as max(sn)-min(sn).
- R3: pickLiftS rectified max(0, ...).
Canonical: src/evidence/decomp/self-u64h-s2e-prereg-v1.1.md.
Next: W0, W1 (40 trains s200-219 + 960 exams), S2E-M.
Limitation: self-review correlated; code-checks at W0.
