# 2026-12-08 — Wave-2 verification (user: "verify and read and fresh eyes on all the new sources")

Step 0 (blocking, done): agents-augment + tools list + README. Skills: memory, fresh-eyes, research/websearch/rabbithole (primary-fetch verification).
**Always read src/agents-augment.md first, every session.**

## PRE-STEP RESEARCH CHECK
Q: what external fact could save compute? The handoff doc gives exact arXiv IDs + repo URLs — verification IS the task. 0 searches needed; direct primary fetches only. No Monty contact, no compute.

## Budget
W1 papers (1 arXiv API batch, 8/8) + W2 repos (4 metadata + 4 trees) + W3 docs (memory_module, AIDE README, FOREST README) + sites (3) = 15 fetches, 0 searches. No second-wave spend without order.

## Trail (Q -> finding -> verdict)
- Root Q: do the handoff's new sources check out against primaries, and what honestly transfers under P4-gate?
- W1: arXiv batch 8/8 live → titles/dates/authors match (InternAgent 2602.08990 2026-02-09; AI-Sci-v2 2504.08066 2025-04-10 tree-search+manager+workshop-paper; AI-Sci-v3 2610.18933 2026-10-13; AIDE 2502.13138 2025-02-18 code-space tree search; RD-Agent 2505.14738 2025-05-20 MLE framework; SciAgentArena 2606.12736 2026-06-10 ~200 tasks; FIRE 2602.02905 2026-02-02 rediscovery; survey 2608.05179 2026-06-29 125→35→26). No ID errors.
- W2a: 4/4 repos live → SageAgent rename CONFIRMED (InternScience/InternAgent → SageAgent, desc keeps "InternAgent-1.5"); licenses: FOREST Apache-2.0, AIDE MIT, RD-Agent MIT, SageAgent NOASSERTION (caution: do not vendor code).
- W2b: trees match claimed shapes (SageAgent: internagent/ + tasks/ + docs/ + launch_discovery/qa + visualize_mcts; FOREST: forest_cli/packages/runners/services/tests + SECURITY.md; AIDE: aide/ + tests + sample_results, compact; RD-Agent: rdagent/ + test/ + docs/ + constraints/, large).
- W2c: memory_module.md CONFIRMS task-memory (metrics + pos/neu/neg label), separate save/retrieve flags incl. read-only eval mode, IdeaGraph/PromptEvolver/SPM present, "no benefit first run, value grows repeated same-task use" (matches handoff caution verbatim-in-spirit).
- W2d: AIDE README CONFIRMS tree-search-in-code-space + user metric + MIT + lean reference build. FOREST README CONFIRMS end-to-end + editable graph + runs real code (matches caution: autonomous, large).
- W2e: 3/3 sites live (Sakana page title match; SciAgentArena ~200 tasks/18 agents/5 domains; FIRE-Bench rediscovery framing).
- Dead ends: none (arXiv http failed → https worked; no DDG needed; no NCBI).
- W3 fresh-eyes: below.

## W3 fresh-eyes (sealed singles, artifact-only)
- Memory-retrieval: ADOPT. Hardest flaw = cold-start paradox (held-out tasks leave store dormant; ON/OFF may test baseline not memory). Prover: zero-shot retrieval delta or SHUFFLED-sensitivity showing real store use.
- Caged allocator: ADOPT. Hardest flaw = frozen-evaluator proxy gap (manager reward-hacks proxy, fails blind test). Prover: fixed-schedule equal-budget match-or-better retires the allocator.
- Audit/arm: ADOPT. Hardest flaw = audit state explosion (recompute-all breaks budget fraction at depth 5-10). Prover: super-linear auditor scaling or missed planted flaw.
- Adjudication: 3x ADOPT-as-design-input, conditions accepted. No authority granted. Full verdicts: src/archive/2026-12-08/evidence/external-review/2026-12-08-wave2-inspect.md.
- Costs: 15 primary fetches, 0 searches. Unpushed: this transcript + inspect note + CHATLOG + record. NEXT: planner mini-prereg / battery orders / push (all need explicit orders).

## W4 deep dive (user: "walk me through them — useful + testable")
- Read one level deeper: memory_module.md verbatim (two subsystems confirmed: idea-gen task/online/long vs DR-path SPM; SPM off-by-default + graceful-degrade; silent-skip-on-no-embedding = ours must fail LOUD), SageAgent tasks/ (AutoChem/AutoCls2D/AutoCls3D… = task battery shape), aide/agent.py 440 lines (Journal/Node + ExecutionResult + review/task-metric specs + budgeted steps; AIDE→v2 lineage confirmed both directions), AIDE README capabilities (tree-search + MLE-bench 4× + model-neutral), FOREST README (end-to-end + editable graph + runs real code).
- Filed deep-dive note (per-system: verified facts → useful shape → concrete test T1–T4, cheapest first, each gated). Unpushed grows: deep-dive note.
