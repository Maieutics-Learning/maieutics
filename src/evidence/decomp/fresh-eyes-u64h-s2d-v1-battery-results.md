# Fresh-eyes S2D prereg v1.0 battery — 10+4+2 (CLOSED, 1 adoption + 1 clarification → v1.1)

Premise: src/evidence/decomp/self-u64h-s2d-prereg-v1.0.md.
Date: 2026-12-01. Review: self + red-team, plain-string + anti-fiction.
Score: 15 STANDS + 1 NEEDS-PATCH (B-mush-frozenness), adopted; plus 1
clarification (direction full/part definition) frozen pre-W0.

## Barrage 10
B1 (scorer corrected, no unscorable, 60/60): STANDS.
B2 (B0 current-run, no cross-seed carry): STANDS.
B3 (fresh disjoint s180-199; E1_BASE 54300 new paired): STANDS.
B4 (8<=40 cap, 32 reserved): STANDS.
B5 (signals verbatim S2C, no new math): STANDS.
B6 (mush F1-F6 verbatim S2C exploratory, no tuning on s180): NEEDS-PATCH —
v1.0 cites tables but does not hash-pin the exact frozen definitions
(members/keep/primary). Adopt: W0 file must copy F1-F6 VERBATIM + hash the
source tables.
B7 (keep rules B10 verbatim): STANDS.
B8 (ledger carries B0/piHist/pointers): STANDS.
B9 (W0-before-W1, twins on EXISTING s160, examHash compute-then-file): STANDS.
B10 (bars: beats-best-single with FA guard; trade-off=PARTIAL): STANDS.

## Red-team 4
R1 (post-data cell/combinator on s180): STANDS (matrix + F1-F6 frozen here).
R2 (in-sample mush leaking into validity): STANDS (S2C-mush labeled
exploratory; S2D is the frozen check on disjoint seeds).
R3 (stable-detector veto inversion: p01/p04 fire stable — veto keeps primary
only where veto silent, correct direction): STANDS.
R4 (stream pairing for Jaccard): STANDS (54300 paired across 8 cells).

## Confirm 2
C1 (cell-set gate): STANDS.
C2 (direction full/part from same ledgers): clarification — full = windows
hit/3 (corrected detectRate); part = windows 1-2 hit rate (late-window proxy,
descriptive, refractory-coupled, never gates alone; gates only as full>part
conjunction with (i)+(ii)+(iii)). Frozen pre-W0.

## Adjudication: ADOPT → v1.1 canonical
- B6: W0 files F1-F6 verbatim (members/mode/keep/primary) + sha of
  scratch/sib3-mush-table.json + scratch/sib3-fresh-mush.json (hash-covered;
  any re-fit on s180 = HALT).
- C2: direction = fullHR > partHR conjunction only.
Canonical: src/evidence/decomp/self-u64h-s2d-prereg-v1.1.md (version-bound).
Next: W0, then W1 (40 trains s180-199 + 320 exams).
Limitation: self-review correlated errors; code-checks at W0.
