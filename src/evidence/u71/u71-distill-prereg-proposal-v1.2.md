# U71-DISTILL prereg PROPOSAL v1.2 (PATCHED per re-close; licensed ONLY under owner precountersign 2026-11-28)

Track: single student from filed F10 vote + hard-label control. Base: F14-exact; teacher ledger read-only; oracle labels for control only.

## Change vs v1.1 (one arm added, no bar moves)
- **D4 control student (20 seeds, same pool 100..119, HARD oracle labels, no teacher contact — grep HALT):** same arch, same hyperparams (T18e), same eval splits (train/held/unfamiliar). Tests pool-teachability, not distillation.
- **Verdict rule (locked, 3-way):** DISTILLED = student meets all bars (train AND held) AND control fails >=1 bar. POOL-TEACHES = both meet all bars (demotion with teeth: teacher redundant, pool teaches). PERSISTS = student fails >=1 bar. Agreement numbers (pool-seen vs unfamiliar) still filed descriptively for shape.
- **T18f control-purity (HALT):** no teacher tensor reachable in control training path (grep); control hyperparams == student hyperparams (value check). Fail = HALT.

## Design
Two arms (20 student + 20 control) + teacher-identity + 3 eval splits. Student cost unchanged; control doubles training only (same cheap arch). Firewall: absolute bars only; F10/F14 immutable; no Kaggle numbers.

## Outcomes (FIREWALL)
- DISTILLED / POOL-TEACHES / PERSISTS (+agreement shape descr). POOL-TEACHES retires the teacher path differently than F6 (pool suffices — follow-ups study pools, not teachers). Neither moves any prior verdict.

## Provenance
New files: D4 spec + control ledger + T18f + gates + analysis + closeout under src/evidence/u71/. No member/teacher edits.

Next (licensed ONLY under precountersign of exact v1.2): delta battery -> confirm -> execute -> closeout. NO compute until delta+confirm pass.
