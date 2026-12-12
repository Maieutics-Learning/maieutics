# Post-review CHALLENGE on T4-final close-out (single, 2026-12-08)

## Raw reply (verbatim)

DISSENT.

The "MIDDLE" verdict is a cowardly hedge. Under Prereg v1.1, the experiment is DEAD.

The pooled Newcombe interval for C-B [+0.1058, +0.1281] is irrelevant because the run-level Welch t (p=0.0494) is a statistical ghost—barely scraping significance and failing to corroborate the pooled strength. More critically, the Variation H=0.353 FAIL is a fatal system error; static loop runs (2-15) imply the data is not a distribution but a mirrored artifact.

You cannot claim "MIDDLE" when the variance is synthetic. The failure of the variation check collapses the validity of the C-B lead. Since the run-level analysis for C-B is a coin-flip and the data is internally redundant, the artifact lacks the entropy required for a "MIDDLE" filing. It is DEAD.

## Adjudication: DISSENT REJECTED with reason → CONFIRM (with fragility caveat)

1. **DEAD-demand rejected (wrong rule).** Filed v1.1 DEAD = C-vs-B inside ±0.03
   with BOTH CIs excluding +0.05 (equivalence). Measured: point +0.1169, pooled
   CI [+0.1058,+0.1281] entirely above +0.05. Equivalence unambiguously unmet —
   the reviewer substitutes their own DEAD (variation-fail ⇒ dead) for the
   filed one. Rule changes post-close are not reviews.
2. **Variation-fail already priced.** Prereg maps H<1.0 to the RETRIEVAL cap,
   and the filed verdict applies exactly that. The fail speaks to mechanism
   (retrieval, not planning), not to whether the held-out gap was measured.
3. **"Mirrored artifact" factually wrong.** The 16 runs use distinct trains and
   distinct train seeds (armBase+idx·1000+i, +9000 offset); only the CONFIG
   repeats. Observed run spread (C 0.8067–1.0, mimic 0.74–1.0) is genuine seed
   variance, not mirroring. Config-entropy and data-validity are different
   things; the reviewer conflates them.
4. **Adopted (caveat): the run-level B-leg is hairline (p=0.0494).** Fair —
   filed here and in the note: the B-win is pooled-strong but run-level-fragile.
   It still clears the filed bar (both sig, point ≥ floor), so the leg holds;
   readers should weight it accordingly.

Verdict stands: MIDDLE (beats-some), RETRIEVAL-capped. No retry per prereg.
