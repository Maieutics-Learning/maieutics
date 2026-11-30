# dc1 mouth-detailed v1.1 confirm

1. **Verdict: STANDS.** The proposal correctly identifies the causal bottleneck of v1.0 (hard-coded `False` flag) and proposes a minimally invasive source patch. The "Steering OUT" constraint and T32d honesty-HALT gates provide sufficient guardrails against weight-drift or synthetic data injection.

2. **Hardest Falsifier:** A `T32b` success where the output CSV/JSON contains the requested columns (`evidences`, `possible_locations`, etc.) but all values are `null`, `0`, or empty strings despite the flag flip. If the "detailed" logic is a stub that only exists in the logger call but not in the actual `_add_detailed_stats` implementation, an "EXPOSED" verdict would be computationally valid but analytically void.

**Reviewer 1/2 Consistency Check:** Verdict **CONSISTENT**. No patches needed.
