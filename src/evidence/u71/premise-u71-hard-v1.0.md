# Premise — U71-HARD (v1.0, NOT licensed)

Status: v1.0 DRAFT (median-anchored band fix for the frozen v1.3 unsatisfiability;
auditor chose median-of-filed-margins for H1, dynamic baseline deferred to H2).
Depends on: WANTMOUTH-LIVE v1.3 OPEN (100/100 hook==mem, det 2x, 0 bypass, ASK
0/100 descriptive) + walkthrough-v2 §6 re-derivation recipe + filed 100-episode
margin/ent/matches rows. No compute yet.

## Project (2-3 lines)
Swap ONLY the stub-scale bands for Big-calibrated median-anchored bands (exact
formula in the proposal; ent/matches/H/B1/T36 frozen), verify the conjunction is
satisfiable by construction, re-enumerate the filed 100 rows offline (CPU), and
— only if the offline count is non-vacuous — run ONE confirmatory GPU trial on
the same Big experiment verbatim to test the band fix ceteris paribus. Dynamic
baselines, entropy rescaling, and harder episodes are H2/H3, not this track.

## Terms (v1.0 frozen proposal summary)
- Calibration = the 100 filed v1.3 per-episode margins (recompute recipe
  walkthrough-v2 §6; hash filed W0). m_med = median (mean of 50th/51st order
  statistics, ascending). Assert m_med > 0 else HALT-FIX.
- SEP_H = m_med. C_H iff 0.5·m_med ≤ margin ≤ 2.0·m_med AND ent ≥ 1.5 (frozen).
  still_H iff margin < SEP_H. M_H iff still_H AND matches ≥ 2 (frozen).
  H/B1/T36a-f frozen v1.3. Satisfiable by construction: [0.5·m_med, m_med).
- W0-offline (CPU, zero quota): re-enumerate filed 100 rows under H1 bands;
  report H1-ASK count + killer taxonomy (C-death/M-death/ent-death). If 0 →
  HALT, file BAND-STILL-VACUOUS with ent-block diagnosis, route H2 (no GPU).
- ONE GPU trial only (T4, cap ≤2h, dual-base v13 verbatim + H1 backbone block;
  exact diff filed W0; zero other edits). Bars gate honesty/hook/det/hand, never
  rate. Locked verdicts HARD-OPEN / BLOCKED-* / BAND-STILL-VACUOUS.

## Scope agreement
- No dynamic baseline (H2), no entropy-sharpness change, no new episodes (H3),
  no steering/hands. Rates descriptive, target band (0,30] descriptive check,
  never a bar. One-shot: no quantile/band refit after held-out.

## Verified claims (numbers sacred, carried)
- v1.3: maxMargin 32.997763, C-window [1.6499,6.5996] vs M-window [0,0.5855)
  EMPTY, 0/3015 grid hits, critical maxMargin 11.70984874230614, ASK 0/100
  FORCED. SEP 0.585492437115307. Quota post 19919.012/108000, refresh 2026-12-05.

## Done / Next
Done: this premise + hard proposal v1.0. Next: battery (barrage + re-close,
H1-construct only) → countersign exact v1.0 → spec v1.0 (BEFORE code) → W0
offline → (non-vacuous only) ONE GPU build → closeout. NO compute until
countersign. NO PUSH without order + PAT.

## The ask
Hammer the H1 change only (median calibration + exact formula + offline gate +
same-experiment ceteris paribus + H2/H3 exclusion). Verdict (STANDS /
NEEDS-PATCH) + hardest falsifier that would make HARD-OPEN uninterpretable
(recomputed m_med mismatch? post-freeze band touch?). <=150 words, numbered.
No ELI5.
