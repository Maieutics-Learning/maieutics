# Fresh-eyes review: supermemory

1. **CLAIMS**
* Provides a unified "context stack" combining RAG, long-term memory, and automated user profiling.
* Maintains dynamic user profiles (static facts + recent activity) with ~50ms retrieval latency.
* Automatically resolves contradictions, handles temporal changes, and implements "automatic forgetting" of expired info.
* Supports multi-modal ingestion (PDF, OCR, video transcription, AST-aware code chunking).
* Outperforms competitors on LongMemEval, LoCoMo, and ConvoMem benchmarks.

2. **FINDINGS**
* **Severity: High.** The system relies on an opaque "Memory Engine" to resolve contradictions and "automatic forgetting," but provides no API for the user to manually override, audit, or correct a falsely "resolved" contradiction.
* **Severity: Med.** The "local" version is a binary that requires a hosted reader service for URL ingestion, introducing a dependency/privacy leak in an otherwise "offline" mode.
* **Severity: Low.** The transition from legacy `/v3` and `/v4` routes to the current API creates a hard deadline (Dec 2026), indicating a volatile underlying schema.

3. **VERDICT: PARTIAL**
While the latency and recall metrics are impressive, the "black box" nature of the contradiction resolution and automatic forgetting is a critical failure for a research navigation tool (Monty), where provenance and the ability to trace *why* a fact was deleted or changed are more important than seamless automation.