# U71-DISTILL prereg PROPOSAL v1.1 (PATCHED per barrage; NOT licensed except under owner precountersign 2026-11-28)

Track: single student from filed F10 vote. Base: F14-exact arch + training; teacher = filed vote ledger (read-only).

## Diagnosis
Voting rescues (F10) but rents: 3x cost forever, no path to one brain, no warning light. The F6 teacher attempt died on teacher-grades-homework (student memorizes quirks). The open question: with disjoint-pool + soft-labels-only discipline, can a solo student meet frozen bars, or does compression fail and confirm the capability is irreducibly collective?

## Change (distill + eval, each gated)
- **D0 teacher-identity gate (HALT):** recompute vote from filed members on 20 train seeds; require bit-identity vs filed F10 ledger. Fail = HALT.
- **D1 disjoint distillation pool (filed before training):** pool seeds 100..119 (never in member training, never in eval splits); teacher soft labels (vote distribution, single filed temperature T=1.0) on pool inputs; student trains on soft labels ONLY (no hard labels — grep-proof). Pool disjointness proven by seed-set grep (T18a HALT gate).
- **D2 student training (1 arm, 20 seeds, F14-exact arch/loss except hard-label loss -> soft-label cross-entropy, filed):** optimizer/epochs/weight-decay IDENTICAL to F14 (exact block cited file+lines in T18 pre-compute check — no tuning; the point is compression, not a new recipe).
- **D3 eval (train 0..19 / held s+20 / unfamiliar-dwell FULL-v1.1 rows, F13-exact paths):** locked verdicts on the student SOLO, frozen bars: DISTILLED (probe>=0.70 + gap>=0.05 + ctx>=0.85 on train AND held — both, since borrowed must survive off-seed to count) else PERSISTS. Memorization discriminator descriptive: student-vs-teacher agreement on pool-seen ground vs unfamiliar ground (both numbers filed; a student that matches the teacher only where the teacher walked memorized fingerprints, not structure).
- **T18 gates (HALT):** T18a disjointness; T18b soft-labels-only (no hard-label tensor in student training path — grep); T18c arch-identity (student params == ONE member, equality check); T18d valid-cal (F12-verbatim); T18e hyperparameter-identity (optimizer/epoch/decay block == F14, grep + value check). Fail = HALT.

## Design
One student arm (20 runs) + teacher-identity + 3 eval splits. Retention/drift checks from F12. Firewall: absolute bars only; agreement-deltas descriptive; F10/F14 verdicts immutable; no Kaggle numbers.

## Outcomes (FIREWALL)
- DISTILLED (train+held, locked) or PERSISTS (+memorization shape descr).
- DISTILLED retires the 3x tax and licenses solo-structure follow-ups; PERSISTS-with-memorization confirms the F6 objection empirically and closes the teacher path (filed grave). Neither moves any prior verdict.

## Provenance
New files: distill driver diff + pool spec + T18 + gates + ledger + analysis + closeout under src/evidence/u71/. No member/teacher edits.

Next (licensed ONLY under precountersign of exact v1.1): re-close -> confirm -> execute -> closeout. NO compute until re-close+confirm pass.
