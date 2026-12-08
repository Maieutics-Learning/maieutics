# Fresh-eyes pre-review on T4-final v1.0 — CLOSED 2026-12-08 (LICENSE-AS-PATCHED)

## Ask (single check, artifact-only, stateless)
Ruthless-ML-reviewer prompt verbatim per skill + v1.0 design artifact. Cap 250 words + VERDICT line.

## Raw reply (verbatim)
Design is a mess of jargon masking a precarious delta.

**Confounds:**
1. **Seed Noise:** You admit seed noise dominates (0.21 spread), yet your "Proven" threshold is $\geq 0.05$. Your signal-to-noise ratio is abysmal.
2. **Bed Compression:** "Hard beds compress ceiling" implies a ceiling effect. If the headroom-rich bed is the only way to see a delta, your "C planner" isn't a superior algorithm; it's just an algorithm that survives high-variance environments better than MODAL.

**Numerical Failures:**
- $n=4800/\text{arm}$ is insufficient if the variance is $\sim 0.2$. You aren't powering for a $0.05$ effect; you're fishing for a fluke.
- T3v2 "stale tie" suggests the baseline is unstable.

**Missing Controls:**
- No baseline for the "headroom-rich bed" itself. Is the improvement due to the Planner (C) or the Bed?
- No ablation of the "metered 40-call/80K caps."

**Cheapest Next Experiment:**
Ablate the bed: Run C-planner vs MODAL on the "hard bed." If the delta vanishes, the planner is a feature of the environment, not the logic.

VERDICT: LICENSE-AS-PATCHED (Patch: Power analysis to justify $N$ against 0.21 noise floor; cross-bed validation).

## Adjudication (owner — ACCEPT/REJECT/PARTIAL per point)
1. SNR / n=4800 insufficient — PARTIAL (adopted as dual-analysis patch). The 0.21
   was the max same-config spread (outlier collapses), not the SE — but pooled
   finals within a run ARE correlated, so effective n < 4800. Patch: run-level
   Welch t (16 independent run-means) co-primary with pooled Newcombe; both must
   agree for PROVEN; equivalence widened ±0.02 → ±0.03 (run-level diff-SE ≈ 0.018).
2. Bed-dependence = environment feature — ACCEPT as already-priced (this IS the
   filed boundary interpretation: planning works iff headroom exists). No patch.
3. Stale-tie baseline unstable — REJECT (the tie is the finding that motivates the
   MODAL arm; stability is what the final measures, not assumes).
4. Hard-bed C-vs-MODAL ablation — REJECT as new work (already-run evidence cited:
   T4r C 0.4342 vs spread 0.4167 + T3v2 modal-tie are the hard-bed comparisons).
5. Metered-cap ablation — REJECT (category error; caps are cost controls, not a
   treatment).

## Ruling
LICENSE-AS-PATCHED (power patch adopted). Score: 1 adoption (+1 already-priced
confirm) / 1 reviewer, 2 misreads + 1 category error logged.
