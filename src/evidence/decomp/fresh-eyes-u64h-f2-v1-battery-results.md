# Fresh-eyes U64h-F2 prereg v1.0 battery — 10+4+2 (CLOSED, 0 adoptions)

Premise: src/evidence/decomp/self-u64h-f2-prereg-v1.0.md
Date: 2026-11-30. Reviewers: stateless root.generateText, sealed, parallel.
Raw: scratch/logs/f2-battery-barrage.json, f2-battery-reclose.json, f2-battery-confirm.json.

## Barrage 10 (all STANDS)
B1 derived-vs-fit STANDS (W0 lock kills p-hacking; falsifier: post-W0 B0 tweak = breach).
B2 seeds-disjoint STANDS (s80-99 true transport; falsifier: examHash drift = HALT).
B3 W0-examHash STANDS (threshold drift killed; falsifier: runtime vs W0 hash mismatch = HALT).
B4 FA-first STANDS (3dB lock; falsifier: W0-W1 transition gap = HALT).
B5 dose STANDS (frozen B0; falsifier: W0 ledger drift = HALT).
B6 null STANDS (first-principles lock; falsifier: silence-window single stochastic fire collapses track — binary fragility noted).
B7 direction STANDS (binary falsifier-proof; falsifier: exact-text mutation = HALT).
B8 narrowing-silence STANDS (validity vs transport decoupled; falsifier: twin-symmetry breach / noise-floor shift → correctly FAILS-TO-GENERALIZE).
B9 canned STANDS (sealed; falsifier: twin-drift = HALT).
B10 refractory/cap/BURN STANDS (no hunting; falsifier: seed leak via dry-run/sanity = version bump).

## Re-close 4
R1 MATH STANDS (quorum 15/20 + 7-bar conjunction suppresses noise; falsifier: seed overlap collapses independence = HALT).
R2 IMPLEMENTATION NEEDS-PATCH (demands cryptographically signed commit of driver+seeds before W1; W0/W1 gateable, examHash via SHA-256, twins/canned/dose/silence/null via assertions; without external immutable log disjointness is claim not proof).
R3 ALTERNATIVE STANDS (rival: stochastic resonance/baseline drift; killer: fresh-trunk noise floor vs B0; contained by null-arm + canned flat0; latent SNR-degrade indistinguishable from null noted).
R4 RED-TEAM NEEDS-PATCH (Generalization Paradox: fixed constant tested by 15/20 quorum; 6/20 stochastic fails label fixed constant non-generalizable; null-arm vs narrowing-silence not mathematically bound, barren-risk).

## Confirm 2 (both STANDS)
C1 gates suffice (B0=1.0 + 2.0x prevents fitting; s80-99 transport-valid).
C2 scope clean (re-derivation, no threshold optimization, no fit leak).

## Adjudication (agent, 2026-11-30)
- Barrage 10/10 ACCEPT as STANDS (falsifiers already HALTs; B6/B8 fragility owned as correct FAILS-TO-GENERALIZE behavior). 0 patches.
- R1 ACCEPT STANDS. R3 ACCEPT STANDS (rival contained; killer test = W0/W1 noise-floor comparison, already filed via canned flat0 + null-arm).
- R2 REJECT as new patch (already covered): prereg W0 requires seed list + cell lock + examHash COMPUTE-then-FILE under src/evidence (git-versioned on push) before any F2 exam, and W1 asserts examHash unchanged else HALT. Cryptographic signing beyond git versioning is beyond current tooling; disjointness is enforced by filed ledger + hash gate, not by signature. No prereg change; execution checklist carries: file W0 before W1, verify hash at W1 start.
- R4 REJECT as new patch (already covered): F2-FAILS-TO-GENERALIZE is explicitly scoped to transport ("not a kill of c26 validity") in prereg bars; quorum-on-fixed-constant IS the transport test by design. Null-vs-signal-loss indistinguishability is owned: verdict reads FAILS-TO-GENERALIZE, never INVALID. No prereg change.
- Confirms ACCEPT.
- Battery score: 14/16 STANDS, 2 NEEDS-PATCH both rejected as already-covered. CLOSED with 0 adoptions. Next: exact-text countersign for F2 v1.0 execution (separate order; pre-countersign up-to-porting covers it version-bound), then W0 s80-99.
- Limitation: one-provider correlated errors; reviewers cannot run code — code-checks owed at W0/W1 (hash + twins + row recompute).
