# Gemini review: supermemory (ms=16637)

### 1. FAITHFUL SUMMARY

* **Core Claims**: Supermemory is a state-of-the-art persistent memory and context engine designed to prevent AI models from forgetting across sessions. It claims #1 performance on LongMemEval, LoCoMo, and ConvoMem benchmarks, achieving 95% Recall@15 with a 99.4% context reduction (~720 tokens added).
* **Memory vs. RAG Mechanism**: Unlike traditional static RAG that retrieves stateless document chunks, Supermemory differentiates fact extraction from document retrieval. It maintains an evolving memory graph per namespace (`user_123`), tracking temporal updates, resolving contradictions (e.g., updating location changes), and automatically purging expired temporary facts.
* **Dual-Layer User Profiles**: Automatically maintains structured user state accessible via a single ~50ms API call (`client.profile`), divided into `static` facts (e.g., "Loves TypeScript") and `dynamic` context (e.g., "Debugging rate limits").
* **Hybrid Search Engine**: Combines document RAG chunks and extracted user memories into a unified similarity-ranked search response via `client.search` using `searchMode: "hybrid"`.
* **Multi-Modal Data Extraction & File System**: Features AST-aware code chunking, OCR for images, transcription for video, and PDF parsing. Introduces the Supermemory Filesystem (SMFS), optimized to reduce agent token consumption by 3.0× on Claude and 1.75× on Codex during file operations.
* **Local Self-Hosting Architecture**: Offers a zero-config local binary (`supermemory-server` listening on `localhost:6767`) backed by an embedded graph engine and local vector embeddings (`Xenova/bge-base-en-v1.5`), capable of running fully offline when coupled with Ollama models.
* **Integrations & Ecosystem**: Integrates natively via Model Context Protocol (MCP) servers, agent tools (`@supermemory/tools`), and plugins for developer environments like Claude Code, Cursor, OpenCode, and Codex CLI.

---

### 2. HARDEST HOLE

**The Lack of Spatial-Structural Coordinate Frames in Memory Representation**

The fundamental premise of the Thousand Brains Project (and Monty) is that intelligence operates by building **allocentric 3D spatial models and sensory-motor coordinate frames** (via grid-cell/pose representations) to navigate objects, environments, and abstract knowledge spaces.

Supermemory treats memory purely as unstructured textual facts, static/dynamic key-value lists, and vector-similarity embeddings. As stated in the text under *How memory works under the hood*:
> *"Memory Engine: Extracts facts, tracks updates, resolves contradictions, auto-forgets expired info... User Profiles: Static facts + dynamic context..."*

Because Supermemory relies on vector embedding similarity and ungrounded LLM fact extraction, it lacks any notion of sensory-motor sensor location, spatial displacement, physical body state, or structured reference frames. It cannot anchor sensory observations into a continuous coordinate space or generate predictive motor hypothesis loops. Consequently, it cannot serve as a structural `SensorModule` or spatial memory layer inside a Monty agent—it operates purely as a standard text-level conversational history buffer.

---

### 3. BORROW VS REJECT

* **BORROW**: The dual-layer profile paradigm (`static` long-term facts vs. `dynamic` active task state) alongside automated temporal fact expiration and contradiction resolution mechanisms.
* **REJECT**: The heavy reliance on ungrounded text-to-vector embedding similarity search (`searchMode: "hybrid"`) and LLM-driven raw text extraction as a substitute for structured reference-frame world models.

---

### 4. VERDICT

**REJECT as a Monty supplement.**

While Supermemory is an impressive developer tool for agentic context compression and conversational RAG, its vector-and-fact-list architecture fundamentally lacks the spatial reference frames, motor-sensor feedback loops, and allocentric coordinate transformations required for a Thousand Brains / Monty research sensor.