# Gemini secondary-model review 02 — mid-gate 0.25 deliberation (2026-12-10)
Model: gemini-3.6-flash (pool lane, thinking off). Metering TRUE: prompt 659 tok, completion 350 tok, 38875ms wall (~9 tok/s). Key: user vault key. Status: reviewer labor, zero Kaggle spend, no claims above tier earned.
Brief scope (fixed from 01): prereg v1.0 + S5 conflict + Q3 NOT-WORTH-IT + closed ledger (g50 V2-REPRODUCED, g10e/g05i COMPLETE 89/95 VOID per R>=10 with R 11-12->7->6/12, T4-final MIDDLE pooled C-B +0.1169 p=.0494 hairline / C-modal -0.0144 / shuffled+mimic floor-miss / H=0.353 FAIL, W13b 41/41 DONE — explicitly excluded from recommendation, S=%256 wrap artifact wraps==dots, U floods R). Fresh-eyes v2 unanimous REJECT-as-fire-now included.
## Response (verbatim)
```
**1. Honesty Grade:** 9/10

**2. Sharpest Risk of Running g0.25:**
Executing g0.25 on the legacy baseline runs the high probability of yielding an uninterpretable false-monotone signal. Because the S baseline is corrupted by the `%256` wrap artifact and U-installs systematically over-flood R (creating over-sensitivity), running a un-patched 0.25 point risks passing the $R \ge 10/12$ threshold via noise/artifacts rather than true model capacity. This burns compute, triggers false-positive gate-closure, and forces a complex retrospective invalidation once downstream post-reviews inspect the corrupted underlying dynamics.

**3. Mid-gate Worth-it Verdict & Design Hole:**
**Verdict:** **KILL / REJECT-as-fire-now.** The marginal value of curve-completeness at 0.25 is near-zero relative to the risk of artifact propagation.
**Design Hole if Forced:** The non-severable joint gate lacks a **wrap-artifact pre-filter**. If forced to run, you must patch the pipeline to strip out `%256` wrap-corrupted evaluations prior to computing the $R \ge 10/12$ joint score, otherwise wrap-dots will artificially corrupt the void/support boundary.

**4. Experiment to Run INSTEAD:**
**Wrap-filter control experiment.** Run a diagnostic pass on existing baseline trace data to filter out the `%256` wrap artifact (wraps==dots) and re-evaluate historical R-rates before executing any further gate densities or retiring the line.
```
## Verification (mine, post-hoc)
- Q4-stale fixed: no W13b recommendation this round. Brief fix worked.
- Numbers it leans on check out (R 11-12->7->6/12 trajectory, T4-final pooled delta + hairline p, %256 wraps==dots proof all filed).
- Q1 (9/10) + Q2 (false-monotone via over-sensitivity) + Q3 (KILL/REJECT-as-fire-now) stand as genuine external challenges and converge with fresh-eyes v2 (policy + worth-it + wrap-filter).
- Adopted hole: wrap-artifact pre-filter as reads-only control first (zero new compute, runs on filed ledgers). This becomes v1.1 pre-condition P0.
