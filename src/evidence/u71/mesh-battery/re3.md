# MESH re-close re3 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: T19c's reliance on canonical serialization for SHA-256 is a fragile proxy for state-consistency; it validates the *string*, not the *semantic* object, inviting collision or encoding drift across different library versions.

2. **The Hole**: The "non-degeneracy floors" are arbitrary thresholds. Without a formal definition of the "structured-only smoke artifacts," the system cannot distinguish between a legitimate high-entropy signal and a high-entropy noise artifact that happens to exceed the floor.
