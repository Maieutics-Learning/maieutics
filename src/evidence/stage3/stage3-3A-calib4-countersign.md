# Stage 3A v4 CALIB4 countersign (2026-12-27)

Owner word in chat (2026-12-27, after the scan4 report): "countersigned".
Interpretation recorded plainly: at the moment the word was sent, no
calib4 draft or driver existed yet (scan4 report closed with "next:
calib4 draft ... waiting for your word"). The word is therefore
recorded against the calib4 draft + driver built immediately after it,
following the same sequence as prior blocks: build -> battery -> driver
parse NOT RUN -> checks -> countersign recorded -> separate fire order
still required. This word is NOT a fire order for calib4.

Checks performed before recording, all passed:

- Calib4 prereg: src/evidence/stage3/stage3-3A-calib4-prereg.md
  sha256 b246cee2891a218945c3ba3d3950b9760128448483f8c93a484442cf519d9bbf (1992 chars)
  Bars frozen by v4 rule from scan4 (ledger 9f2ccbf5, pooled +136):
  pooled >= +131; sign v4 GATE exact p <= 4598479/2^40 AND W >= 28;
  DP perm <.01; retention >= -0.05; rig nb>rand void-only; x2
  bit-identical. PASS -> conf4 same values seeds 116001-116040.
- Calib4 driver: src/evidence/stage3/stage3-3A-calib4-driver.js
  sha256 9ecc8b79772a3370c742989018152216a4f6ff77d1b3dfe265883b9d9e775a3d (42401 chars)
  Parse PASS constructed-only at build and at countersign; never
  invoked. Diffs vs countersigned v4 scan driver enumerated in header
  (seeds/mode-scope/sign-promoted-to-gate+gates/verdict) only.
- Seeds 115001-115040 verified absent from all eight spent ledgers
  (UNSCORED at countersign).

Basis: battery R1 COMPLETE 3/3 on the calib4 draft (Leg1 exact
recomputation of all 8 ledgers, alpha numerator 4598479 verified,
required-wins table exact; Groq F1-F10 and Gemini-3.5 F1-F5 adjudicated,
kernels rejected on recomputation/compression artifacts, no bars moved).

Scope: calib4 only. Prior verdicts STAND: v1 calib FAIL (878ad51a),
v2 calib2 FAIL floor (663e63f7), v3 calib3 PASS calib-grade
(2fbdcea4), v3 conf3 FAIL sign (9a29aeb5). Countersign is NOT a fire
order: calib4 fires x2 seeds 115001-115040 only on a separate explicit
owner fire order.
