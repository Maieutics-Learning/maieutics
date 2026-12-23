# Stage 2 Tier D — design memo DRAFT (2026-12-22, owner-directed, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DESIGN MEMO only.** Owner decision 2026-12-22: the eventual **Tier D** starts with **vector edge weights** and evolves into the **full mesostructure + alien-graph** integration. Nothing here is countersigned, built, or run; each phase below gets its own prereg draft → battery → driver parse → countersign → FIRE chain when ordered. Sequencing note: the earlier owner sequence (Tier C baseline → Bigger → Harder) now reads against this memo as: Tier C v2 conf → Tier D0 (weights) → scale/harden within Tier D → Tier D-full (resident mesostructure). Owner to confirm placement of Bigger/Harder at D0 draft time.

## Background in one paragraph

Tiers A/B/C all share one substrate: unweighted GM0 graph, wfB(12) walk, notebook of doors, T0=B13 labels, episode-local decide rules (flat / tension-lineage / multi-label membership). The alien-graph tool (`src/tools/alien-graph/`) has deliberately never entered episodes (lab-record discipline only). Tier D removes both limitations in two stages.

## Stage D0 — vector edge weights (the ruler-relative door)

Earlier design discussion (2026-12-21) established the premise: an edge's "length" is ruler-relative. One door can be simultaneously short by hops, long by semantic distance, cheap to re-verify, expensive to traverse. Tier D0 stores a **length vector** per notebook door and lets the decide rule pick a ruler:

- **w_hop:** graph hops (1 per door in GM0; meaningful once paths are weighted).
- **w_sem:** semantic distance between the two rooms' B13 embedding positions (mouse-side computable from the same book that builds T0).
- **w_trav:** traversal count during phase A (how often the mouse actually walked this door — familiarity evidence).
- **w_cost:** verification cost estimate (probe steps / observation budget to recheck this door).

Representation change vs Tier C: membership M(u)/plurality q(u)/crossFrac become **weighted** quantities — plurality by total door weight under a chosen ruler, not raw door counts. Open design questions for the D0 prereg (not settled here): which ruler(s) the decide rule uses (single crowning ruler vs revise-if-any-ruler-contradicts vs revise-if-majority-of-rulers), how weights enter the picker (trap/misPrimary definitions under weighting), and which existing gates carry over unchanged (all bars from Tier C v2 remain the default until a D0 battery argues otherwise). Substrate options to price in the D0 draft: unweighted GM0 with derived weights (sem/trav/cost computable today) vs weighted substrate graph (Harder-phase candidate from earlier discussion).

## Stage D-full — resident mesostructure + alien-graph theory

The end state from the original Tier B intent (reading b) and the synthesis blueprint (L0/L1/L2, synthesis rooms/wires): the stored theory **lives** in an alien-graph mesostructure — room/cluster/theory nodes with provenance edges, kill-condition edges, membership edges with vector weights — **maintained across episodes**, and the decide step **queries** it (lineage/dependents/blast-radius of the contradicted theory node) before preserve/revise. Revise then means *editing the graph* (supersede/amend edges under the alien-graph sync discipline), and later episodes inherit the edited theory. This is a different claim class from Tiers A–D0 (within-episode decisions over a fresh T0): persistence across episodes, query-driven decisions, graph-edit correctness. It will need its own substrate decision (does the mouse's notebook become the graph's edge log? do synthesis rooms get created by the rebuild step?), its own battery surface (query correctness, edit-propagation, orphan/staleness handling), and fresh seeds throughout. Nothing in Tiers A–C PASSes pre-claims any part of it.

## What does not change

Bars never move post-hoc; fresh seeds per version; ×2 bit-identical ledgers; bare-code raws saved before extraction; countersign and FIRE always on separate owner words. Tier C v2 confirmatory (55001–55020) proceeds independently of this memo.
