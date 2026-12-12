# H1 median-of-filed-margins prereg v1.0 (procedure + calibration protocol) — PROPOSED (NOT licensed, no compute fired)

License: proposed by assistant 2026-12-05 in response to user "pre-countersigning all the legal ones". No owner license to execute. Pre-countersign (fresh-eyes single) runs on this file; compute fires only under a later explicit license. Outside auditor preference (verbatim follow-up response): median-of-filed-margins for the FIRST H1 experiment; dynamic baseline is a separate H2; median from a designated calibration distribution, frozen before held-out, exact formula preregistered, never ASK-rate-selected.

Scope (two-stage, v1.0 = procedure; v1.1 = frozen substituted formulas, mechanical only):
- v1.0 (this file): freezes the calibration/validation SPLIT design and anti-fitting protocol. Calibration set C = designated filed margins (resolved mechanically at build from the U71 walkthrough artifact map, `src/evidence/bundles/*` U71 family + prior filed margin sets; filed as an explicit list in v1.1 — no additions after freezing). Validation set V = disjoint held-out margin sets named in v1.1. Reference statistic: median(C). Substitution rule (frozen): every occurrence of the global `maxMargin` in the frozen v1.3 WANT arithmetic — "v1.3" is that artifact's version (handoff §5), not this prereg's — is replaced by median(C), formulas re-derived, constants recomputed — v1.1 carries the full substituted arithmetic, pre-reviewed before any kernel fires.
- v1.1 (mechanical, no compute, pre-reviewed): exact substituted formulas + constants + C/V membership lists.
- Kernel stage (only under later license): evaluate ASK rate + margin behavior on V with the frozen substituted arithmetic. No threshold tuning on V, no quantile re-selection, no distribution shift smuggling (shift tests are separate frozen arms: outlier-injected C′ reported descriptively).

Frozen bars (anti-fitting, from the auditor):
- C designated before any V evaluation; median frozen before held-out; exact formula in prereg (v1.1); outlier-sensitivity + distribution-shift arms reported; target ASK rate NEVER used to choose the quantile (violation = void, filed as void).
- Outcome bars are descriptive (ASK rate on V with CIs + margin-shift table), plus frozen robustness arms: outlier arm = median(C) recomputed after removing points beyond median ± 3×MAD (count removed filed, no point removal on V); shift arm = frozen arithmetic evaluated on a distribution-shifted V′ named at build, descriptive only. H1 is a robustness hypothesis, not a mechanism claim: a nonzero ASK rate does not establish biological uncertainty/curiosity/awareness (handoff §5 entropy caveat). Claim ceiling: computational demonstration. H2 (dynamic baseline) explicitly out of scope — separately blocked.

Firewall: instrumentation only (U71 stays observational); no sensor validation claimed from H1 alone; no regulation wiring. CPU only.

Cost: mechanical v1.1 (no Kaggle) + ≤1 CPU kernel for the V evaluation. Fresh slug. Post-countersign before any H2 or sensor-gate use.

## v1.1 patch (single pre-review 2026-12-05, NEEDS-PATCH → adopted)
- Disambiguated frozen v1.3 WANT arithmetic (external artifact version, not this prereg's).
- Concrete robustness arms: outlier = median±3×MAD recount (count filed, V untouched); shift = named V′, descriptive only.
- Remaining mechanical step (no compute): exact substituted formulas + C/V membership lists, pre-reviewed before any kernel fires.
