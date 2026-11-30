# Fresh-eyes U71-WANT v1.2 delta results (SPLIT 2-2, needs owner arbitration)

- Delta: dr1 NEEDS-PATCH (two-changes) + dr2 STANDS + dr3 NEEDS-PATCH (gate-weakening) + dr4 STANDS.
- Confirm 2/2 CONSISTENT (both: swap honest; pooled calibration carried, not concurrent).
- Adjudication (rejected with derivation):
  - Two-changes: REJECTED. sd 0.2 + pooled procedure are filed v1.1 state (ledger `d-u71-want-ledger-v11.json`, spec v1.1, battery CLOSED STANDS v1.1). v1.2 reuses verbatim, no new calibration. One change (operator rotation→swap) — same as inspector v1.2 which passed 4/4 STANDS on identical rationale.
  - Gate-weakening: REJECTED. Bars (ASK ≥9/12, thresholds, menu, false-want) + T27 text unchanged except control definition. Swap corrects an over-destructive control (rotation unties everything, ASK unreachable by construction); it does not lower any bar. Confirm 2/2 agree.
- Status: SPLIT 2-2 with adjudication for STANDS; SAME-session precedent (F5 2-2 split → owner-arbitrated). AWAITING owner arbitration (STANDS vs NEEDS-PATCH) then, if STANDS, countersign exact v1.2 before retry. NO compute, NO PUSH without order + PAT.
- Verbatims: `want-battery/dr1..dr4-uwant12.md + dc1..dc2-uwant12.md`.
