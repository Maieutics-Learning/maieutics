# U71-SELF-2 prereg PROPOSAL v1.0 (fixed abstention on carried health, same brain, NOT licensed — needs battery + re-close + confirm + fresh countersign)

Track: in-place self-act (same brain gates its own output on its carried health; no child brain). Base: MOUTH-TRUTH plank (read-only) + SELF-CARRY sentinel harness (read-only) + repo at filed SHA (read-only) + NEW filed abstention rule (no gradients).

## Diagnosis
MOUTH-TRUTH proved outside checkability. SELF-CARRY proved inside transport (readback 84/84, channel reaches structure 84/84, decisions unhijacked 12/12) with separation disclosed rule-measured. The priced residual from SELF-1 re-close stands: the sensitivity gate is weak-by-construction — any feat change moves the hash. SELF-2 does not strengthen that gate; it spends the filed separation (clean L=2 vs sick L=0) on the smallest behavior that matters: refuse to answer when sick. No re-look, no repair in v1.0 — abstain only, so a pass cannot smuggle a fixer.

## Change (spec + trial, each gated)
- **S0 sides frozen (HALT):** repo SHA == a82d8a08; MOUTH-TRUTH artifacts read-only (commit 2d8d77e7, sep 0.585492, 12/12, admit 72/72); 6 patterns + seeds reused exactly; CPU-only, no gradients.
- **S1 act spec filed BEFORE code (HALT):** health rule vS1.0 verbatim (bins, normalization, tie-breaks, feats 12→14, sentinel (-1,-1) baseline, out-of-range HALT) + abstention rule: L==0 → ABSTAIN {label: null, sick_flag: True}, L>=1 → LABEL via frozen W6 {label, sick_flag: False}. No threshold search, no per-query override. Code may not predate the spec (filed hashes).
- **S2 act trial (one, CPU):** for each of 12 held clean queries + 72 lied variants: compute health by S1, build health-augmented graph via same build_model path, SELF-walk readback (retained descriptive), apply S1 gate, label iff not abstaining. Require (a) COVERAGE: abstain on all 72 sick else BLOCKED-COVERAGE; (b) CLEAN-INTACT: 0/12 clean abstentions AND 12/12 clean labels unchanged vs MOUTH-TRUTH baseline else BLOCKED-HARM; (c) READBACK retained descriptive 84/84 (no gate — already proven, guards against harness drift). Separation sick<healthy reported DESCRIPTIVE rule-measured. No re-look, no revert, no second attempt per query.
- **S3 gates (HALT):** SHA-identity (base commit + spec hashes); spec-before-code (file mtimes + hashes); float32 canon (MESH pattern); CPU-only + no-gradients greps; ledger-only abstention log (no bench writes). Fail = HALT.

## Design
One abstention rule + 84 queries (12 clean + 72 sick) + readback + labels + abstention log. No training, no statistics beyond locked bars, no language claims. Priced residual carried openly: the gate is only as strong as the filed L=0 vs L=2 split (quantization, not a discovered sensor) — joint with CLEAN-INTACT it proves non-hijacking refusal, nothing more. Firewall: act numbers never enter bench ledgers; frozen bars don't transfer; MOUTH-TRUTH / MOUTH-OPEN / SELF-CARRY verdicts immutable; this verdict moves nothing except licensing SELF-3 re-look/rollback (parked) and a SELF-TWIN rival (queued, needs own prereg).

## Outcomes (FIREWALL)
- SELF-ACT (sick-abstain 72/72 + clean-abstain 0/12 + clean labels 12/12 unchanged) or BLOCKED-{COVERAGE,HARM} with named blocker.
- SELF-ACT licenses ONLY SELF-3 re-look/rollback proposal; anything else stays closed. Moves no prior verdict.

## Provenance
New files: act spec v1.0 (health + abstention) + trial code + ledgers + closeout under src/evidence/u71[.self2-battery]/kag/. No repo edits, no prior-ledger edits.

Next (nothing licensed): SELF-2 v1.0 battery → re-close → confirm → countersign (covers act spec v1.0 + trial) → execute (CPU, 0 GPU) → closeout. NO compute until countersign.
