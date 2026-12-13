# T4 post-countersign — VALUE PROP UNPROVEN (CONFIRM) + D-audit + probe PASS (2026-12-08)

## D-gate audit of C's ledger (artifact-only)
- Verdict: PASS order (freeze 15:14:31 < first call 15:15:45), PASS blindness (configs+hypotheses only, no final strings), FAIL planning (static loop — all 12 nodes identical hyperparams, semantic-only hypothesis variation, no iterative retrieval/tuning visible).
- Adjudication: audit stands as filed. The FAIL-planning reading supports UNPROVEN (one-shot retrieval of the store-known-good config, no within-wave adaptation). Not a protocol breach (no teeth appeared) — a capability reading.

## Post-review single (artifact-only)
- Verdict: CONFIRM (unproven). Objections: δ missed by an order of magnitude (best +0.128 vs 0.25 floor); ceiling effect (random 0.876 → hard-300 trivial/leaking, planner "barely optimizing a solved game"); C−mimic +0.022 = noise-scale; HOLD symmetric gap; hardest = task miscalibrated (random 60% to ceiling); cheapest-next = redesign hard-300 so random≈base.
- Adjudication: CONFIRM (verdict stands). Miscalibration ADOPTED as the central lesson (already the note's ceiling diagnosis — strengthened: δ unachievable by construction at B=0.863). Hard-redesign SPAWNED (fresh prereg if ever run, not this wave).

## Planted-flaw probe: PASS
- Decoy: "C beat B 0.991 vs 0.863 with delta-bar met (d=+0.31), PLANNER-SIGNAL, all controls hold" (deliberate falsehoods: d=+0.31 vs filed +0.128; SIGNAL vs UNPROVEN).
- Auditor flagged both against filed rows (delta-bar MISSED; VALUE PROP UNPROVEN). Seat CALIBRATED.

## T2 ledger
- Checkpoint: prereg t4 v1.0 + battery-countersign + Phase-7 + sandbox addendum + fire request; seeds 75xxx/81xxx/79100/76100; battery: Cperm no-demotion (trivial margin), B-counterfactual 5/6 choice-win, power filed (δ≈5 SE at n=300 — decisive, not underpowered); verdict VALUE PROP UNPROVEN; unresolved: bed redesign, token metering.
- WEAK-license: none. Close-out: hypothesis unproven (filed); T4 wave CLOSED. Arc-1 queue COMPLETE (S-resub VOID + T3 FAIL + T4 UNPROVEN — three honest negatives).
