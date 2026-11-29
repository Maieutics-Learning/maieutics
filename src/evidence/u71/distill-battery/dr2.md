# DISTILL delta dr2 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Oracle labels on the same pool as training creates a leakage loop that invalidates the "distilled" verdict; you are measuring memorization, not distillation.

2. **Hardest hole**: The "HARD oracle labels" on the same seed pool (100..119) used for training. If the student is evaluated on a pool it has already seen oracle labels for - even if "teacher contact" was grep-blocked - the gradient is contaminated. You've built a lookup table, not a student.
