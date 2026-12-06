# Clean-teaching prereg v1.1 — PROPOSED (pre-review REJECT → CONFIRM-as-patched; execution NOT licensed, no compute)

Why (the deep one): A4/A6 established the roster holds chess+wiki only — clean was never stored, so "never seen" is structural, not a readout failure. No readout change can retrieve what was never learned. This prereg authorizes NEW LEARNING: teach the substrate clean (and novel, if material allows) as roster objects, then re-measure.

## Design (same harness, extended roster)
- Train split: filed 12 exemplars + clean exemplars from FRESH clean-random bytes, window-disjoint from ALL test cleans (E5/A4/A6), fail-closed in-kernel (overlap → ERROR, gate `ct_clean_disjoint`). K=12 to match family sizes (comparability rationale, filed; K-sweep queued, not owed). Fluke control: TWO disjoint K-clean exemplar sets, roster trained twice (same ctor/seeds); "can represent" requires BOTH rosters to include clean ids (within-run replication).
- Learn: same LM ctor, same seeds, same pipeline (only the train list changes — one variable). Gate: roster MUST include clean ids or the run is BLOCKED (learning failed, filed).
- Measure: same 48 E5 exams + matched inference + Stage-3 sets. Recalibration REQUIRED on the new substrate (new score distribution voids old qhat — not circular: comparison is clean-in-sets vs A4's 0/12, never qhat-vs-qhat). PLUS fixed-scale support comparison: raw true-kind support on clean exams, new vs A4 — the learning-effect measure needing no recalibration. PLUS taught-vs-test distance discriminator: feature-space distance quantiles taught-cleans vs test-cleans (far + uncovered = exposure/generalization gap; near + uncovered = representation failure).
- Verdict rule (count, not existence): clean coverage ≥ 3/12 (CI lower bound > 0, beating A4's 0/12) AND parity check vs chess-fam coverage at equal K (parity = training explains; clean << fam despite equal K = clean-specific difficulty — taught families are the specificity control). Pseudo-clean queued (parity rule covers specificity cheaper).

## Firewall / bars / cost
Fail-closed disjointness; no ctor/seed/pipeline changes (one variable); no decider changes; traces + tables only. Bar: PASS = roster gate + re-measured sets filed either way. Cost: 1 CPU kernel. Claim ceiling: computational demonstration.
Execution needs a SEPARATE fire order (new learning changes the substrate — explicitly out of the "do all" blanket for runs; this file only proposes + pre-reviews).
