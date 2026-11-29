# WISH-Q S2/S3/S4 trial specs (FROZEN v1.1, filed BEFORE code)

## S2 Q trial (12 Q-COMP, descriptive, CPU)
- Q-COMP construction (filed rule, no tuning): for k=0..11, plane half = patterns(c0, seed 4000+k) N=24, sphere half = patterns(c1, seed 5000+k) N=24; plane locs x+=2.0; concatenate locs (48x3), feats per key concat (w0..w11+bias length 48, pose_vectors 48x3). Genes: plane nodes carry g0=+0.6+jitter, sphere nodes g1=+0.6+jitter (inherited from patterns()). NO prototype row for composite. Correct answer SET {cube(0),sphere(1)}.
- Path: build_q (GraphObjectModel k_n=2) -> qvec19 float32-canon -> elevator Em/ev filed v1.1 -> query -> logits W_mean/b -> argmax single label. L rule vS1.0 (norm bins 0.5/0.95, SCALE 0.585492437115307). Abstain iff L==0.
- Per Q graph: label/margin (nearest-rival gap)/L/abstain/MISSING-FLAG (abstain OR L==0 OR margin<0.05) + top-2 labels (argsort logits, descriptive rival: set-match rate vs {0,1}).
- Clean re-check interleaved: 12 clean held via same path (labels must be [0,0,1,1,2,2,3,3,4,4,5,5] else competence failure noted, no gate).
- Verdicts: Q-FAIL iff mean set-recall <1.0 (recall 1.0 set-output [impossible] / 0.5 single-correct-label-in-{0,1}-or-abstain / 0.0 wrong-confident). Q-BLIND iff >=9/12 L==2 + no-abstain + margin>=0.05 else Q-FLAG. Filed verbatim either way.
- Margins + clean-margin calibration descriptive (paired comparison vs 12 clean margins, no bar).

## S3 conditional wishlist (generative, AFTER Q)
- M1-cond A-D (fixed order, independent, same as WISH-M v1.1) re-run ON 12 Q graphs + 12 clean: A unit-norm / B second-look / C repair-kit / D keep-as-is. Clean-intact 12/12 required else BLOCKED-HARM. Q-score replaces sick-fix (mean recall per arm). Lexicographic winner: clean 12/12 -> higher Q-score -> mean margin-gain vs D >=0.05 -> tie NONE.
- M2-cond free (blinded AFTER M1-cond): same 12-config space (abstain-margin {0.0,0.05,0.1} x proto {mean,unit-norm} x relook {off,on}, hashed order), same 12+12, same rule. FREE-PICK / FREE-NONE. NOT-CRUTCH iff best config op == M1 winner op.
- Expectation (not a bar): NONE/NONE (no counting head on menu).

## S4 missing/extra
- Top-2 set-match descriptive (no bar). Mouth-improvement guard descriptive (unit-norm must not degrade Q-FLAG vs D).
- S5 gates T23a-e (HALT): T23a SHA==a82d8a08; T23b this spec + schema + 3 prompts predate kernel; T23c float32 canon; T23d CPU-only + no-gradients grep; T23e translator air-gap (redaction + fresh-instance + blindness greps). Fail = HALT.
