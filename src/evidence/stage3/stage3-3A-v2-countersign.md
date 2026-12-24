# Stage 3A v2 countersign (2026-12-24)

Owner countersigned in chat (word: "Countersigned") on 2026-12-24. Sequence
note: the countersign word arrived immediately after the v2 battery report
and before the v2 driver build finished; the driver was built directly under
this countersign and its hash is recorded here as countersigned:

- V2 prereg (post-battery-patch): src/evidence/stage3/stage3-3A-v2-prereg.md
  sha256 69937b54365955558c27e1c1e2e8920a138285cb737474bd8831782a04fbcfff (3585 chars)
  Sign v2: n'>=36 AND W>=ceil(0.85*n'); pooled calib2 bar = scan2 pooled - 5.
- V2 scan driver: src/evidence/stage3/stage3-3A-v2-scan-driver.js
  sha256 0604f8a5dfc0e2931881c97b70767572c04feede0b0dd1a2cdc1ebed48351029 (39490 chars)
  Parse PASS constructed-only at build; never invoked before countersign.
  Diffs vs calib driver enumerated in its header (seeds 108001, scan2
  report-only signV2 diagnostic; DP perm + rig arm inherited).

Basis: battery R1 COMPLETE 3/3 on the v2 draft (Leg1 exact recomputation;
Groq REJECT adjudicated; Gemini-pool FAITHFUL on gemini-3.6-flash; F7 conf
wording patch applied pre-compute, included in the hash above). V1 verdicts
stand (scan 4a6118b5; calib FAIL 878ad51a). Hashes recomputed at record time.

Scope: scan2 x1 report-only seeds 108001-108040 (UNSCORED at countersign).
Countersign is NOT a fire order: a separate explicit fire order is required
before scan2 runs. Calib2/conf2 drivers are later versions with their own
countersigns and fire orders.
