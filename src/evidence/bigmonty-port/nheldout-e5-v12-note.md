# E5 v1.2 run note — COMPLETE, gate NOT met (2026-12-06): N3 residual confirmed on fresh material

Kernel: `big-monty-e5-calibration-v12-cpu` (CPU/7200/private+flag, byte-exact v1.2 source) → COMPLETE, 47 checks, 45 pass / 2 fail. Both fails are base-suite descriptive stats (`p0_wilson`, `p0_newcombe_gap`: kind threshold `>=120` puts all new-es base chess in the late bucket, fam empty → CIs None). Cosmetic — record-only diagnostics, touch nothing in the gate. (v1.1's three builder bugs all fixed and verified absent.)

## Gate (filed, decides)
`e5_gate` @ Tm0.05/Fe=q50/Fd60: clean_abst = 0.9167 (11/12, passes ≥0.70) BUT chess_covered = 4/24 (fails ≥12) → met = false. E5 v1.0's conjunctive gate NOT met on fully fresh material (new Chennai bytes, new es, fail-closed disjointness green including `e5_clean_disjoint`).

## Separability (measured, sign flipped vs N3)
abst − covered = −0.1871 (N3 was +0.30): this time the silenced exams scored *lower* than the covered ones. No repeat of the positive anti-signal — but with 4/24 covered the comparison is thin either way. Silence remains indiscriminate (coverage collapse, not knowledge).

## Verdict
E5 CLOSED descriptive: the N3 residual stands on fresh material — the margin rule buys abstention only by collapsing coverage. No calibration-use claims. Nothing further queued on this line.
