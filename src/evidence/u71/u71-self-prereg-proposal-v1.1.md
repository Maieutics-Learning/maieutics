# U71-SELF-1 prereg PROPOSAL v1.1 (carry+sensitivity, same brain, NOT licensed — needs re-close + confirm + fresh countersign)

Track: in-place self-carry (same brain carries its own next-touch health; no child brain). Base: MOUTH-TRUTH plank (read-only weights/graphs/hashes) + repo at filed SHA (read-only) + NEW filed health rule (no gradients).

## Diagnosis
MOUTH-TRUTH proved checkability from outside. v1.0 tried to call transport "feeling" and its own NO-HARM gate disproved the word: labels-unchanged proves invariance, so separation was rule-measured, not brain-measured. v1.1 keeps the frozen same-brain scope but stops claiming cognition: the claim is carry (transport reads back) + sensitivity (the channel provably reaches Monty-side structure) + no-harm (it doesn't hijack the decision). Ingestion in the learning sense stays parked for SELF-3.

## Change (spec + trial, each gated)
- **S0 sides frozen (HALT):** repo SHA == a82d8a08; MOUTH-TRUTH artifacts (weights/mouth8/W6/hashes/spec v1.1) read-only; 6 synthetic patterns + seeds (train 1000+c*10+k, held 2000+c*10+k) reused exactly; CPU-only.
- **S1 carry spec filed BEFORE code (HALT):** health rule exact — inputs (per-query min-margin normalized by filed scale, hash_ok 0/1 vs MOUTH-TRUTH commit, sep_ok 0/1), quantization bins 0/1/2 with boundaries + tie-breaks, mapping to w12 (margin level) + w13 (hash_ok AND sep_ok) feature values exact, feats length 12→14 filed, k_n=2 unchanged, float32 canon per MOUTH precedent; zero-health baseline (w12=w13=0) filed alongside. Code may not predate the spec (filed hashes).
- **S2 carry trial (one, CPU):** for each of 12 held queries + 72 lied variants (admitted set): compute health by S1 rule, build health-augmented AND zero-health graphs via same GraphObjectModel.build_model path, SELF-walk readback + label via frozen W6. Require (a) CARRY: readback byte-identical on all 84 health-augmented graphs else BLOCKED-CARRY; (b) SENSITIVITY: zero-health vs computed-health graph hash differs on all 84 (channel reaches structure) else BLOCKED-SENS; randomized-health control computed and filed DESCRIPTIVE only (no gate); (c) NO-HARM: clean held labels 12/12 unchanged vs MOUTH-TRUTH baseline (same argmax path) else BLOCKED-HARM. Separation sick<healthy reported DESCRIPTIVE as rule-measured. No policy change (no re-look yet — parked).
- **S3 gates (HALT):** SHA-identity; spec-before-code; exact identity (float32 canon); CPU-only (grep: no Habitat/MuJoCo/LLM-API) + no-gradients (grep: no optimizer/backward). Fail = HALT.

## Design
One health rule + 168 graphs (84 health-augmented + 84 zero-health) + readback + labels + descriptive noise control. No training, no statistics beyond locked bars, no language claims. Firewall: carry numbers never enter bench ledgers; frozen bars don't transfer; MOUTH-TRUTH/MOUTH-OPEN verdicts immutable; this verdict moves nothing except licensing a SELF-2 diagnose/act proposal (re-look when sick + rollback — parked) and a SELF-TWIN rival proposal (offline copy, diagnose, boot, non-English handshake — queued, needs own prereg).

## Outcomes (FIREWALL)
- SELF-CARRY (readback 84/84 + sens 84/84 + clean labels 12/12 unchanged) or BLOCKED-{CARRY,SENS,HARM} with named blocker.
- SELF-CARRY licenses ONLY SELF-2 act + SELF-TWIN rival proposals; anything else stays closed. Neither moves any prior verdict.

## Provenance
New files: carry spec + health rule + trial code + ledgers + closeout under src/evidence/u71[.self-battery]/kag/. No repo edits, no prior-ledger edits.

Next (nothing licensed): SELF-1 re-close → confirm → countersign (covers carry spec + trial) → execute (CPU, 0 GPU) → closeout. NO compute until countersign.
