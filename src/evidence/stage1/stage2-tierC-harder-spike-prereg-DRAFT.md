# Stage 2 Tier C — HARDER spike prereg DRAFT (2026-12-22, REPORT-ONLY, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT (owner-ordered spike to complete the deferred Harder options before Tier D; framed as a calibration-of-knowledge experiment: numeric predictions preregistered below, then scored hit/miss against the run. No claim gates — report-only, like Bonus 6. Nothing countersigned, built, or run.)**

**Parent record:** Tier C v2.0 calibration PASS (`34d710e7`) + confirmatory PASS (`05e2d56c`); FULL-C perfect on 91/91 eligible claim episodes. Standing question from the 2026-12-21 difficulty discussion: were those passes *ceiling/separability* artefacts (picker-conditioned cells, rules agreeing by construction — theorem/enumeration settled in Tier C battery R1) rather than genuine decision robustness? This spike stresses exactly that: borderline-band rooms and compound episodes, same substrate/rules otherwise.

## Spike manipulations (generation-side only; decide rules unchanged)

Substrate, representation, arms, rig, route identical to Tier C v2.0. Two picker changes on NOISE:

1. **Borderline band preference:** within the ladder (now **exhausted** for NOISE too — all visited distObs≤10 rooms), NOISE chooses in order: (i) first **borderline trap** room — ¬misPrimary, foreign door candidate exists, crossFrac(u) ∈ **[0.50, 0.65]**; else (ii) first trap room (crossFrac ≥0.5, any); else (iii) first NOISE-eligible room. CHANGE/WRONG pickers unchanged from v2.0 (CHANGE ≤30 draws; WRONG exhaust).
2. **Compound NOISE (alternating NOISE seeds, seedIdx%6==0):** two transient foreign doors are added to *different* clusters ∉ M(u) before obs1 (both within distTrue(endpoint,·)≤8, true non-edges), both removed before obs2. Correct action unchanged (PRESERVE — nothing foreign persists). Tests persistence logic against novelty counting (TIERA/EF arms expected to differ).

Sparser notebook / tighter probe options from the 2026-12-21 list are **deferred** (single-dimension spike: picker conditioning only).

## Preregistered predictions (the calibration-of-knowledge scorecard)

Scored after the run; each HIT if measured value in range, else MISS. My guesses, stated before any spike compute:

| # | Prediction | Range |
|---|---|---|
| P1 | FULL-C eligible misses (separability survives borderline+compound) | ≤1 miss (≥97% at 36–40 eligible; wording corrected pre-run per battery arithmetic catch — ≥98% ∧ ≤1 miss is impossible below 50 eligible) |
| P2 | Eligible count /40 (fallback preserves eligibility despite borderline preference) | 36–40 |
| P3 | FULL-C − TIERB margin (borderline traps + exhaust raise rescue supply) | ≥ +4 |
| P4 | Losses FULL-C vs TIERB (structural: enumeration says 0) | exactly 0 |
| P5 | Compound NOISE seeds: FULL-C correct on all compound-eligible | 100% |
| P6 | TIERA on compound NOISE seeds (flat rule revises on persisting tension) | ≤50% correct |
| P7 | EF overall vs Tier C v2 calib rate (27/40 → scaled expectation ~17–20/20-seed-equivalent; here /40) | 22–30 /40 |
| P8 | Rig (shuffled FULL-C) | 16–28 /40 (collapsed-ish, as calib 24/40) |

Rationale sketch (for the record): P1/P4/P5 follow from the settled enumeration (rules separable by picker warrant; compound transients don't persist). P2/P3 are the genuinely uncertain supply guesses — borderline rooms are rarer than traps generally, exhaust compensates. P6 follows from TIERA-flat semantics on persisting known tensions at trap rooms.

## Run plan

Fresh report-only block **57001–57040** (N14/C13/W13 rotation; compound on seedIdx%6==0 NOISE subset). Chain: battery (Leg1/Leg3/Gemini/Groq, picker verbatim) → driver spike copy + parse-check NOT run → run ×2 bit-identical (report-only integrity) → ledger `stage2-tierC-harder-spike.json` + prediction scorecard closeout. No countersign/fire claim chain (report-only precedent Bonus 6); owner order to run is the existing spike order + battery completion. Driver boots from the v2.0-confirmed driver with picker edits only; decide arms code unchanged.
