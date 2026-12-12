# Maieutics / Monty — External Research & Integration Recommendations
**Prepared:** 7 December 2026  
**Purpose:** Identify code/papers that can materially help Monty become a self-directed, self-learning system; distinguish useful architecture from claims that are not proven; give the other AI a clear rationale and next action.

## Executive recommendation

Do **not** graft complete autonomous-scientist frameworks into Monty yet. The project’s present bottleneck is not a lack of agent roles; it is the lack of a validated learning signal and a planner shown to improve experiment selection under equal budget.

Recommended staged borrowing:
1. **Research-state/evidence graph + checkpoints** (FOREST patterns, DiscoveryAgent audit/checkpoint approach).
2. **Persistent strategy and experiment memory** (InternAgent SPM / IdeaGraph and EvoScientist evolution memory) but start read-only; log outcome and retrieval provenance.
3. **A small experiment-selection policy** (information-value/uncertainty or tree search ideas from AIDE/AI Scientist, initially proposal-only).
4. **A separate checker/auditor** (DiscoveryAgent style) with held-out, withheld, shuffled, stale-history, null and adversarial tests.
5. Only after planner advantage is measured, grant any controlled influence on the learning loop; full autonomy is a later license/prereg question.

The useful design target is **a thin Monty-specific research planner over existing evidence**, not a multi-agent platform migration.

---

## Research projects examined

### 1. DiscoveryAgent — best source for audit and checkpoint architecture
**Paper:** DiscoveryAgent: A Framework for Scientist-centric Agentic AI (arXiv:2611.21950, Nov. 16 2026)  
**Code/app:** https://github.com/evangorrell/DiscoveryAgent-app  
**Paper:** https://arxiv.org/abs/2611.21950

**What the primary paper reports:** A scientist-centric system that performs autonomous investigation while allowing the scientist to steer hypotheses between rounds. Audit agents interrogate checkpointed records to trace claims, reproduce analyses, and inform decisions. It reports results on variable-star classification and protein variant-effect prediction, plus case studies. The paper claims that scientists using audit agents identified 14× more valid errors than manual review in its evaluated setup.

**Why it maps to Maieutics:** It directly addresses the danger of an agent becoming opaque or self-validating over long horizons. The repo already values durable artifacts, run lineage, explicit gates, independent review, and a distinction between claims and evidence. DiscoveryAgent’s useful unit is not “a team of agents”; it is a **checkpointed research round with an audit surface and a steering boundary**.

**What to borrow:**
- Immutable per-round checkpoint: inputs, prompt/plan, experiment, result, artifact hashes, interpretation, unresolved alternatives.
- Auditor that receives only checkpoint artifacts and asks: can the claim be traced? can result be recomputed? does the proposed next step follow from evidence?
- Human/license boundary at round end; later possibly a machine policy, but only after its choices are validated.
- Separate “agent proposes” from “evidence verifies”.

**What not to borrow wholesale:** DiscoveryAgent-app is a Mac-local application with its own assumptions, API key/runtime, data-analysis workflows, and user interface. It is not a small Python planner to plug into Kaggle Monty. The public paper’s outcomes are task-specific, not evidence of a general self-learning brain.

**Priority:** HIGH for audit/checkpoint pattern; LOW for direct code graft.

### 2. InternAgent 1.5 — strongest concrete memory subsystem to inspect
**Paper:** https://arxiv.org/abs/2602.08990  
**Code:** https://github.com/InternScience/InternAgent (also appears as SageAgent after repository redirect)  
**Memory docs:** https://github.com/InternScience/InternAgent/blob/main/docs/memory_module.md

The repo contains several distinct memories, which is exactly why it is worth reading rather than treating “memory” as one generic vector store:

- **Task/online memory:** stores each completed idea/experiment with its metric and positive/neutral/negative relation to a baseline; retrieved during idea generation to avoid repeats and reuse wins.
- **Long memory:** IdeaGraph connects ideas by embedding similarity and PromptEvolver changes the generation prompt based on accumulated results.
- **Deep Research Strategy-Procedural Memory (SPM):** stores strategy-level planning experience and procedural execution lessons separately. The planner retrieves planning experience before constructing a task graph; executors retrieve execution lessons before subtasks; completed traces are distilled and written back to a knowledge base.
- **Research task reproduction:** accepts paper + data + checklist and tries to reproduce target findings; the checklist gives an external scoring target.

**Why it maps:** Monty’s existing problem is not just storing facts; it needs a disciplined way to store failed/successful experiment experience and reuse it to make a better next decision. The planner/strategy vs execution/procedure split is a particularly good model.

**What to borrow:**
- Keep two memory schemas initially: `strategy_experience` (which experiment-selection approach worked, under what conditions) and `procedure_experience` (how to run/interpret a task family).
- Every memory item should include source run, metric, baseline, scope, failure mode, and confidence/uncertainty; not just a natural-language summary.
- Separate retrieval from writeback so retrieval can be tested with memory read-only.
- A first experiment should compare retrieval ON/OFF and planner fixed/adaptive while holding budget constant.
- Idea similarity graphs should be evaluated against redundancy and predictive usefulness, not celebrated because they are connected.

**Important caution:** InternAgent memory is partly prompt-level reuse, not demonstrated parameter learning. Their own docs say the value grows after multiple sessions on the same task; memory can be silently skipped if embedding setup fails. Long memory also includes prompt evolution, which could become a policy feedback loop and needs controls. The 1.5 paper describes a broad system; its benchmark claims should not be assumed to transfer to Monty.

**Priority:** VERY HIGH for memory schema/protocol; MEDIUM for selectively borrowing code after dependency and behavior review.

### 3. EvoScientist — research-strategy evolution and rubrics
**Paper:** https://arxiv.org/abs/2603.08127  
**Code:** https://github.com/EvoScientist/EvoScientist  
**License shown by repo:** Apache-2.0

EvoScientist separates:
- Researcher agent: ideas and directions
- Engineer agent: implementation/experiments
- Evolution Manager: distills prior interactions into reusable knowledge and improves future strategy

It has ideation memory that records promising and failed directions, experimentation memory for effective processing/training strategies, and reusable skills. It also supports explicit goals/rubrics and a separate grader to drive revision.

**Why it maps:** The Evolution Manager resembles a second-order learner: it learns how the research process should be conducted, rather than only learning domain content. Rubrics make “what counts as success” explicit.

**What to borrow:**
- A bounded strategy-memory update after each experiment; make it a structured candidate update, not an immediate live policy rewrite.
- Rubric/grader shape: criterion, evidence source, pass/fail/unknown, independent recomputation, next action.
- Record rejected/failed hypotheses as first-class memory to prevent loops.
- Track whether strategy memory improves future choices vs merely producing better-sounding proposals.

**Do not import its self-evolution loop directly:** it writes workspace memory/skills and operates a multi-agent research workflow. That is a different authority model from the current read-only P4-gate adapter. Its paper reports idea-generation/code-execution improvements; it does not prove Monty learns subject knowledge or generalizes autonomously.

**Priority:** HIGH for conceptual design; MEDIUM for isolated modules; NO for full loop graft now.

### 4. FOREST — best model of persistent research state, traceable claims, and branchable work
**Code:** https://github.com/mikamikasuki/FOREST  
**License shown by repo:** Apache-2.0

The repo’s README and docs describe a research graph connecting goals, hypotheses, experiments, results, decisions, evidence, claims, artifacts, and paper components. It distinguishes execution status from scientific interpretation, keeps branches editable, retains input provenance, records SHA-256/bytes for consumed data in one paired-statistics path, and supports checkpoints/recovery, branch/prune/restore, goal contract, budget tracking, evidence review, and claim-to-artifact traceability. It supports manual, assisted, and auto modes.

**Why it maps:** This addresses long-horizon context drift and evidence debt. Monty can retain a persistent research history as a graph rather than relying on chat summaries. This is useful infrastructure around the learner, but is not itself learning.

**What to borrow:**
- A small graph/data model: goal → hypothesis → proposed experiment → prereg → run → raw result → analysis → verdict → strategy-memory update → next proposal.
- Explicitly distinguish `RUN_FAILED`, `HYPOTHESIS_REFUTED`, `NULL/UNINFORMATIVE`, `SUPPORTED_WITH_LIMITS`, `UNKNOWN`.
- Hash inputs and outputs; version all task/world/checker/scorer definitions.
- Every claim should link to run IDs and data; downstream claims become stale when their dependency changes.
- Maintain a goal/constraints/budget contract outside the rolling LLM context.

**Caution:** FOREST is a large, actively developed research agent platform. Its README reports task/benchmark results and describes qualification targets; do not assume those have been independently verified or that the code is lightweight. It runs real generated research code and has autonomous mode. Use as a design reference, not an immediate Monty dependency.

**Priority:** HIGH for schema/provenance patterns; LOW for wholesale integration.

### 5. AI Scientist v2 / v3 — experiment search and execution manager, behind a cage
**v2 code:** https://github.com/SakanaAI/AI-Scientist-v2  
**v2 paper:** https://arxiv.org/abs/2504.08066  
**v3 code:** https://github.com/SakanaAI/AI-Scientist-v3  
**v3 paper:** https://arxiv.org/abs/2610.18933  
**v3 project page:** https://sakana.ai/agentic-scientist/

v2 uses progressive agentic tree search guided by an experiment manager. The repo explicitly warns that it executes LLM-written code, with risks from unsafe packages, web access, and unintended processes; sandboxing is recommended. It also notes that broad exploration may have lower success rates than template-based work.

v3 orchestrates coding agents for end-to-end scientific co-discovery. Its published workflow uses the winning program/results to choose baselines, ablations, and post-hoc analyses; evidence grounds the manuscript. Their own outlook says human researchers still need to choose meaningful questions, define valid experiments, and check claims.

**Why it maps:** The experiment-manager/tree-search idea can represent a proposal policy choosing among alternative next experiments and preserving branches. The baselines/ablations/final-evaluation workflow is a useful model for rigorous testing.

**What to borrow:**
- Search tree over *experiment proposals*, not unrestricted code changes at first.
- Every candidate proposal includes hypothesis, predicted outcomes under competing hypotheses, cost, stopping rule, and falsification condition.
- Keep budget allocator separate from experiment executor.
- Reserve held-out tasks/final evaluator so the search manager cannot optimize directly against the final score.

**Do not graft its live manager or execution loop:** Those components allocate research budget and execute generated code. That breaches current no-feedback/authority constraints unless disabled and separately preregistered. A planner must not be allowed to self-grade using the same data it selects.

**Priority:** MEDIUM as a source of algorithms and experiment-manager concepts; LOW for live integration.

### 6. AIDE ML — a small, understandable tree-search baseline
**Paper:** https://arxiv.org/abs/2502.13138  
**Code:** https://github.com/WecoAI/aideml  
**License shown by repo:** MIT

AIDE treats ML engineering as code-space optimization. Each generated Python solution becomes a node; candidate patches create children; measured metric feedback guides exploration and reuse of promising branches. Its paper reports strong results on ML engineering benchmarks.

**Why it maps:** It is a comparatively compact, inspectable example of a search policy using experiment outcomes to decide what to try next. It is much more bounded than a full AI Scientist system.

**What to borrow:** tree bookkeeping, parent/child candidate history, reuse of promising variants, pruning/selection and budget tracking. For Monty, replace “maximize one metric” with a proposal score that includes expected information gain, learning improvement, uncertainty reduction, cost, and risk. Treat outcome metric as one signal, not the sole objective.

**Caution:** AIDE optimizes code and a specified evaluation metric; that can overfit a benchmark or exploit an imperfect evaluator. It does not show autonomous scientific novelty or general self-learning. Keep its tree manager read-only/proposal-only until planner tests pass.

**Priority:** HIGH as a small tree-search reference; MEDIUM for adapted code.

### 7. R&D-Agent (Microsoft) — bounded Researcher/Developer split, useful in practical experiments
**Code:** https://github.com/microsoft/RD-Agent  
**Paper/technical report:** https://arxiv.org/abs/2505.14738  
**Docs:** https://rdagent.readthedocs.io/

RD-Agent uses Researcher and Developer roles for data-driven R&D and ML engineering, and has Kaggle/data-science workflows. Its repo includes a data science agent and multiple research/engineering scenarios. It reports MLE-Bench performance with multiple seeds and detailed run traces.

**Why it maps:** Could be useful for task execution and experiment engineering if Monty needs a robust outer harness. It separates research direction from coding/optimization more clearly than a monolithic agent.

**What to borrow:** task wrappers, reproducible run logs, baseline comparisons, researcher/developer handoff, multi-seed evaluation, and explicit scenario definitions.

**Caution:** Strong Kaggle performance is engineering/task optimization, not proof of a self-learning brain. Large dependency footprint and LLM/code-execution assumptions; likely not the right core to graft into a small custom learner.

**Priority:** MEDIUM for experiment harness patterns; LOW as learner architecture.

### 8. InternAgent / MLEvolve — bounded optimization loop with tasks and evaluation
**Code:** https://github.com/InternScience/InternAgent  
**MLEvolve:** https://github.com/InternScience/MLEvolve  
**Paper:** https://arxiv.org/abs/2602.08990

The repository provides algorithm-discovery tasks with baseline code, task prompts, and launchers; paper-reproduction tasks with target study/data/checklist; and an experiment loop with skip-idea mode. MLEvolve is their optimization subsystem for bounded solution spaces.

**Why it maps:** Monty needs a battery of checkable learning tasks, not just prompts and a vague topic. Existing tasks with a known baseline and an external scoring checklist are valuable scaffolds.

**What to borrow:** task/world interface; baseline + evaluator + test split; reproduction checklist; idea-to-run pipeline; outcome memory. Build Monty-specific tasks and frozen graders rather than assuming their task suites represent Monty’s goal.

**Caution:** System’s own reported broad benchmark performance does not establish cross-topic transfer or self-directed learning. A benchmark task suite can also teach the planner to exploit known task formats.

**Priority:** HIGH for task/evaluator patterns; MEDIUM for code.

---

## Benchmarks / papers that should shape the evaluation

### SciAgentArena (2026)
**Paper:** https://arxiv.org/abs/2606.12736  
**Project/tasks:** https://sciagentarena.github.io/

About 200 interactive tasks with stepwise verification. Their findings: agents can do well on well-specified analysis, but remain uneven on genuine novelty, sustained self-directed exploration, and open-ended questions.

**Use:** Benchmark the research planner on interactive choices, not only final answer quality. Borrow the stepwise verification idea. Avoid claiming self-direction from successful bounded workflows.

### FIRE-Bench (2026)
**Paper:** https://arxiv.org/abs/2602.02905  
**Project:** https://firebench.github.io

Agents must rediscover established findings from a high-level research question, by proposing hypotheses, coding/running experiments, and drawing evidence-supported conclusions. Strong systems show under-50 F1 rediscovery success and high variance in reported experiments.

**Use:** A strong external template for end-to-end discovery tests with known target findings. Use as a diagnostic rather than as a single leaderboard metric.

### Verification-gap survey (2026)
**Paper:** https://arxiv.org/abs/2608.05179

Survey screened 125 candidates, included 35, and coded 26 systems. It reports code release is common but seeds/traces and novelty verification are much less common; among closed-loop high-autonomy systems, external verification is scarce.

**Use:** Make seed/trace/provenance, independent scoring, novelty checks, and result-selection disclosure mandatory for any Monty claim. The project's strict gates are not needless bureaucracy; they target a field-wide problem.

---

## Suggested design for Monty's smallest meaningful test

### Test question
Does a persistent-history planner choose more informative experiments than a fixed schedule, and does that selection improve held-out learning?

### Arms
- A — learner + no experiment-history retrieval (baseline)
- B — learner + fixed experiment schedule + persistent logs
- C — learner + read-only history retrieval + planner proposals
- D — C + artifact-only auditor / checkpoint review

Same task set, initial state, number of experiment slots, wall-clock/compute/token budget, and final evaluation. Randomize seeds and task order. Use held-out task families and a final evaluator inaccessible to the planner.

### Proposal format
Each proposed experiment must specify:
- knowledge gap / target skill
- hypothesis
- experiment intervention
- expected observations under at least two competing hypotheses
- predicted information gain or decision value
- cost and risk
- success/failure/null interpretation
- what result would change the next decision
- source history IDs and any retrieved memory
- stop/HOLD condition

### Controls
- WITHHELD history: planner must abstain or default to predeclared schedule.
- SHUFFLED history labels: proposal ranking should change in a predictable way but performance must not improve by exploiting the shuffle.
- Random/stale memory controls.
- Null-direction tests: planner must HOLD when no discriminating signal exists.
- Frozen final evaluator and held-out tasks.
- Auditor gets artifacts only; no hidden model state or answer key.
- Budget cap and hash/version ledger.
- Report all failures and negative outcomes.

### Primary metrics
1. Held-out learning gain over baseline.
2. Useful learning gain per cost.
3. Next-experiment selection quality vs oracle / fixed schedule / random.
4. Transfer to new task family.
5. Rate of repeated failed/uninformative experiments.
6. Correct HOLD/null detection and stop calibration.
7. Memory retrieval precision and provenance.
8. Robustness to shuffled, stale, and adversarial records.

**Critical:** Evaluate planner’s *choice quality* and learner’s *learning gain* separately. A planner can produce sensible research plans without making Monty learn better.

---

## Note to the other AI (ready to paste)

### Why these sources were chosen
I reviewed primary repo documentation and paper abstracts/pages for the candidate systems, and the Maieutics repo’s own preregistration and integration review. The selection is deliberate: we need code and patterns that target the current failure point—experiment choice, research memory, and independent verification—not more autonomous roles or broad claims.

- DiscoveryAgent was selected for checkpointed evidence, audit agents, and explicit steering boundaries; these fit the project's control philosophy.
- InternAgent was selected because it exposes separate task memory, long memory, and strategy/procedural memory, plus reproducible paper-task checklists. That is a concrete blueprint for learning from past research rather than merely storing chat.
- EvoScientist was selected for the evolution-manager / research-strategy-memory concept and independent rubric grading. It is not selected as a live controller because its memory/skills self-write.
- FOREST was selected for a persistent evidence graph, provenance, branches, goal contract, and claim-to-artifact links. This helps prevent context drift and “paper-like output without evidence,” but it is infrastructure, not a learner.
- AI Scientist v2/v3 and AIDE were selected for experiment-tree / budget-manager ideas. They are not approved for live code execution or policy control: their autonomy and execution authority conflict with the present read-only gate.
- RD-Agent is a practical experiment-harness reference, not a self-learning architecture.
- SciAgentArena, FIRE-Bench, and the verification-gap survey were selected as external evaluation anchors because they directly expose the difference between completing bounded research tasks and doing sustained, verifiable self-directed discovery.

### My recommendation
Do not graft all systems or build a broad nursery next. First resolve the relational-memory prereg gates, then run a narrow test with held-out tasks and WITHHELD/SHUFFLED/random/stale/null controls. In parallel, build only a log-only planner that reads filed summaries and emits structured experiment proposals. Compare it against a fixed schedule under equal budget. The planner must HOLD on nulls and cannot touch model weights, memory writes, run gating, or budget allocation.

If it improves next-experiment choice and held-out learner performance, then expand into strategy memory, world/topic selection, and additional ports. If not, do not mistake a more elaborate research-management system for a better learner.

### Required evidence before changing authority
- exact task/evaluator/version pins and run hashes
- preregistered primary metric and stop rule
- held-out final evaluator not visible to planner
- equal budget and multi-seed results
- artifact-only independent audit
- WITHHELD/SHUFFLED/null direction checks
- evidence that strategy memory improves future choices, not just proposal prose
- evidence that the learner improves, not merely that the research loop gets more organized

Keep the claim ceiling honest: architecture survey/design until these runs are actually fired and measured.

---

## Source list
1. DiscoveryAgent paper: https://arxiv.org/abs/2611.21950
2. DiscoveryAgent app: https://github.com/evangorrell/DiscoveryAgent-app
3. InternAgent 1.5 paper: https://arxiv.org/abs/2602.08990
4. InternAgent code: https://github.com/InternScience/InternAgent
5. InternAgent memory documentation: https://github.com/InternScience/InternAgent/blob/main/docs/memory_module.md
6. EvoScientist paper: https://arxiv.org/abs/2603.08127
7. EvoScientist code: https://github.com/EvoScientist/EvoScientist
8. FOREST code/docs: https://github.com/mikamikasuki/FOREST
9. AI Scientist v2: https://github.com/SakanaAI/AI-Scientist-v2
10. AI Scientist v2 paper: https://arxiv.org/abs/2504.08066
11. AI Scientist v3: https://github.com/SakanaAI/AI-Scientist-v3
12. Agentic Scientist v3 page: https://sakana.ai/agentic-scientist/
13. AIDE paper: https://arxiv.org/abs/2502.13138
14. AIDE code: https://github.com/WecoAI/aideml
15. RD-Agent code: https://github.com/microsoft/RD-Agent
16. RD-Agent paper: https://arxiv.org/abs/2505.14738
17. SciAgentArena paper: https://arxiv.org/abs/2606.12736
18. SciAgentArena tasks: https://sciagentarena.github.io/
19. FIRE-Bench paper: https://arxiv.org/abs/2602.02905
20. FIRE-Bench: https://firebench.github.io
21. Verification-gap survey: https://arxiv.org/abs/2608.05179

## Review caveat
This is a source-based architecture and code review, not a reproduction of every paper's experiments or an independent benchmark run. Public READMEs/papers may include authors' own performance claims. The recommendation is based on structural fit, inspectability, and alignment with Maieutics' current preregistration/authority limits—not a claim that these projects outperform Monty or that any graft is validated.
