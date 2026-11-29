Reviewer 7 (fresh, contextless, MOUTH v1.0 barrage, 2026-11-28):

1. **Verdict: STANDS.** The proposal is technically sound, restricted to interface feasibility, and avoids the common pitfall of claiming emergent linguistic capability from a random linear map. The constraints on CPU-only execution and SHA-locked repos prevent scope creep.

2. **Hardest Falsifier:** The "Self-Seeing" round-trip (M4). To prevent a verdict of "Monty saw its mouth" from being a mere byte-echo of a hardcoded string, the query must be **dynamic**. 

**The Test:** Perturb a single weight in the filed JSON matrix *after* the graph is constructed but *before* the query. If Monty returns the original filed value instead of the perturbed runtime value, it is reading a static ledger (bytes), not its own active operational state (the mouth). If it cannot detect a runtime mutation in its own weights, MOUTH-OPEN is an illusion.
