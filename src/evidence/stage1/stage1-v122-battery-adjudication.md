# Stage 1 v1.2.2 — fresh battery adjudication (2026-12-16)

Battery on frozen draft `stage1-mini-prereg-v1.2.2.md`: 4 sealed
artifact-only legs in parallel, outcomes withheld, no leg saw another.
Legs reached: generateText (own fresh-eyes), Gemini, Groq, OpenRouter.
HuggingFace not attempted (inference known 402-blocked in this vault).

- Leg 1 generateText fresh-eyes → **PARTIAL** (new sample; the earlier
  single-check on this same text was PASS — reviewer variance filed).
- Leg 2 Gemini math/implementation → **TRANSPORT-MISSING**: single
  attempt, HTTP 429 quota-exceeded (no hammering; quota block persists
  from earlier today). Leg remains owed.
- Leg 3 Groq alternative-explanation → **PARTIAL** (reply truncated
  mid-finding-5 at source; findings 1–4 + head of 5 adjudicated).
- Leg 4 OpenRouter implementation auditor (liquid/lfm-3-1.7b:free) →
  **MODEL-CAPACITY MISSING**: twice `no-text finish=length` (2048 and
  4096 caps) — the 1.7B model cannot complete a 12.5KB spec audit.
  Not counted as a review.

## Rulings

### Calibration circularity (Leg1-F1 fatal + Leg3-F1 fatal — convergent)
Two independent legs flagged item 10: T* tuned to the nav arm's own
cover time could inflate nav. **PARTIAL — priced residual, not a
blocker.** Defense on record: probe seeds are disjoint from wave seeds
and frozen before the driver exists; the same T* applies to every arm;
calibrating to *any* arm sets difficulty (the rand-calibrated version
measuredly saturated nav at ceiling and voided the rig — the failure
item 10 cites). Circularity in the strong sense (T* depending on
wave-seed nav outcomes) does not occur. Priced residual: the claim is
scoped to a nav-calibrated horizon (claim sentence says so explicitly);
a multi-horizon robustness sweep (Leg3-F2) parks in the v2 track as
report-only sensitivity, not a gate. No spec change.

### Leg 1 other findings
- F2 ARI proxy weakness + patch "report per-cluster |V_vis ∩ C_i|" →
  **ACCEPT (report-only)**: draft driver now dumps `vvisByCluster`
  (distinct visited per planted cluster) beside every row — trace-
  derived, gate-invisible. Metric itself unchanged (proxy disclosed).
- F3 SBM confound / ER-graph control → PARK v2 (third sighting of the
  ER stress probe; scope label already limits the claim to this graph).
- F4 ARI degeneracy requires |V_vis|≥10 → REJECT as gate (item 4
  convention + item 9 reporting already cover; at T*=48, |V_vis| is
  expected ≳30 — filed wave-2 means .82/.61/.48 coverage).

### Leg 3 other findings
- F2 single-horizon robustness → PARK v2 report-only (see circularity).
- F3 second independent graph → PARK v2 (single-graph scope label).
- F4 raise sign bar to 18/20 → REJECT (bar move on reviewer opinion;
  16/20 one-sided p≈0.0059 is the filed tradeoff, Stage-0 precedent).
- F5 ARI-vs-RAND not gated → REJECT reopening: owner ruling recorded
  2026-12-16 — measure/report all, gate over-baseline only.

## Score
Adoptions: 1 report-only driver field. Real gaps: 1 convergent
(calibration circularity — priced, defended, parked robustness).
Transport-missing: 2 legs (Gemini quota, OpenRouter capacity) — neither
counted for or against the spec. Diminishing? The implementability
layer is barren across Leg1/Leg3 this round; remaining open item is the
owed Gemini math audit when quota recovers.

## Verdict: unchanged — v1.2.2 countersign-ready pending Gemini leg
Draft driver updated (vvisByCluster), re-parse-checked, still NOT run.
Fire chain unchanged: owner countersign v1.2.2 -> freeze driver ->
explicit fire order.
