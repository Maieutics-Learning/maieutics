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