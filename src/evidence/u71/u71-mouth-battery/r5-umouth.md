Reviewer 5 (fresh, contextless, MOUTH v1.0 barrage, 2026-11-28):

1. **Verdict: STANDS.** The proposal is technically sound for a feasibility study. It correctly isolates transport (MESH) from representation (Graph) and avoids premature claims of "intelligence" by using random initialization and a restricted vocab (≤32). The gating logic (T20a-d) is sufficiently rigid to prevent leakage or "magic" hidden layers.

2. **Hardest Falsifier:** The **M4 SELF-smoke**. To prove Monty "sees" its mouth rather than just echoing a buffer, the graph query must be performed via a non-trivial path (e.g., querying the weight of edge $E_{i,j}$ through a proxy node) rather than a direct memory dump. If Monty merely returns the JSON blob it was fed, the verdict is "bytes transferred," not "mouth seen." Identity must be verified via the graph-walk mechanism, not a file-system comparison.
