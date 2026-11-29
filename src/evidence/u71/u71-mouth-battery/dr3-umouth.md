Delta 3 (fresh, contextless, MOUTH v1.1->v1.2 canon gloss, 2026-11-28):

1. **Verdict: STANDS.** 
The v1.2 canon gloss correctly rectifies the float32/float64 precision mismatch identified in Kernel v1 by enforcing the MESH v1.3 casting precedent. The protocol remains a strict feasibility check (identity/transport) without leaking into performance or truth claims.

2. **Hardest Falsifier:**
The **M4 (SELF) smoke** is the critical failure point. To prevent a "bytes-only" victory, the perturbation test must be blind: if Monty retrieves a weight $W_{ij}$ after a runtime mutation, but the retrieval logic relies on a cached copy or a static JSON lookup rather than a live graph traversal of the mutated memory address, the "self-seeing" claim is falsified. If the system cannot distinguish between a live-memory mutation and a static file-read during the $W_{ij} \to \text{logit}$ round-trip, the "mouth" is merely a mirrored file, not a transparent internal graph.
