# Premise — U71-SELF-2 act wave (v1.0, NOT licensed)

Status: v1.0 DRAFTED (first act step on battery-closed SELF-1 v1.2 SELF-CARRY), NOT licensed. No compute, no driver edit, no submit.
Next: battery → re-close → confirm → countersign exact version → execute.
Depends on: MOUTH-TRUTH (kernel 148184142; 72/72 green loc==lie-row; sep 0.5855; commit 2d8d77e7); SELF-1 v1.2 SELF-CARRY (kernel 148193416; carry 84/84 + sens 84/84 + noharm 12/12; sentinel (-1,-1); clean 12x L=2, lied 72x L=0).

## Project (2-3 lines)
SELF-CARRY proved the same brain can carry its own health without changing decisions. SELF-2 asks the smallest useful act: can it abstain when sick — flag L=0 queries as DO-NOT-TRUST and label only L>=1 — without losing any clean accuracy? Carry → gate, no re-look, no learning, no language. Still CPU-only.

## Terms (this draft only)
- Health (vS1.0, unchanged from SELF-1 v1.2): per-query [margin_norm, hash_ok, sep_ok] quantized L in {0,1,2}, computed from frozen MOUTH-TRUTH weights (read-only). Filed fact: clean 12x L=2, lied 72x L=0.
- Act: fixed abstention rule filed BEFORE code — L==0 → ABSTAIN (no label, sick flag True), L>=1 → label via frozen W6 path. No threshold tuning, no second look, no rollback in v1.0 (parked).
- Sick: filed single-weight lie from MOUTH-TRUTH admitted set (moves ≥1 held label).
- No-harm retained: clean held labels when not abstaining must equal MOUTH-TRUTH baseline.

## Scope agreement
- Monty side = repo at filed SHA a82d8a08, CPU-only, same 6 synthetic patterns + seeds as MOUTH-T spec v1.1 (no Habitat/YCB/GPU).
- Health rule + abstention rule filed BEFORE code (bins, L==0 gate, flag schema exact). Out-of-range health HALTs.
- Same-brain only: no child brain, no gradients, no weight edits in v1.0. (Re-look on sick + rollback QUEUED as SELF-3, not folded here. Twin rival untouched.)
- Locked verdicts SELF-ACT (sick-abstain + clean-intact + zero false-abstain, all pass) / BLOCKED-{ACT,COVERAGE,HARM} with named blocker. Bars: 72/72 + 12/12 + 0/12 (see proposal).
- Firewall: act numbers never enter bench ledgers; frozen bars don't transfer; MOUTH-TRUTH / SELF-CARRY verdicts immutable; this verdict moves nothing except licensing SELF-3 re-look/rollback (parked, needs own prereg).

## Verified claims (numbers sacred)
- MOUTH-TRUTH: sep 0.5855>0.001 PASS; truth 12/12 margins>0 (min 0.5708); admit 72/72; trials 72/72 green loc==lie-row (kernel 148184142, 0 GPU).
- MOUTH-OPEN: UP 8/24 SHA-identical; DOWN live True; SELF 7/7 (kernel 148176300, 0 GPU).
- SELF-1 v1.2 SELF-CARRY (kernel 148193416, 0 GPU): base byte-exact (sep 0.585492, commit 2d8d77e7); carry 84/84; sens 84/84 sentinel vs computed; noharm 12/12 == [0,0,1,1,2,2,3,3,4,4,5,5].
- FULL v1.1: stub displacement gaps ≈0 — health/act must rest on prototype separation + hash, not displacement; filed as rival.

## Done / Next
Done: SELF-1 v1.1 BLOCKED-SENS (spec bug filed) → v1.2 sentinel repair → battery CLOSED STANDS v1.2 → EXECUTED SELF-CARRY. Next: SELF-2 v1.0 battery → re-close → confirm → countersign → act spec + abstention trial → verdict → closeout. NO compute until countersign; CPU-only.

## The ask
Hammer this premise + attached SELF-2 proposal v1.0. Verdict (STANDS / NEEDS-PATCH) + single hardest falsifier that would make a SELF-ACT verdict uninterpretable (does L==0 abstain prove self-monitoring or just re-state the quantization? gate trivial? clean-intact hides abstention-harm?).
<=150 words, numbered. No ELI5.
