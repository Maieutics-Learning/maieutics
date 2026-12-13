# Round 4 neutral outsider assessment — index.html v2.3 (frozen: frozen-index-v23.html)
Brief: outside scientist, no context, 6 numbered points (goal/stage/rigor/clarity/architecture/next). Artifact-only: full stripped text (43852 chars) derived from frozen-index-v23.html (75579 bytes). Date 2026-12-13.

Legs: generateText fresh-eyes (ok), vault gemini-flash-latest (ok), vault gemma-4-26b-a4b-it (ok partial, thinking-noise + truncated tail; usable first-pass lines kept verbatim), Pollinations openai-fast (blocked, 402 free-limit, resets 00:00 UTC).

---

## Neutral-1 generateText fresh-eyes [ok]

1. **Project Goal**: To build a self-directed, self-learning AI architecture ("brain") capable of autonomous learning and exploration without human intervention.

2. **Current Stage**: **Instrumented / Plan**. While there is a detailed "gameplan" (v2.3) and a list of "P0-P5" gates, the "Run log" explicitly states "No runs yet on this checklist." The work consists of a design specification and a list of external dependencies.

3. **Rigor**:
    * **Strong**: The use of "prereg" (pre-registration), "countersign," and "atomic barriers" suggests a high bar for verification. The "S-probe" and "Zero-input silent" tests provide concrete, falsifiable metrics for sensory reliability.
    * **Hand-wavy**: Many critical definitions (e.g., "exact formula," "pass numbers," "delta") are deferred to a separate document ("v2.5"), making the current file a shell of a plan rather than a complete technical spec.

4. **Clarity**:
    * **Clear**: The conceptual data flow (Intake $\rightarrow$ Time $\rightarrow$ Memory $\rightarrow$ Explore $\rightarrow$ Loop $\rightarrow$ Growth $\rightarrow$ World) is well-defined.
    * **Confusing**: The distinction between "the project" (the builders) and "the product" (the AI) is blurred in the "Vault" and "Ledger" sections, requiring careful reading to realize the Vault is just a browser-based key store for the developers.

5. **Architecture**:
    * **Solid**: The modular separation of concerns (sensory input vs. durable graph vs. operation loop) is logically sound.
    * **Missing/Confused**: There is no mention of actual hardware, specific neural network topologies, or a defined API between the "seats" (proposer, grader, etc.). It describes *what* should happen, but not *how* the software components interface. It is a conceptual blueprint, not an implementation architecture.

6. **Next Steps for Serious Consideration**:
    * Evidence of a successful "P0" (Eye Repair) run.
    * The "v2.5" document containing the actual mathematical formulas for $\theta(\lambda)$ and "frozen-weight divergence."
    * A demonstration of the "atomic barrier" preventing intermediate reads during a "wave."

---

## Neutral-2 gemini-flash-latest [ok]

**1. Objective**  
The project aims to build an autonomous, self-directed artificial general intelligence ("self-learning brain") based on sensory intake (Monty) and reference-frame navigation (neoRL) that formulates, executes, funds, and audits its own learning without human intervention.

**2. Current Stage**  
**Plan / Early Instrumented.**  
*Evidence:*  
- "Run log (append-only): No runs yet on this checklist."  
- S0 explicit note: "PROPOSED DRAFT, uncountersigned, licenses nothing."  
- Status explicitly stated as: "design only", "manual entry only — boxes record, never run", and "nothing below runs."

**3. Rigor**  
- **Strong Gates/Controls:** Null-hypothesis baselines ("10k null sequences = 0 bids", "Any novelty on zeros = synthetic entropy, void wave"); statistical thresholds ("2-state MDP TD vs shuffled, p<.01, n=1000"); adversarial checks ("catch ≥1 planted flaw per wave"); hard fail triggers ("overrun = instant fail", "instant void on intermediate read").  
- **Hand-Wavy/Deferred:** Arbitrary, uncalibrated thresholds ("kill-rate <5%", "sliding window... ≥3x without drop"); vaguely operationalized metrics ("drift-symmetry probe", "ZK-transfer", "synthesis"); deferral of critical equations/thresholds to unseen external files ("exact mark lives in... v2.5 / prereg").

**4. Clarity**  
- **Clear:** The hierarchical stage gates (S0→P5), the zero-trust governance model (append-only ledger, strict prerequisite checks, token isolation), and the separation of client-side tracking from runtime execution.  
- **Confusing:** Dense, idiosyncratic jargon lacking operational definitions ("theta-lambda", "ACCC/RSCC/CSCC", "alien-graph", "mesostructures", "neoRL"); dual technical vs. simplified framing creates noise rather than semantic precision.

**5. Software Architecture Assessment**  
- **Solid:** Logical functional boundary separation (Intake, Time, Memory, Explore, Loop, Ledger); clear definition of append-only, immutable auditing mechanisms; explicit security boundary for client-side API keys.  
- **Missing / Confused:** Conflates browser UI (localStorage, IndexedDB vault, manual checkboxes) with runtime machine orchestration; zero concrete interface contracts (no schemas, RPCs, or typed APIs); no concurrency, scaling, or failure recovery models.  
- **Needed for Proper Architecture:** Formal API/data specifications (OpenAPI/Protobuf), decoupled deployment targets separating the management dashboard from the target execution environment, concrete IPC/event protocols, and operational state-machine definitions.

**6. What to See Next**  
Execution evidence for Stage 0: a countersigned mini-preregistration and raw, reproducible benchmark outputs demonstrating the `2-state MDP TD vs shuffled, p<.01, n=1000` test passing on an actual commit hash.

---

## Neutral-3 gemma-4-26b-a4b-it [partial: thinking trace + truncated tail, first-pass verdict intact]

HTML file (text content provided) from a public repo.
Judge ONLY the file.
6 numbered points.
<= 300 words total.
No preamble, no thinking trace, no word-count notes.
Blunt, technical. Quote only what the file says.

    *   *Title/Header:* "FULL GAMEPLAN CHECKLIST v2.3 PROPOSED 2026-12-13 design only technical + ELI5 manual entry only — boxes record, never run".
    *   *Core Concept:* A "self-directed, self-learning brain" (AI architecture).
    *   *Status:* "design only", "PROPOSED", "No compute on uncountersigned text", "No runs yet on this checklist".
    *   *Architecture:* Complex diagrammatic description (intake, time, memory, explore, daily loop, growth, world, vault, ledger). Mentions "bottom-up runtime data flow".
    *   *Methodology:* Highly rigorous testing framework (Stages S0-P5, specific statistical bars like $p < .01$, $n=1000$, "twin/shuffle controls", "planted flaws").
    *   *Components:* "intake", "time", "memory", "explore", "daily loop", "growth", "world", "vault", "ledger".
    *   *Current State:* "design only", "No runs yet".
    *   *Evidence of Rigor:* Extremely high emphasis on statistical significance, control groups (twin/shuffle), and "planted flaws" to prevent cheating.

    *   **1. Goal:** Design a "self-directed, self-learning brain that directs its own learning without human intervention."

    *   **2. Stage:** "design only" / "PROPOSED". Evidence: "No runs yet on this checklist" and "design only technical + ELI5 manual entry only".

    *   **3. Rigor:** Extremely strong/prescriptive controls. Specifics: "twin/shuffle controls", "planted flaws every wave", "p<.01 vs shuffled", "10k-null", "theta(λ) stability", "atomic barrier". It's not hand-wavy; it's hyper-rigorous on paper.

    *   **4. Clarity:** Confusing to an outsider. It uses dense, idiosyncratic jargon ("mesostructures", "theta-lambda", "ACCC/RSCC/CSCC", "neoRL") and assumes deep familiarity with the "Thousand-Brains" vision and specific research papers.

    *   **5. Architecture:** Highly detailed but theoretical. Components (intake, time, memory, explore, loop, growth, world) and interfaces (one-way feeds, two-way streets) are defined. It lacks implementation; it's a "blueprint" for a "bottom-up runtime data flow". To be proper software, it needs the actual "shipped product" code and "runtime" implementation of the "ledger" and "vault".

    *   **6. What to see next:** The actual implementation of "Stage 0" (temporal probe) and the "P0 eye repair" results to see if the "10k-null" and "p<.01" bars are actually met in practice.

    *   *Goal:* Design a "self-directed, self-learning brain that directs its own learning without human intervention."
    *   *Stage:* "design only" / "PROPOSED". Evidence: "No runs yet on this checklist" and "design only technical + ELI5 manual entry only".
    *   *Rigor:* Strong, prescriptive controls. Specifics: "twin/shuffle controls", "planted flaws every wave", "p<.01 vs shuffled", "theta(λ) stability", and "atomic barrier".
    *   *Clarity:* Confusing to an outsider. Uses dense, idiosyncratic jargon like "mesostructures", "theta-lambda", and "ACCC/RSCC/CSCC".
    *   *Architecture:* Solid theoretical blueprint but missing implementation. Defines components (intake, time, memory, explore, loop, growth, world) and "one-way roads" vs "two-way streets". To be proper software, it requires the "shipped product" runtime and the "ledger" (hash-linked record chain) implementation.
    *   *What to see next:* Execution of "Stage 0" (temporal probe) and "P0" (eye repair) to verify if the "10k-null" and "p<.01" statistical bars are achievable.

    *   Word count check: ~150 words. Well under 300.
    *   Format check: 6 numbered points. No preamble. Blunt/Technical.

    *   *Self-Correction during drafting:* Ensure I quote the file accurately.
    *   "design only" - Yes.
    *   "self-directed, self-learning brain..." - Yes.
    *   "twin/shuffle controls" - Yes.
    *   "intake, time, memory, explore, daily loop, growth, world" - Yes.

    1. Goal: Design a "self-directed, self-learning brain that directs its own learning without human intervention."
    2. Stage: "design only" / "PROPOSED". Evidence: "No runs yet on this checklist" and "design only technical + ELI5 manual entry only".
    3. Rigor: Strong, prescriptive controls. Specifics: "twin/shuffle controls", "planted flaws

---

## Neutral-4 pollinations openai-fast [blocked]

status=402 body={"status":402,"success":false,"error":{"code":"FREE_LIMIT","message":"Free limit reached: 100 replies a day per IP. It resets at 00:00 UTC, in 4 hours. Get unlimited replies with a Pollinations API key at https://enter.pollinations.ai/?ref=text","timestamp":"2026-12-13T20:08:31.309Z","fixUrl":"https://enter.pollinations.ai/?ref=text"}}
