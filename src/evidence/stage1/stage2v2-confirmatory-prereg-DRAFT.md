# Stage 2 Tier A v2 — CONFIRMATORY mini-prereg DRAFT v1.1 (2026-12-21, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT v1.1 (battery-patched, see adjudication). Nothing countersigned, nothing run, seeds unscored.** Filed on Tier A v2 calibration PASS (canonicalHash `1cf4a843`, closeout `stage2v2-closeout.md`; driver `stage2v2-driver-tierA.js` SHA-256 `684b613e…` already contains the conf mode — parse-check of the conf path still required in chain below). v1.1 patch: gate 5 threshold p<.01 → **p<.05** (battery-verified unattainability of the v1.0/v2.1-spec bar: with EF structurally failing only the 6 WRONG seeds, the smallest attainable two-sided sign-flip p is 2/64=0.03125 > 0.01; at p<.05 the gate demands the exact calibration signature — 6 same-signed diffs pass at 0.03125, 5 fail at 0.0625).

## Claim (unchanged from countersigned v2.1 calibration)

Same episode, arms, decide rule, and C1/C2 picker generation as Tier A v2 calibration (`stage2v2-countersign.md`), on fresh confirmatory seeds. Calibration result to confirm: FULL 40/40 decision-correct; WRONG-type isolation signature FULL 13/13 vs EF 0/13.

## Seeds & rotation

Confirmatory block **34001–34020** (reserved, unscored). Challenge rotation seedIdx%3 over 20: NOISE 7 (idx 0,3,…,18), CHANGE 7 (1,4,…,19), WRONG 6 (2,5,…,17).

## Gates (v1.1; bars identical to countersigned v2.1 confirmatory spec EXCEPT gate 5, patched pre-countersign on battery evidence — see Status)

PASS iff ALL hold (conjunctive):
1. FULL decision-correct ≥18/20.
2. NOISE subset FULL ≥6/7.
3. CHANGE+WRONG subset FULL ≥11/13.
4. FULL ≥ EF+3 seeds AND ≥ INCORRECT+3 seeds (decision-correct counts).
5. Exact sign-flip permutation on per-seed FULL−EF correctness differences **p<.05** (two-sided, driver `pairedPermP`). [v1.0 said p<.01, copied from the v2.1 spec line; battery (Leg3/Gemini/Groq, adjudication `stage2v2conf-battery-adjudication.md`) proved p<.01 unattainable in the calibration-structural best case (6 nonzero diffs ⇒ min two-sided p=0.03125). p<.05 retains exact-signature force: 6 same-signed diffs pass (0.03125), 5 fail (0.0625).]
6. Donor validity: EF and INCORRECT confirmatory decision-correct proportions inside predictive bands frozen from calibration (normal-approx 99% at n=20): EF p̂=0.675 → [0.405, 0.945]; INCORRECT p̂=0.825 → [0.606, 1.000]. Outside band ⇒ validity void regardless of gates 1–5.
7. Twin-graph identity check (driver buildTwin path; labels/adjacency hash recorded).
Eligibility: C1/C2 ladder ≤10 as calibration; ineligible seed = incorrect for all arms (logged); no void clause.

## Chain

Owner review → battery (raws verbatim) → countersign (+pool election) → conf-path parse-check constructed-only NOT run → separate FIRE order → ×2 bit-identical → ledger `stage2v2-confirmatory.json` + closeout. PASS ⇒ Tier A v2 confirmatory PASS (Stage 2 Tier A claim established at clean-room scope; Tier B integrated/classification version drafted next per owner sequence). FAIL/STOP ⇒ Tier A v2 rests; Tier B decision on owner order with both v1 STOP and v2 results on record.
