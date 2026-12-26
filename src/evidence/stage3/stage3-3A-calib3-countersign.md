# Stage 3A CALIB3 countersign (2026-12-25)

Owner countersigned in chat (word: "countersign") on 2026-12-25:

- Calib3 prereg: src/evidence/stage3/stage3-3A-calib3-prereg.md
  sha256 62f725a7c2ceee6a50d963ef5c7ff36415bf4721b7612d200035963ff8c5c27a (1705 chars)
  Bars: pooled >= +109; sign v3 (S >= 34 AND W >= 28); DP perm <.01;
  retention >= -0.05; rig nb > rand (void-only).
- Calib3 driver: src/evidence/stage3/stage3-3A-calib3-driver.js
  sha256 31bdaf62dfcd4fc08cc57d71c7357712a94953b69e56e68dae3e0da145b68e8b (41456 chars)
  Parse PASS constructed-only at build; never invoked before countersign.

Basis: battery R1 COMPLETE 3/3 on the calib3 draft (Leg1 exact
recomputation vs all five spent ledgers 4a6118b5 / 878ad51a / c62a2fcf /
663e63f7 / 56888dbe; Groq rival REJECT F1-F10 and Gemini-3.6 REJECT
F1-F5 adjudicated, no bars moved). Scan3 pooled +114 -> bar 109 by the
predeclared v3 rule. Hashes recomputed at countersign time and matched
the battery-report values.

Scope: calib3 x2 bit-identical seeds 112001-112040 (UNSCORED at
countersign). Countersign is NOT a fire order: a separate explicit fire
order is required before calib3 runs. PASS (all gates) -> conf3 draft
same gate values seeds 113001-113040 -> battery -> countersign -> fire
x2 = 3A3 verdict. FAIL -> calib3 rests STOP, bars unmoved.
