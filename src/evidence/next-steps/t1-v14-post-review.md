# T1v14 post-review twin (2026-12-11, blanket license) — 2x fresh-eyes CONFIRM + 1x gemini REJECT-ruled-too-strong

Results: SYN-POS C95/168 vs B0b68/168 d0.161 CI[0.054,0.263] p0.005 SIGNAL; SYN-NULL C92/168 vs B0b92/168 d0.0 p1.0 ABSENT; FILED-EXCL C88/156=0.564 vs B0b114/156=0.731 d-0.167 p3e-8, SHUF111/156=0.712>C, 12/168 empty. Method holds. Ladder: FILED VOID.

## FE1 (post, method + VOID vs ABSENT) — verbatim
1 CONFIRM
2 The "shuffled-gain" (SHUF 0.712 vs FILED 0.564) creates a statistical noise floor that threatens the validity of the "below base" signal, potentially masking a type-I error.
3 Verdict stands.

## FE2 (post, shuffled-gain + effective-n + next) — verbatim
1 CONFIRM.
2 The "shuffled-gain" paradox: the FILED-EXCL group shows a statistically significant *decrease* relative to base (p3e-8), yet the SHUF result (0.712) suggests a positive shift (0.16) when compared to the excluded set. This creates a tension between the raw exclusion and the randomized distribution, potentially inflating the perceived "gain" if the 12 empty neighborhoods are not spatially accounted for in the effective-n.
3 Verdict stands. The SIGNAL in T1v14 (p0.005) exceeds the prereg v1.1 threshold (d>=0.125, p<0.05) and the NULL arm confirms the effect is not systemic. Next step: verify spatial independence of the 12 empty neighborhoods to ensure the shuffled-gain isn't an artifact of neighborhood clustering.

## Gemini (pool gemini-3.6-flash, 11617ms, 281+237 tok) — structured
1. **REJECT**.

2. **Hardest flaw:** The study exhibits a severe baseline execution breakdown. The baseline ($B_0$) performance drops dramatically from $b=92/168$ in the null condition to $b=68/168$ in the signal condition. Because the test arm remains invariant ($C=95/168$ vs $C=92/168$), the declared "SIGNAL" ($d=0.161$) is entirely an artifact of baseline collapse rather than actual synthetic gain. Additionally, 12/168 (7.1%) empty neighborhoods violate structural methodology assumptions.

3. **Yes, correct.** "FILED" is correctly classified as VOID because shuffling restores performance ($\text{SHUF} = 0.712 > C = 0.564$), proving the drop was caused by destructive ordering rather than genuine information content. "SYN-NULL" is correctly classified as ABSENT because $d=0.0$ shows no effect, whereas a VOID classification requires evidence of structural invalidity or unexpected directional artifacts.

## Adjudication (mine)
- FE1 CONFIRM + FE2 CONFIRM ACCEPTED (2/3). Empty-neighborhood spatial check queued as diagnostic reads-only (12 queries have zero priors after twin filter; effective-n concern already filed v13 ~28; no verdict change).
- Gemini REJECT REJECTED-with-reason, ruled too-strong → CONFIRM-as-filed:
  - Cross-track B0b comparison (68/168 POS vs 92/168 NULL) is NOT the bar. Bar is track-internal paired C vs B0b (McNemar on discordant within same store/draws). Under eid heterogeneity (p U0.2-0.8), marginal-majority SHOULD degrade (overall ~0.5, tie→1 → ~0.4) while same-eid holds (~0.56) — that IS the eid-signal mechanism, not a collapse artifact. Absolute C stability (95 vs 92) is expected: same-eid vote is ~0.55 in both (sampling), marginal is what moves. Design working as specified.
  - 12/168 empties are FILED-track only (synthetic tracks 168/168, no empties), predicted by v13 (exclusion empties neighborhoods on bit-identical bed) and filed as the finding, not a violation. No re-run.
  - Gemini's FILED-VOID + NULL-ABSENT agreements stand (genuine external check on the memory verdict).
- Score: 3/3 on-brief (2 CONFIRM, 1 REJECT-ruled). Verdict: CONFIRM-as-filed. T1v14 CLOSED VOID (filed bed) with validated method. Countersign below.
- Next licensed under blanket: draft relational-v2 delta (fresh H draws) + T2 planted-flaw; nursery stays parked; p1a poll → close still owed (separate lane).

## Countersign-post (blanket pre-countersign covers execution; this closes it)
- Pre-review: LICENSE-AS-PATCHED → v1.1 pins, CONFIRM-as-patched. Post-review: CONFIRM-as-filed (2 CONFIRM + 1 REJECT-ruled). Numbers sacred (see note). No bar moves. T1v14 CLOSED.
