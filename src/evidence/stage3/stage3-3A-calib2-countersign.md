# Stage 3A CALIB2 countersign (2026-12-25)

Owner countersigned in chat (word: "countersign") on 2026-12-25:

- Calib2 prereg: src/evidence/stage3/stage3-3A-calib2-prereg.md
  sha256 6ce19c166dac61f08aceef56a968c598c6fd66b33c3fdbf26d18f9a4c4426402 (1604 chars)
  Bars: pooled >= +105; sign v2 (n'>=36 AND W>=ceil(0.85*n')); DP perm <.01;
  retention >= -0.05; rig nb > rand (void-only).
- Calib2 driver: src/evidence/stage3/stage3-3A-calib2-driver.js
  sha256 b55216778319366a7248475910ae57eb0f9d8ea6aedf0d4b227d9d5a8c07606b (40677 chars)
  Parse PASS constructed-only at build; never invoked before countersign.

Basis: battery R1 COMPLETE 3/3 on the calib2 draft (Leg1 exact recomputation
vs scan2 ledger c62a2fcf; Groq rival REJECT adjudicated; Gemini-pool rival
on gemini-3.6-flash REJECT adjudicated; no bars moved). Scan2 pooled +110
-> bar 105 by the predeclared v2 rule. Hashes recomputed at countersign
time and matched the battery-report values.

Scope: calib2 x2 bit-identical seeds 109001-109040 (UNSCORED at
countersign). Countersign is NOT a fire order: a separate explicit fire
order is required before calib2 runs. PASS (all gates) -> conf2 draft same
gate values seeds 110001-110040 -> battery -> countersign -> fire x2 =
3A2 verdict. FAIL -> calib2 rests STOP, bars unmoved.
