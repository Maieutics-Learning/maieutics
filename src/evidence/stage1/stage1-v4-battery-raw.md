# Stage 1 v4 draft — battery RAW (2026-12-17)

Sealed parallel legs on frozen `stage1-mini-prereg-v4-DRAFT.md`
(4933 chars fetched live), outcomes withheld for v4, no leg saw
another. OpenRouter not attempted (documented repeat capacity
failure at 4096 cap in v3 battery). Full text verbatim before adjudication.

## Leg 1 — generateText fresh-eyes — PARTIAL
**VERDICT: PARTIAL**

**Findings:**

1. **Tuning’s Edge:** The "repair" (D2 multi-restart k-means) provides a marginal ARI gain of $+0.0049$ on subset means. This is statistically negligible. The author is betting a version increment on a noise-floor improvement.
2. **The "One Seed" Fallacy:** v3.0 failed by one seed (15/20). A $+0.0049$ delta in calibration does not guarantee a flip in the wave outcomes. This is not a "repair"; it is a prayer.
3. **Deterministic Loophole:** "First-arrival order" for k-means starts is risky. If the nav/nb agents visit nodes in different orders (even if the final set is identical), the "deterministic" starts shift, potentially introducing a hidden variable into the detector's initialization.
4. **Control Gap:** No ablation of the k-means start-set. They used a fixed set of 7 starts; they haven't proven that $N=7$ is sufficient or that the specific choices $(\{0, n-1, ...\})$ aren't overfit to the calibration subsets.
5. **Symmetry:** Twin-graph validation is the only thing saving this from a REJECT.

**Cheapest Next Experiment:**
Run a "Sensitivity Sweep" on the detector: Vary the k-means start-set (random vs. fixed) on the v3.0 failed seeds. If the label output is unstable across different deterministic starts, the "repair" is an illusion.

## Leg 2 — Gemini math/implementation — TRANSPORT-MISSING
Single attempt (gemini-flash-latest): {ok:false, reason:"You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-", wallMs:26395.725, model:"gemini-flash-latest"} — leg OWED, counted neither way.

## Leg 3 — Groq alternative-explanation (openai/gpt-oss-20b) — ok:true
promptTokens 1612, completionTokens 1496, wallMs 2397.07. Full text:

**Verdict: FAIL – alternative explanation not ruled out**

**Findings**

1. **Rival mechanism** – *ARI calculation bias*: The external decoder or ARI routine may treat unvisited nodes (singletons) differently for nav versus nb. If nav’s ARI_all48 computation inadvertently ignores or down‑weights unvisited nodes while nb’s does not, nav can appear to outperform nb even though the underlying detector is unchanged.

2. **Cheapest killer test** – Run both nav and nb on a *null graph* (Erdős–Rényi with p≈0.01, no planted community). Compute ARI_all48 for each. If nav still reports a higher ARI than nb, the bias is present. This test requires only the existing driver and no new data.

3. **Design containment** – The draft specifies no change to the ARI computation or external decoder beyond the detector repair. Thus the bias is *not intentionally included*; however, it could arise from a hidden bug or undocumented tweak in the ARI routine. The spec does not preclude such a bug, so the alternative mechanism remains plausible.

Because the design does not explicitly exclude this bias, the claim that nav beats nb solely due to the detector repair cannot be verified. The experiment must first confirm that ARI_all48 is computed identically for nav and nb before attributing any advantage to the detector change.
