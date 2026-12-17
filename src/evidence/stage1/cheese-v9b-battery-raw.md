# Cheese pilot v9b rereq — battery RAW (2026-12-17)

Sealed legs on frozen `cheese-neorl-v9b-rereq.md` (8559 chars fetched
live from src/), outcomes withheld, no leg saw another. Full result
objects verbatim BEFORE any extraction (agents-augment §3). OpenRouter
not attempted (documented repeat capacity failure). Leg texts below
are exactly as returned; Leg3 hit its 1800-token cap (completionTokens
1800, text ends mid-sentence in the source output).

## Leg 1 — generateText fresh-eyes — PASS

**VERDICT: PASS**

**Findings:**

1.  **Strong Null Hypothesis:** The inclusion of `tdgvfShuffle` (derangement of GVF rows) effectively isolates whether the *content* of the learned values provides the utility, or if the *mechanism* of the harvesting architecture (weighted sum of any distributed field) is sufficient for completion. This prevents the "architecture-only" success from being misattributed to learning.
2.  **Leakage Prevention:** The use of a disjoint calibration seed (999) for $\alpha$ selection ensures that the hyperparameters were not tuned to the test set (seeds 301-320), maintaining the integrity of the exploratory run.
3.  **Implementation Rigor:** The requirement for identity-checking the driver against the v9a ledger and the "frozen" nature of the weights at test time prevents post-hoc "nudging" of the agent's behavior during the test phase.
4.  **Discriminatory Power:** The pre-written readings are binary and mutually exclusive. They clearly distinguish between "completion via architecture" and "completion via learned content" by tying the result to the `tdgvf` vs `tdgvfShuffle` paired test.
5.  **Scope Honesty:** The spec explicitly acknowledges the simplification of the NRES-style codes (linear vs learned) and the lack of continuing TD, preventing an overclaim of "paper-faithful" accuracy while still testing the core hypothesis.

**Cheapest next experiment/fix:**
Since this is a "completeness" pilot, the only risk is a "null" result where nothing completes. If `tdgvf` fails but `tdgvfAnti` succeeds, the next cheapest move is to analyze the `tdgvf` trajectories for "limit cycles" (oscillations between two rooms) to confirm if the failure is due to the lack of the anti-oscillation penalty rather than a failure of the TD values themselves.

## Leg 2 — Gemini math/implementation — TRANSPORT-MISSING (single attempt, owed)

{ok:false, reason:"timeout>60000ms", wallMs:60001.01999998093, model:"gemini-flash-latest"} — leg OWED, counted neither way, not retried (no-hammer rule).

## Leg 3 — Groq alternative-explanation (openai/gpt-oss-20b) — ok:true

promptTokens 2541, completionTokens 1800 (cap hit), wallMs 2682.94. Full outputs text verbatim:

**Verdict:**
The design already contains a shuffle test that partially rules out the rival that the harvesting architecture alone drives navigation, but it does not fully eliminate that possibility. The cheapest killer test is a *random‑value* control (replace all GVF values with random noise or a constant), and this test is **not** present in the current artifact.

---

### Findings

| # | Rival mechanism that could explain a positive result | Cheapest killer test | Is the test already in the design? |
|---|------------------------------------------------------|----------------------|------------------------------------|
| 1 | **Harvesting‑only exploration** – the priority‑weighted sum over GVFs (inverse live‑tile counts) could drive the agent to explore efficiently even if the GVF values themselves carry no spatial information. In this scenario the agent would perform well simply because the priority scheme biases it toward unvisited macro‑tiles, not because the TD‑learned GVFs encode useful spatial predictions. | **Random‑value control** – replace every GVF value \(V_k(s)\) with a random number (or a constant such as zero) while keeping the same priority weights \(p_k\). If the agent still completes the blind cheese task at a rate comparable to the tdgvf arm, the result can be attributed to the harvesting architecture alone. | **No** – the artifact includes a shuffle test (tdgvf vs tdgvfShuffle) that preserves the marginal distribution of GVF values but destroys spatial contingency, but it does not randomize the values themselves. The random‑value control is a distinct, cheaper test that is not implemented. |

**Why the shuffle test is insufficient:**
The shuffle test keeps the same set of GVF values but permutes which priority weight is applied to which GVF. This preserves the overall distribution of values but still allows the agent to exploit any *spatial* structure that may exist in the values. If the agent’s performance drops to chance when the values are shuffled, it suggests that spatial contingency
