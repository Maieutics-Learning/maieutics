Reviewer 8 (fresh, contextless, MOUTH v1.0 barrage, 2026-11-28):

1. **Verdict: STANDS.** The proposal is a rigorous feasibility test. It correctly decouples transport (MESH) from representation (MOUTH) and avoids "magic" by using random initialization and CPU-only graph walks. The constraints on SHA identity and the prohibition of hidden layers ensure the "transparency" is structural, not just anecdotal.

2. **Hardest Falsifier:** The **SELF smoke** (M4). To prevent a "just bytes" verdict, the system must demonstrate that the graph nodes Monty retrieves are the *exact same* memory addresses/values used by the elevator to compute logits. If Monty retrieves weight $W_{ij}$ via graph query, that specific value must be the same $W_{ij}$ used in the linear map $\text{logits} = W \cdot \text{vector} + b$. If the graph query returns a mirrored or cached copy rather than the live operational weight, the "self-seeing" claim is a facade.
