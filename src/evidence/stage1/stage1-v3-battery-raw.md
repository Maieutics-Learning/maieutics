# Stage 1 v3 discovery draft — battery RAW (2026-12-17)

Sealed artifact-only legs in parallel on frozen
`stage1-mini-prereg-v3-discovery-DRAFT.md` (fetched live, 4230 chars);
outcomes withheld (no gated run exists); no leg saw another.
Full reply text saved verbatim BEFORE adjudication (agents-augment §3).
Key presence recorded by length only (gemini 53, groq 56, openrouter 73)
— no key material in this file.

## Leg 1 — generateText fresh-eyes (ruthless single check) — PARTIAL
Return type object with text/generatedText/stopReason fields; full text:

**VERDICT: PARTIAL**

1. **Metric Confound:** The shift to `ARI_all48` (singleton convention) is a necessary correction for the v1.2.4 failure, but it collapses "coverage" and "cluster recovery" into a single composite. A high ARI here could be driven by sheer coverage of nodes without actually recovering the cluster structure.
2. **Calibration Gap:** The arm-blind calibration shows random subsets yield an ARI_all48 mean of 0.388. If `nav` only marginally exceeds this, the "discovery" claim is noise. The 16/20 sign bar is necessary but potentially insufficient if the effect size is small.
3. **Spectral Bias:** Using NJW Laplacian eigenvectors + k-means as a "fixed external decoder" is risky. Spectral clustering is sensitive to node density; if `nav` visits nodes in a non-random, spatially biased way, the spectral decoder may "recover" the partition via geometry rather than actual discovery of the latent structure.
4. **Symmetry Control:** Missing a comparison against a "random walk" baseline on the same graph $G$. If a random walk achieves $ARI\_all48 \approx 0.4$, the `nav` agent is not "discovering" anything; it is simply traversing.

**Cheapest Next Experiment:**
Run a baseline agent (pure random walk) on the same $G$ and $G'$ for $T=48$. Compare `ARI_all48` of the random walk vs. `nav`. If $p > .01$, the discovery claim is void.

## Leg 2 — Gemini math/implementation auditor — TRANSPORT-MISSING
Single attempt (gemini-flash-latest), no retry hammering:
{ok:false, reason:"You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-", wallMs:26281.94, model:"gemini-flash-latest"}
Leg remains OWED when quota recovers; counted neither for nor against.

## Leg 3 — Groq alternative-explanation (openai/gpt-oss-20b) — ok:true
promptTokens 1370, completionTokens 932, wallMs 2022.485. Full text:

**Verdict:** The draft does not preclude a *detector‑guided exploration* mechanism that lets nav beat nb on ARI_all48 without genuine discovery. The design lacks a minimal test to rule this out.

**Findings**

1. **Rival mechanism** – Nav could be using the frozen spectral detector’s labels to bias its node‑selection policy (e.g., preferring nodes with high spectral centrality or already‑well‑clustered nodes). This would inflate ARI_all48 by visiting nodes that the detector already labels correctly, not by discovering the planted partition.

2. **Cheapest killer test** – Run nav on the same graph with the detector replaced by a *random* labeling (or disabled entirely). If nav still outperforms nb on ARI_all48, the advantage is not due to discovery but to the detector‑guided bias.

3. **Design coverage** – The current spec includes a “rig” test (nb > rand on ARI_all48) but **does not** test nav against a random detector. Thus the proposed killer test is not already present.

**Recommendation** – Add a mandatory “detector‑null” arm: nav must be evaluated with a random or no detector. Only if nav still beats nb on ARI_all48 can the claim of discovery be considered credible.

## Leg 4 — OpenRouter implementation auditor (liquid/lfm-3-1.7b:free) — MODEL-CAPACITY MISSING
{ok:false, reason:"no-text finish=length", wallMs:27400.265, model:"liquid/lfm-3-1.7b:free"}
Same capacity failure as v1.2.2 Leg 4 at 4096-token cap. Not counted as a review.
