# Fresh-eyes single pre-review on T4r v1.1→v1.2 amendment — CLOSED 2026-12-08

## Ask (single check, artifact-only, stateless)
Ruthless-ML-reviewer prompt verbatim per skill + amendment artifact (project, pilot
numbers, adopted 0.05 floor, unchanged controls, filed deviations). Cap 250 words +
VERDICT line.

## Raw reply (verbatim)
**Reviewer Critique:**

1.  **Sample Size Illusion:** Claims $n=2400/\text{arm}$ for 95% CI, but Pilot data only shows 24 trains. If $n=24$ is the reality, the "nontriviality floor" of 0.05 is noise.
2.  **Ceiling Collapse:** Ceiling is now $+0.06$. The gap between B-mean (0.4167) and Best-Overall (0.4767) is negligible. The author admits $\Delta 0.25$ is unachievable, yet keeps it as a "price," rendering the original project goal irrelevant.
3.  **Random/Base-Rate Paradox:** Random (0.4104) $\approx$ B-mean (0.4167). The "random~=base MISS" (0.41 vs 0.09) is a trivial observation, not a gate. It proves the bed is harder than T4v1, but doesn't prove the Planner is doing anything other than stumbling into the modal config.
4.  **Trap Confound:** B-mean is "dragged" by two trap runs. If the Planner's only "value-add" is avoiding known traps (hard-coded/memorized) rather than active retrieval/planning, the "Planner" label is a misnomer. It's a filtered random search.
5.  **Missing Control:** No evidence of a "shuffled-proposal" control to decouple the *planner's logic* from the *proposal's content*.

**Cheapest Next Experiment:**
Run 100 iterations of "Modal-Hold + Random Noise" vs. "Planner" to see if the $+0.05$ floor survives a non-modal distribution.

**VERDICT: LICENSE-AS-PATCHED (Require $n \ge 100$ per arm to validate $0.05$ floor; otherwise, the signal is stochastic noise).**

## Adjudication (owner: agent, per skill — ACCEPT/REJECT/PARTIAL per point)
1. Sample-size illusion — REJECT (reviewer misread). n=2400/arm is the planned
   contest analysis unit (300 hard finals x 8 runs pooled — same convention as T4v1
   n=1800, T3v2 n=3600), NOT the pilot (24 trains decide the amendment, never the
   verdict). At n=2400, diff-SE ≈ 0.014, so the 0.05 floor ≈ 3.5 SE — not noise.
   Amendment states "Newcombe, n=2400/arm" explicitly; no patch owed.
2. Ceiling collapse / 0.25-as-price — REJECT (design choice, filed transparently).
   Keeping 0.25 as the unreached price is the close-out rule working: the
   planner-scale claim is filed as missed, not redefined away. The v1.2 bar tests
   the smaller retrieval/floor-avoidance signal (same move as T3v2 v1.2, closed).
3. Random≈B stumble-confound — PARTIAL (concern valid, already controlled, no patch).
   Mimic (replays C output distribution), random 36-draws, Cperm (shuffled history),
   lenctl (fixed-length control), and the variation proof (H≥1.0 + ≥2 configs +
   probe-beats-modal) exist precisely to separate stumbling into modal from
   planning. Reviewer's cheapest experiment ≈ what mimic+random arms already do.
4. Trap confound (filtered random search) — ACCEPT as already-priced (no patch).
   If C wins by mere trap-avoidance with H≈0, the static-loop rule caps the verdict
   at RETRIEVAL even if C−B clears 0.05. The label is protected by the rule.
5. Missing shuffled control — REJECT (reviewer misread; artifact brevity, not a hole).
   Cperm (permuted-history, demotion ≤0.03) and lenctl (fixed-length-token control)
   are in v1.1 unchanged-by-v1.2; "demotions, controls" line carries them.
- Demanded patch (n≥100/arm) — REJECTED with reason: rests on point 1's misread;
   100 runs x 600 steps x 8 arms ≈ 2+ hrs local for a 0.05-floor question the pooled
   n=2400 Newcombe (program convention, symmetric across contrasts + floor backstop)
   already answers. Disproportionate; not adopted.

## Ruling
LICENSE-AS-IS (sole patch rejected-with-reason; concerns already controlled in-design).
v1.2 LICENSED. Fire covered by countersigned logpush-continue order + pool-open
(local executor, zero Kaggle spend). Score: 0 adoptions / 1 reviewer, 2 reviewer
misreads logged (analysis-n, Cperm/lenctl), 2 concerns confirmed-priced.
