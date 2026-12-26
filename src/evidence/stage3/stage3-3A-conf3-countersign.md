# Stage 3A CONF3 countersign (2026-12-25)

Owner countersigned in chat (word: "countersigned") on 2026-12-25:

- Conf3 prereg: src/evidence/stage3/stage3-3A-conf3-prereg.md
  sha256 78c62f2a3d9eef49b9ac16445b59d17c59234bbeffc2e0de281c6b933b03cee5 (1605 chars)
  Bars (calib3 values carried unchanged): pooled >= +109; sign v3
  (S >= 34 AND W >= 28); DP perm <.01; retention >= -0.05; rig
  nb > rand (void-only).
- Conf3 driver: src/evidence/stage3/stage3-3A-conf3-driver.js
  sha256 b384a3fd14cb231ce3f96607cf89eb914ad9ce3f1a496d1fa3c1463d323ee609 (42187 chars)
  Parse PASS constructed-only at build; never invoked before countersign.

Basis: battery R1 COMPLETE 3/3 on the conf3 draft (Leg1 exact
recomputation vs all six spent ledgers 4a6118b5 / 878ad51a / c62a2fcf /
663e63f7 / 56888dbe / 2fbdcea4; Groq rival REJECT F1-F12 and
Gemini-gemma REJECT F1-F5 adjudicated, no bars moved). Calib3 PASS
2fbdcea4 stands at calib grade. Hashes recomputed at countersign time
and matched the battery-report values.

Scope: conf3 x2 bit-identical seeds 113001-113040 (UNSCORED at
countersign). Countersign is NOT a fire order: a separate explicit fire
order is required before conf3 runs. PASS (all gates) = 3A3 verdict
ESTABLISHED (scoped as in v3 prereg, attempt history disclosed).
FAIL -> conf3 rests STOP, calib3 PASS stands at calib grade, bars
unmoved.
