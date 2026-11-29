# DISTILL re-close re3 (verbatim, 2026-11-28)

1. Verdict: NEEDS-PATCH.
The "unfamiliar" set is insufficiently isolated. Defining it as $U(s)=2000+s$ on the FULL v1.1 rows implies a sliding window or offset within the same distribution; without a formal distribution shift or hard-split verification, this is just a delayed-seen set, not true OOD.

2. Remaining Hole: 
Lack of a control student. Without a baseline student trained from scratch on the same pool (sans distillation), the "agreement" metrics are meaningless; you cannot decouple the distillation effect from simple over-fitting to the shared seed pool.
