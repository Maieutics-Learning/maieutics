# DISTILL re-close re4 (verbatim, 2026-11-28)

1. **Verdict:** NEEDS-PATCH. The "student-vs-teacher agreement" on unfamiliar sets is filed descriptively/ungated, rendering the OOD metric a post-hoc narrative rather than a pre-registered quantitative bound.

2. **Remaining Hole:** Lack of a formal convergence criterion or distance metric for the "student-vs-member equality" (T18c). Claiming equality based on parameter count (1/3 brain-count) is a structural observation, not a functional proof of mimicry. Without a specified $\epsilon$-threshold for weight/gradient alignment, "equality" is undefined.
