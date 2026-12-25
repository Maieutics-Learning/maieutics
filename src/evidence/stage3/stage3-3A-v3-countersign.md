# Stage 3A version 3 scan countersign (2026-12-25)

Owner countersigned in chat (word: "countersigned") on 2026-12-25:

- V3 prereg: src/evidence/stage3/stage3-3A-v3-prereg.md
  sha256 25a0acf18c7e026a151adee8e1fb914600ca405cec23613e2b6ecb87a5ca8373 (3395 chars)
  Sign v3: S = W + ties/2 >= 34 AND W >= 28; other gates identical to v2
  (pooled = scan3 pooled minus 5, DP perm <.01, retention >= -0.05, rig
  nb > rand void-only; conf3 gates = calib3 values).
- V3 scan driver: src/evidence/stage3/stage3-3A-v3-scan-driver.js
  sha256 6ed2c1b2d3f38d5dc37aabfcf15b3fc8b30b657c6d9448025c623088465a61b6 (40143 chars)
  Compile PASS constructed-only at build; never invoked before countersign.

Basis: battery R1 COMPLETE 3/3 on the v3 draft (Leg1 exact recomputation
vs all four spent ledgers 4a6118b5 / 878ad51a / c62a2fcf / 663e63f7; Groq
rival REJECT and Gemini-gemma rival REJECT, both adjudicated
accept-premise / reject-conclusion; no bars moved, no draft patch).
Hashes recomputed at countersign time and matched the battery-report
values.

Scope: scan3 x1 report-only seeds 111001-111040 (fresh, UNSCORED at
countersign). Countersign is NOT a fire order: a separate explicit fire
order is required before scan3 runs. After scan3, calib3 draft (pooled
bar = scan3 pooled minus 5 by the predeclared rule) -> battery ->
calib3 driver -> own countersign -> fire x2; conf3 likewise with its
own countersign = 3A3 verdict. Any FAIL rests STOP, bars unmoved.
ALL prior verdicts STAND: v1 scan direction (4a6118b5), v1 calib FAIL
sign (878ad51a), v2 scan2 direction (c62a2fcf), v2 calib2 FAIL sign
floor (663e63f7).
