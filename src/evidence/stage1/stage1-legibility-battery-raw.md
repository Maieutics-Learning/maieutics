# Stage 1 legibility — multi-AI sealed battery RAW (2026-12-17)

Owner order: multiple fresh-eyes AIs, one by one, no context,
neutral prompts. Inputs filed verbatim:
`stage1-legibility-input-stage1.txt` (20,258 chars: the entire
Stage 1 section of index.html, main gate box + all bonus boxes,
tags stripped, fetched live) and
`stage1-legibility-input-index.txt` (67,489 chars: entire
index.html stripped). Legs run sequentially, none saw another.
Full results verbatim BEFORE adjudication (agents-augment §3).
Output caps hit on Legs 1-2 (texts end mid-sentence in source).

## Leg 1 — generateText, Stage 1 section — ok (output-capped)

Prompt: "The text below was extracted from a webpage. Without
any additional information, please provide: (1) a description
of the experiment(s) described, (2) the results reported, and
(3) your analysis of what the results do and do not show. Be
specific and cite the numbers given."

Based on the provided text, here is the description, results, and analysis of the experiments.

### 1. Description of Experiments
The text describes a series of tests—divided into a "Stage 1 Gate" and several "Bonus Pilots"—designed to evaluate different navigation and exploration strategies (referred to as "mice") in simulated environments.

**The Stage 1 Gate (Navigation/Discovery):**
*   **Environment:** A graph of 48 rooms divided into 3 neighborhoods of 16 rooms each. Doors within neighborhoods are denser (prob .22) than doors between them (prob .022).
*   **Objective:** To determine if a "navigator" (which tracks visit counts and moves toward the least-visited door) can explore better and reveal the neighborhood structure more effectively than a "control" mouse (which simply avoids immediate backtracking) or a "random" mouse (coin-flips).
*   **Metrics:** State-coverage (how much ground is covered) and concept-clustering (whether the map reveals the neighborhoods, measured via Adjusted Rand Index/ARI).

**The Bonus Pilots (Cheese-Finding):**
*   **Environment:** A 30x30 grid (900 rooms) with 5 hidden cheeses. Some tests use weighted paths (costs 1–10).
*   **Objective:** To test navigation efficiency under various conditions: blind searches, memory loss (half-book wipes), and the use of TD-learned value functions.
*   **Key Variants:**
    *   **Nav:** Least-visited greedy search.
    *   **Wfrontier:** A planner that routes to the nearest unexplored "frontier."
    *   **Tile-field/TD mice:** Use learned values/counts to steer.
    *   **Ablations:** Testing the impact of "wiping" map memory or adding "phantom" decoy goals.

---

### 2. Reported Results

**Stage 1 (v4.0 Final Run):**
*   **Coverage:** The navigator passed with $p = 9.5367 \times 10^{-7}$ (winning 20/20 seeds).
*   **Neighborhood Reveal:** The navigator passed with $p = 0.00000286$ (winning 19/20 seeds).
*   **Means (Reveal Score):** Navigator (.658973) $>$ Control (.37735) $>$ Random (.221228).

**Bonus Pilots (Key Findings):**
*   **v1 (Blind Race):** Nav took a median of 1214.5 steps vs. Oracle's 67.5.
*   **v4/v5 (Memory Loss):** In v4, wiping half the map tripled the navigator's search time (1283 $\to$ 3479.5 steps). In v5, the `wfrontier` planner rescued this, nearly matching its full-book performance (494 vs 477.5 steps).
*   **v7 (Cost Efficiency):** `wfrontier` beat `nav` on weighted cost (median 5328 vs 7111.5), winning 17–3 paired.
*   **v9b/c (TD Learning):** The "paper-faithful" TD mouse failed entirely (0/20) due to "traps" (scale mismatch/pacing). Once fixed in v9c, it finished 17/20 seeds, beating the shuffled control 17–0 ($p = 0.000015$).
*   **v10 (Learning Depth):** Excessive learning (20,000 steps) caused "toxicity," where the control mouse's exploration collapsed to only 3.5 distinct rooms.
*   **v12 (Erasure Shape):** Wiping rooms near the goal ("beacon") helped all mice; wiping a "ring" around the goal hurt all except the `logsoftAnti` mouse (20/20 completion).

---

### 3. Analysis of Results

**What the results SHOW:**
*   **Superiority of Planning over Greed:** The data consistently shows that while a greedy "least-visited" strategy (`nav`) is better than random, a frontier-based planner (`wfrontier`) is significantly more efficient, especially when map memory is degraded or paths are weighted.
*   **The Necessity of "Anti-Pacing" in Field-Based Steering:** The failure of v8 and v9b demonstrates that simply having a "value field" is insufficient; without a mechanism to prevent deterministic looping (anti-pacing), the agent becomes trapped.
*   **Memory Robustness:**

## Leg 2 — Groq (openai/gpt-oss-20b), Stage 1 section — ok (3000-token cap)

Same prompt as Leg 1. promptTokens 5571, completionTokens 3000, wallMs 4333.615. Outputs verbatim (ends mid-table at cap):

**1.  What was actually tested**

| Stage | Goal | Setup | Arms | Metrics | Calibration / cut‑offs |
|-------|------|-------|------|---------|------------------------|
| **Stage 1 – navigation gate** | Does a "navigator" that always steps through the least‑visited door explore a maze better than a random walk, and does the map it builds reveal the underlying neighbourhood structure? | • 48‑room graph (3 planted clusters of 16 rooms).<br>• Intra‑neighbourhood door probability = 0.22, inter‑neighbourhood = 0.022.<br>• 20 paired random seeds, 48 steps per run (≈ half the navigator's median cover time of 97 steps).<br>• "Twin" check: the maze is renumbered; the verdict must survive the renumbering. | • **Navigator (nav)** – counts visits, always takes the least‑visited door next door.<br>• **Control (nb)** – never goes straight back the way it came.<br>• **Random (rand)** – coin‑flip at each step. | 1. **State‑coverage** – proportion of rooms visited.<br>2. **Concept‑clustering (discovery)** – how well the visited rooms cluster into the planted neighbourhoods (measured by ARI). | • **Coverage bar**: win by a luck‑proof margin (permutation p < 0.01) and win ≥ 16 of 20 seeds on *both* coverage and discovery.<br>• **Rig**: control must beat random on ≥ 17 of 20 seeds.<br>• **Twin**: all runs must be bit‑identical after renumbering. |
| **Bonus pilots (cheese‑finding & other variants)** | A battery of exploratory experiments that probe the navigator's behaviour under different learning, memory, and reward conditions. | • 900‑room (30 × 30) maze, 5 hidden cheeses.<br>• Learning phase: 5 000 steps with no cheese.<br>• Test phase: run until 5 cheeses are collected or 5 000 steps are exhausted.<br>• Variants: blind race from scratch, half‑book wipe, frontier planner rescue, weighted rooms, tile‑field steering, TD‑learned value functions, learning‑time sweep, half‑book deletion, targeted erasures, phantom cheeses, told‑cheese rooms, dynamic wiping. | • Same three arms (nav, control, random) plus several specialised planners (wfrontier, logsoftAnti, etc.). | • **Completion** – number of cheeses found (0–5).<br>• **Cost** – weighted path length (or step count). | • Paired‑seed win counts (e.g., 17–3 means 17 wins, 3 losses over 20 seeds).<br>• Statistical

## Leg 3 — Gemini, Stage 1 section — TRANSPORT-MISSING (single attempt, owed)

{ok:false, reason:"You exceeded your current quota...", wallMs:21163.775, model:"gemini-flash-latest"} — OWED, counted neither way.

## Leg 4 — generateText, ENTIRE index.html — INVALID (middle-out truncation)

Prompt: whole-index text with "(1) What do the Stage 1 results mean for the rest of the document? (2) Can the Stage 1 presentation or its conclusions be refined?" Plugin console warning (verbatim): "warn: ai-text-plugin: The input (instruction + startWith) was longer than the AI model's context window allows (~7576 tokens max for the input), so the MIDDLE of the text was cut out (middle-out truncation) before it was sent to the AI: 67790 -> 22837 characters (~18335 -> ~6052 tokens). The AI did not see the removed middle part." The reviewer therefore did NOT see most of Stage 1; its answer keys on the head ("Working AI bar", senses/memory tests) and tail ("Diploma/Growth") and is filed here ONLY as a transport record, not as evidence about Stage 1:

Based on the provided text, here are the answers to your questions regarding Stage 1:

### (1) What do the Stage 1 results mean for the rest of the document?
The Stage 1 results (detailed in the "Working AI bar") serve as the **foundational validation gate** for the entire project. The document is structured as a progression from design to verification; Stage 1 represents the transition from a theoretical "Gameplan" to a proven functional prototype.

Specifically, the Stage 1 results validate the core components of the system architecture described earlier in the document:
*   **Senses/Intake:** Proven by the "10k-null silent" test.
*   **Memory:** Proven by beating the "no-memory" baseline and passing the 1k-file gate.
*   **Navigation/Explore:** Proven by the "noise exit," "100-symmetry," and "50 inverted pairs" tests.
*   **Allocation/Loop:** Proven by beating both fixed and random spending plans.

Essentially, if a component fails its Stage 1 "bar," the subsequent stages (like the "Diploma" or "Growth" phases) cannot be meaningfully executed.

### (2) Can the Stage 1 presentation or its conclusions be refined?
Yes. While technically comprehensive, the presentation is dense and relies heavily on jargon ("$\delta$," "$\theta(\lambda)$ hold," "10k-null silent"). To make the conclusions more robust and communicable, the following refinements are suggested:

**Specific Suggestions for Refinement:**
*   **Decouple "Simple" from "Technical":** The document currently mixes high-level summaries ("Simple:") with dense technical requirements. Creating a distinct **Verification Matrix** (a table) where the *Technical Requirement* is mapped directly to the *Simple Success Metric* would prevent confusion.
*   **Define the Baselines:** The text mentions "beats no-memory at $\delta$" and "beats fixed AND random per-cost." To make these conclusions "earned" and "believable," the document should explicitly define what $\delta$ is (the minimum significant difference) and what the "fixed/random" baselines actually are.
*   **Quantify "Recovery":** The "100 collapse $\rightarrow$ recovery shifts" is a critical conclusion. This should be refined from a percentage (kill-rate < 5%) to a **time-to-recovery metric**, proving not just that the system recovered, but how efficiently it did so.
*   **Clarify the "Symmetry" Logic:** The "100-symmetry" test (not getting excited by "new paint") is a high-level claim. Refining this to include a **false-positive rate** (how often it *did* mistake same-shape for novelty) would provide a more honest scientific conclusion.

## Leg 5 — Groq, ENTIRE index.html — TRANSPORT-MISSING (payload too large)

{ok:false, reason:"http-413", wallMs:548.145, model:"openai/gpt-oss-20b"} — 67,489-char prompt rejected. Supplementary half-index attempt (33,744 chars) also http-413 (wallMs 496.94). Counted neither way.

## Leg 6 — Gemini, ENTIRE index.html — TRANSPORT-MISSING (single attempt, owed)

{ok:false, reason:"You exceeded your current quota...", wallMs:32055.83, model:"gemini-flash-latest"} — OWED, counted neither way.
