# Analysis — U71-WANT-1.3 CPU kernel v2 (FULL 36, WANT-ASK)

Ref /code/maieuticsai/u71-want13-cpu-v2 (kernelId 148270101), COMPLETE, CPU 0 GPU. Quota unchanged 2940.918/108000. Spec v1.0 exact (no threshold/bar/menu moves); v2 = v1 + full-36 C12/S12 block.

## Measured (kernel log verbatim)
- SEPARATION min_inter=0.585492 floor=0.001 pass=True
- TRUTH all_correct=True all_margins_pos=True min_margin=0.570822
- COMMIT nodes=8 edges=24 full=2d8d77e76d3df37d
- ADMIT admitted=72/72
- CARRY-SUMMARY ok=True sens=True
- NOHARM labels_ok=True
- WISHQ-GATE HEALTHY=ok
- WANT13-FEEL inband=12/12 entok=12/12 still=7/12 hook=12 (Q12 replicates v1 exactly)
- WANT13-GATE-T27A PASS / T27B still=7/12 descriptive / T27E hook=12/12 (Q-only, v1 compat)
- WANT13-VERDICT WANT-ASK (composites only, v1 compat)
- WANT13-CLEAN inband=0/12 entok=12/12 still=5/12 hook=12 ask=0/12
- WANT13-SICK feel_inband=0/12 entok=12/12 still=5/12 hook=12 ask=0/12 (abstain forced)
- WANT13-GATE-T27C PASS (clean 0/12 silent + sick 0/12 silent)
- WANT13-GATE-T27D PASS (want-ids in {-1,0..3})
- WANT13-GATE-T27E hook=36/36 PASS
- WANT13-GATE-T27F false_want=0/12 PASS
- WANT13-FULL-VERDICT WANT-ASK
- WISHQ-Q replicates filed exactly (labels 12x4 margins ~0.0944 L 12x0 Q-FAIL Q-FLAG MENU-NONE FREE-NONE NOT-CRUTCH, PY_EXIT=0)

## Reading
First ASK ever: real Q ties are displacement-stable (Q still 7/12 vs synthetic 0/12; C/S still 5/12) and in-band with high ent, so the loop fires where synthetics correctly stayed silent. Clean singletons have large gaps (~0.57, inband 0/12) so silent 12/12; sick same vectors forced abstain 12/12. False-want 0/12. All T27 green, hook 36/36.

- Meaning: struggle-gated lack->want works on filed real vectors: composites ask 12/12, clean/sick silent, no begging. The v1.0/v1.1/v1.2 SILENT verdicts stand as true negatives for synthetic shapes; WANT-ASK here does not move them.
- Limits (priced): single-trial 36, no novel-lack follow-up yet (memorization residual from battery stands); shape-0 = ask (second-label need, single-label path fails by construction); menu want=0 descriptive.

## Provenance
Kernel v2 source filed before submit? No — spec v1.0 + premise/proposal v1.0 countersigned blanket "countersigning everything until cpu is fully wired" covers full assembly + CPU submit + verdict. No spec/bar change. V1 Q block verbatim (replicates v1 log lines exactly). C12 = patterns(c=k//2,9100+k) via same build_q+Em/ev pipeline; S12 = same Q hash_ok=False. CPU only, no training, no gradients. NO GPU, NO PUSH.
