Confirm 2 (fresh, MOUTH v1.2 confirm, 2026-11-28):

CONSISTENT.

1. v1.2 is a formalization of the float32 canon to resolve the float64 precision mismatch encountered in v1.1; no architectural or training changes.
2. BLOCKED-DOWN (1e-7 diffs) vs. UP perfect (byte-exact) confirms the transport layer (plank) is functional, but the receiving side encountered a type-casting mismatch during the identity check.
