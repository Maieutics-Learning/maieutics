# U71-HARD prereg-proposal v1.1 (split-half calibration; formulas unchanged v1.0)

**Cover:** drafted 2026-11-30 (HALT-FIX of v1.0: v1.0's W0 assumed filed
per-episode margins — only maxMargin is filed; Kaggle-side detail output not
retrievable with current keys, CHATLOG 2026-11-30). Battery now (delta: the
calibration resourcing only); spec + code + Waves covered ONLY by a
version-bound countersign on this exact v1.1. v1.0 retained frozen with its
record (formulas stood 10/10; resourcing failed). NO PUSH without order.
**Auditor bindings kept:** median-of-filed-margins → median-of-calibration-half
(same estimator, honestly resourced); exact formula (no "median-anchored"
ambiguity); median from designated calibration distribution frozen before
held-out (in-run freeze, held-out unseen); one-shot.

## Design (band fix v1.0 verbatim; calibration resourced in-run)
- **Split-half calibration (designated, frozen):** the run's own episodes 0–49
  are the calibration distribution. Backbone records per-episode margins for
  eps 0–49 and stays SILENT on all of them (reason CALIB — recorded, never
  ASK, so calibration rates can't be mistaken for held-out rates). After ep 49
  is processed, the backbone freezes: m_med = median of the 50 calibration
  margins = (x_(25) + x_(26))/2 ascending (1-indexed 25th/26th); SEP_H = m_med.
  Assert m_med > 0 in-run else CALIB-DEGENERATE HALT (filed, routes redesign —
  never a silent pass). Margins ≥ 0 by construction; NaN → HALT-FIX.
- **Held-out (eps 50–99):** H1 formulas (EXACT v1.0, unchanged): C_H = 1 iff
  (0.5·m_med ≤ margin ≤ 2.0·m_med) AND (ent ≥ 1.5 nats, frozen sharpness-8);
  still_H iff margin < SEP_H; M_H iff still_H AND matches ≥ 2; H/B1/T36 frozen
  v1.3; WANT_H = C_H AND M_H AND NOT H; L_H = 0 iff margin < 0.05·SEP_H else 2.
  Satisfiability by construction: [0.5·m_med, m_med) nonempty iff m_med > 0.
- **No-peeking construction (auditable):** bands for eps 50–99 are pure
  functions of (eps 0–49 margins, frozen constants). The backbone MUST NOT read
  any ep ≥ 50 evidence before the freeze (W0 code audit checks the freeze
  point: calibration loop closes before the held-out loop opens; held-out
  ev8 variables unbound at freeze). Post-freeze m_med/SEP_H touch = FEEL-BYPASS
  HALT (same class as v1.3 bypass).
- **Ledger + stdout (receipt-gap discipline):** ledger contains the 50-margin
  calibration vector + m_med + per-episode bits (CALIB vs C/M-zero taxonomy +
  killer taxonomy on held-out) AND the backbone prints the vector + m_med to
  stdout as single-line JSON (survives the 500-file cap via log-tail even if
  bulk files flood again).
- **W0 (CPU, zero quota, COMPLETE-gated):** (i) freeze-point code audit
  (static: calibration loop closes at ep 49, bands reference ONLY the
  calibration vector + frozen constants; held-out loop opens after); (ii)
  H1-bit determinism on canned synthetic margin vectors (satisfiable +
  degenerate m_med = 0 edge, must-HALT); (iii) byte-diff vs v1.3 backbone
  (band + split logic ONLY). No filed-row recompute (nothing filed — gap
  owned, not patched around).
- **W1:** ONE GPU trial (T4, cap ≤2h, Big experiment VERBATIM + H1 backbone
  block, exact diff filed W0, banned-import grep). Out of scope (HALT if
  attempted): H2/H3/steering/hands, any band/quantile/SEP/ent/match touch
  post-freeze, second GPU run under v1.1 cover.

## Bars
- **HARD-OPEN** iff T36a-f green + hook==mem + det 0.0 + hand zero-exec + ev8
  proven + held-out H1 rates filed (ASK/C_H/M_H/H + margins + killer taxonomy)
  + calibration vector + m_med filed (ledger AND stdout).
- **BAND-STILL-VACUOUS** iff held-out ASK = 0 with frozen bands (file the
  discrepancy + killer taxonomy, route H2). **CALIB-DEGENERATE** iff m_med = 0
  (route redesign). **BLOCKED-*** (v1.3 taxonomy). Rates DESCRIPTIVE;
  held-out target (0,30] is a check, never a bar; calibration silent by design.

## Waves (COMPLETE-gated; spec v1.1 filed BEFORE code, after countersign)
- **W0:** freeze-point audit + canned-vector determinism + byte-diff + dry-run.
- **W1:** (W0 COMPLETE) ONE GPU run + receipts + analysis.
- **W2:** closeout `self-u71-hard-closeout.md` + verdict.

## Falsifiers
- m_med recompute mismatch vs in-run vector, any constant touched post-freeze,
  held-out read before freeze, H2/H3 smuggled in, rate bar smuggled in, second
  GPU run under v1.1 → new version + battery + countersign.
