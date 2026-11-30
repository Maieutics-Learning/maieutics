# Inspector v1.0 re-close re1

1. **STANDS**. The premise and proposal are logically airtight for a v1.0 infra-build. The firewall between "infrastructure feasibility" and "science verdict" prevents scope creep, and the reliance on filed stubs ensures no compute leakage.

2. **The Hardest Falsifier**: The risk is "renderer-simulation," where the trace is generated *after* the result is known, rather than *during* the loop. The hardest falsifier is **T26d (Intervention-Causality)**: if `do(zero-evidence)` fails to flip a label that the trace *claims* was decided by that specific evidence, the trace is theatre. T26a (grep) proves the code path exists, but only T26d proves the loop is actually steering the outcome via the trace mechanism. If T26d passes, the "theatre" hypothesis is falsified.
