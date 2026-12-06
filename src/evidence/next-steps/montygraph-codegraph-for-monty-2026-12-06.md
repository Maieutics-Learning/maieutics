# MontyGraph: CodeGraph ideas applied to Monty memory (2026-12-06, owner-asked; PROPOSED, no compute)

Owner's question: can CodeGraph's ideas help Monty the way retooled Alien spaces help Monty make memory connections? Answer: yes — as an INTER-object memory graph, and the first measurement (below, from already-filed data, no new kernel) says exactly which edges would work and which are dead.

## The mapping
CodeGraph = nodes (symbols, fixed kinds) + verified edges (calls/imports/extends) + queries (neighborhood, blast radius), pre-indexed, fresh by watch. Monty's EvidenceGraphLM already has INTRA-object graphs (features + poses inside one learned object). What Monty lacks — and what A4 exposed (roster = 12 ids, kinds chess+wiki only; clean has no memory anywhere) — is the BETWEEN layer: how learned objects relate to each other. MontyGraph is that layer: nodes = roster objects (+ kind summaries), edges = measured relations, queries = neighborhood readout at inference (the "return the whole group" sets from A4, but grounded in graph structure instead of one flat threshold).

## First measurement (filed data, `a4-v11-results.json` e5_exams, 48 exams x 12-hypothesis evvec)
Cross-talk means per (exam-kind x roster-kind), max-evidence:
- chess exams → chess-hypos −154.56 vs wiki-hypos −154.55 (identical to 0.01)
- wiki exams → −112.92 vs −112.92 (identical)
- clean exams → −242.00 vs −242.03 (identical)
Verdict: max-evidence edges are FLAT — a graph weighted by them is a uniform clique, the same non-separation disease in a new costume. The cheap version is dead on arrival; filed here so nobody rebuilds it.

## Edges that could actually work (in CodeGraph order: verified first)
1. Training co-occurrence (CodeGraph's "imports" analog — factual, logged, free): which objects were learned adjacently/in the same batch. Skeleton edges, no statistics needed.
2. Roster feature-graph similarity (CodeGraph's "structural" analog — geometric, computable): distance between stored object graphs (same feature/tolerance machinery as matching, object-vs-object instead of observation-vs-object). Needs kernel access to roster graphs; deterministic, no training.
3. Measured cross-activation trajectories (behavioral — needs CIs + permutation control, same guards as A4): NOT max-evidence (dead, see above) but evidence GROWTH per hypothesis over matching steps. Needs a new capture (per-hypothesis evidence at each capture point, not just top-1 margin/ev) → new kernel, new prereg, license to fire.

Readout composes with A4: prediction sets = graph neighborhoods (empty = isolated/no memory, multi = connected contenders, singleton = unique neighbor). Bars must beat the flat rule to earn keep (coverage up or size down at same perm-gap, pre-registered) — same deal as every mechanism in this program.

## Relation to the alien line
Same retooling pattern (proposal → bench operationalization → descriptive exam with guards). Content-overlaps seq2 (manifold/geometric structure) without duplicating it: seq2 steers representations, MontyGraph indexes relations between stored objects. Candidate: A5 MontyGraph-skeleton round using edges (1)+(2) only — no new learning, no behavior, pure structure + re-scoring of FILED evvec. Needs: mini-prereg + pre-review + fire order. Edge (3) stays queued behind it (heavier capture, heavier justification).

Nothing above fires compute. The cross-talk table is the only new number and it came from the filed ledger.
