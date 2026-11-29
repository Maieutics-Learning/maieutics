# U71-SELF-1 prereg PROPOSAL v1.0 (feel-only, same brain, NOT licensed — needs battery + re-close + fresh countersign)

Track: in-place self-feel (same brain reshapes its own next touch; no child brain). Base: MOUTH-TRUTH plank (read-only weights/graphs/hashes) + repo at filed SHA (read-only) + NEW filed health rule (no gradients).

## Diagnosis
MOUTH-TRUTH proved checkability from outside: an external reader can tell true from tampered. Monty itself feels nothing — its next touch is identical whether it just lied to itself or not. SELF-1 v1.0 adds the smallest ingestible heartbeat: the same brain appends its own quantized health to its next observation. Claim is infrastructure only (feel + no-harm), not diagnosis, not learning, not behavior change.

## Change (spec + trial, each gated)
- **S0 sides frozen (HALT):** repo SHA == a82d8a08; MOUTH-TRUTH artifacts (weights/mouth8/W6/hashes/spec v1.1) read-only; 6 synthetic patterns + seeds (train 1000+c*10+k, held 2000+c*10+k) reused exactly; CPU-only.
- **S1 feel spec filed BEFORE code (HALT):** health rule exact — inputs (per-query min-margin normalized by filed scale, hash_ok 0/1 vs MOUTH-TRUTH commit, sep_ok 0/1), quantization bins 0/1/2 with boundaries + tie-breaks, mapping to w12 (margin level) + w13 (hash_ok AND sep_ok) feature values exact, feats length 12→14 filed, k_n=2 unchanged, float32 canon per MOUTH precedent. Code may not predate the spec (filed hashes).
- **S2 feel trial (one, CPU):** for each of 12 held queries + 72 lied variants (admitted set): compute health by S1 rule, build health-augmented graph via same GraphObjectModel.build_model path, SELF-walk readback (hash vs filed health-graph constants) + label via frozen W6. Require (a) FEEL: readback byte-identical on all 84 + sick/healthy separation (lied health < clean health on every pair, locked) else BLOCKED-FEEL; (b) NO-HARM: clean held labels 12/12 unchanged vs MOUTH-TRUTH baseline (same argmax path) else BLOCKED-HARM. No policy change (no re-look yet — parked).
- **S3 gates (HALT):** SHA-identity; spec-before-code; exact identity (float32 canon); CPU-only (grep: no Habitat/MuJoCo/LLM-API) + no-gradients (grep: no optimizer/backward). Fail = HALT.

## Design
One health rule + 84 graphs (12 clean + 72 sick) + readback + labels. No training, no statistics beyond locked bars, no language claims. Firewall: feel numbers never enter bench ledgers; frozen bars don't transfer; MOUTH-TRUTH/MOUTH-OPEN verdicts immutable; this verdict moves nothing except licensing a SELF-2 diagnose/act proposal (re-look when sick + rollback — parked, needs own prereg).

## Outcomes (FIREWALL)
- SELF-FEEL (readback identical + sick<healthy 84/84 + clean labels 12/12 unchanged) or BLOCKED-{FEEL,HARM} with named blocker.
- SELF-FEEL licenses ONLY a SELF-2 act proposal (same-brain re-sense + revert discipline); anything else stays closed. Neither moves any prior verdict.

## Provenance
New files: feel spec + health rule + trial code + ledgers + closeout under src/evidence/u71[.self-battery]/kag/. No repo edits, no prior-ledger edits.

Next (nothing licensed): SELF-1 battery → countersign (covers feel spec + trial) → execute (CPU, 0 GPU) → closeout. NO compute until countersign.
