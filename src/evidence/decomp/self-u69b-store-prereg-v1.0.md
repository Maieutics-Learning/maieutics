# U69b-STORE 2x2 prereg v1.0 — gated-dense x routed on a floor-clearing base (PROPOSAL → LICENSED by blanket countersign 2026-11-30)

**Track:** U69-STORE architectural follow-up (causal routing test). **Cover:** drafted from skeleton `u69b-2x2-prereg-skeleton-draft-2026-11-30.md`; EXECUTION LICENSED by blanket countersign 2026-11-30 (all paths, one at a time, battery waived, version-bound on this exact v1.0, else HALT). NO PUSH without order + PAT.
**Lesson:** v1.2 INCONCLUSIVE (floor 0/20 arms>=0.45; twos 0.155-0.34; overlap 0.7433; package comparison routed 261-357/800 vs dense 800/800). No causal claim possible without (a) floor-clearing base, (b) 2x2 separating updates from routing, (c) pre-spend overlap-drop statement.

## Design (floor probe FIRST, then 4 arms — no 4-arm trains until base clears)
- **Phase 0 — floor probe (cheap, licensed):** candidate bases (pick ONE at freeze, file pilot distribution 0.45 is calibrated FROM): (i) longer train 1600 steps same diet H48; (ii) shorter diet (single-switch or wider windows); (iii) stationary pre-train 800 + rule-switch 800. Probe: 4 seeds x dense-only, outcome-two on stationary + transfer. Base clears iff max arm two >= 0.45 on 4/4 probe seeds AND pilot distribution filed. Otherwise try next candidate base (max 3 candidates, logged). No 4-arm spend until a base clears.
- **Phase 1 — 2x2 (only on clearing base):** arms (same F/H48 trunk, same diet as probe base): gated-routed (v1.2 routed: top-1 hard, fixed Addrs 16x8, BETA 0.25, S Adam 5e-4 gated-only 1/step, trunk 5e-3 every step) / ungated-routed (addresses, update every step) / gated-dense (same ~38% update budget as routed mean gate, no addresses — subsample dense updates to 261-357/800 matched per-seed) / ungated-dense (v1.2 dense: no addresses, full 800/800). 20 seeds x 4 arms = 80 trains (chunked, skip-if-exists). Transfer base 84000+seed, outcome-two + adapt verbatim, pick-max s*n.
- **Overlap-drop precondition (pre-spend statement, required):** before Phase 1, file WHY overlap would drop under the proposed addressing (if keeping top-1 hard + fixed Addrs, state mechanism + predicted overlap delta vs 0.7433; if changing addressing, file the change + same prediction). No statement, no Phase 1 trains.
- **Controls filed per seed:** meanGateRoute, overlapRoute (mean cosine over 6 quarter-pairs, driver lines v1.2), S-updates counts, PIN, RULE-IDENTITY.

## Bars (quorum 15/20; architectural tier only)
- FLOOR: max arm two >= 0.45 (Phase 0 gate; Phase 1 needs base that cleared).
- STORE-WORKS-2x2: routed edge over dense on the UPDATE-MATCHED contrast (gated-routed vs gated-dense AND ungated-routed vs ungated-dense): two 15/20 + transfer 15/20 with routed>=dense+0.03 on BOTH matched pairs (else no routing attribution).
- ROUTING-DEAD-2x2 (pre-filed for interpretable null): all four arms below floor OR no matched-pair edge with overlap still >= 0.5 => routing-dead on this base (architectural-tier null, not program kill).
- PIN 20/20, RULE-IDENTITY 20/20, CONTROLS filed. No integrated-tier claims (prereg prohibition carries).

## Waves (COMPLETE-gated)
- W0: base candidates + pilot distributions + overlap-drop statement + determinism twins + dry-run.
- W1: floor probe (dense-only, 4 seeds per candidate, stop at first clearing base).
- W2: 80 trains + 80 stationary evals + 80 transfers + verdict.
- Verdicts: STORE-WORKS-2x2 / ROUTING-DEAD-2x2 / INCONCLUSIVE (floor) / PIN-FAIL / HALT.

## Falsifiers
Base moves post-W1, arm definitions moves, update-budget matching dropped, overlap statement omitted, bars moved post-data → new version + battery + countersign.
