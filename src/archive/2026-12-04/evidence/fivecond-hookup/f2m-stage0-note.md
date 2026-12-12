# F2M Stage 0 pass 1: PARITY FAIL — HALT Stage 1 on this code path (2026-12-04, local JS, 0 Kaggle)
Source: src/evidence/fivecond-hookup/f2m-stage0-pass1.json (reconstruction record). Method: explicit reconstruction (W11 lcg+smooth streams; seed = ebase+eseed paired arms; diets: switch = quarter-step slots 20–79, blip = mirror-complement tt25–32, stale = mirror-complement whole exam; B0 = trial pass-slot mean; k1 = 8, k2 = 16; rankTop-max firing) — every choice filed in the JSON's code, none silently tuned (single pass, no iteration).

MEASURED vs v1.2 bar:
- Switch rankTopS gap: 0.00 (pos 1.00 / neg 1.00) vs filed +0.36 — FAIL. Cell fires on everything incl. clean (novel-extreme rank triggers every trial).
- Blip meanS gap: 0.00 (0/0) vs +0.28 — FAIL. Threshold 2.0×B0 never reached (streams never produce mean > 2× trial-mean).
- Stale minS gap: 0.00 (0/0) vs +0.37 — FAIL. Same scale reason.
- cleanFire 1.00 matches filed 1.0 but for the wrong reason (rankTopS over-fire). flatN zero holds trivially. Order-invariance holds (deterministic).
- Dead-count 27: NOT TESTED (only 3 named + 1 control implemented; 34 s2f + 10 sib formulas do not survive anywhere).

VERDICT: Stage 0 FAILS parity → Stage 1 HALTED on this code path per v1.2 (no Monty execution on unvalidated sensors).

DIAGNOSIS (filed, not hidden): the freeze specifies thresholds, semantics, and trial structure exactly, but NOT the base stream distribution (lost R1 trunk generator) — the single missing piece that sets the operating point (B0 relative to trial dynamics). With trial-mean B0, elev thresholds are unreachable and rank extremes are ubiquitous. The 34 s2f + 10 sib signal formulas are likewise lost (only ~19 named triples survive), so full-176 regen is not executable from survivors at all.

OPTIONS (needs order + license): (a) v1.3 scoping Stage 1 to synthetic sensor streams (owned synthetic deviation, W11 precedent) — E1 bars are descriptive + E0 plumbing gates, which don't need historical parity; (b) park the 172-sensor hookup and run N-spec + D1 + max_size diagnosis, which need no fivecond streams; (c) re-derive operating point by fitting to surviving stats — REJECTED as validation (tuning-to-target; only admissible as labeled calibration with a held-out test that no longer exists).
