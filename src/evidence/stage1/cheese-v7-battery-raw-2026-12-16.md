# Cheese v7 battery raw — sealed artifact-only reviews of cheese-weighted-frontier-v7-rereq.md v7.0 (2026-12-16)

Brief (identical all legs): "You are a ruthless ML reviewer. No prior
conversation exists; judge ONLY the requirements draft below. Outcomes
do not exist - this is a pre-run spec review. Be blunt, terse,
technical. No padding. Point at: internal contradictions, undefined
terms, information leakage (a mouse using knowledge it could not have),
unfair or broken comparisons, identity-check validity, metric/oracle
mistakes, and whether this design can actually answer its stated
question. End with exactly: VERDICT: PASS | PARTIAL | REJECT, then
numbered findings (max 8), each with severity (blocker/major/minor) and
the exact section it attacks. Max 700 words total." + full v7.0 text
(8628 chars fetched in-page). Exploratory pilot rereq; no outcome data
in brief. Adjudication: cheese-v7-battery-adjudication.md.

## Leg 1 — generateText (built-in) — VERDICT: PARTIAL (wall 24704ms)

The design is logically sound but reveals a fundamental mismatch between the hypothesis and the operational target rule.

**VERDICT: PARTIAL**

**FINDINGS:**

1. **Internal Contradiction (Blocker) - Section 1 & 5:** The hypothesis tests "route minimization" as a counter to "exploration-bound" costs. However, the `frontier` and `wfrontier` arms do not actually plan routes to cheese; they plan routes to the *least-visited room*. This is not a "planner" in the goal-seeking sense; it is a "systematic explorer" using Dijkstra. If the mouse is blind to cheese locations (Section 3), the "planning" is merely a more efficient way to be greedy about exploration, not a solution to the route minimization problem.

2. **Metric Mistake (Major) - Section 6:** The `costRatio` compares the test cost to a full-knowledge oracle. Because the planners are blind to cheese locations, the oracle gap will remain massive (~30x), regardless of whether Dijkstra routing helps. The ratio is a descriptive metric but useless for validating the "planning" hypothesis.

3. **Identity-Check Validity (Minor) - Section 5:** The requirement that `nav` rows must reproduce v6 exactly is a strong, valid identity check to prevent driver drift.

4. **Information Leakage (Pass) - Section 4:** The knowledge model is strictly enforced. The "entering a room reveals costs" rule is a believable approximation of a physical agent.

5. **Unfair Comparison (Minor) - Section 5:** The `nav` arm uses a seeded `choiceIndex` for ties, while planners are deterministic. This introduces a variance in exploration patterns that could marginally bias the "least-visited" target selection.

6. **Broken Comparison (Major) - Section 5:** The "unit-weight planner control" (`frontier`) is intended to isolate "weight-aware routing." However, since both `frontier` and `wfrontier` target the *least-visited* room, the only difference is the path taken to that room. If the map is fully known (as admitted in W1), the "frontier" logic is dead code, and the test is simply "Dijkstra vs. Greedy Step."

7. **Design Validity (Major) - Section 1 & 5:** The design cannot answer if "planning/commitment" helps in a general sense because the target (least-visited room) changes every step. The mouse is not "committing" to a goal; it is simply using a better algorithm to reach a changing target.

8. **Spatial Validity (Pass) - Section 2:** The 30x30 grid with mulberry32 seed-based edge weights is a standard, reproducible setup.

## Leg 2 — Gemini (pool source, gemini-flash-latest) — TRANSPORT-MISSING (owed)

Attempt 1: ok:true, wallMs 28205, model gemini-flash-latest — output
returned in the `outputs` field; extraction read the wrong field
(`text`) and the reply text was lost. Disclosed here, not hidden.
Attempt 2 (re-issue, correct extraction): ok:false, reason "You
exceeded your current quota, please check your plan and billing
details..." wallMs 14478. No further attempts (no hammering; quota
windows deepen). Leg filed TRANSPORT-MISSING / owed, same disposition
as prior rounds. A single capped retry is owed before any v7 fire.

## Leg 3 — Groq (pool source) — TRANSPORT-MISSING

Attempt 1 (openai/gpt-oss-20b, maxTokens 2048): ok:true wallMs 2835,
outputsLen 0 (empty).
Attempt 2 (same model, maxTokens 4096): ok:true wallMs 4681,
completionTokens 4096, outputsLen 0 — reasoning consumed the entire
budget, zero answer tokens (promptTokens 2344).
Attempt 3 (model llama-3.3-70b-versatile, maxTokens 2048): ok:false
reason http-404 (model unavailable on this key/tier).
Attempt 4 (default model, maxTokens 8192): ok:false reason auth-403,
wallMs 8429 — vault slot marked auth-failed by the source; may need a
re-paste in the browser vault (user action; key material never handled
in chat/files). No further attempts. Leg filed TRANSPORT-MISSING.

## Leg 4 — OpenRouter (pool source, liquid/lfm-3-1.7b:free) — VERDICT: REJECT

Attempt 1 (maxTokens 2048): ok:false reason "no-text finish=length"
wallMs 8961 (truncated with no text).
Attempt 2 (maxTokens 8192): ok:true wallMs 29276, outputsLen 2077.
Model is the weak free 1.7B lane — weight accordingly in adjudication.

VERDICT: REJECT

1. **Contradictory outcome claims** – Section 6 states wfrontier “wins primary paired cost” and “not worse than frontier,” yet also asserts wfrontier “loses to nav on cost.” This flips the primary comparison and leaves the central hypothesis unresolved. (Blocker) – Section 6.

2. **Void run on any nav deviation** – Section 3 requires nav rows to match v6 exactly and declares any deviation “voids the run (driver bug), it is not a result.” Thus the experiment cannot be performed correctly; the run is discarded on the first mismatch. (Blocker) – Section 3.

3. **Over‑exposure of edge weights** – Section 4 allows entering a known room to reveal *all* outgoing edge weights, including interior edges of unknown rooms. This violates realistic sensing and leaks information from unvisited areas (acknowledged as W2 but not resolved). (Major) – Section 4.

4. **Flawed oracle cost computation** – Section 6 builds the oracle tour by adding 5! permutations to a “segment cost” without checking graph feasibility or return‑to‑start, so the denominator is not the true minimum‑cost collection cost. (Major) – Section 6.

5. **Weight‑aware routing shows little effect** – Section 5 defines wfrontier with Dijkstra cost, yet Section 6 concludes “weights add nothing” and that “commitment helps, weights don’t.” Empirically wfrontier ≈ frontier, indicating the weight component is irrelevant, contrary to the hypothesis. (Major) – Sections 5, 6.

6. **Determinism asymmetry** – Section 3 notes nav breaks ties with a seeded `choiceIndex` while planners are deterministic given the book, creating an unfair advantage for nav. (Major) – Section 3.

7. **Learn phase shared across arms** – Section 5 states “Learn phase is nav for every arm”; planner arms never demonstrate learn‑phase planning, limiting the claim to test‑phase only. (Minor) – Section 5.

8. **Unsupported thresholds and sample size** – Section 6 cites “≥11 of decided seeds” as decisive, but only 20 seeds are available; medians and ratios lack confidence measures. (Minor) – Section 6.

## Round 2 confirmation — generateText on v7.1 — VERDICT: PASS (wall 9289ms)

The prior-round framing issues are now honestly scoped. By explicitly defining "Planners route to EXPLORATION TARGETS" and acknowledging that cheese locations remain unknown until arrival, the author has eliminated the "cheat" routing claim. The reduction to "least-visited-target routing" (W1) is correctly identified as the actual test mechanism under a complete map.

**VERDICT: PASS**

**Findings:**

1. **(Minor) Section 5: Determinism Asymmetry.** The contrast between `nav` (seeded randomness) and `planners` (deterministic) is a valid confounder, but the author correctly discloses it as a policy difference rather than a bug.
2. **(Minor) Section 5: Fallback Salt.** The use of salt=6/7 for isolated room fallbacks is a technical detail that ensures determinism without introducing bias, provided the "isolated room" state is rare/impossible in a 30x30 grid.
3. **(Minor) Section 6: Oracle Scope.** The oracle is correctly framed as a "full-knowledge bound" (scale reference) rather than a direct performance benchmark, preventing leakage of "perfect" routing into the agent's logic.
4. **(Minor) Section 7: W1/W4.** The author admits the "frontier" name is now a misnomer because the learn phase usually completes the book. This is honest scoping; the experiment actually tests *commitment to a target* vs *greedy local stepping*.
5. **(Minor) Section 9: Success Criteria.** The definition of success for the "weights" lever (wfrontier vs frontier) is cleanly separated from the "commitment" lever (planner vs nav).
6. **(Minor) Section 8: Bit-Identity.** The requirement for bit-identical reruns is a rigorous control against stochastic drift in the driver.
