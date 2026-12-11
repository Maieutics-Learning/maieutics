# P1a post-review twin (2026-12-11, blanket go-ahead) — 2x FE CHALLENGE + 1x gemini CHALLENGE → CONFIRM-as-filed with caveats

Results: COMPLETE 102/105, battery 5/5 PASS, eval-half filtered 6/6 >=5 bar → P1A-REOPEN (R without wraps achievable at gate 0.25; joint R+U NOT met, U-install owed).

## FE1 (n=6 + B5) — verbatim
1. CHALLENGE.
2. Hardest flaw: Sample size insufficiency. Claiming "R without wraps" based on an eval-half of $n=6$ (retained trials) is statistically insignificant. With a Fisher $p=0.166$ and a Newcombe CI including 0, B5 fails to establish a significant deviation from neutrality. The "6/6 filtered" result is a trivial artifact of a minuscule sample size, not a robust proof of R.
3. Verdict stands as CHALLENGE.

## FE2 (joint scope) — verbatim
1. **CHALLENGE**.
2. **Hardest Flaw**: The note admits a failure in the "S" (U-install) component of the joint requirement ("U-install fails"), yet the "Verdict" section concludes "P1A-REOPEN" based solely on "eval_retained_trials" (the "R" component). The note correctly identifies that the Joint gate (R+U) is NOT met, but the "Verdict" line is scoped only to the computational demonstration of R. This creates a logical disconnect: the "Joint question" is reopened, but the evidence provided only supports a partial (R) success.
3. **Verdict Status**: **STAYS CHALLENGED**. The "REOPEN" status is premature if the Joint requirement is the primary success metric. The note correctly identifies that U-install is still owed, meaning the "Joint" claim is currently unsupported. The scope is restricted to a computational demo of R, which does not satisfy the Joint gate.

## Gemini (selection bias) — verbatim
1. **Verdict:** CHALLENGE.
2. **Hardest Flaw:** Survivorship selection bias. Retaining 6/6 evaluation trials with non-zero retained dots ($n=6$) proves only that some dots survived filtering, not that the filtered subset is unbiased. If wrap-stripping preferentially preserves easy, high-margin, or non-boundary data points, the observed baseline success rate ($R$) on filtered data is inflated. Reporting retained fraction and wrap-ladenness quantifies data loss, but it does *not* prove distributional invariance or guard against sample selection bias without explicit performance testing on the discarded/wrap-laden dots or an explicit bounds analysis.
3. **Verdict Stands:** YES. The claim that "wrap-riding does NOT explain $R$" is unproven.

## Adjudication (mine) — CONFIRM-as-filed with owned caveats
- FE1 B5 point REJECTED-with-reason: B5 is a NEUTRALITY gate (strip fractions agree → PASS). p=0.166 + Newcombe includes 0 IS the pass condition (no strip×split interaction), not a failure. n=6 thin ACCEPTED as caveat: prereg priced retained n<6 → INCONCLUSIVE, n=6 at floor with 5/6 bar; 6/6 meets pre-registered bar thinly. Filed as thin-n pilot, no learner claim.
- FE2 scope point REJECTED-with-reason (wording clarified): REOPEN means joint QUESTION reopens (U-install at wrap-free point owed next, fresh prereg), NOT joint met. Note already states joint NOT met. No overclaim as filed.
- Gemini selection bias ACCEPTED as residual caveat (not VOID): retained subset may be easier; P1 calibration-split + retained-fraction reporting mitigates tuning but does not prove invariance. Next U-install prereg must carry bounds/discarded-dots check.
- Score: 3/3 on-brief, all CHALLENGE ruled to caveats. Verdict: CONFIRM-as-filed. P1a CLOSED REOPEN (R without wraps at gate 0.25, thin-n pilot). U-install owed next (fresh prereg + battery + fire order, NOT licensed here). Nursery stays parked.

## Countersign-post (blanket go-ahead covers execution; this closes it)
- Pre: P v1.1 LICENSED + battery IMPLEMENTABLE v1.1 + 6/6 reviews on-brief + owner order/waiver/release (g25a precedent carried as release pattern).
- Post: CONFIRM-as-filed (3x CHALLENGE ruled to caveats). Numbers sacred (see note). No bar moves. P1a CLOSED.
