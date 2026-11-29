# DISTILL delta dr4 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**. Oracle labels on the *same* pool as the distilled set creates a massive data leakage risk; you are validating on the training distribution, not a true OOD shift.

2. **The Hole:** The "DISTILLED" verdict is contaminated. If the control arm fails $\ge 1$ bar but the student passes, you haven't proven distillation - you've proven the student overfit the specific seed-pool (100..119) while the control didn't. Without a strictly disjoint held-out set for the "DISTILLED" label, the delta is a tautology.
