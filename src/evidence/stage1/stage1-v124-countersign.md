# Stage 1 v1.2.4 — countersign + fire order (2026-12-16)

Owner, in chat 2026-12-16, after the v1.2.3 defective-run closeout and
the v1.2.4 erratum draft were presented: "continue"

That is a version-bound countersign of `stage1-mini-prereg-v1.2.4.md`
(this version only; v1.2.3 stands as a fired-but-defective VOID record,
`stage1-v123-closeout.md` — not deleted, not reclassified) plus an
explicit fire order for the corrected wave under v1.2.4.

Fire chain:
1. Calibration filed: `stage1-calibration-v13.json` (T* = 48).
2. Frozen driver `stage1-driver-v1.2.4.js` (header frozen at this
   countersign; logic = parse-checked v1.2.4 draft, slice erratum only).
3. Wave: `stage1-wave1-v124.json` (gated rows at T*=48 moves +
   item-11 sensitivity at H={12,24,48,96,192,768} moves).

Recorded with the countersign:
- Item 12 erratum is the ONLY change vs v1.2.3: prefix = first
  (moves+1) trace entries including start node.
- Gemini legs remain owed (429 quota block, 2026-12-16); firing with
  legs outstanding stands as the owner's recorded call from v1.2.3.
- No bar/arm/graph/n/STOP/VOID/scope change. Filed ledgers
  (wave1, wave2, wave1-v123) preserved unedited.
