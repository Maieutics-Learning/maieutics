# DISTILL delta dr1 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Seed overlap (100..119) between oracle labels and control arm creates a data leakage risk; if the "same pool" refers to the training set, the D4 control is tainted.

2. **Hardest hole**: The "POOL-TEACHES" demotion logic. If the control arm (F14-exact arch) passes the bars on the same pool, you've effectively proven the teacher's distillation is providing zero marginal utility over base architecture priors. This renders the "DISTILLED" verdict a fluke of seed variance rather than a property of the distillation process.
