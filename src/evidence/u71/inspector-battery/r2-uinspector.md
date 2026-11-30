# Inspector v1.0 barrage r2

1. **Verdict:** STANDS. The proposal correctly identifies the "blind tally" failure and implements a rigorous firewall between infrastructure (the inspector) and scientific claims (the graves/verdicts). The T26 gates—specifically T26a (hook log proof) and T26d (intervention causality)—prevent the tool from becoming a "theatre" renderer by requiring the loop's internal state to drive the output.

2. **Hardest Falsifier:** A "ghost-trace" discrepancy where the `do(shuffle)` or `do(zero-evidence)` operation triggers a label flip in the graph view, but the underlying trace log (T26a) shows no change in the evidence vector or displacement applied at the loop level. If the renderer can "flip" a result without a corresponding mutation in the loop's recorded state, the INSPECTOR-OPEN verdict is uninterpretable theatre.
