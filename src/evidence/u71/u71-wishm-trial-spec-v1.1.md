# WISH-M S2/S3/S4 trial specs (FROZEN v1.1, filed BEFORE code)

## S2 M1 menu (fixed order A→D, independent, same 12 clean + 12 filed twin lies)
- A sharper-mouth: prototypes = row-unit-normed W_mean (each of 6 rows / ||row||, b=0). Labels via argmin ||q - W_unit||. Margins recomputed on W_unit.
- B second-look: W_mean labels; on L==0 exactly ONE SELF re-read (graph-walk readback + hash check, no weight change) then abstain. Outcome = abstain on sick; extra readback filed.
- C repair-kit: TWIN-2 re-negation verbatim (negate diag (a,j) in sick twin file, fresh process, no truth open) then label via repaired W; fix = correct label (not abstain).
- D keep-as-is: filed MOUTH-TRUTH + SELF-ACT baseline (W_mean, L==0 → abstain).
- Healthy gate (entry): 12 clean L==2 + hash_ok + sep_ok + labels 12/12 + abstain 0/12 else BLOCKED-UNHEALTHY, no arms run.
- Per arm: clean-intact 12/12 required else BLOCKED-HARM (all 4 still filed). Sick-fix: A/B/D = abstain count on 12 lies; C = correct-label count on 12 lies.
- Winner (lexicographic): (1) clean 12/12; (2) higher sick-fix count; (3) mean paired margin-gain vs D ≥0.05; (4) tie → MENU-NONE.

## S3 M2 free (generative, blinded, AFTER M1)
- Search space (12 configs, hashed execution order filed at runtime): abstain-margin {0.0,0.05,0.1} × proto {mean,unit-norm} × relook {off,on}. NO arm names, NO indices 0..3, NO op-list shown to harness decider; decider sees only config hashes.
- Same 12+12, same healthy gate, same lexicographic rule. FREE-PICK / FREE-NONE.
- Comparison: M2 best config's operation (proto/relook/repair triple) == M1 winner's operation → NOT-CRUTCH else CRUTCH.

## S4 missing/lack
- 7th pattern: torus-knot arc, N=24, g6=+0.6 on w6, jitter N(0,0.02) like MOUTH-T ΔF; seeds 3000+k (k=0..5, 6 graphs); NO prototype row (prototypes stay 6×12).
- MISSING-FLAG per graph: abstain OR L==0 OR margin < 0.05 floor. Bar: 6/6 on M1-D + M2-best (12 total checks reported; bar is 6/6 per system).
- Mouth-improvement guard (descriptive): unit-norm must not degrade missing-flag vs D.

## S5 gates T22a-e (HALT)
- T22a SHA==a82d8a08; T22b this spec + schema + both prompts predate kernel (file hashes); T22c float32 canon; T22d CPU-only + no-gradients grep; T22e translator air-gap (redaction grep: no arm_id/diag/repair/op strings in translator-visible JSON; fresh-instance proof: M1 prompt bytes absent from M2 run; M2 blindness grep: no A-D/menu/index strings in decider input).
