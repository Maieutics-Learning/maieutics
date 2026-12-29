# Stage 3A v5 CALIB5 countersign (2026-12-29)

Owner word in chat (2026-12-29): "Countersigned". Interpretation
recorded plainly: at the moment the word was sent, no calib5 draft,
battery, or driver existed yet (scan5 closeout had ended with "next:
calib5 draft ... -> countersign -> fire x2"). Following the same
disclosed sequence as calib4, the word is recorded against the calib5
draft + driver built immediately after it, after all hash, parse,
battery, and seed checks. This word is NOT a fire order for calib5.

Checks performed before recording, all passed:

- Calib5 prereg: src/evidence/stage3/stage3-3A-calib5-prereg.md
  sha256
  9f8b5e3a7ab4cd9719dcc0bceec151191442170a3ad961128549e5a00bbeb278
  (3485 chars). Bars frozen by parent v5 prereg (4db3b61f...), NOT
  derived from scan5 (+101): pooled >= +100 fixed absolute; sign v4
  GATE exact p <= 4598479/2^40 AND W >= 28; DP perm < .01; retention
  >= -0.05; rig nb>rand void-only; seeds 117001-117040 run x2
  bit-identical. PASS -> conf5 same values (pooled 100 carried, sign
  v4 unchanged, crash fix inherited) seeds 118001-118040; FAIL ->
  STOP, bars unmoved, no conf5, no silent v6.
- Calib5 driver: src/evidence/stage3/stage3-3A-calib5-driver.js
  sha256
  7fc924729756e5f5dd0a7651679c02ad86094b15beb84cf44fb95ea7c965b49b
  (44349 chars). Parse PASS constructed-only at build and at
  countersign; never invoked. Built from the PATCHED v5 scan driver
  sha256 907eb46e5599d14c989b013dae0b69855a0e5e9759fd054e7279a6b569574638,
  NOT the original countersigned 84e25385 that crashed pre-ledger on
  seed 116032. Crash fix `if (!nbrs.length) { next = cur; }` and its
  header disclosure are inherited; every exact-string replacement
  count asserted == 1 (7 diffs enumerated in header: crash-fix
  header, seeds, mode/scope/verdict placeholder, gates+verdict).
- Seeds 117001-117040 verified absent from all ten spent ledgers
  (spent ranges 105001-116040; UNSCORED at countersign).

Basis: battery R1 COMPLETE 3/3 on the calib5 draft (Leg1 exact
recomputation of all ten spent ledgers, alpha numerator 4598479 and
required-wins table verified, v5 pooled + v4 sign checks, seed
absence; Groq F1-F12 and Gemini-gemma F1-F5 adjudicated, kernels
rejected on recomputation/disclosed premises/compression artifacts,
no bars moved; crash-fix disclosure retained). Raws filed verbatim
with attempts and truncation notes.

Scope: calib5 only. Prior verdicts STAND: v1 calib FAIL (878ad51a),
v2 calib2 FAIL floor (663e63f7), v3 calib3 PASS calib-grade
(2fbdcea4), v3 conf3 FAIL sign (9a29aeb5), v4 calib4 FAIL pooled
(f4b6d92d); scan5 report-only (e9685ff2, canonical e973d1ab) stands
as a diagnostic, not a verdict. Countersign is NOT a fire order:
calib5 fires x2 seeds 117001-117040 only on a separate explicit
owner fire order.
