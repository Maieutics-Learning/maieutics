# Want v1.2 delta dr2

1. **Verdict:** STANDS. The swap is an honest stability control. Unlike rotation, which destroys topological ties by shifting the entire coordinate frame, an adjacent-swap preserves the local neighborhood. This differentiates "stable ties" (structural) from "noise ties" (accidental), transforming T27b from a blunt instrument into a precision filter.

2. **Change Count:** One. The pooled calibration (sd 0.2) is a carried constant from v1.1. The only active variable is the shuffle operator.

3. **Hardest Falsifier:** A "lucky" noise tie that survives the swap. If the seed-based swap happens to hit a non-critical index, a noise tie might persist, causing a false-positive ASK fire. However, given the $\ge 9/12$ bar, a few lucky noise hits won't trigger a license; only a systemic structural stability will pass.
