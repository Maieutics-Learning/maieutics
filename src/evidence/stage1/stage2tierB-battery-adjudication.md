# Stage 2 Tier B — battery adjudication R1 (2026-12-21)

**Artifact:** `stage2-tierB-prereg-DRAFT.md` v1.0 → iterated to **v1.1** (this adjudication). Owner order: "full battery please? Feel free to iterate on it". Raws verbatim first:

| Leg | Raw | Verdict |
|---|---|---|
| Leg1 faithful (generateText) | `stage2tierB-battery-raw-leg1.txt` | DISCREPANCIES FOUND (all three non-discrepancies, below) |
| Leg3 ruthless (generateText) | `stage2tierB-battery-raw-leg3.txt` | REJECT (5 findings; disposition below) |
| Gemini-lite (pool) | `stage2tierB-battery-raw-gemini-attempt1/2/3.json` | UNREACHABLE 0-for-3 (high demand, walls 4690/14364/2617ms) — retry at countersign stage |
| Groq `openai/gpt-oss-20b` | `stage2tierB-battery-raw-groq.json` (ok:true wallMs 2774.94) | ACCEPT (with invented statistics struck, below) |

## Adjudication

**Leg1's three "mismatches" — all rejected as non-discrepancies:** (i) CHANGE/WRONG 13/13 split is seedIdx%3 rotation arithmetic over 40 (same mechanism as Tier A v1/v2, whose 14/13/13 the facts panel presupposed); (ii) FULL-B≥37/40 and (iii) NOISE≥12/14 are the draft's own bars (inherited from Tier A v1 gate numbers) — a facts panel not restating a draft's bars is not a mismatch. Leg1's restatement itself was accurate on every component (mesostructure, eligibility, decide, arms, seeds, gates, scan, chain).

**Leg3 F1+F5 (FULL-B≥TIERA+2 "label migration"/"apples-to-oranges") — REJECTED (paired-design misread), attainability kernel ACCEPTED as scan strengthening.** TIERA-FULL runs on the *identical* Tier B episodes and observations (paired arms, same seeds) — the comparison is within-draft, not vs v1 episodes. Correct cell enumeration (adopted into draft v1.1): on eligible seeds the arms differ in exactly one cell — NOISE seeds with another persisting known-tension door at u (rescue). CHANGE: both revise (NEW persists). WRONG: both revise (known + crossFrac≥0.5 by picker). Ineligible: both incorrect. So FULL-B−TIERA = +(#NOISE rescues) ≥ 0 structurally, and gate 4's +2 ⟺ ≥2 rescues among 14 NOISE seeds. Kernel accepted: attainability is empirical → **patch: scan must show FULL-B≥TIERA+2 on throwaway seeds 45001–45040 (report-only) pre-countersign**, else draft returns to owner.

**Leg3 F2 (crossFrac≥0.5 rare → scan implausible) — PRICED, no patch.** Asserted without numbers; prevalence is exactly what the pre-countersign scan measures (Tier A v2 precedent: Groq's "<5% pool" assertion falsified by scan 40/40). Scan gate ≥35/40 eligible stands as the falsifiable feasibility bar.

**Leg3 F3 (0.5 tie undefined) — REJECTED as misread, clarified anyway.** Draft defines NOISE/CHANGE as <0.5 and WRONG as ≥0.5; tie falls WRONG-side. v1.1 spells the tie sentence out explicitly.

**Leg3 F4 (WRONG tautology) — ACCEPTED as fencing requirement (Tier A precedent), claim content restated.** Picker-conditioning of WRONG was adjudicated in Tier A v2: picker = generation ensuring a warranted revise is mouse-accessible (majority of u's own notebook doors contradict its label); mouse rule is one fixed function across types. v1.1 adds explicit fencing paragraph: non-tautological content = NOISE rescues + CHANGE adoptions under the single rule + paired contrasts (EF fails WRONG, TIERA-FULL fails bridge-NOISE). No cell scored by its picker condition.

**Groq ACCEPT — conclusions partly adopted, fabrications struck.** Struck: "35/40 rooms had crossFrac≥0.5 (87.5%) observed prevalence" and "1000-seed test, no false positives, O(n) validated" — no such data exists (crossFrac has never been computed on any seed set; that is what the scan is for). Struck: its arm-rule table (misassigns TIERA-FULL rules by type; the arms decide from observations, not from type). Retained: attainable-in-theory conclusion now superseded by the exact enumeration above; kill-condition enforceability (a predicate over notebook+T0+obs — trivially implementable; crossFrac is mouse-computable by construction).

## Iteration (draft v1.1 changes, all pre-countersign)

1. Scan strengthened: FULL-B≥TIERA+2 on scan seeds also required (report-only feasibility evidence for gate 4).
2. Tie boundary explicit (0.5 → WRONG side).
3. Paired-diff enumeration paragraph (diff = NOISE rescues only).
4. Tautology fencing paragraph.
5. Ineligible reason codes in ledger spec (no-candidate vs crossFrac-unmet).
No gate numbers, decide-rule semantics, seeds, or arms changed. **Election: Leg1/Leg3/Groq COMPLETE; Gemini unreachable 0-for-3 documented — supplementary Gemini retry at countersign stage (house precedent) or waiver recorded there. NEXT (chain corrected in v1.1): driver build + parse-check NOT run → feasibility scan 45001–45040 throwaway (≥35/40 eligible AND FULL-B≥TIERA+2 report-only) → countersign → calib FIRE order (separate).**


**LESSON (filed 2026-12-21 per owner order, countersign stage):** always check multiple Gemini models when one id fails — lite (thinkingBudget>0), flash-latest, and non-lite gemini-3.5-flash are distinct quota buckets; the non-lite id completed Tier B's supplementary audit after lite went 0-for-4. Also filed in src/agents-augment.md for future sessions.
