# Fresh-eyes U71-TWIN-1 v1.1 re-close results (4 reviewers, 2026-11-29)

Artifact: premise-u71-twin-v1.1.md + u71-twin-prereg-proposal-v1.1.md (W3 cold-isolation gate added on v1.0's unanimous thrust).
Ask: STANDS / NEEDS-PATCH + hardest REMAINING falsifier.

## Verdicts (4/4 STANDS)
- re1 STANDS — W3 closes the leakage gap. Falsifier: temporal leakage via shared state (cached result from a prior live run recalled instead of raw JSON; demands "clean slate" proof).
- re2 STANDS — vulnerability → checkable constraint correctly. Falsifier: LEDGER-SYMMETRY PARADOX — revert-from-ledger + truth-from-ledger is circular; post-revert labels need a third-party read-only hash, else pointer-match.
- re3 STANDS — leakage operationalized into enforceable constraints. Falsifier: REVERT-FROM-LEDGER CIRCULARITY — shared build bug yields identical incorrect labels pre/post; handshake must validate against external immutable ground truth.
- re4 STANDS — boot-test-in-disguise structurally prevented. Falsifier: ledger-integrity/temporal leakage — ledger mutable between boot and handshake = tautology; ledger must be cryptographically bound to frozen weights.
- Verbatims: src/evidence/u71/twin-battery/re1-utwin11 .. re4-utwin11.

## Adjudication (ACCEPT / REJECT / PARTIAL per point)
- Revert-circularity (re2/re3/re4 convergent): ACCEPT. Label-equality post-revert is a pointer-match. Remedy (v1.2): post-revert check strengthened to twin-graph-SHA == filed-original-graph-SHA (physical restoration to the exact filed state) with labels-identical retained. The filed original artifacts (read-only, predate the trial) ARE the third party re2 asks for; SHA comparison IS the cryptographic binding re4 asks for. Checkable, satisfiable by construction on a genuine revert (deterministic build + float32 canon), no bars moved, no new arms.
- Temporal/cache leakage (re1): REJECTED as a gate (noted as residual). Spec-before-code + filed hashes + import greps already ban planted caches/live reads; a cache can only exist if the reviewed code creates one, which the filed code review covers. "Prove a clean slate" beyond reviewed code is not checkable — filed as priced residual in v1.2, not a gate.

## Patch list (v1.2, micro)
1. W2/W1: post-revert twin graph hash must equal filed original graph hash (+ labels identical retained); BLOCKED-HAND names hash-mismatch.
2. Design section: priced residual stated (code-cheats-beyond-review not checkable).
3. Nothing else touched.

Next: confirm 2/2 on v1.2 → countersign → execute. NO compute.
