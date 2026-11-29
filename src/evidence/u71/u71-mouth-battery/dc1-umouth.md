Confirm 1 (fresh, MOUTH v1.2 confirm, 2026-11-28):

CONSISTENT.

1. v1.2 is a canon gloss (float32/C-order) to resolve the precision mismatch; no architectural or training changes introduced.
2. BLOCKED-DOWN (diffs ~1e-7) is the classic signature of float32/float64 casting errors during comparison; UP perfect (8/24) confirms the transport layer is intact, isolating the failure to the comparison logic.

Verdict: STANDS.

Hardest Falsifier: **The Perturbation-Dynamic Check (M4-ii).** If Monty retrieves the "correct" weight after a mutation without a fresh graph-walk, it is accessing a cached ledger/file, not "seeing" its own mouth. Without this, MOUTH-OPEN is just a byte-stream mirror, not self-perception.
