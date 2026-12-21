# Addendum (2026-12-21): understanding ≠ face-value readout — behavioural understanding battery

**Status: DESIGN ADDENDUM to `stage1.5-use-battery-design.md` / pilot draft. No compute.** Owner objection (chat 2026-12-21): the use battery still scores the grouping's face value (labels converted to predictions); that tests representation quality, not understanding. Conceded and corrected below.

## The distinction

- **Face-value test (previous battery):** the examiner reads the builder's group labels and derives answers. A perfect lookup table of labels scores perfectly. Nothing forces the *system* to use its grouping — the examiner does the using.
- **Understanding test (this addendum):** the grouping is never exposed or scored. Only behaviour on **novel combinations, interventions, and re-phrasings** is scored — cases where memorised face-value mappings have no entry, but a coherent internal model generalises. Operational definition (stated plainly, no inner-life claim): *flexible, coherent, counterfactually-sensitive use of the representation on combinations never queried before.*

## Understanding probes (replacing face-value readouts as primary; grouping accuracy stays as manipulation check only)

- **N1 Compositional novelty.** Queries whose answer was never scored singly: 2-hop and 3-hop path existence through *unvisited* intermediate rooms ("can the mouse get from A to B in 2 steps through rooms it never entered?"), and chained relations (A near B, B near C ⇒ A–C distance bucket). Lookup predictors have no stored entry for the composition; a model with real neighbourhood structure composes.
- **N2 Cross-format consistency.** The *same* underlying fact queried three independent ways — edge-existence, common-neighbour bucket, and "which neighbourhood is room X closer to?" — must agree (e.g. if X is predicted same-group as Y, then common-neighbour and closer-to answers must be mutually consistent). Score: coherence rate. Face-value label-readers can be perfectly accurate per-format yet incoherent across formats when each format uses a different heuristic; understanding predicts coherence.
- **N3 One-shot incorporation.** Exactly one new observation is revealed (a single door involving an unvisited room). Downstream predictions on pairs *related* to that door must flip coherently; unrelated pairs must not move. Score: targeted-flip rate − spurious-flip rate. Memorisation cannot do targeted flips on pairs never stored.
- **N4 Counterfactual sensitivity/specificity.** Remove k observations from evidence (delete a room's visit entirely) and re-derive: predictions change **iff** the removed evidence causally supported them. Score sensitivity (relevant predictions changed) and specificity (irrelevant unchanged). This is the "does the system know *why* it believes each prediction" probe — behaviourally, via controlled evidence surgery.
- **N5 Behavioural intervention (planning under damage).** A bridge room is blocked mid-route (observed); the system must reroute using its map. Scored on true-graph regret — but now as *sequential behaviour* (choices step-by-step with only its own repaired representation), not a one-shot label conversion. Bridge-vs-hub (owner's Q2) becomes: does the system's reroute succeed as if it knew which nodes are bridges?
- **N6 Transfer under partial remap.** Twin graph with 10% of rooms relocated to different neighbourhoods (structure changes, isomorphism broken). Understanding predicts graceful, *localised* degradation (wrong only near moved rooms); lookup predicts either no drop (memorised answers ignoring new evidence) or global collapse.

## Lesions retained (they now test the understanding probes, not labels)

Label-shuffled grouping, majority grouping, evidence-only/no-builder, and **evidence-shuffled** (visit order randomised) controls on every probe. Understanding claim requires: intact ≫ all lesions on N1–N6 jointly, with N2 coherence and N3/N4 flip-patterns specifically. A system can pass grouping accuracy and fail every N-probe — that outcome is the pilot's most informative possible result and is predeclared as reportable, not a failure of the pilot.

## Honest limits (filed so the claim stays clean)

Behavioural coherence under novelty/intervention is our operationalisation of understanding — it cannot prove inner comprehension, and a sufficiently general lookup could in principle pass finite probes. What it *does* exclude is the current face-value confound: high grouping accuracy with zero flexible use. If the mouse passes N1–N6 with lesion gaps, the correct plain-English claim is "the representation supports flexible, coherent, counterfactually-sensitive use on novel combinations" — which is the strongest behavioural meaning of understanding available to this harness, and the prerequisite layer for Stage 2 goal-directed use.

Pilot draft v3 (`stage1.5-understanding-pilot-DRAFT.md`) supersedes v2 readouts: N-probes primary, U-battery demoted to secondary/descriptive, grouping accuracy manipulation-check only. Scale grid, partials, seeds 20001–20040 report-only unchanged. No compute until owner approval.
