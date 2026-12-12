# P2 ladder rung 005 note — INFRA-KILLED at 21600s timeout (no verdict) 2026-12-12

Kernel: big-monty-uinstall-ladder-005-cpu (kernelId 151483775 v1, CPU, 143014B,
gate 0.05, v1.1 joint block). Status CANCEL_ACKNOWLEDGED (Kaggle-side expiry at
the 21600s timeout — 6th queue confirmation in this pipeline family: same shape
as g05h/g05i-pattern, killed queued/in-early-battery at expiry, not a science
result). Output: 500 files, NO results.json; log tail stuck at ~634s wall
(e5 window-plan stage, p0 checks PASS/Wilson-fail as usual). No joint verdict,
no rung numbers, no probe/review owed (nothing to review).

## Reading

The 0.05 point is missing through no fault of the design: the gate-0.05 sibling
never got execution slots inside the 6h window. Precedent (g05e/g05f/g05g/g05h
notes) gives the same three options: (a) re-fire under a fresh slug, (b) new
slim version, (c) read the curve off the completed rungs. Ladder close proceeds
on the three completed rungs (025 gate 0.25 FAIL / 018 gate 0.18 FAIL /
010 gate 0.10 FAIL); the 0.05 hole is owned here, not hidden. No verdict is
claimed for 0.05. Re-fire needs a fresh per-kernel submit order.
