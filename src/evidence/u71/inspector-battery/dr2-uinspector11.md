# Inspector v1.1 delta dr2

1. **Verdict: STANDS.** The shift from post-sort to pre-distance displacement (seed-rotate) fundamentally changes the operator from a passive reorder to an active vector transformation. This resolves the "inert" 0/12 flip without smuggling a pass, as the logic now forces a geometric shift before distance calculation.

2. **Pricing:** Per-op expectations are priced honestly. Gating `shuffle-clean` and `baseline-clean` at 12/12 while allowing `cut4` to flip specifically on class-4 prevents the "all-or-nothing" failure of v1.0 while maintaining a strict, verifiable boundary for the "clean" control.

3. **Hardest Falsifier:** A seed-rotate that happens to map the query vector to a position that preserves the original distance ranking relative to the baseline, resulting in 0 graves flipped despite the displacement. If this occurs, the "flip $\ge 1$ grave" gate correctly triggers a HALT.
