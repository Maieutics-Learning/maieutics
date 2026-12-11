# Relational-v2 pre-review twin (2026-12-11, blanket) — 1x PATCHED + 2x REJECT → LICENSE-AS-PATCHED

Premise: rel-v2-prereg.md v1.0 (fresh H, twin-exclusion, relation splits, Cxf primary, 1 CPU).

## FE1 — verbatim
1. **PATCHED**.
2. **Hardest Flaw**: The "Full Monty" wrap-riding coverage is an artifact of the test environment; in production, the lack of kind-set discrimination means the system cannot distinguish between true signal-absence and noise-floor saturation, risking false positives in the Newcombe-McNemar bar.
3. **VOID Condition**: If `(eid,seqno)` twin-exclusion fails to maintain uniqueness across the Cxf primary and SHUFFLED sets, the relational split (slope-sign/phase) collapses into a collinearity trap, rendering the $p < 0.05$ significance null.

## FE2 — verbatim
1. "The ghost in the machine wasn't a bug; it was a symmetry."

2. Relational-v2 delta v1.0 attempts to refine the T1v14 VOID baseline by introducing unique twin-exclusion (eid, seqno) to solve signal-absent discrimination.

3. However, the design utilizes a fresh H ramp/sine/blob seed set (es3000/3100) that fails to account for XF wrap/dot confounding.

4. Because dot-matched sensitivity is not isolated from the primary Cxf, the "FULL Monty" wrap-riding creates a coverage overlap where the system cannot distinguish a true signal from a wrap-around artifact.

5. The Newcombe+McNemar test (d>=0.125, p<0.05) fails to reject the null hypothesis of equivalence between the SHUFFLED and WITHHELD sets.

6. Hardest flaw: XF wrap/dot confounding undermines the twin-exclusion assertion.

7. VOID condition: Signal-absent d0.0 p1.0 kind-sets.

8. Result: REJECT.

## Gemini (pool flash, 4153ms) — verbatim
REJECT

1. **Catastrophic Split Leakage (Phase/Slope-Sign vs Twin-Exclusion Conflict):** Partitioning relation splits by dynamic features (slope-sign/phase) while enforcing `(eid, seqno)` twin-exclusion fails to prevent cross-split information leakage. Dynamic trajectory phases from identical underlying generating systems share underlying phase-space topologies across sequences, rendering feature-based relation splits non-orthogonally independent and invalidating McNemar/Newcombe standard errors.
2. **Methodological Defect in Reference Control Baselines:** Benchmarking primary performance ($C_{xf}$) against an unstructured collection ($B$, $B_{0b}$, SHUFFLED, WITHHELD, null) without fixing the permutation invariant topology under the new signal ramp/sine/blob paradigms introduces non-stationary baseline noise, artificially inflating the effect size $\delta \ge 0.125$.

VOID: T1v14 VOID filed bed dead (Relational-v2 delta v1.0 rejected; insufficient split isolation and baseline controls).

## Adjudication (mine) — LICENSE-AS-PATCHED → v1.1
- P1 (FE2 + XF constraint) ACCEPTED: dot/margin-matched stratification becomes GATE (not sensitivity): SIGNAL requires BOTH raw + dot-matched C-B0b pass at bar; report dots/margin by split; wrap-audit (wraps==dots check) filed in-kernel.
- P2 (FE1 VOID) ACCEPTED: twin-exclusion assert across ALL sets (Cxf/SHUFFLED/WITHHELD/B0b store) with hash(eid|seqno) dedup + per-set seeds + fail-closed on collision.
- P3 (gemini baselines) ACCEPTED as pins: same ctor/seeds/pipeline/budget, frozen store construction, permutation-invariant topology asserted (same code path for all arms).
- P4 (gemini split leakage) ACCEPTED as constraint: relation splits must be generator-disjoint (different seeds/systems, not phase slices of same trajectory) OR file PILOT-only with topology-overlap caveat + no CONFIRM.
- FE2-REJECT + gemini-REJECT ruled addressed-by-patch (not killed): v1.1 carries the fixes; fire still needs battery-countersign on v1.1 EXACT + explicit per-kernel submit order. No Kaggle fired this wave.
- Score: 3/3 on-brief. Pre-countersign CONFIRM-as-patched under blanket (design only).
