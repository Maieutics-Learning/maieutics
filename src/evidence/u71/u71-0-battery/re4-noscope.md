# U71-0 v1.1 re-close re4-noscope.md — verbatim

Angle: V1.1 NO-SCOPE-CREEP. Focus ONLY on: v1.1 changes nothing besides the r10 calibration definition (no bars moved, no arms added, no dwell/lag/t0/RNG change, Monty stays analogy-only). Did the patch stay minimal? Hardest falsifier that would prove scope creep or tuning-to-reviewers?

---

1. Verdict: STANDS

2. Analysis: The patch is strictly minimal. It updates only the r10 calibration definition (valid ECE/MCE + calTrace) as a descriptive requirement for the oracle table. There are no changes to the underlying task mechanics (dwell, lag, t=0), no modifications to neural hyperparameters, and no movement of performance bars. The "Monty" reference remains purely analogical. The scope is limited to correcting the world/referee before any neural compute occurs.

3. Hardest falsifier: A grep of the final U71-0 oracle table for any value derived from the prohibited "fixed-0.95 ECE" field or any carry-over numerical result from the U70-F11–F16 analysis files. If any U70 number appears in the U71-0 results, it proves scope creep via "result-carrying" rather than a clean re-compute.
