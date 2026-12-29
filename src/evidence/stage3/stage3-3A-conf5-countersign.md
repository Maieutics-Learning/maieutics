# Stage 3A v5 CONF5 countersign (2026-12-29)

Owner word in chat (2026-12-29): "countersign". Interpretation
recorded plainly: at the moment the word was sent, no conf5 draft,
battery, or driver existed yet (calib5 closeout had ended with "next:
conf5 draft with the same bars ... with its own battery, countersign,
and separate fire order"). Following the same disclosed sequence as
calib4 and calib5, the word is recorded against the conf5 draft +
driver built immediately after it, after all hash, parse, battery,
and seed checks. This word is NOT a fire order for conf5.

Checks performed before recording, all passed:

- Conf5 prereg: src/evidence/stage3/stage3-3A-conf5-prereg.md
  sha256
  a3c68ecc0f05b050bd5e12a21e7c2d5073b023c3db0448874de941beb6acf00d
  (2944 chars). Bars carried unchanged from calib5 / fixed by parent
  v5 prereg (4db3b61f...): pooled >= +100 fixed absolute; sign v4
  GATE exact p <= 4598479/2^40 AND W >= 28; DP perm < .01; retention
  >= -0.05; rig nb>rand void-only; seeds 118001-118040 run x2
  bit-identical. PASS -> 3A5 ESTABLISHED at claim grade (scoped,
  disclosed attempt history). FAIL -> STOP, calib5 PASS stands at
  calib grade only, bars unmoved, no silent v6.
- Conf5 driver: src/evidence/stage3/stage3-3A-conf5-driver.js
  sha256
  ab2ed6f8b621f9b194fb755007fa73fb9020adc65272079f44c8b21a7b4f741f
  (45726 chars). Parse PASS constructed-only at build and at
  countersign; never invoked. Built from the countersigned calib5
  driver 7fc924729756e5f5dd0a7651679c02ad86094b15beb84cf44fb95ea7c965b49b,
  which inherited the crash fix from the patched scan driver
  907eb46e... (stay-put `next = cur` when adj2 has no doors, fixing
  the pre-ledger crash of original 84e25385... on seed 116032).
  Every exact-string replacement count asserted == 1 (6 diffs
  enumerated in header: crash-fix header, seeds, mode/scope/verdict
  placeholder, verdict tail).
- Seeds 118001-118040 verified absent from all eleven spent ledgers
  (spent ranges 105001-117040; UNSCORED at countersign).

Basis: battery R1 COMPLETE 3/3 on the conf5 draft (Leg1 exact
recomputation of all eleven spent ledgers, alpha numerator 4598479,
required-wins table, BigInt confirm of calib5 exact-p
510416/2^37 = 3.7137651816010475e-6, seed absence; Groq unavailable
with 7 empty attempts documented; Gemini-3.6 F1-F5 and Gemini-3.5
F1-F4 adjudicated, kernels rejected on exact BigInt recomputation or
disclosed premises, no bars moved; crash-fix and perm-precision
disclosures retained). Raws filed verbatim with attempts headers.

Scope: conf5 only. Prior verdicts STAND: v1 calib FAIL (878ad51a),
v2 calib2 FAIL floor (663e63f7), v3 calib3 PASS calib-grade
(2fbdcea4), v3 conf3 FAIL sign (9a29aeb5), v4 calib4 FAIL pooled
(f4b6d92d); scan5 report-only (e9685ff2, canonical e973d1ab) and
calib5 PASS calib-grade (98f32fa6, canonical 16c5e3c6) stand.
Countersign is NOT a fire order: conf5 fires x2 seeds 118001-118040
only on a separate explicit owner fire order.
