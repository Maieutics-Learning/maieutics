# Prereg P3 — continuous-margin relational readout v1.2 ESTIMATION-ONLY (2026-12-11, owner-ordered redraft of v1.1; reviewers converged on "no formal gates at n=12")

Scope: PILOT estimation-only (banked rel-v2c scale 12/arm; no SIGNAL/VOID verdicts at this scale — estimates + CIs + the v1.3 scale-up decision only).

Why (unchanged): rel-v2 binary coverage saturated 12/12 vs 12/12 d0.0 (ceiling). Margins/dots filed descriptive only. This version promotes the continuous readout to the *reported instrument* without gating verdicts on it.

## Design (Kaggle CPU, 1 kernel, overlay lane)
- Same upstream/ctor/seeds/pipeline/obs/learn/infer as rel-v2c (twin-clean, gen-disjoint, dot-gate strict). Fresh H draws, new es lineage (es5000/5100/5200/5300, globally unique (eid,seqno), hash dedup fail-closed): H-same vs H-other vs H-noise vs WITHHELD, 12 each. Teach windows disjoint (es5020/5120 pattern, fail-closed). Identical to v1.1 (no design change except verdict framing below).
- Instruments (frozen): per-trial margin M = ev_top1 − ev_top2 + rank D = rank(true-kind). Report per-split means + distributions + paired deltas (C−B0b same trial) with 95% CIs. Welch t + Mann-Whitney computed as *calibration diagnostics* (reported, never gated). Coverage 12/12 reported descriptive (ceiling instrument retired).
- Arms: C retrieval-ON vs B fixed vs B0b marginal vs SHUFFLED (must shift distribution) vs WITHHELD (must abstain) vs null-HOLD. Same code path, equal budget.
- Estimation outputs (frozen, the only verdict inputs): M-mean gap C−B0b with 95% CI + paired CI + MDE-at-80% line + dot-matched subset + intra-bin permuted shuffle (P5 descriptive) + sign-agreement M/D. NO p-value gates. NO SIGNAL/VOID verdicts.
- Decision rule (the single binary output — licenses v1.3, decides nothing about relation): SCALE-UP = paired CI excludes 0 AND MDE ≤ observed gap AND dot-matched agrees in sign AND perm shows no topology-overlap (C-permuted ≠ C). Else SCALE-HOLD (stay at pilot scale / park). A clean null (CI tight around 0) = SIGNAL-ABSENT-grade evidence filed as estimate (honest null, no verdict theater).
- Controls with teeth (kept): SHUFFLED must shift (Hamming>0); WITHHELD must abstain; null-HOLD must HOLD; twin/es collision = VOID fail-closed (pipeline integrity, not a verdict about relation); wraps==dots with dots>0 = VOID-artifact.
- Doubt: expectation SCALE-HOLD 0.65 (XF/rel-v2 null-vacuous ×4; margins likely track dots). Pre-mortem strongest: M gap rides dot-density → dot-matched + intra-bin perm decide scale-up, not raw gap. What proves direction wrong: CI clearly excludes 0 with dot-matched + perm clean → v1.3 confirmatory licensed.
- Firewall/cost/ceiling: 1 CPU kernel, timeout 7200. Kill-switch P0 PASS embedded. Claim ceiling: estimation pilot, no learner claim, no relation verdict at any threshold. Blocked (9)/(10)/(11) untouched. Nursery parked. Version-bound: binds es lineage + M/D definitions herein.

Execution: DESIGN LICENSED by owner order 2026-12-11 (unanimity failed on v1.1; v1.2 executes the converged reviewer direction). Fire needs battery-countersign (fresh-eyes + gemini on v1.2 EXACT kernel) + this order covers the per-kernel submit (version-bound v1.2 EXACT). Post-hoc fresh-eyes owed. Post-review + countersign owed at close.
