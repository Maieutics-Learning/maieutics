# DISTILL re-close re1 (verbatim, 2026-11-28)

1. **Verdict:** NEEDS-PATCH. The student-teacher agreement on "unfamiliar" sets is filed descriptively (ungated), creating a massive leakage vector for the student to overfit the distillation target via the specific seeds 100..119 without a rigid, pre-committed quantitative metric for "agreement."

2. **Hardest Hole:** Lack of a formal control student (rejected/queued) means you cannot decouple the distillation gain from simple parameter-count variance or optimizer-luck. Without a baseline student trained on the same pool *without* the F14-exact mimicry, the "DISTILLED" status is a claim, not a proof.
