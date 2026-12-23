# Tier D0 battery R1 — adjudication (2026-12-22, pre-countersign)

Draft at battery: `stage2-tierD0-prereg-DRAFT.md` SHA `9ddaee2a` (12101 chars), full text in every prompt (owner lesson: no digest briefs). Raws saved verbatim before extraction: `stage2tierD0-battery-raw-leg1.txt` (3018 ch), `-leg3.txt` (3500 ch, Gemini `gemini-3.5-flash-lite` first-id success, thinkingBudget 1024), `-groq.txt` (3449 ch). **0 spec changes; 3 wording-clarity patches applied post-battery (below), no numeric/gate/picker change.**

## Leg1 comprehension (generateText) — FAITHFUL, truncated tail
Restatement matches draft on all seven asked items (change vs Tier C v2.0, weight components, picker per type, decide rule, gates 1–6 with exact numbers/seeds, both divergence cells, scan criteria). Raw ends mid-sentence in its audit section ("The draft defines w_sem = d_sem (distance), but then says the decide ruler uses $…") — truncation noted, retained. **Kernel accepted (clarity):** w_sem stores distance while plurality uses s=1/(1+d) — draft already stated the transform, but one explicit sentence added: "Plurality uses s(u,x), never d_sem directly; w_sem stores the distance component only." No discrepancy in substance.

## Leg3 rival (Gemini lite) — ACCEPT
- (a) Weighted theorem verified sound incl. tie-breaking (W_qw ≥ W_p ⟹ crossFrac_w ≥ 0.5). Agree.
- (b) Divergence enumeration verified complete; losses=0 structural because picker conditions on the weighted profile. Agree (fenced in draft).
- (c) Attainability handled by scan + dead-ruler return path. Agree.
- (d) **Kernel accepted (clarity):** eigenvector sign indeterminacy — if recomputation flipped orientation, distances change discontinuously. Draft now states the labels0-reproduction assert throws (scan row void) rather than proceeding silently; driver must implement throw-on-assert. Non-fatal as patched.
- (e) Tautology fencing air-tight. Agree.
- (f) Gate arithmetic correct — except Leg3's own parenthetical slips Gate 2 as "≥14/14"; draft gate is ≥12/14 (counts over 14 NOISE seeds, ineligible incorrect). **Leg3 slip rejected with draft text; no change.**

## Groq rival (generateText) — ACCEPT
Gate arithmetic rechecked independently correct (14+13+13=40; 22/26=13+13). Loss-cell analysis agrees losses=0 structurally on picker population. Flip feasibility argument (few near doors outweigh many far doors) matches design intent. **Kernel accepted (clarity):** `labels0` used before definition — added Tier C v2.0 notation definition at first use ('u' when unlabelled). Picker-supply risk already fenced (scan re-measures).

## Ruling
Battery R1 COMPLETE (3/3 legs, no unreachable leg, no waiver needed). Draft proceeds to driver build + parse-check (constructed-only) → feasibility scan 58001–58040. Claim seeds 59001–59040 remain unscored; countersign + FIRE remain separate owner words.
