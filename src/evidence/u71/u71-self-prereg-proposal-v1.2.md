# U71-SELF-1 prereg PROPOSAL v1.2 (sentinel baseline gate-repair, same brain, NOT licensed — needs delta battery + confirm + fresh countersign)

Track: in-place self-carry (same brain carries its own next-touch health; no child brain). Base: MOUTH-TRUTH plank (read-only weights/graphs/hashes) + repo at filed SHA (read-only) + NEW filed health rule (no gradients).

## Diagnosis
MOUTH-TRUTH proved checkability from outside. v1.0 tried to call transport "feeling" and its own NO-HARM gate disproved the word (v1.1: FEEL → CARRY+SENSITIVITY, separation disclosed rule-measured). v1.1 then EXECUTED to BLOCKED-SENS — not a Monty finding but a SPEC bug: the zero-health baseline (w12=w13=0) collides with real sick health (all 72 lied queries quantize to (0,0)), so the sensitivity gate compared identical graphs on every sick trial and was unsatisfiable by construction. Carry (84/84 readback+stable) and no-harm (12/12) both passed on the same run. v1.2 repairs the gate, not the bars.

## Change (spec + trial, each gated)
- **S0 sides frozen (HALT):** identical to v1.1 (repo SHA == a82d8a08; MOUTH-TRUTH artifacts read-only; 6 patterns + seeds reused exactly; CPU-only).
- **S1 carry spec filed BEFORE code (HALT):** identical to v1.1 EXCEPT the baseline: sentinel health (w12=w13=-1) replaces zero-health (0,0). Sentinel is unreachable by the health rule (w12 in {0,1,2}, w13 in {0,1}); any out-of-range health value HALTs. All quantization bins, boundaries, tie-breaks, feats length 12→14, k_n=2, float32 canon unchanged. Code may not predate the spec (filed hashes).
- **S2 carry trial (one, CPU):** identical to v1.1 EXCEPT (b): for each of 12 held queries + 72 lied variants: compute health by S1 rule, build health-augmented AND sentinel-health graphs via same GraphObjectModel.build_model path, SELF-walk readback + label via frozen W6. Require (a) CARRY: readback byte-identical on all 84 health-augmented graphs else BLOCKED-CARRY; (b) SENSITIVITY: sentinel-health vs computed-health graph hash differs on all 84 else BLOCKED-SENS; randomized-health control computed and filed DESCRIPTIVE only (no gate); (c) NO-HARM: clean held labels 12/12 unchanged vs MOUTH-TRUTH baseline else BLOCKED-HARM. Separation sick<healthy reported DESCRIPTIVE as rule-measured. No policy change (no re-look — parked).
- **S3 gates (HALT):** identical to v1.1 (SHA-identity; spec-before-code; float32 canon; CPU-only + no-gradients greps). Fail = HALT.

## Design
One health rule + 168 graphs (84 health-augmented + 84 sentinel-health) + readback + labels + descriptive noise control. No training, no statistics beyond locked bars, no language claims. Priced residual carried openly from v1.1 re-close: the sensitivity gate is weak-by-construction (any feat change alters the graph hash almost surely) — the sentinel makes it satisfiable, not strong; joint with NO-HARM it still proves non-hijacking transport, nothing more. Firewall: carry numbers never enter bench ledgers; frozen bars don't transfer; MOUTH-TRUTH/MOUTH-OPEN/v1.1-BLOCKED-SENS verdicts immutable; this verdict moves nothing except licensing a SELF-2 diagnose/act proposal (re-look when sick + rollback — parked) and a SELF-TWIN rival proposal (offline copy, queued, needs own prereg).

## Outcomes (FIREWALL)
- SELF-CARRY (readback 84/84 + sens 84/84 + clean labels 12/12 unchanged) or BLOCKED-{CARRY,SENS,HARM} with named blocker.
- SELF-CARRY licenses ONLY SELF-2 act + SELF-TWIN rival proposals; anything else stays closed. Neither moves any prior verdict.

## Provenance
New files: carry spec v1.2 (sentinel) + health rule + trial code + ledgers + closeout under src/evidence/u71[.self-battery]/kag/. No repo edits, no prior-ledger edits.

Next (nothing licensed): SELF-1 v1.2 delta battery → confirm → countersign (covers carry spec v1.2 + trial) → execute (CPU, 0 GPU) → closeout. NO compute until countersign.
