# DISTILL delta dr3 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: "HARD oracle labels on the SAME pool" introduces catastrophic data leakage if the student is evaluated on the same seeds used for distillation, rendering "DISTILLED" verdicts statistically meaningless.

2. **The Hole**: The "POOL-TEACHES" demotion logic fails to account for the variance in seed-based performance. If the teacher is redundant on seeds 100..119 but superior on the general distribution, your "demotion with teeth" is a false positive driven by narrow-pool overfitting.
