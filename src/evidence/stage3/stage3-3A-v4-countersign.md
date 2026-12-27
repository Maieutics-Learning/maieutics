# Stage 3A VERSION 4 scan countersign (2026-12-27)

Owner authorized in chat (2026-12-27): "countersign once everything is
good and then fire". Checks performed before recording, all passed:

- V4 prereg: src/evidence/stage3/stage3-3A-v4-prereg.md
  sha256 fd3eae7f50cdee77f98f2d813b42dccff6fb0c2d3255fa45cccedc20aa468e44 (3651 chars)
  Sign v4: exact one-sided p <= 4598479/2^40 AND W >= 28; other gates
  identical to v3 (pooled = scan4 pooled minus 5, DP perm <.01,
  retention >= -0.05, rig nb > rand void-only; conf4 = calib4 values).
- V4 scan driver: src/evidence/stage3/stage3-3A-v4-scan-driver.js
  sha256 6ca71c5462dd1325f09aee9cdfdbf61921c61df06999594a2e34c82554024b8b (41033 chars)
  Parse PASS constructed-only at build and at countersign; never
  invoked before countersign. Exact-p recurrence verified against
  integer-binomial recomputation (conf3 W30/n33 -> 7.0059e-7).
- Seeds 114001-114040 verified absent from all seven spent ledgers
  (UNSCORED at countersign).

Basis: battery R1 COMPLETE 3/3 on the v4 draft (Leg1 exact integer
recomputation; Groq rival REJECT F1-F10 and Gemini-gemma table attack
adjudicated, no bars moved; draft table corrected pre-battery from
Leg1, disclosed in adjudication). Hashes recomputed at countersign
time and matched the battery-report values.

Scope: scan4 x1 report-only seeds 114001-114040, fired under the same
owner authorization immediately after this record is pushed. This
countersign covers scan4 only; calib4/conf4 drafts, batteries,
drivers, and countersigns are later versions. Prior verdicts STAND:
v1 calib FAIL (878ad51a), v2 calib2 FAIL floor (663e63f7), v3 calib3
PASS calib-grade (2fbdcea4), v3 conf3 FAIL sign (9a29aeb5).
