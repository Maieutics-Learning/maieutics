# DISTILL re-close re2 (verbatim, 2026-11-28)

1. **Verdict**: NEEDS-PATCH. Distribution shift between "pool-seen" and "unfamiliar" is insufficiently bounded; lack of a control student (rejected/queued) invalidates the distillation gain versus simple overparameterization.

2. **Hardest Hole**: The "unfamiliar" set is defined by a dwell-time/index offset (U(s)=2000+s), but without the SVCCA/Jacobian trace, there is no proof that the student is learning the teacher's logic rather than memorizing the soft-label distribution of the disjoint pool. The "distilled" claim rests on agreement, not generalization.
