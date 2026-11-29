# Fresh-eyes U71-VH v1.0 barrage results (2026-11-28)

Round: 10/10 NEEDS-PATCH on v1.0 (r1..r10 in vh-battery/). Verdicts quoted exactly, then ruling.

## ACCEPTED (patch into v1.1 — glosses/hardening, no bar moves, no new arms)
- A1 aggregation rule (r2, r5, r8): locked verdicts use POOLED means over the 20 seeds; worst-seed + median filed descriptively. Ruling: procedure disambiguation, not a bar move (bars are thresholds; how 20 evals form the statistic was unspecified — artifact bug, ours).
- A2 overlap audit (r3, r4, r5, r6, r7, r9): T16b strengthened from grep to an explicit seed-overlap audit artifact (named train ranges vs s+20, filed). Ruling: reviewers demand the artifact T16b promised — fair.
- A3 H2 timing (r1, r8, r10): H2 unfamiliar computed at VERDICT TIME, never consulted before the H1 lock (gate-inputs rule). Ruling: closes the descriptive-vs-locked leak.

## REJECTED (with derivation)
- R1 r6 "held gap +0.027 is a delta, not absolute": reviewer error. +0.027 IS the absolute F14-TRUE held gap (filed closeout). Corrected in log.
- R2 r4 joint-ambiguity: already specified — GENERALIZES is the conjunction of all three bars, single failure = DEGRADES.
- R3 r9 per-member assignment: out of scope — members are descriptive by design.
- R4 r10 F10-trigger contradiction: reviewer error — firewall states F10 immutable.
- R5 r3 bar-permissiveness (0.70 too loose): tuning-to-reviewers — declined; bars frozen (math filed instead: held drop ~0.096 keeps 0.70 far above chance).

## Score
3 accepts / 5 rejects. Patch once -> v1.1. Next: re-close 4 fresh on v1.1.
