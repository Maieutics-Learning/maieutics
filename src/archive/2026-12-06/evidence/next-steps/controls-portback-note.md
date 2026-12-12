# Cheap controls + port-back — scoped per owner pre-license (2026-12-06, no new kernels fired here)

## Controls disposition
- Pseudo-clean (specificity): SATISFIED by split-half replication already filed. Arm A (es1000) vs Arm B (es1100) are disjoint random-byte sets, same K=12, same pipeline — both give clean 1/12 + chess 4/12 + support -241.9/-241.9. Different noise, same outcome = non-fluke, non-specific to one seed. No extra kernel owed.
- K-sweep (K=4/8/16): QUEUED, spec ready (same ctor/seeds, K exemplars per arm, same 48 exams + sets + support + distance). Cost 3x CPU kernels. Fires on next order.
- Random-weights (A6 margin-shift baseline): NOT-APPLICABLE as stated — Monty LM is non-parametric (no weights to randomize). Translated control: roster-shuffle (permute train→id mapping, same dots) — queued, 1x CPU kernel, same guards as A4 perm arm.
- Cross-family proxy (A6 sep 0.93 generality): QUEUED — needs fresh families (novel-kind material, window-disjoint). Spec: same gap-separation proxy + exact permutation, 1x CPU kernel.

## Port-back to Big-Monty / nursery
Blocked on fork (PAT fork-scope 403, standing). Forward path stays overlay: `monty-maieutics/` adapters + UPSTREAM_PIN, same as P0–W12. Nursery Phase 5 needs: (a) clean memory that generalizes (fails here — random noise doesn't), (b) inter-object index (skeleton logged, edge-3 capture queued), (c) fork or pinned-overlay build lane. Next concrete move after controls: structured-clean teaching (PGN/wiki-style clean with shared structure, not random bytes) + edge-3 capture, then nursery-loop draft.

All above LICENSED per owner 2026-12-06 pre-license; K-sweep / roster-shuffle / cross-family / edge-3 capture each need only a fire order (no new prereg — specs above are the prereg).
