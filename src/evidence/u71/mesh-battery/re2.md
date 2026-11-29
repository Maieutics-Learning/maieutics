# MESH re-close re2 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: T19c SHA-256 canonicalization is a fragile proxy for state-consistency; it validates the *representation* of the object, not the *semantic* validity of the bidirectional interface.

2. **The Hole**: The "non-degeneracy floors" in M1 spec are arbitrary heuristics. Without a formal proof of convergence between the our-net serialization and the Monty interface, the "feasibility only" claim is a black box; you've gated against triviality (smoke artifacts) but not against systemic divergence during bidirectional transport.
