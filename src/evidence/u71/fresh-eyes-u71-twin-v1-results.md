# Fresh-eyes U71-TWIN-1 v1.0 barrage results (10 reviewers, 2026-11-29)

Artifact: premise-u71-twin-v1.0.md + u71-twin-prereg-proposal-v1.0.md (offline twin, cold-diag + boot + 4-check handshake, 12 filed lies).
Ask: STANDS / NEEDS-PATCH + hardest falsifier for TWIN-TALK. Cap <=150 words.

## Verbatim counts
- STANDS 10/10: r1..r10 (all ten; verified by full read, not regex)
- NEEDS-PATCH 0/10
- Verbatims: src/evidence/u71/twin-battery/r1-utwin10 .. r10-utwin10

## Convergent thrust (ADOPTED — the whole battery points at one gate)
All 10 reviewers (10/10, independent wordings) name the same load-bearing hole: COLD-DIAGNOSIS LEAKAGE. If the cold-diag shares helpers, imports, or runtime artifacts with the build_model/boot path (a "shadow-boot", shared weight-indexing helper, live elevator queries, shared-memory side-channel), the "offline" claim is void and the handshake is a self-consistent tautology — a boot test in disguise. Strongest formulations: r3 (bit-for-bit audit, zero build_model calls pre-boot), r6 (cold-diag code logically AND physically isolated), r9 (separate stateless auditor with no boot access), r2 (diag verified against filed lie-map BEFORE boot). The v1.0 spec STATES the constraint ("WITHOUT building any twin graph") but no W3 gate ENFORCES it (W3 greps cover CPU/gradients only).

## Adjudication (ACCEPT / REJECT / PARTIAL per point)
- Cold-leakage thrust (r1..r10): ACCEPT. The entire TWIN claim rests on offline-ness; a stated-but-unchecked constraint is the exact class of hole that voids verdicts. Remedy is hardening, not scope change.
- Remedy: v1.1 adds W3 COLD-ISOLATION as checkable assertions only: (i) static grep (cold-diag module clean of build_model/GraphObjectModel/LM/live-elevator imports, filed log, zero hits else HALT); (ii) ordering (all 12 cold predictions filed+hashed BEFORE first twin build, asserted in-trial); (iii) elevator-queries-means-ledger (filed reads only, same grep). No bars moved, no new arms, no statistics touched.
- Mimicry/tautology framings (r1/r4/r10): same thrust, same remedy. No separate patch.
- Side-channel variants (r4 shared-memory/float32): covered by (i) + already-gated float32 canon. No separate patch.

## Patch list (v1.1)
1. W3 COLD-ISOLATION gate (static + ordering + ledger-only), filed grep log required.
2. W1 wording: elevator queries clarified as filed-ledger reads only.
3. Premise terms: cold-diagnosis defined with the isolation properties.
4. Nothing else touched (preserved-what-works: freeze/boot/handshake/bars/firewall unfaulted).

Next: re-close 4/4 on v1.1 → confirm → countersign → execute. NO compute.
