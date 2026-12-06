# CodeGraph × Alien-spaces pairing analysis (2026-12-06, owner-asked)

Research (primary sources, fetched 2026-12-06): repo `colbymchenry/codegraph` (MIT; README 81,966 B via raw.githubusercontent), docs `core-concepts/knowledge-graph`, DDG search `codegraph skill agent code knowledge graph`. No workspace match (not previously evaluated).

## What CodeGraph is (one paragraph)
Local-first code intelligence for coding agents: a Rust kernel parses the repo with tree-sitter grammars into nodes (symbols/files, fixed kind vocabulary) + edges (calls, imports, extends, implements) stored in local SQLite (`.codegraph/codegraph.db`, FTS5 search), auto-synced on file change (2s debounce), queried via CLI (`query/explore/node/callers/callees/impact/affected/cycles`) or MCP tools (`explore` = symbols + source + call flow + blast radius in one call). Claim: fewer tokens, fewer tool calls, 100% local. The load-bearing ideas: (1) PRE-INDEX once, query often; (2) FIXED edge vocabulary so queries mean the same thing everywhere; (3) BLAST-RADIUS as a first-class query (what breaks if this changes); (4) FRESHNESS by construction (watch, don't re-crawl).

## Pairing with Alien spaces — verdict: YES, as lab tooling, with one honest boundary
The alien space today is a hand-linked chain: clusters_80.json (41.6 MB) → sampled triplets → seq0/1/2 proposals → preregs → kernels → results → notes → countersigns → INDEX/CHATLOG rows, all joined by file-naming conventions and my memory. It works at current scale (dozens of artifacts) and it is exactly the thing that breaks first if the alien line grows (more proposals, more exam rounds, cross-reading). CodeGraph's four ideas port cleanly:

1. Pre-index once: a tiny local index over `src/evidence/alien/` (+ bigmonty-port/decomp rows that alien rounds build on) — nodes for every artifact, edges filed at write time. Our `RESULTS_INDEX.md` is already a manual version of this; the port makes it queryable instead of greppable.
2. Fixed edge vocabulary: `sampled-from / reconstructs / preregs / fires-as / measures / reviews / countersigns / supersedes / blocks`. Today these relations live in prose ("v1.1 patch", "same guards as A3"); fixed kinds force every new file to declare its parents mechanically — the "walk from last push" requirement becomes a query, not a reading task.
3. Blast-radius queries: "proposal seq1 cites cluster X — which filed results depend on it?" / "prereg v1.1 changed what the v1.0 review approved?" We answer these by hand now (slowly, error-prone under compaction).
4. Freshness: our index rots between pushes by design (INDEX is edited, then pushed). A sync-on-write hook (append edge rows whenever a kernel/note/countersign is filed) keeps the graph at the working-record's freshness, not the last push's.

The boundary (owned, no steal without it): code edges are GROUND TRUTH (a call is a call — tree-sitter verifies). Alien edges are JUDGMENT (a proposal "tests" a residual only because we assert it). A graph over alien space records our claims; it cannot verify them the way tree-sitter verifies a call graph. So the alien-graph is a memory prosthesis with teeth (missing-parent checks: every result must point at a kernel, every kernel at a prereg, every prereg at a license), never an oracle. Reviews (fresh-eyes) stay outside the graph, judging it.

## Recommendation (my "what's next" — owner decides, licenses separately)
1. Cheap first: A4's deferred synthetic-positive control (proves the Stage-3 set code finds signal when signal exists; closes the methodology loop; CPU, one kernel, own prereg patch + license to fire).
2. Then: seq1 empirical round (next alien in queue; needs its own prereg + pre-review, same A3/A4 guards) — seq1's cloze/proxy machinery is the farthest from our bench, so its prereg must operationalize harder than A4's did; say so up front.
3. Background (no license needed, lab tooling): prototype `src/tools/alien-graph/` — JSON-lines edge log + 3 queries (lineage, dependents, orphans) — on the existing alien pile. If the 3 queries answer faster than grep once, keep it; else kill it (one-paragraph obituary, per tooling discipline).
4. Standing open: the substrate finding (roster has no clean memory — clean was never stored, so "never seen" is structural). Teaching the substrate clean/novel objects is new LEARNING, not readout work: needs its own prereg + license, not a patch to anything filed.

Nothing above fires compute; (1) and (2) need separate preregs + pre-reviews + fire orders when the owner wants them.
