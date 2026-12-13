# Fresh-eyes H1 v1.1 review (single, 2026-12-05)

VERDICT: NEEDS-PATCH

1. Flaw: V_live "OWED-and-blocked" on a "500-file receipt gap" with 1.8 GB external re-derivation breaks the mechanical chain of custody.
2. Patch: Move V_live to a "Pending Verification" annex. Explicitly decouple H1 v1.1 execution from ledger recovery.
3. Risk: ghost dependency — results claimed on a ledger admitted missing; V_shift becomes an unverified assumption.

Verdict: NEEDS-PATCH (adjudicated in h1-v11-countersign.md — adopted in place: §6 execution-scope guardrail + §7 ANNEX; v1.1 review-adopted, numbers unchanged).
