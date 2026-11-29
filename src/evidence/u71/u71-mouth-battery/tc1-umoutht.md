Confirm 1 (fresh, MOUTH-T v1.1 confirm, 2026-11-28):

CONSISTENT.

**Verdict:** NEEDS-PATCH.
**Hardest Falsifier:** The "Catch" is currently a hash-comparison against a known-good ledger, not a semantic or structural discovery. If Monty identifies the flipped weight via hash-mismatch before checking the label, he hasn't "caught a lie"; he has simply detected a checksum error. To be interpretable, the system must prove the label flip *triggered* the audit, rather than the audit simply finding a corrupted bit.
