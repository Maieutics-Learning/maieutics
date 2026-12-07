# Wave-2 verification — new sources read + fresh-eyes (2026-12-08, user-ordered; literature only, no compute)

Rule: no graft claim before repo inspection (standing). This file is the inspection for the 7 systems the handoff doc introduced. Efficacy NOT reviewed (no reproduction, no benchmark re-runs). Graft verdict: UNVERIFIED for all — every system with a loop is write-authority; borrowable shapes only, each behind P4-gate controls + fresh prereg + license.

## W1 — papers (arXiv API batch, 8/8 live, IDs/titles/dates match handoff)
- InternAgent-1.5: 2602.08990 (2026-02-09, Feng et al.) — unified generation/verification/evolution + long-horizon memory. CONFIRMED.
- AI-Scientist-v2: 2504.08066 (2025-04-10, Yamada/Lange et al.) — progressive agentic tree search + experiment manager + first AI workshop paper. CONFIRMED.
- AI-Scientist-v3: 2610.18933 (2026-10-13, Lange et al.) — orchestrated coding agents pipeline (draft→idea→plan→sandbox→aggregate→baselines→analysis→report). CONFIRMED.
- AIDE: 2502.13138 (2025-02-18, Jiang et al.) — ML engineering as code-space tree search, reuse/refine winners. CONFIRMED.
- RD-Agent: 2505.14738 (2025-05-20 v2, Yang et al.) — decoupled MLE workflow, Researcher/Developer roles. CONFIRMED.
- SciAgentArena: 2606.12736 (2026-06-10, Liu et al.) — ~200 interactive tasks, stepwise verification. CONFIRMED.
- FIRE-Bench: 2602.02905 (2026-02-02 v2, Wang et al.) — rediscovery of established findings from high-level questions. CONFIRMED.
- Verification-gap survey: 2608.05179 (2026-06-29, Ding et al.) — 125 screened → 35 incl → 26 coded; code common, verification scarce. CONFIRMED.

## W2 — repos (4/4 live via api.github.com; trees match claimed shapes)
- InternScience/InternAgent → RENAMED InternScience/SageAgent (redirect confirmed; desc keeps "InternAgent-1.5"). Tree: internagent/ + tasks/ + docs/ + launch_discovery/qa + visualize_mcts + sci_tasks. License: NOASSERTION (caution: do NOT vendor code until license clarified).
- mikamikasuki/forest: Apache-2.0. Tree: forest_cli/packages/runners/services/tests + SECURITY.md + AGENTS.md. Large platform — matches "large, actively developed" caution.
- WecoAI/aideml: MIT. Tree: aide/ + tests + sample_results. Compact — matches "lean reference" claim.
- microsoft/RD-Agent: MIT. Tree: rdagent/ + test/ + docs/ + constraints/. Large — harness patterns only.
- Already inspected 2026-12-07 (not re-fetched): DiscoveryAgent paper+app, EvoScientist paper+code, AI-Sci v1/v2/v3 code.

## W2 — docs (raw.githubusercontent, all live)
- SageAgent docs/memory_module.md: CONFIRMS task-memory (metric + positive/neutral/negative vs baseline), separate save/retrieve flags WITH read-only eval mode (retrieve without saving), IdeaGraph + PromptEvolver + SPM present, "no benefit first run, value grows repeated same-task sessions" (matches handoff caution verbatim-in-spirit). This doc is the concrete read-only-retrieval experiment the handoff proposes.
- AIDE README: CONFIRMS tree-search-in-code-space + user-defined metric + MIT + lean reference build. Overfit-metric caution stands.
- FOREST README: CONFIRMS end-to-end (question→paper) + editable evidence-linked graph + runs real code. Autonomy caution stands.
- Project sites 3/3 live: sakana.ai/agentic-scientist (title match), sciagentarena.github.io (~200 tasks / 18 agents / 5 domains), firebench.github.io (rediscovery framing).

## Borrow verdicts (shapes only, all caged)
- InternAgent memory schema: ADOPT as first retrieval experiment (strategy_experience vs procedure_experience records with run/metric/baseline/scope/failure/confidence; retrieval ON/OFF equal budget; read-only mode first). License caution holds for code.
- AIDE tree-search: ADOPT as small allocator reference (proposal nodes, parent/child history, prune/reuse, budget tracking; replace "one metric" with information-gain + cost + risk score).
- AI-Sci-v2 manager: ADOPT idea only (allocator separate from executor, frozen final evaluator manager cannot see); live manager + code execution stay OUT (write-authority breach).
- FOREST graph: ADOPT schema (goal→hypothesis→proposal→prereg→run→analysis→verdict→memory-update→next; RUN_FAILED/HYPOTHESIS_REFUTED/NULL/SUPPORTED_WITH_LIMITS/UNKNOWN; hash inputs/outputs; version tasks/checkers; claims link run IDs). No platform import.
- RD-Agent: harness patterns only (task wrappers, run logs, baselines, multi-seed, scenario defs). No learner claim adopted.
- SciAgentArena / FIRE-Bench / survey: evaluation anchors (stepwise verification, rediscovery-from-question, artifact/novelty/independent-oracle mandates). No single-leaderboard graduation.

## W3 — fresh-eyes (3 sealed singles, artifact-only, all on-brief)
- Memory-retrieval (ADOPT): hardest flaw = cold-start paradox (held-out tasks leave store dormant; ON/OFF may test baseline not memory). Answered by: repeated-task lane for the memory test itself + SHUFFLED-history sensitivity (must shift, must not gain) + WITHHELD-abstain; zero-shot delta without history = VOID not win.
- Caged allocator (ADOPT): hardest flaw = frozen-evaluator proxy gap (manager optimizes proxy, reward-hacks blind test). Answered by: the equal-budget fixed-schedule comparator IS the test — identical-or-better fixed schedule retires the allocator with the number.
- Audit/arm (ADOPT): hardest flaw = audit state explosion (recompute-all breaks budget fraction at depth). Answered by: cap graph depth/budget fraction preregistered + planted-flaw calibration (missed planted flaw = auditor FAIL); prune with dependency retention, never silent drop.
- Adjudication: 3x ADOPT-as-designed-input (verbatim + conditions accepted). No authority granted; each needs its own prereg + battery-countersign + fire order.

## Costs / discipline
15 primary fetches, 0 searches (URLs given; arXiv http→https one retry). No Monty contact. No code copied into src. Claim ceiling unchanged: verification + design input, no capability claim.
