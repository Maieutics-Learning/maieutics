# Maieutics / Monty — Full transcript of latest review
Date: 2026-12-07/08 (repo timestamps; UTC/local boundary may differ)

**User question**
> Can you go in deep and see what has been updated and focus on what is next? Feel free to do your own research and why the other AI came to the decisions it did

**Assistant review**

## Bottom line
Latest repo work improves audit trail, experimental discipline, and architecture thinking. It has not demonstrated a new learner capability. The newest material is research review, self-directed QA, preregistration, and reproducibility—not fresh compute or a measured performance gain.

The most important next step is not to build the whole “nursery” or graft several autonomous scientist systems into Monty. Test one narrow proposition: **does a research-history-aware planner choose better learning experiments than a fixed schedule, at equal budget, on held-out tasks?**

## What changed
Latest referenced commit:
- `b4392b9d2361a88bcd2f81a114f176e34b7c32df`
- “2026-12-08 deep-dive + self-directed QA (4 files, no compute)”

Recent additions: NeuroAI verification note; 22-question self-directed QA transcript; CHATLOG updates; read-only adapter/P4-gate preregistration; relational-memory preregistration; repo inspection of EvoScientist, DiscoveryAgent, and AI Scientist v2/v3.

These are research governance and design work, not experimental progress in Monty’s learning performance.

## Evidence status
The repo increasingly separates a mechanism that runs, a reproducible result, a useful learning signal, transfer/generalization, and self-directed research capability. Reproducibility is valuable, but reproducing a weak or null result does not establish efficacy.

Evidence in the project record:
- U69: no demonstrated advantage.
- E5 calibration gate: unmet.
- A4: conformal-set mechanism works, prediction signal absent.
- A5: synthetic-positive procedure reproduced, skeleton signal failed.
- A6: separation existed, leverage claim failed stronger validation.
- Clean-teaching v1.1: mechanism works, signal thin; clean coverage 1/12 in both arms against a ≥3/12 bar.
- MontyGraph: flat correlations/uniform clique behavior; no convincing useful relational graph.
- E3 dead; K sweep null; XF null-vacuous.
- 61/61 parity checkpoint reproduced clean-teaching output bit-exactly (qhat difference 0). This supports reproducibility, not learning benefit.

## First-order vs second-order learning
- **First-order:** Monty learns a subject, task, or world.
- **Second-order:** the surrounding system learns which topics, experiments, methods, curricula, or strategies are worth trying.

The proposed “nursery” is machinery around the learner: world/task selection, checkable tasks, experiment/curriculum choice, external grading, evidence retention, and strategy adaptation. It is not currently a demonstrated Monty component.

Risk: the project could become excellent at research administration—planning, logging, grading, managing experiments—before proving the learner itself improves.

## Why the other AI made its decisions
The repo has frozen GAMEPLAN v23 and a no-feedback constraint. Scores and traces are thermometers, not thermostats: they can report results, but cannot directly change memory, knobs, budgets, or run gating without a new preregistration and explicit license.

The read-only P4-gate adapter:
- Reads allowed summaries and emits ranked text proposals.
- Cannot write memory, move knobs, spend budget, or gate runs.
- Must abstain on WITHHELD inputs.
- Must react to SHUFFLED labels without gaming the shuffled case.
- Must HOLD on a null-direction result.
- Live-decider authority requires fresh preregistration, sensor validation, and explicit authorization.

This is not saying decision-making is bad. It says authority is premature while the signals it would act on are unvalidated.

## What external systems contribute—and why not graft them wholesale
- **EvoScientist:** strongest conceptual match for persistent research-strategy memory and evolution management. But it writes memory/skills and runs an end-to-end research loop. Borrow memory schema and rubric/grader ideas; do not give its loop authority over Monty.
- **DiscoveryAgent:** strongest audit/governance match: checkpointed records, audit agents, scientist-steered rounds. Mac-local and assumes different runtime/data. Borrow checkpoint + audit + round gate, not the whole app.
- **AI Scientist v2/v3:** useful experiment-tree search, experiment manager, ablation, and sealed evaluation. These systems execute generated code and allocate research budget, so they are poor direct grafts under current read-only/no-feedback policy.
- A multi-agent “graft all ports” design can come later, but currently adds coordination, write authority, cost, and failure modes before any component is shown to improve Monty.

## Independent research findings
Open-source research agents increasingly complete bounded workflows: literature review, code writing, experiment execution, paper reproduction, and report drafting. This is not the same as self-directed learning or externally verified discovery.

- **DiscoveryAgent:** scientist-steered, checkpointed research with audit agents; useful oversight architecture.
- **EvoScientist:** persistent ideation/experiment memory and strategy evolution; useful research-history mechanism.
- **AI Scientist v2/v3:** tree-search and experiment management; useful search allocation but autonomous code execution needs a sandbox.
- **SciAgentArena (2026):** ~200 interactive scientific tasks; agents do better on well-specified analysis than genuine novelty, sustained self-directed exploration, or open-ended research.
- **FIRE-Bench (2026):** agents rediscover established scientific insights from high-level questions; strongest systems still show limited success, high variance, and failures in design/execution/evidence reasoning.
- **2026 survey, “Autonomous Research Agents: A Survey of AI Scientists and the Verification Gap”:** code is more available than verification artifacts; only a minority release seeds/traces or demonstrate novelty checking, and externally validated in-loop oracles remain notably absent.

## Recommended sequence
1. Resolve relational-memory prereg review gates.
2. Run the narrow relational-memory experiment with held-out tasks and explicit WITHHELD, SHUFFLED, random, stale-relation, and null-direction controls.
3. Build a tiny read-only planner over filed summaries, not model weights or hidden state. It proposes gaps, experiments, predicted outcomes, and cost/value; it must HOLD on nulls.
4. Compare planner vs fixed schedule under equal budget on held-out tasks.
5. Expand nursery/world selector or add ports only if planner performance improves.

Suggested arms:
- A: memory only
- B: memory + fixed schedule
- C: memory + evidence-aware planner
- D: planner + independent audit/checkpoint

Measure held-out task score; useful knowledge per cost; transfer; uninformative experiment choices; null detection/stop behavior; and whether history improves the next experiment choice.

## Critical hypothesis
> Under equal experiment budget, a planner with persistent research history chooses more informative learning experiments than a fixed schedule, and the resulting learner improves on held-out tasks.

If this fails, the nursery’s central value proposition is not established. If it passes, it earns a larger follow-up.

## Repo sources
- Latest commit: https://github.com/Maieutics-Learning/maieutics/commit/b4392b9d2361a88bcd2f81a114f176e34b7c32df
- Self-directed QA transcript: https://github.com/Maieutics-Learning/maieutics/blob/main/src/evidence/conversations/2026-12-08-selfdirected-qa.md
- Read-only adapter P4-gate prereg: https://github.com/Maieutics-Learning/maieutics/blob/main/src/evidence/next-steps/readonly-adapter-p4gate-prereg-v1.md
- Relational-memory prereg: https://github.com/Maieutics-Learning/maieutics/blob/main/src/archive/2026-12-07/evidence/next-steps/relational-memory-prereg-v1.md
- Trio inspection: https://github.com/Maieutics-Learning/maieutics/blob/main/src/archive/2026-12-07/evidence/next-steps/repo-inspect-trio-2026-12-07.md
- MontyGraph/CodeGraph next steps: https://github.com/Maieutics-Learning/maieutics/blob/main/src/evidence/next-steps/montygraph-codegraph-for-monty-2026-12-06.md

## Unknowns
Whether relational-memory gates have passed; whether planner proposals are validated on blinded/held-out outcomes; whether history improves actual learning rather than idea wording/code/admin efficiency; whether strategy transfer survives content/weight reset; whether external examiners can verify novelty or learning gains.

No new compute was fired in the latest repo QA wave.
