# Fresh-eyes A2 v1.0 — single IMPL (2026-12-04, backend live) → NEEDS-PATCH, adopted → v1.1

## Raw reply (verbatim)
**VERDICT: NEEDS-PATCH**

**CRITIQUE:**
The design claims to be a "no-novelty" firewall, yet the "UNVERIFIABLE" status of the 273-atom/40-idea checks in the A1 intake means the baseline for the Phase B comparison is missing. You cannot enforce a "no-novelty" or "no-training" constraint if the starting state is an unknown.

The three claim checks (atom inventory, 40-idea eval, code paths) are reviewable via SHA-256 pinned assets and static analysis of the sampler, but the current "UNVERIFIABLE" flag in the intake means the driver will trigger a false positive or a silent fail.

**HARDEST IMPLEMENTATION TRAP:**
**The "Unverifiable" Leak.** If the 273-atom/40-idea checks are marked UNVERIFIABLE at intake, the "MATCH/MISMATCH" logic in Phase B is mathematically void. You cannot programmatically distinguish between "no novelty" and "failed to detect novelty" when the baseline is null.

## Adjudication (owner)
- Unverifiable-leak: ADOPT — HF-tarballs-first baseline resolution; still-absent stays UNVERIFIABLE with numbers OMITTED (never zero-filled); driver asserts (import blocklist, released-models-only scoring, omit-on-unverifiable), fails closed to BLOCKED.
- Patch: v1.1 firewall section. Score: 1 adoption.
