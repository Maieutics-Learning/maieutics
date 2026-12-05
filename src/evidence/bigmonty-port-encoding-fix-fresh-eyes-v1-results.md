# Fresh-eyes encoding-fix v1 review (single, 2026-12-05)

VERDICT: NEEDS-PATCH

1. Flaw: Ambiguous "kill rule" logic. ">=1 candidate lifts BOTH" allows a single lucky channel to save two failing ones. Patch: each candidate must independently lift its target or the combined set must lift both. Risk: false ALIVE from co-linear noise.
2. Flaw: Firewall gap. "Adapter-side only" is insufficient. Patch: add "weights frozen during test battery." Risk: silent weight drift invalidating frozen bars.
3. Confirmation: Claim ceiling respected — strictly computational demonstration.

Verdict: NEEDS-PATCH (adjudicated in bigmonty-port-encoding-fix-countersign.md — both adopted as v1.1: named-qualifier rule + store/dials frozen).
