# Stage 1 v1.2.1 — countersign (2026-12-16)

Owner, in chat 2026-12-16, after the v1.2.1 battery adjudication was
presented (Leg1 PASS, Leg3 PARTIAL-adjudicated, Leg2 Gemini owed):
"Ok, countersigned"

That is a version-bound countersign of `stage1-mini-prereg-v1.2.1.md`
(this version only; v1.2 stands SUPERSEDED on this countersign, record
kept). It is NOT a fire order — no compute is licensed by this document.
Firing still needs the frozen driver + a separate explicit fire order.

Recorded with the countersign:
- Item 8 ruling CONFIRMED by owner earlier same day: all comparisons
  measured and reported; the gate is over-baseline only (nav vs nb, the
  genuine test). ARI-vs-rand is measured/reported, never gated.
- Gemini Leg 2 on v1.2.1 remains OWED (provider 503/429 across all
  retries incl. persistent-queue and 10-minute-spaced attempts;
  `stage1-v121-battery-adjudication.md` addenda). Countersigning with
  the leg outstanding is the owner's recorded call; a capped Gemini
  diff-check remains recommended pre-fire. Skip owned, not silent.
- Calibration: the filed Step-0 probe under the same rule/graph
  (`stage1-calibration.json`: median rand cover M=574, T*=287, cap
  20,000 non-binding — max filed calib cover 2146) stands as the
  calibration input; no STOP (M>=40).
- Known risk noted at countersign: v1.2.1 retains the rand-median T*
  rule, so T*=287; the actual v1.2 wave 1 at T*=287 saturated
  (nav 48/48 x20, rig VOID 15/20 — `stage1-wave1.json`). The v1.3
  nav-calibration amendment is NOT carried into v1.2.1. If the owner
  wants that amendment, it is a new version + new countersign.

Next in chain: frozen driver `stage1-driver-v1.2.1.js` (written from
countersigned v1.2.1, parse-checked, NOT run), then explicit fire order.
No bar, arm, graph-shape (48 / 3x16 / SBM p_in=0.22 p_out=0.022), n=20,
T* rule, VOID, or scope change vs the countersigned text. Driver output
ledger is `stage1-wave1-v121.json` (new name; the filed v1.2
`stage1-wave1.json` is preserved record and is never overwritten).
