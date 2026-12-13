# Supermemory two-repo round v1 — results (2026-12-13, owner-ordered; neutral "friend" brief, no project context)

Brief: friend has (a) working keyword-first local retrieval, (b) working multi-provider LLM fallback router. Candidates: supermemoryai/code-chunk (MIT, AST-aware chunking, tree-sitter, scope chain/imports/siblings/signatures, chunk/chunkStream/Effect APIs) + supermemoryai/llm-bridge (MIT, universal provider translation, zero-loss _original, SSE/thinking/structured/tool-calls/errors, npm). ASK: ADOPT/SKIP/LATER per candidate + delta-vs-setup + cost + cheapest pre-adoption test. 4x stateless root.generateText sealed parallel + 1x pool gemini-3.6-flash (long route, wall 3240ms). Total round 34266ms. All on-brief.

## R1
1. **Verdict**
- Candidate 1: **ADOPT**. Solves the "semantic gap" in code RAG; keyword search fails on structural dependencies.
- Candidate 2: **SKIP**. Redundant. User already has a working multi-provider router.

2. **Analysis**
- **C1 (code-chunk):**
  - *Adds:* AST-level granularity and scope-chaining. Transforms raw text into semantically valid code blocks for embeddings.
  - *Cost:* Tree-sitter binary dependencies, parsing overhead, maintenance of language-specific grammar versions.
- **C2 (llm-bridge):**
  - *Adds:* Unified API schema.
  - *Cost:* Adds a middle-man dependency to the critical path. Introduces a failure point between the router and the provider. High risk of "lowest common denominator" feature clipping.

3. **Test**
- **C1:** Run `chunk()` on a complex nested class with deep imports; verify the scope chain persists in the resulting embedding.
- **C2:** N/A (Skip).

## R2
1. **Verdict**
Candidate 1: ADOPT. Enables semantic code search; current keyword-only retrieval is insufficient for codebase navigation.
Candidate 2: SKIP. Redundant; friend already has a working multi-provider router.

2. **Analysis**
**Candidate 1:**
- Adds: AST-aware splitting and scope chaining. Transforms raw text into logically bounded code units.
- Cost: `tree-sitter` dependency, compute overhead for parsing, potential embedding model misalignment.

**Candidate 2:**
- Adds: Unified API schema and type-safe translations.
- Cost: External dependency, potential latency in the translation layer, maintenance of a third-party bridge for a solved internal problem.

3. **Test**
**C1:** Run a sample file through `chunk()` and verify if the scope chain correctly preserves class/method nesting for a complex nested module.
**C2:** N/A (Skip).

## R3
1. **Verdict**
- **code-chunk**: ADOPT. Solves the "mid-function split" problem inherent to naive RAG.
- **llm-bridge**: SKIP. Redundant given the existing multi-provider router.

2. **Delta & Cost**
- **code-chunk**:
    - *Adds*: AST-aware segmentation and scope-chaining.
    - *Costs*: `tree-sitter` binary dependencies, increased indexing latency, potential parse-failure edge cases.
- **llm-bridge**:
    - *Adds*: Standardized API schema/types.
    - *Costs*: Dependency bloat, unnecessary abstraction layer, risk of "least common denominator" feature loss.

3. **Cheapest Test**
- **code-chunk**: Run one large, complex file through `chunk()` and verify the output doesn't split a single function across two chunks.
- **llm-bridge**: Compare the bridge’s type definitions against the existing router’s internal types; if they align, the bridge provides zero marginal value.

## R4
1. **Verdict**
- Candidate 1: ADOPT. Keyword-first retrieval fails on structural code semantics.
- Candidate 2: SKIP. Redundant; friend already has a working multi-provider router.

2. **Technical Delta**
- **Candidate 1**: Adds AST-based semantic boundaries and scope-chaining. *Cost*: Tree-sitter runtime deps, parsing overhead, potential for chunk-size bloat.
- **Candidate 2**: Adds a standardized API schema. *Cost*: Unnecessary abstraction layer, dependency on a third-party proxy's evolution, additional failure point in the request chain.

3. **Cheapest Test**
- **C1**: Run a few complex files through `chunk()` and verify the scope chain preserves context for a downstream embedding model.
- **C2**: None. Redundant.

## GEMINI
{"ok":true,"outputs":"**1. Verdicts**\n- **CANDIDATE 1 (code-chunk):** **ADOPT** if notes contain >20% code; **SKIP** if prose-only. Granular AST chunking beats naive line-splits for code retrieval.\n- **CANDIDATE 2 (llm-bridge):** **SKIP**. Redundant bloat that duplicates their already-working multi-provider fallback router.\n\n**2. Concrete Value vs. Costs**\n\n*Candidate 1 (code-chunk)*\n- **Adds:** AST-aware chunking preserving scope/imports. Prevents broken context/mid-function splits in Candidate (a)'s retrieval step.\n- **Costs:** Large WASM/native dependencies (`tree-sitter`), parse latency overhead on large files, failure modes on unparseable/malformed code syntax.\n\n*Candidate 2 (llm-bridge)*\n- **Adds:** Standardized SSE stream parsing, thinking blocks, and lossless payload translation across providers.\n- **Costs:** Extra abstraction layer over existing router, dependency churn when provider APIs update, risk of subtle payload mutation bugs in `_original` payload reconstruction.\n\n**3. Cheapest Test Before Adoption**\n- **Code-chunk:** Run `chunk()` against their top 5 largest code notes; benchmark AST parse time and verify chunk boundaries don't fragment critical functions.\n- **llm-bridge:** N/A (Skip), but if forced: run an Anthropic tool-use stream through it to check if payload translation breaks their existing fallback logic.","promptTokens":392,"completionTokens":328,"tokensPerSec":101.24972411038331,"wallMs":3239.5499999821186,"model":"gemini-3.6-flash","routedMs":3240.594999998808,"attempted":["gemini"],"route":"long"}

## Tally (they convinced me — 5/5 convergence)
- code-chunk: 5x ADOPT (gemini conditional: ADOPT if notes contain >20% code, SKIP if prose-only). Reason: keyword retrieval fails on structural code semantics; AST boundaries + scope chain fix mid-function splits. Costs named: tree-sitter binary/WASM deps, parse latency, grammar-version maintenance, parse-failure edges, chunk-size bloat, embedding misalignment.
- llm-bridge: 5x SKIP. Reason: duplicates the working router; middle-man on critical path, LCD feature-clipping risk, dep churn on provider API updates, _original reconstruction mutation risk.
- Cheapest tests: chunk() on largest/most-nested files, verify no function split + scope chain survives to embedding; llm-bridge N/A (or type-diff vs internal router types).

Sources (re-fetchable): https://raw.githubusercontent.com/supermemoryai/code-chunk/main/README.md, https://raw.githubusercontent.com/supermemoryai/llm-bridge/main/README.md, https://api.github.com/repos/supermemoryai/code-chunk, https://api.github.com/repos/supermemoryai/llm-bridge. Replies above are the verbatim record (round metadata in CHATLOG 2026-12-13 entry; disposable cache copies under scratch/supermemory-*).
Design input only, no dependency added, no authority change.
