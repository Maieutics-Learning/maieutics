# ConMonty open architecture round v1 — results (2026-12-13, owner-ordered; design only, assume-green)

Brief (neutral, no v2 leading): self-directed brain parts list + ConMonty 4-column detail + ASSUME every part works (S-install fixed, retrieval + temporal gates pass). ASK: propose final architecture — what goes where, connects, stored-vs-computed, what makes a concept stable/reusable. Caps: fresh-eyes <=180 words, gemini <=200 words. 4x stateless root.generateText parallel sealed + 1x pool gemini (gemini-3.6-flash, route long, wall 32802ms total for 4x + gemini).

## R1 (fresh-eyes)
1. **Core Engine (The Loop):** neoRL navigator drives the sensorimotor loop. It manages attention and budget, using ConMonty’s four-column structure (SECC, ACCC, RSCC, CSCC) as the predictive state-space for world grading.
2. **Knowledge Layer (The Notebook):** Alien-graph notebook serves as the primary write-ahead log. It stores raw traces, provenance, and theories with kill conditions. This is the "hard drive" for EvidenceGraphLM.
3. **Cognitive Architecture (CoALA):** Implements the retrieval-first rule. It categorizes data into semantic, episodic, and procedural shapes, utilizing Supermemory’s checklist/MCP tools for operational retrieval.
4. **Sensing Interface:** Monty eye feeds sparse readouts into the EvidenceGraphLM, converting movement-driven sensing into graph-based evidence.
5. **Audit Layer:** Ledger wraps every crossing, quantifying costs and calibrating accuracy via planted flaws.
6. **Stability Mechanism:** A concept becomes stable/reusable when ACCC (compatibility) and RSCC (stability) remain consistent across diverse episodes, triggering a transition from proto-concept to a generalized concept via CSCC biasing.

**Verdict:** neoRL (Control) $\rightarrow$ ConMonty (State) $\rightarrow$ CoALA (Organization) $\rightarrow$ Alien-graph (Storage).

## R2 (fresh-eyes)
1. **Core Engine:** NeoRL Navigator as the executive loop. It bids for budget and directs the Monty Eye (sensing) and Alien-Graph Notebook (structured theory/trace storage).
2. **Cognitive Layer:** CoALA kinds manage the data flow. Semantic/Episodic/Procedural memory is structured via the Supermemory shape, accessed by the retrieval-first rule.
3. **Concept Synthesis:** ConMonty (TBT) operates as the primary latent-space processor. It maps sensory expectations (SECC) to stability (RSCC) and context (CSCC).
4. **Verification:** The Ledger wraps every transaction (Input $\rightarrow$ Process $\rightarrow$ Output), using quantized bins and planted flaws to calibrate the auditor.
5. **Data Flow:** Monty Eye $\rightarrow$ Alien-Graph (raw traces) $\rightarrow$ ConMonty (pattern extraction) $\rightarrow$ CoALA (semantic storage).
6. **Stability:** A concept is stable/reusable when the ACCC (action-compatibility) and RSCC (regime-stability) remain consistent across diverse sensorimotor episodes. Stability is computed as the invariance of these predictive structures across different reference frames.
7. **Storage vs. Compute:** Storage = Alien-Graph (traces), CoALA (semanticized concepts). Compute = NeoRL (navigation), ConMonty (biasing/stability checks).

## R3 (fresh-eyes)
1. **Core Loop**: neoRL Navigator $\rightarrow$ Monty Eye $\rightarrow$ Alien-Graph Notebook. Navigator drives movement-sensing; Eye extracts EvidenceGraphs; Notebook logs raw traces and provenance.
2. **Cognitive Engine**: ConMonty as the processing layer. SECC/ACCC/RSCC/CSCC columns compute stability and compatibility. **Verdict**: Use dedicated columns for mechanistic falsifiability.
3. **Memory Hierarchy**: CoALA-shaped storage. Semantic (Concepts), Episodic (Traces), Procedural (Navigator loops). Supermemory shape acts as the indexing schema; Ledger provides the hash-linked audit trail for all state transitions.
4. **Concept Stability**: A concept is "stable" when ACCC (compatibility) and RSCC (stability) maintain consistent biasing across disparate episodes. Stability is an emergent property of predictive order, not a static label.
5. **Storage vs. Compute**: 
   - **Stored**: EvidenceGraphs, Ledger hashes, CoALA collections, Theory kill-conditions.
   - **Computed**: Reference frame transformations, RSCC/ACCC compatibility checks, budget bidding.
6. **Connectivity**: Sensorimotor $\rightarrow$ Predictive Structures $\rightarrow$ Semantic Storage. The Ledger wraps every crossing, ensuring the "brain" can audit its own learning trajectory.

## R4 (fresh-eyes)
1. **Core Loop**: neoRL Navigator $\rightarrow$ Monty Eye $\rightarrow$ ConMonty $\rightarrow$ Alien-graph Notebook $\rightarrow$ neoRL (budget/grade).
2. **Perception Pipeline**: EvidenceGraphLM extracts sparse readouts $\rightarrow$ mapped to ConMonty’s four-column structure (SECC/ACCC/RSCC/CSCC) to determine regime stability and context bias.
3. **Knowledge State**: 
   - **Stored**: Alien-graph (provenance/theories/kill conditions), CoALA collections (evaluations/performance), Ledger (quantized costs/hashes).
   - **Computed**: Reference frame stretching (ConMonty), attention bids (neoRL), retrieval-first rules (CoALA).
4. **Concept Stability**: A concept is "stable" when ACCC (compatibility) and RSCC (stability) remain consistent across diverse episodes, collapsing high-dimensional sensory data into reusable predictive structures.
5. **Verification**: Supermemory shape + MCP tools $\rightarrow$ Ledger auditor $\rightarrow$ Memorybench eval.
6. **Verdict**: ConMonty is the engine; Alien-graph is the disk; neoRL is the steering; CoALA is the quality control. Concepts emerge via biasing the four-column matrix, transitioning from proto-concepts to stable categories through repeated RSCC validation.

## GEMINI (pool router)
model=gemini-3.6-flash wallMs= route=
{"ok":true,"outputs":"**VERDICT:**\n1. **Physical/Sensing Layer:** Monty + neoRL Navigator.\n2. **Cognitive/Predictive Engine:** ConMonty (4-column rigid layout).\n3. **Memory/Knowledge Layer:** CoALA + Alien-Graph + Supermemory.\n4. **Audit/Control Plane:** Ledger.\n\n---\n\n**FINAL ARCHITECTURE PROPOSAL:**\n\n1. **Routing & Execution (Spatial/Sensory Loop):**\n   - **neoRL Navigator** drives physical/attentional movement over reference frames.\n   - **Monty Eye** emits sparse readout features via active sensorimotor movement, streaming directly to **ConMonty**.\n\n2. **Predictive Core (ConMonty Columnar Layout):**\n   - Implement **1 dedicated column per function** (mechanistic > emergent): SECC tracks raw sensory-expectation; ACCC evaluates action compatibility; RSCC predicts regime stability; CSCC biases context.\n   - **Stored:** Columnar weights, active reference frames, and proto-concept bindings.\n   - **Computed:** Real-time sensorimotor predictions, action agreement vectors, regime transitions.\n\n3. **Memory & Abstraction Pipeline:**\n   - **Alien-Graph Notebook** ingests raw traces from RSCC/CSCC stability states, building graph mesostructures and theories with strict kill conditions.\n   - **CoALA + Supermemory** structures these graph outputs into Semantic (laws), Episodic (traces), and Procedural (actions) memory via memorybench evaluations and MCP tools.\n\n4. **Verification Plane:**\n   - **Ledger** wraps all inter-module boundaries, logging hashed input/output/cost with planted flaws for auditor calibration.\n\n5. **Concept Stability Definition:**\n   - A concept becomes **stable and reusable** when an identical ACCC + RSCC predictive topology maintains high compatibility ($> \\theta$) across multiple, un-linked CSCC contexts without triggering an Alien-Graph theory kill condition.","promptTokens":522,"completionTokens":410,"tokensPerSec":67.59179501565009,"wallMs":6065.854999989271,"model":"gemini-3.6-flash","routedMs":6066.835000008345,"attempted":["gemini","petals"],"route":"long"}

## Convergence (what they collectively propose — not a ruling against them)
1. Loop drives: neoRL navigator = executive/steering, bids for budget + attention.
2. Eye senses: Monty EvidenceGraphLM sparse readout from movement.
3. Predictive core = ConMonty SECC/ACCC/RSCC/CSCC as the state space every reviewer names; stored weights + frames, computed agreement/stability/bias in real time.
4. Notebook = alien-graph disk: raw traces + provenance + theories + kill conditions; CoALA kinds + collections-shape organize, supermemory shape only as index/eval schema.
5. Ledger wraps every boundary, quantized + planted flaws.
6. Stability bar (all five agree): ACCC compatibility + RSCC stability hold across diverse episodes/contexts; CSCC biasing re-applies regime in new context without theory-kill. Gemini prices it: same ACCC+RSCC topology across unlinked CSCC contexts at theta without kill.
7. Split: R3 + gemini say implement 1 dedicated column per function (mechanistic, falsifiable). R1/R2/R4 leave emergent-vs-dedicated open.
8. Open ordering question: raw traces land BEFORE ConMonty (R2/R3: Monty->notebook->ConMonty->store) vs streaming DIRECT Monty->ConMonty then notebook ingests stable states (gemini/R4). Both keep notebook as durable store and ConMonty as compute.

Replies above are the verbatim record (round metadata: 32802ms, 4x sealed + gemini-3.6-flash long-route, in CHATLOG 2026-12-13 entry; disposable cache copy: scratch/conmonty-arch-round.json).
No license, no compute, no authority change. PROPOSED design input only.
