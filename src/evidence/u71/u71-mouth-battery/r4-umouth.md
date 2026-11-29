Reviewer 4 (fresh, contextless, MOUTH v1.0 barrage, 2026-11-28):

1. **Verdict: STANDS.** The proposal is technically sound as a feasibility study. It correctly decouples transport (MESH) from semantic utility, avoiding the "intelligence" trap by using random initialization and identity-only verification.

2. **Hardest Falsifier:** The **Self-Read Round-Trip (M4)**. To prevent the verdict from collapsing into simple byte-transfer (i.e., Monty just echoing a buffer), the graph query must be executed via Monty’s *internal* object-retrieval logic, not a direct memory dump. If Monty cannot treat the mouth weights as "objects" with attributes (nodes/edges) and reconstruct the matrix through its own graph-walking API, the `MOUTH-OPEN` verdict is uninterpretable; it proves I/O, not "self-seeing."
