# Stage 1.5 "does it USE its grouping?" — use-battery design memo (2026-12-21)

**Status: DESIGN. Supersedes the grouping-accuracy readouts of `stage1.5-scaleup-pilot-DRAFT.md` (companion draft v2 filed alongside). No compute.** Owner direction (chat 2026-12-21): not "does it group" or "does it group well" but "does it know how to understand/use groupings" — agnostic best test, design delegated. Relation to self-learning honestly scoped: this harness's mouse has no goals/autonomy; "use" here = representation supporting prediction, planning, surprise-repair, and transfer computations. That is the prerequisite layer a self-directing system would need (Stage 2+ adds goals); it does not by itself demonstrate self-direction.

## Core principle: lesion causality

Grouping accuracy is a manipulation check only. The use claim rests on **lesion contrasts**: for each downstream task, score the intact grouping vs (a) label-shuffled grouping (same sizes, wrong rooms), (b) majority/random grouping, (c) no-grouping baseline (evidence graph only, no builder). If intact ≫ lesioned on a task, the grouping is *causally used* for that task. If lesioned ≈ intact, the task was solvable from raw evidence and grouping adds nothing there — an informative negative, reported as such.

## The battery (all on held-out structure: rooms/edges never observed in the  walks)

Scale configs and partials inherited from the scale-up memo: A 48/6×8, B 96/3×32, C 192/6×32; budgets {0.5N, 1N, 2N}; explorers wfA/nb/rand; builders BVOTE + B13 anchor. Grouping accuracy retained as manipulation check + lesion sanity (lesioned grouping accuracy must be ~chance, else lesion failed).

- **U1 Held-out edge prediction.** For pairs with ≥1 unvisited room: predict door exists. Predictor from grouping+evidence (same-cluster pairs upweighted by observed density ratio P_IN/P_OUT analogue estimated from evidence). Score AUC/accuracy vs true adjacency. Lesion: shuffled labels must degrade it.
- **U2 Planning / route choice.** Given start room + target room (target unvisited in ≥half the cases), the system picks a next-room route on its *predicted* map (grouping-aware shortest path on evidence graph completed by cluster-density edges). Scored on true graph: steps-to-target vs true shortest path (regret), success within budget. Groups should help choose *which neighbourhood to head through*; lesion (shuffled groups) should increase regret.
- **U3 Surprise & repair (H2 lineage).** One contradicting observation injected (a door that breaks predicted grouping, E2-style: forced entry + resume walk). Rebuild grouping; score predictions on affected pairs (should improve) vs unaffected pairs (should not degrade). Use criterion: repair gain on affected with no damage elsewhere, intact vs lesioned-repair control.
- **U4 Transfer.** Same builder grouping applied to the twin graph (room-permuted isomorphism, Stage 1 G′): U1/U2 scores on twin vs original. Understanding predicts small transfer drop; memorised-label tricks predict collapse.
- **U5 Counterfactual disconnection (owner's Q2, promoted).** "If node X closes, which pairs disconnect?" Predicted from bridge score (neighbours spanning ≥2 predicted clusters) vs hub score (within-cluster degree). Truth: articulation in full graph. Score top-k precision/rank correlation per definition. Tests structural-role understanding, lesion-checked.
- **U6 Common neighbours (owner's Q1, retained).** Bucket prediction {0, ≥1} for held-out pairs from same-cluster status (+observed shared neighbours), vs true full-graph common-neighbour buckets.

## Decision readouts (report-only pilot)

Per task: intact − best-lesion gap by config × partial × explorer. The pilot answers: (i) on which tasks is grouping causally used at all; (ii) does wfA's evidence make grouping *more usable* (not just more accurate) than nb's; (iii) where does use break first at scale (192) / low partials (0.5N). Tasks showing no lesion gap get dropped from any future gate (they don't test use). Tasks with gaps become candidate gate components for a future mini-prereg — picked from pilot, frozen, tested on fresh seeds (21001+), winner's-curse discipline intact.

## Non-goals / honesty

No autonomy/self-direction claim (no goals in harness — stated plainly). No gated claim from pilot. Fused v1 VALIDITY FAIL + v2 STOP stand; scale/use work is a new direction requiring its own prereg chain. Seeds: pilot exploratory 20001–20040 (never gate-reused).

Companion: `stage1.5-use-pilot-DRAFT.md` (report-only pilot draft v2, superseding grouping-only readouts).
