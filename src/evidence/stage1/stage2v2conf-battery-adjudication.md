# Stage 2 Tier A v2 confirmatory — battery adjudication (2026-12-21)

**Artifact audited:** `stage2v2-confirmatory-prereg-DRAFT.md` v1.0 (pre-patch). **Owner order:** "Ok, lets go ahead and do what you think is next" (delegated next-steps discretion; battery executed under it). Raws saved verbatim first:

| Leg | Raw | Verdict |
|---|---|---|
| Leg1 faithful (generateText) | `stage2v2conf-battery-raw-leg1.txt` | FAITHFUL, 0 discrepancies |
| Leg3 ruthless (generateText) | `stage2v2conf-battery-raw-leg3.txt` (attempt 1 truncated mid-output, no verdict — preserved) + `stage2v2conf-battery-raw-leg3retry.txt` (complete) | REJECT (finding 1 fatal; finding 2 arithmetic wrong, see below) |
| Gemini-lite (`gemini-3.5-flash-lite`, thinkingBudget 1024) | `stage2v2conf-battery-raw-gemini.json` (ok:true, wallMs 8406.76) | REJECT (gate 5 only) |
| Groq (`openai/gpt-oss-20b`) | `stage2v2conf-battery-raw-groq.json` (ok:true, wallMs 3042.91) | REJECT (gate 5 + spurious) |

## Adjudication

**F1 (all three hostile legs, Fatal YES — ACCEPTED, patched): gate 5 p<.01 unattainable.** Recomputed independently: EF fails structurally only WRONG seeds (calibration: EF NOISE 14/14, CHANGE 13/13, WRONG 0/13). Confirmatory WRONG count = 6. Best case FULL correct everywhere, EF fails all 6 WRONG ⇒ 6 nonzero paired diffs, all +1. Exact two-sided sign-flip over 2^6=64 assignments: extreme configs are +6 and −6 ⇒ min p = 2/64 = **0.03125 > 0.01**. Gemini computed exactly this; Leg3 retry ≈0.035 (same conclusion, loose method); Groq computed one-sided 1/64=0.015625 (wrong sidedness, conclusion unchanged: still >0.01). p<.01 attainable only if EF also fails ≥2 NOISE/CHANGE seeds while FULL is perfect (8 diffs ⇒ 0.0078) — a scenario contradicting the calibration structure the gate exists to confirm. **Patch (v1.1): gate 5 p<.01 → p<.05.** At .05: 6 same-signed diffs pass (0.03125), 5 fail (0.0625) — the gate now demands exact replication of the WRONG-isolation signature and nothing weaker. Deviation from the v2.1-spec confirmatory bar line is documented in the draft Status/gate-5 notes; countersign freezes v1.1 text, so no post-hoc bar movement (patch precedes countersign, seeds unscored).

**F2 (Leg3 retry only, Fatal YES — REJECTED, arithmetic error): bands "artificially wide".** Leg3 recomputed with n=40; the draft bands are predictive at confirmatory n=20 (stated). At n=20: EF margin 2.576·√(0.675·0.325/20)=2.576·0.10473=0.2698 ⇒ [0.405,0.945] ✓; INCORRECT 2.576·√(0.825·0.175/20)=2.576·0.08496=0.2188 ⇒ [0.606,1.044]→clip [0.606,1.000] ✓. Gemini and Groq both verified correct to 3 decimals. Draft stands.

**F3 (all legs, Fatal NO — PRICED, no patch): FULL ≥ INCORRECT+3 brittle.** At INCORRECT rate 0.825, expected confirmatory INCORRECT = 16.5/20; FULL≥INC+3 then needs FULL 20/20 if INCORRECT hits expectation (needs ≥19.5). All legs agree: mathematically feasible (calibration FULL was 40/40 on this picker population), zero-margin if INCORRECT performs at/above expectation. This is a stringent conjunctive gate by design (it is the claim); no patch — recorded here so the countersign is informed. Groq's companion "Gate 1 risk" (P(FULL≥18)≈27.8% at rate 0.825) prices FULL as if it were INCORRECT; FULL's calibration rate on this population is 40/40, so that probability does not describe FULL.

**F4 (Gemini F4, Groq F5 — REJECTED as non-findings):** "conf parse-check NOT run" and "missing compute/countersign" flagged Fatal. These are chain positions in the draft's own Chain section (battery → countersign → parse-check → FIRE), not defects: a preregistration precedes compute by construction. Parse-check executes after countersign below.

**Leg1:** FAITHFUL — seeds, rotation 7/7/6, all gate numbers, bands (0.675=27/40, 0.825=33/40), eligibility, chain order all match calibration facts. 0 discrepancies.

## Disposition

One patch adopted (gate 5 → p<.05, draft v1.1). All other findings rejected/priced with recomputation above. Election: **COMPLETE** (Leg1 + Leg3-retry + Gemini-lite + Groq all complete; no waiver needed). Countersign `stage2v2conf-countersign.md` freezes v1.1. Conf-path parse-check follows countersign. **Seeds 34001–34020 remain unscored; confirmatory FIRE still requires a separate explicit owner order.**
