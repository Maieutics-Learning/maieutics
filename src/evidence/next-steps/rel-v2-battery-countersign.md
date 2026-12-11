# Relational-v2 battery-countersign — CONFIRM-as-patched → v1.2 (2026-12-11, blanket go-ahead)

Authority: user "Please go ahead, and make sure you log, use fresh eyes and gemini and never be afraid to use your pool (including limited things like Kaggle)" taken as battery-countersign order + per-kernel submit order for rel-v2 v1.2 EXACT (1 CPU kernel, timeout 7200). Standing rules preserved: nursery parked §5, push needs separate order + PAT, PAT never in files/chat.

Premise (frozen): `src/evidence/next-steps/rel-v2-prereg.md` v1.1 (P1 dot-gate, P2 hash dedup, P3 stationarity, P4 generator-disjoint).

## Battery reviews on v1.1 EXACT (3/3 on-brief, sealed)

FE1 (math/stats) — verbatim:
1. **Verdict:** LICENSE-AS-PATCHED.
2. **Hardest Flaw:** Feature leakage via proxy correlation. The "relation" split (slope/phase) is likely collinear with the "dot-gate" or "wrap" features. If `C` outperforms `B0b` because the relation-split implicitly clusters dot-density, the result is a trivial feature-match, not a relational memory signal. The "dot-matched sensitivity" report is a necessary but potentially insufficient mitigation if the underlying distribution is skewed.
3. **VOID Condition:** SHUFFLED-gain > 0 (statistically significant) OR WITHHELD-acts > 0 OR twin-collision == TRUE. Any breach of the disjoint-set assertion or leakage into the control/withheld arms immediately nullifies the run.

FE2 (implementation) — verbatim:
1. **Verdict:** LICENSE-AS-PATCHED.
2. **Hardest Flaw:** Confounding of relation-splits with dot/wrap density. If relation-sets correlate with feature density, the "SIGNAL" is a proxy for dot-counting, not relational memory.
3. **VOID Condition:** `SHUFFLED-gain > 0` or `twin-collision == True`.
4. **Implementation Analysis:**
- Twin-exclusion/Hash-dedup: Implementable via global `set()` of `hash(eid|seqno)` across all arms; `assert` check at load-time ensures disjointness.
- Generator-disjoint splits: Implementable via fixed seed-sequences and offset slicing; however, "silent judgment" risk remains if the generator is not strictly deterministic across kernel restarts.
- Stationarity: Implementable via frozen store weights and hard-coded pipeline hyperparameters.
- Wrap-audit: Implementable via simple counter: `assert wraps == dots`.
**Hole:** The "dot-gate" (P1) is a post-hoc sensitivity analysis, not a structural prevention. The design allows for a "win" via dot-density even if the relational hypothesis is false, shifting the burden to the analysis phase rather than the experimental design.

Gemini (pool gemini-3.6-flash, thinking off) — verbatim:
1. **VERDICT**: LICENSE-AS-PATCHED (v1.1 pins mitigate core confounder, execution conditionally authorized).
2. **HARDEST FLAW**: **Confounded Relational Retrieval via Topology Overlap**. The design splits by "relation" (e.g., same-slope-sign, same-phase), but these physical relations directly dictate local spatial density and continuous derivative signatures. Retrieval arm C can achieve false-positive $d \ge 0.125$ via scalar kernel density estimation (nearest-neighbor distance in feature space) without ever operating on true relational structure.
3. **VOID CONDITION**: The run is automatically VOID if the dot/margin-matched sensitivity analysis required by Pin P1 fails to preserve the effect ($d < 0.125$ or $p \ge 0.05$ post-matching), OR if any generator-disjoint split isolation assertion (Pin P4) fails.
4. **RIVAL MECHANISM & CHEAPEST KILLER TEST**:
   - **Rival Mechanism**: *Topology Overlap / Feature Density Alignment*. Relational splits (same-phase/slope) cluster samples in low-dimensional wrap/dot space. Arm C "retrieves" based on feature proximity (implicit spatial density), not relational abstraction.
   - **Cheapest Killer Test**: Shuffle relational labels *within* identical feature-density / wrap-dot bins (Permuted-Relational Control). If C retains performance over B0b under permuted relational tags, the effect is pure topology overlap.
   - **Design Containment**: Partially contained by Pin P1 (dot/margin-matched C-B0b requirement), but *lacks explicit intra-bin relational tag permutation*. Must enforce P1 strictly prior to any SIGNAL declaration.

## Adjudication (mine) — ACCEPT all three as PATCHED → v1.2

- P1-hole (FE2 + gemini) ACCEPTED as clarification: P1 stays GATE (SIGNAL requires BOTH raw + dot/margin-matched C-B0b at d>=0.125 p<0.05), plus in-kernel wrap-audit (wraps==dots) filed. No win via dot-density alone.
- P5 NEW (gemini cheapest killer) ADOPTED as descriptive control, not gate: intra-bin permuted-relational shuffle (same dots/margin bins, relational tags permuted seed 42+h) reported alongside primary; if C-permuted ≈ C at bar, verdict demotes to TOPOLOGY-OVERLAP (scoped, not SIGNAL). Does not VOID by itself; P1 gate still decides SIGNAL.
- P2/P3/P4 CONFIRMED as filed (hash dedup across ALL sets fail-closed; same ctor/seeds/pipeline/budget + frozen store + same code path; generator-disjoint else PILOT-only).
- Score: 3/3 on-brief, all PATCHED. Battery IMPLEMENTABLE-as-patched v1.2.

## Fire license (version-bound v1.2 EXACT)

ONE CPU kernel, fresh slug `big-monty-relational-v2-cpu`, title-only, enableInternet true, timeout 7200, primary account. Source: `src/tools/kernels/kaggle-relational-v2.py` (surgery on verified v11 113897B, new seeds es4000 lineage, twin-exclusion + P1/P5). Pool +1 CPU submission. Zero GPU.

Post-fire owed: poll to COMPLETE → results + note → post-review (fresh-eyes + gemini) + probe → countersign-post → INDEX/CHATLOG/record/transcript. Nursery stays parked.

Unpushed: this file + prereg v1.2 + kernel + fire-request (needs push order + PAT).
