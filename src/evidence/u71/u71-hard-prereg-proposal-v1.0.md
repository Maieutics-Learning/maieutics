# U71-HARD prereg-proposal v1.0 (median-anchored bands; exact formula; offline gate)

**Cover:** drafted 2026-11-30 under owner "go ahead, will countersign everything"
(= pre-countersign for proposal + battery now); spec + code + Waves covered ONLY
by a version-bound countersign on this exact v1.0 (checked before spec; else
HALT). Auditor-bound: median-of-filed-margins for H1; dynamic baseline is H2;
median from designated calibration frozen pre-held-out; exact formula HERE (no
"median-anchored" ambiguity). NO PUSH without order + PAT.

## Design (band change ONLY; everything else verbatim v1.3)
- **Calibration distribution (designated, frozen):** the 100 filed v1.3
  per-episode margins, recomputed by walkthrough-v2 §6 recipe from
  `wantmouth-live-bigdiag-eval.csv` + `wantmouth-live-mouthdetailed-hook.json` +
  detailed sample path in the log-tail. W0 files: the 100-margin vector +
  SHA-256 of the vector + m_med + the recomputation log. `m_med` = median =
  (x_(50) + x_(51))/2 of the ascending-sorted 100 margins (1-indexed 50th/51st).
  Tie/NaN rule: margins ≥ 0 by construction (ascending-sort diffs); NaN →
  HALT-FIX (recompute, never impute). Assert m_med > 0, else HALT-FIX (a zero
  median means the calibration has no typical race — H1 is the wrong fix).
- **Exact H1 formulas (frozen v1.0; the auditor's anti-ambiguity rule):**
  SEP_H = m_med.
  C_H = 1 iff (0.5·m_med ≤ margin ≤ 2.0·m_med) AND (ent ≥ 1.5 nats, frozen
  sharpness-8 softmax per walkthrough-v2 §6).
  still_H = 1 iff margin < SEP_H.
  M_H = 1 iff still_H AND matches ≥ 2 (matches = count(ev < ev[t1]+0.10),
  frozen). H frozen v1.3 (MISSING → silent MISSING, zero-ev → H-veto priority).
  WANT_H = C_H AND M_H AND NOT H. L_H = 0 iff margin < 0.05·SEP_H else 2.
  B1 writer order frozen v1.3 with H1 bits substituted. "Factor-of-two
  typicality" (0.5×/2.0×) is the stated robustness principle: a real race is
  within a factor of two of the typical margin — descriptive statistics of
  already-filed data, filed before held-out, one shot, never refit.
- **Satisfiability proof (filed, checkable):** C_H needs margin ≥ 0.5·m_med;
  M_H needs margin < m_med (SEP_H). Intersection ⊇ [0.5·m_med, m_med), nonempty
  iff m_med > 0 (W0 asserts). At equality margin = m_med: C holds
  (≤ 2.0·m_med), M fails (< strict) — the strict inequality is preserved and
  stated (same lesson as v1.3: equality insufficient).
- **W0-offline (CPU, zero quota, COMPLETE-gated):** re-enumerate the filed 100
  rows under H1 formulas; file H1-ASK count + killer taxonomy (C-death /
  M-death / ent-death / H-veto per row) + margin/ent/matches scatter. Gate:
  H1-ASK = 0 → HALT, verdict BAND-STILL-VACUOUS with the diagnosed blocker
  (expected blocker if any: ent — Big ent≈0 at sharpness 8; the entropy-scale
  question is then H2's with this diagnosis attached, not a v1.0 patch).
  H1-ASK > 30 → HALT-FIX (window too loose; narrow by preregistered rule only
  in a new version, never by refit). 1..30 → proceed to GPU.
- **GPU confirmatory (only if W0-offline 1..30):** ONE T4 trial, cap ≤2h, Big
  experiment VERBATIM (`randrot_10distinctobj_surf_agent num_parallel=4`,
  same env/quota discipline as v1.3) + H1 backbone block (the band-formula
  swap ONLY; exact diff filed in W0; zero other edits; banned-import grep).
  Ledger/hook/observer/eval/quota/log-tail receipts as v1.3.
- **Out of scope (HALT if attempted here):** rolling/dynamic baselines (H2),
  entropy-sharpness changes, new/harder episodes (H3 — may bundle only in a new
  version), steering/hands, any band/quantile touch after freeze.

## Bars (quorum n/a — single confirmatory run; gates as v1.3)
- **HARD-OPEN** iff T36a-f green + hook==mem + det 0.0 + hand zero-exec + ev8
  proven + H1 rates filed (ASK/C_H/M_H/H + margins + killer taxonomy). Rates
  DESCRIPTIVE (target band (0,30] is a check, never a bar).
- **BLOCKED-*** (same taxonomy as v1.3: WRITE/READBACK/DET/HAND-LEAK/ENGLISH/
  FEEL-BYPASS/HONESTY/INTERFERENCE). **BAND-STILL-VACUOUS** (W0-offline 0, or
  GPU ASK 0 despite offline non-vacuous — file the discrepancy, route H2).

## Waves (COMPLETE-gated; spec v1.0 filed BEFORE code, after countersign)
- **W0:** calibration recompute (100-vector + SHA + m_med + log) + satisfiability
  assertion + backbone diff audit (band swap ONLY, byte-diff filed) + twin
  determinism of H1-bit evaluation on filed rows + dry-run timing.
- **W1:** (gated on W0-offline 1..30) ONE GPU run + receipts + analysis.
- **W2:** closeout `self-u71-hard-closeout.md` + verdict.

## Falsifiers
- m_med recompute mismatch vs filed vector, any band/quantile/SEP/ent/match
  constant touched post-freeze, H2/H3 smuggled into v1.0, rate bar smuggled in,
  second GPU run under v1.0 cover → new version + battery + countersign.
