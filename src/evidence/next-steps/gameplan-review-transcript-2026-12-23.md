# Maieutics Gameplan Review --- AI-Friendly Transcript

## Document purpose

This document preserves the conversation about reviewing the Maieutics
gameplan in `index.html`, with emphasis on the correct meaning of Stage
2, the game's staged test plan, external AI/scientific research worth
considering, and improvements to the Help section.

**Important scope correction:** "Stage 2" means Stage 2 in the section
titled **"Gameplan stages --- the tests before anything gets built
(cheapest first)"**, immediately after Stage 1.5. It does **not** mean
the later P2 / "Prove memory used" implementation phase or another
internal project stage.

**Evidence caution:** The findings and numerical results below reproduce
the prior assistant's assessment in this conversation. External research
references and project details should be independently re-verified
against their primary sources before implementation. Where the earlier
response did not provide a full bibliographic record, the reference is
retained as a named lead rather than silently inventing publication
metadata.

------------------------------------------------------------------------

# 1. User request and clarification

## Initial request

> Can you do some research on this entire gameplan (index.html)? What
> additional things should be added into help? Currently we are stuck on
> stage two but the entire index could get a lookover.

## Additional research request

> Also search online stuff and AI research for things that can be put
> in, and also things that have already been done that this can take.

## Critical correction from the user

> Correction I meant stage 2 in
>
> ## Gameplan stages --- the tests before anything gets built (cheapest first)
>
> Please Can you do some research on this entire gameplan (index.html)?
> What additional things should be added into help? Currently we are
> stuck on stage two (in gameplan stages after stage 1.5) but the entire
> index could get a lookover. Also search online stuff and AI research
> for things that can be put in, and also things that have already been
> done that this can take.

## Assistant scope acknowledgement

The review was reframed around the numbered Stage 2 in the "Gameplan
stages --- the tests before anything gets built (cheapest first)"
sequence. The earlier interpretation that focused on P2 or a later
memory implementation phase was explicitly rejected. Any diagnosis
associated with that mistaken interpretation must not be treated as an
explanation of the user's current Stage 2 blocker unless the actual
gameplan Stage 2 independently supports it.

------------------------------------------------------------------------

# 2. Main assessment of the gameplan stages

The prior assessment described the relevant progression as follows:

  -----------------------------------------------------------------------
  Gameplan stage          Reported status         Intended evidence
  ----------------------- ----------------------- -----------------------
  Stage 0 --- Temporal    PASS                    A two-state learning
  probe                                           loop can learn from
                                                  delayed consequences.

  Stage 1 --- Navigation  PASS                    Exploration, coverage,
  gate                                            and discovery of hidden
                                                  neighborhoods.

  Stage 1.5 --- Internal  PASS                    The agent constructs an
  model formation                                 internal representation
                                                  and predicts unobserved
                                                  relationships.

  Stage 2 --- Memory-use  PARTIAL                 Memory must affect
  gate                                            decisions when new
                                                  evidence contradicts
                                                  stored knowledge,
                                                  including decisions
                                                  with delayed
                                                  consequences.
  -----------------------------------------------------------------------

The key distinction:

-   The system has evidence of memory use within an episode.
-   It has not yet established that a learned representation persists
    across episodes and improves decisions compared with resetting that
    representation.

The prior assessment described the following experiment outcomes:

  -----------------------------------------------------------------------
  Experiment              Reported result         Interpretation
  ----------------------- ----------------------- -----------------------
  Tier A v2               PASS, confirmatory      Memory-use mechanism
                                                  works.

  Tier B                  Calibration PASS,       The more integrated
                          confirmatory STOP       representation did not
                                                  clear the confirmation
                                                  margin.

  Tier C v2               PASS, confirmatory      Strong within-episode
                                                  memory-use result.

  Tier D0                 FAIL                    Semantic ruler alone
                                                  was insufficient.

  Tier D0.1               SPLIT                   Improvement, but
                                                  insufficient eligible
                                                  supply.

  Tier D-full v1--v3      FAIL                    Cross-episode resident
                                                  memory was not
                                                  demonstrated.
  -----------------------------------------------------------------------

The prior assessment identified Tier C v2 as the within-episode champion
and cross-episode resident memory as the unresolved claim.

------------------------------------------------------------------------

# 3. Why the current Stage 2 work was assessed as stuck

The prior response focused on the Tier D-full v3 closeout and reported
two feasibility failures.

## Reported feasibility figures

-   Eligible episodes: **198/240**.
-   Required eligible episodes: **216**.
-   Resident-memory score versus reset control: **177 vs 181**.
-   Difference: **−4** in favor of reset.

Additional reported details:

-   38 eligible WRONG episodes.
-   23 were correctly revised.
-   15 were preserved incorrectly.
-   All 15 missed episodes had zero or one strict-winning ruler.
-   11 seeds had zero eligible majority-coalition rooms.
-   20 seeds had exactly one.
-   Only 9 seeds had two or more.

The earlier assistant attributed these findings to:

### 3.1 Picker / memory-policy mismatch

The picker selects rooms using a plurality-coalition mechanism, while
the resident memory policy requires at least two independent rulers to
strictly support a change before revising stored theory.

This can create a mismatch: the picker selects cases in which the memory
policy is unable to act.

### 3.2 Sparse eligible evidence

A distinct-room rule was introduced to avoid a persistence problem in
which a previously corrected room could be presented again and make the
resident policy perform worse than the reset control.

That rule reduced the eligible supply. The reported seed counts suggest
the qualifying evidence was scarce.

### 3.3 Search-distance expansion did not address the bottleneck

Tier D-full v3 reportedly expanded candidate search distance from 10 to
24, but the maximum observed probe path was only seven steps. Therefore,
the expanded range produced no additional qualifying candidates.

The prior conclusion was that the bottleneck was not necessarily
insufficient exploration distance. It may instead be the structure and
availability of useful evidence.

**Source path cited in the earlier response:**
`src/evidence/stage1/stage2-tierDfull-v3-feasibility-scan-closeout.md`.

These figures and explanations should be checked against the source
artifact before any new experiment is authorized.

------------------------------------------------------------------------

# 4. Proposed next investigations for Stage 2

The prior assessment identified four directions:

1.  D0.2 using an ANY-ruler policy.
2.  Scale-harden Tier C.
3.  Design an active-probe approach.
4.  Align the picker and firing policy.

The preferred investigation was to examine active probing alongside a
carefully scoped ANY-ruler feasibility test.

Reasoning:

-   Simply changing the picker to select rooms with two strict-winning
    rulers may worsen the eligible-supply problem.
-   The current evidence suggests that qualifying evidence is scarce.
-   The next experiment should test whether the system can deliberately
    seek informative contradictions rather than merely wait for suitable
    contradictions to appear.

This is a proposed research direction, not an approved change to the
preregistration or experiment protocol.

------------------------------------------------------------------------

# 5. External AI and scientific-research systems identified as leads

The prior response proposed six broad research categories:

1.  Scientific discovery systems.
2.  Memory and continual-learning research.
3.  Hypothesis generation and experiment selection.
4.  Causal and graph reasoning.
5.  Independent evaluation and scientific reproducibility.
6.  Life-science databases and tools.

## 5.1 Scientific discovery systems

### The AI Scientist v2 --- Sakana AI

Potentially relevant capabilities:

-   Hypothesis generation.
-   Experiment management.
-   Tree-search-based experiment selection.
-   Iterative analysis and revision.

Potential value to Maieutics:

-   A reference for experiment-management architecture.
-   A possible source of ideas for future Portfolio and Budget roles.
-   A way to study how a research agent structures experiment selection.

Do not assume the whole system is a drop-in component. Review code,
dependencies, licensing, execution requirements, and safety/sandboxing
requirements first.

References supplied in the earlier response: - AI Scientist v2 paper:
`turn667536academia68` - Source repository: `turn120589search0`

### EvoScientist

Potentially relevant separation of responsibilities:

-   Researcher agent.
-   Engineer agent.
-   Evolution manager.

The prior response also highlighted separate ideation and
experimentation memories, intended to preserve useful strategies and
unsuccessful directions.

Potential value:

-   A reference for separating research roles.
-   A model for distinguishing knowledge about the world from knowledge
    about learning and experimentation strategies.

References supplied: - Paper: `turn120589academia80` - Repository:
`turn120589search8`

### PaperQA2 --- FutureHouse

Potential capabilities:

-   Scientific document search.
-   Evidence retrieval.
-   Evidence reranking.
-   Citation-grounded answers.
-   Contradiction checking.

Potential value:

-   A research tool for a future researcher role.
-   A way to ground claims in scientific literature.

Important limitation:

PaperQA2 can help research what is already known. It does not itself
establish that Monty can independently discover new scientific
knowledge.

References supplied: - Repository: `turn120589search2` -
Documentation/license lead: `turn120589search7`

## 5.2 Memory and continual-learning research

### AMA-Bench

The earlier response described it as a long-horizon agent-memory
evaluation benchmark. The key ideas highlighted were:

-   Evaluation over agent-environment trajectories.
-   Causal and objective information.
-   Retrieval beyond simple semantic similarity.
-   Causal graphs and tool-assisted retrieval.

Potential value:

-   Adapt evaluation tasks and failure categories.
-   Compare memory systems without replacing Maieutics' existing
    architecture prematurely.

References supplied: - Paper: `turn667536academia67` - ICML proceedings:
`turn667536search2`

### Evo-Memory

The earlier response described it as studying whether agents accumulate
and reuse experience across sequential tasks.

Potential concepts:

-   Streaming task sequences.
-   Memory evolution.
-   Experience reuse.
-   ReMem: action-think-memory-refine.

Potential value:

-   Design cross-episode learning tests.
-   Examine memory updates across sequential environments.

Reference supplied: - Paper: `turn667536academia69`

### LongMINT

The earlier response described it as a long-horizon memory-interference
benchmark.

Relevant test categories:

-   Information that changes over time.
-   Contradictory information.
-   Combining multiple pieces of evidence.
-   Retrieval failures after intervening updates.

Potential value:

-   Extend Stage 2 challenge cases beyond existing noise/change/wrong
    categories.
-   Test whether new evidence damages or improves older knowledge.

Reference supplied: - Paper: `turn667536academia71`

### HippoRAG 2

Described as combining knowledge graphs, retrieval, and Personalized
PageRank for associative recall and information integration.

Potential value:

-   Alternative memory/retrieval baseline.
-   Comparative evaluation, not wholesale replacement of the existing
    mesostructure.

Reference supplied: - Repository/research: `turn120589search1`

### Graphiti

Described as a temporal knowledge-graph framework for agent memory.

Potential value:

-   Temporal relationships.
-   Provenance.
-   Recording what was believed, what changed, why it changed, and which
    evidence justified the revision.

Reference supplied: - Repository: `turn120589search11`

## 5.3 Hypothesis generation and experiment selection

The earlier response highlighted active learning and Bayesian
experimental design.

Research concepts to investigate:

-   Expected information gain.
-   Bayesian experimental design.
-   Active hypothesis discrimination.
-   Uncertainty-directed exploration.
-   Cost-aware experiment selection.

It also mentioned the Adam robot scientist as a historical demonstration
connecting hypothesis generation, experiment selection, execution, and
falsification.

Potential value to Stage 2:

The system should eventually learn which observations are worth
pursuing, rather than only react to contradictions after they appear.

Important distinction:

-   Selecting an experiment because it produces reward is not the same
    as selecting an experiment because it reduces uncertainty.
-   The existing gameplan's future Budget role and value-of-information
    accounting provide a natural architectural connection.
-   Research these ideas now, but do not prematurely implement the full
    future allocator.

References supplied: - `turn667536search0` - `turn667536search11` -
`turn667536search13`

------------------------------------------------------------------------

# 6. Life-science resources proposed for later use

The prior response recommended making scientific resources available as
external evidence sources, environments, and research tools, rather than
hard-coding biology-specific intelligence into Monty prematurely.

  -----------------------------------------------------------------------------------------------
  Resource                Potential use           URL
  ----------------------- ----------------------- -----------------------------------------------
  UniProt                 Protein sequences and   https://www.uniprot.org/
                          functional annotations  

  NCBI GEO                Experimental            https://www.ncbi.nlm.nih.gov/geo/
                          gene-expression and     
                          functional-genomics     
                          datasets                

  Reactome                Curated biological      https://reactome.org/
                          pathways and            
                          relationships           

  STRING                  Protein association     https://string-db.org/
                          networks and functional 
                          relationships           

  Open Targets            Integrated              https://platform.opentargets.org/
                          target-disease evidence 

  AlphaFold 3             Biomolecular structure  https://github.com/google-deepmind/alphafold3
                          prediction              
  -----------------------------------------------------------------------------------------------

The earlier response cautioned that AlphaFold 3's source code is Apache
2.0 while model parameters have separate usage terms. It should not be
treated as an unrestricted model bundle.

Potential long-term research direction:

Use real biological datasets as unfamiliar research environments. Monty
could formulate hypotheses, gather evidence, predict relationships, and
discover when its existing model is wrong.

This is more meaningful than adding biology-themed puzzles without a
scientific purpose.

------------------------------------------------------------------------

# 7. Proposed Help section for index.html

The prior assessment found that the page had explanations embedded in
the stages, a Plain-English big-picture explanation, and technical/ELI5
toggles, but no sufficiently comprehensive central Help section.

It proposed eight Help topics.

## Help 1 --- Understanding the experiment lifecycle

Explain the lifecycle with a concrete example:

1.  Acquire: the agent discovers that two rooms belong to the same
    hidden neighborhood.
2.  Represent: it stores the relationship, supporting observations, and
    confidence.
3.  Challenge: new evidence suggests that the relationship may be wrong.
4.  Investigate: it determines whether the discrepancy is noise,
    environmental change, or an incorrect original theory.
5.  Decide: it preserves, revises, or discards the theory.
6.  Verify: the environment reveals whether its decision improved future
    performance.

## Help 2 --- Understanding the four knowledge conditions

Explain:

  Condition   Meaning
  ----------- -------------------------------------
  FULL        Complete stored knowledge
  PARTIAL     Some stored knowledge removed
  NONE        No stored knowledge
  INCORRECT   Stored knowledge deliberately wrong

Explain what each comparison proves and why scoring must be independent
of the agent's own explanation.

## Help 3 --- Understanding current Stage 2 results

Provide a results table distinguishing:

-   Calibration PASS.
-   Confirmatory PASS.
-   Feasibility scan FAIL.
-   Uncountersigned proposal.
-   Unscored reserved seeds.
-   Retired experiment.

Make clear that a calibration pass is not equivalent to a completed
research claim.

## Help 4 --- Why Tier D-full failed

Explain:

-   Picker/firing mismatch.
-   Eligible-room scarcity.
-   Persistence effects.
-   Why widening search radius did not work.

Include the reported figures:

-   198/240 eligible.
-   177 vs 181.
-   15 incorrectly preserved WRONG episodes.
-   11 seeds with no eligible majority-coalition rooms.

## Help 5 --- What can be tried next?

Explain the four candidate directions:

1.  ANY-ruler.
2.  Scale-harden Tier C.
3.  Active probing.
4.  Picker/firing alignment.

For each, describe:

-   Expected benefit.
-   Risk.
-   What result would justify continuing.
-   What result would falsify the approach.

## Help 6 --- Research library

Categorize resources:

-   Scientific discovery agents.
-   Memory architectures.
-   Continual learning.
-   Active learning.
-   Causal reasoning.
-   Biological research tools.
-   Benchmarks and evaluation.

Each entry should state:

-   License.
-   Maturity.
-   Whether it is reusable code or research inspiration.
-   Integration requirements.
-   Which Maieutics capability it could help.
-   How benefit would be measured.

## Help 7 --- Experiment troubleshooting

Suggested troubleshooting table:

  -----------------------------------------------------------------------
  Symptom                             What to check
  ----------------------------------- -----------------------------------
  Too few eligible episodes           Candidate supply and selection
                                      rules

  Resident memory loses to reset      Whether stored knowledge actually
                                      helps

  Noise gets revised                  Whether investigation distinguishes
                                      noise from genuine change

  Wrong information persists          Whether revision criteria are too
                                      restrictive

  Calibration passes, confirmation    Fresh-seed generalization and
  fails                               validity bands

  Repeated runs differ                Seed handling, hashes,
                                      deterministic execution
  -----------------------------------------------------------------------

## Help 8 --- Rules that must never be bypassed

Explain:

-   Mini-preregistration.
-   Countersign.
-   Fire order.
-   Owner authorization.

Make it clear that checking a box is not the same as authorizing
computation.

------------------------------------------------------------------------

# 8. Proposed integration priorities

The earlier response ranked the research as follows:

    Priority Project/research   Suggested use
  ---------- ------------------ --------------------------------------------------
           1 AMA-Bench          Long-horizon memory evaluation
           2 Evo-Memory         Experience reuse across sequential tasks
           3 LongMINT           Contradiction and interference tests
           4 PaperQA2           Evidence-grounded scientific research
           5 EvoScientist       Researcher/engineer/evolution-manager separation
           6 AI Scientist v2    Experiment manager and search structure
           7 HippoRAG 2         Alternative associative-memory baseline
           8 Graphiti           Temporal knowledge and provenance ideas

Cautions:

-   These projects are not all drop-in libraries.
-   PaperQA2 and HippoRAG have usable codebases, but still require
    dependency and integration review.
-   EvoScientist and AI Scientist v2 are larger research-agent systems
    with substantial dependencies and execution requirements.
-   AI Scientist v2 requires careful sandboxing because it executes
    generated code.
-   Verify current repository status, licenses, model/API requirements,
    and reproducibility before adopting anything.

------------------------------------------------------------------------

# 9. Overall assessment and architectural recommendations

The prior assessment identified these strengths in the existing
gameplan:

-   Testing before building.
-   Separating research roles.
-   Independent scoring rather than self-reported success.
-   Explicit falsification conditions.
-   Maintaining an experiment ledger.
-   Distinguishing within-episode from cross-episode memory.
-   Recognizing that more exploration does not necessarily mean better
    information.

It recommended preserving these principles.

Four structural improvements were proposed.

## 9.1 Separate scientific claims from engineering milestones

A working memory system is not proof of a useful memory system.

A successful experiment is not proof of generalization.

An integrated system is not proof that each component contributed.

Help should make these distinctions explicit.

## 9.2 Introduce formal external-research intake

Every outside project should be evaluated against:

-   Existing functionality.
-   Missing capability.
-   Code availability.
-   License.
-   Reproducibility.
-   Integration cost.
-   Measurable benefit.

This prevents the project from accumulating impressive-looking
components without evidence that they improve anything.

## 9.3 Make the benchmark library reusable

Maintain frozen test families that can be reused across future versions.

Include tests for:

-   Memory interference.
-   Contradictory evidence.
-   Novel combinations.
-   Delayed consequences.
-   Experience transfer.

## 9.4 Distinguish learning facts from learning how to learn

Monty should eventually retain two different kinds of knowledge:

1.  Knowledge about the world.
2.  Knowledge about which learning strategies work, under which
    circumstances.

EvoScientist's separation of ideation and experimentation memories was
identified as a useful reference for this distinction.

------------------------------------------------------------------------

# 10. Recommended immediate roadmap

The prior assistant recommended the following order:

1.  **Finish the Stage 2 diagnosis.** Preserve the three failed D-full
    versions as permanent evidence. Do not simply adjust thresholds or
    rerun the same design.
2.  **Compare the four remaining approaches.** Investigate ANY-ruler,
    Tier C scaling, active probing, and picker alignment. Use
    feasibility experiments before expensive confirmatory runs.
3.  **Add external benchmark designs.** Study AMA-Bench, Evo-Memory, and
    LongMINT. Determine which tests can be adapted without changing the
    existing Stage 2 claim.
4.  **Improve Help.** Add the eight topics above, especially the
    explanation of the current D-full failure.
5.  **Only then consider new architecture.** Do not introduce a new
    autonomous decision-maker or connect the full Monty system yet.
    Stage 2 is still establishing whether resident memory provides a
    measurable advantage.

------------------------------------------------------------------------

# 11. Corrections and cautions from the conversation

The prior assistant explicitly corrected two earlier errors:

1.  The uploaded revision reportedly has matching `modeTechBtn` IDs in
    the HTML and JavaScript. The earlier claimed Full/Tech button
    mismatch was not present in that version.
2.  The earlier P2/v2.5 diagnosis concerned the wrong stage and should
    not be used to explain the current blocker.

The corrected central conclusion:

> The project has evidence that an agent can form and use an internal
> representation, but it has not yet demonstrated that retaining and
> evolving that representation across separate experiences is better
> than starting fresh.

The recommended research focus is therefore cross-episode learning,
memory interference, informative contradiction seeking, and independent
evaluation---not adding multiple sophisticated AI components before the
foundation is established.

------------------------------------------------------------------------

# 12. Open work for the next reviewer / AI

The next reviewer should:

1.  Re-open the exact uploaded `index.html` and verify every stage
    description and current Help content.
2.  Inspect the cited Tier D-full v3 closeout and underlying artifacts
    to verify all reported numbers.
3.  Trace the four proposed Stage 2 directions to actual code and
    evidence.
4.  Verify all external paper and repository references against primary
    sources.
5.  Check current licenses, repository activity, dependencies, model/API
    requirements, and execution constraints.
6.  Determine which benchmark tasks can be adapted without changing the
    Stage 2 scientific claim.
7.  Propose exact Help-section text and placement in `index.html`.
8.  Preserve preregistration, countersign, fire-order, and
    owner-authorization discipline.
9.  Clearly distinguish:
    -   Confirmed findings from the repository.
    -   Hypotheses about causes.
    -   External research findings.
    -   Proposed experiments.
    -   Approved work.

## Final guiding principle

Prefer one convincing, independently validated demonstration of
cross-episode learning over a large collection of sophisticated AI
components whose contribution has not been measured.
