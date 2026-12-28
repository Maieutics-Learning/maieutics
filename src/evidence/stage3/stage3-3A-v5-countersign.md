# Stage 3A VERSION 5 countersign (2026-12-27)

Owner word in chat (2026-12-27): "Countersign". Checks performed
before recording, all passed:

- V5 prereg: src/evidence/stage3/stage3-3A-v5-prereg.md
  sha256 4db3b61f45d348fce9b521ba5221d32c3a5e377ef5e89b21217bc60cf02076ce (3944 chars)
  Pooled gate v5: FIXED >= +100 at calib5/conf5 (not scan-derived;
  scan5 pooled sets no bar, predeclared). Sign v4 carried unchanged
  (exact p <= 4598479/2^40 AND W >= 28); perm <.01, retention >=
  -0.05, rig nb>rand void-only; x2 bit-identical.
- V5 scan driver: src/evidence/stage3/stage3-3A-v5-scan-driver.js
  sha256 84e2538581a37316ecb4488afb0b85e7509e7702f1340ceea9af329857b5e477 (41808 chars)
  Parse PASS constructed-only at build and at countersign; never
  invoked before countersign.
- Seeds 116001-118040 verified absent from all nine spent ledgers
  (UNSCORED at countersign; 116001-116040 formerly reserved conf4,
  never fired, reassigned as scan5 per v5 prereg).

Basis: battery R1 COMPLETE 3/3 on the v5 draft (Leg1 exact
recomputation of all 9 ledgers; Groq F1-F11 and Gemini-3.6 F1-F5
adjudicated, kernels rejected on recomputation/artifacts, no bars
moved). Hashes recomputed at countersign time and matched the
battery/adjudication values.

Scope: scan5 x1 report-only seeds 116001-116040 on a SEPARATE fire
order only. Calib5/conf5 drafts, batteries, drivers, and
countersigns are later steps. Prior verdicts STAND: v1 calib FAIL
(878ad51a), v2 calib2 FAIL floor (663e63f7), v3 calib3 PASS
calib-grade (2fbdcea4), v3 conf3 FAIL sign (9a29aeb5), v4 calib4
FAIL pooled (f4b6d92d). Countersign is NOT a fire order.
