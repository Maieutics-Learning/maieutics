# T4 sandbox addendum — fresh cap + T1-store wiring (2026-12-08, at fire)

Inherits T3 sandbox review (frozen prompt family, blindness by construction, overrun = instant FAIL, ledger proofs). Deltas for T4:
- Fresh 40-call / 80K-token cap for the T4 wave (T3's 12 used do not carry over; T4 budget: 6 C + 6 C_permuted = 12 calls planned, 0 malformed tolerance with repair charged).
- Retrieval wiring: C's allocator context = T1 store (read-only: T3 ledgers — configs + probe gains only — plus T1 base-rate rows + family descriptors). T1-store audit pre-fire: grep store for final-seed strings (75100/75101/75102) and final content — must be ABSENT (fail-closed assert in-harness before first C call). Store contains no final inputs by construction (T3 ledgers never saw finals; T1 rows are train-distribution).
- Blindness: same proofs as T3 (freeze < first call; no final strings in prompts; ledger order; per-node sums). Auditor re-checks post-fire.
- Executor runs (trains) are the only other compute, per fire request lines.
