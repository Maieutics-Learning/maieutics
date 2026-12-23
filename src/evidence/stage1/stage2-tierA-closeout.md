# Stage 2 Tier A — calibration closeout (2026-12-21, FIRED on owner order "fire")

**Ledger:** `stage2-tierA-calibration.json`, canonicalHash **`52a2a0ca`**, sourceHash `abde4681`, graphAdjHash `068a7f88` (the Stage 1/1.5 maze G, verified). Two runs bit-identical (walls 311ms / 385ms). Driver `stage2-driver-tierA.js` (final SHA-256 `81ce440a…`, 53,118 chars after one pre-scoring wiring fix: combined-book counts recomputed from extended trace — first fire attempt threw `Invalid entered room` before any seed completed; no results seen, fix applied, parse re-checked, refired; precedent: Bonus 6 pre-run wiring fixes).

**Predeclared wiring fix disclosure:** attempt 1 aborted on the builder's entered-room consistency assert (combined book reused phase-A counts against the probe-extended trace). Zero rows scored in attempt 1. Fix was mechanical consistency (recompute counts; add doors for probe-entered rooms), not a design change. Attempt 2 is the fired run above.

## Verdict: STOP (Tier A calibration gate FAIL)

Summary (40 seeds, 31001–31040; decision-correct counts):
- FULL **35/40** (gate ≥37) — **FAIL**
- NOISE subset FULL **10/14** (gate ≥12) — **FAIL**
- CHANGE+WRONG subset FULL **25/26** (gate ≥22) — PASS
- FULL ≥ EF+4: 35 vs 27 (+8) — PASS
- FULL ≥ INCORRECT+4: 35 vs 31 (+4, exactly at margin) — PASS
- Rig ≤29: permuted-truth FULL correct 16/40 — PASS (collapse)
- Baselines: NONE 26/40 (= CHANGE+WRONG by construction), PARTIAL 14/40 (NOISE by construction), route success FULL 36/40.

Per-type FULL/EF/INCORRECT/NONE: NOISE 10/14, 14/14, 5/14, 0/14 · CHANGE 12/13, 13/13, 13/13, 13/13 · WRONG 13/13, 0/13, 13/13, 13/13.

**Confirmatory seeds 32001–32020 NOT scored (stop rule). Tier A claim rests.** Per the two-tier plan, Tier B (integrated alien-graph-mesostructure version, own prereg) is the predeclared fallback now eligible for drafting on owner order.

## Failure diagnosis (from ledger rows; equal prominence)

Five FULL decision errors, two classes, both candidate-generation defects the battery did not catch:

1. **NOISE false-revise ×4 (seeds 31004, 31010, 31016, 31028).** The transient door correctly vanished between observations (obs2 lacks v in all four), but the contradicted room carried *another* pre-existing true door that T0 predicts as a non-edge; that door persists in both observations, so the ANY-contradicting-door rule fires REVISE. EF (book-based contradiction) is immune and scores 14/14 on NOISE. Plainly: the theory's mispredictions elsewhere in the room false-alarm the investigate step. The representation *costs* 4 seeds here.
2. **CHANGE miss ×1 (seed 31017).** Challenged door (6–16) is T0-predicted *same-cluster* (labels '0'/'0'), so by the frozen definition it is not contradicting and FULL preserves; EF/INCORRECT revise correctly. Candidate selection never required the challenged door to be a T0-predicted non-edge.

**What worked:** WRONG 13/13 for FULL vs EF 0/13 — exactly the designed isolation signature: where the contradicting door is already in the book, only the theory's mis-assignment flags it, and only FULL (and INCORRECT, whose shuffled predictions happen to flag it too) revises. Representation contribution is real and directional (+13 WRONG, −4 NOISE, −1 CHANGE vs EF; net +8 vs EF, +4 vs INCORRECT at margin).

**Fixes a future Tier A v2 prereg would need (new version, fresh seeds, never a rescue of this claim):** (i) generation constraint — challenged door must be T0-predicted non-edge (labels differ); (ii) generation constraint — contradicted room must have exactly one T0-contradicting door in its true door list (the challenged door), so ANY-trigger cannot false-fire on pre-existing mispredictions; (iii) NOISE subset floor re-derived under (i)+(ii) before freezing.

## Standing

Stage 1 PASS (`ed548662`) and Stage 1.5 PASS (`3068a86d`) untouched. Tier A STOP is a Stage 2 result, filed with equal prominence to any pass. Spent seeds add 31001–31040; 32001–32020 unscored/reserved. Next per two-tier plan (owner choice): draft Tier B integrated prereg, or draft Tier A v2 with fixes (i)+(ii) on fresh seeds, or park Stage 2. No rerun, no bar move, no seed reuse.


## Addendum (2026-12-21, owner objection — accepted in part, diagnosis refined)

Owner: 'This seems like it should conclude the map is wrong. If my map had a room with one door, and I went into the room and saw three doors, I should conclude the map is wrong even if one disappears and I only am left with 2 doors.'

Ruling: owner is correct about the theory-as-map. Ledger check: in all 4 NOISE false-revise seeds the persisting contradicting doors (31004: 23,29,42; 31010: 21; 31016: 11; 31028: 1,16 — rooms' other true doors) are doors T0's grouping mispredicts, so the theory genuinely is wrong about those rooms, and revising it is epistemically defensible.

The twist: the system holds TWO records — the phase-A notebook (raw door lists, which already contained those doors: every contradicted room was visited in phase A, so notebook[u] listed them before T0 was built) and the theory (grouping built from that notebook, smoothing over individual doors). At probe time the persisting doors are therefore not news: they are a pre-existing notebook-vs-theory tension present at build time. The genuinely new event in NOISE is the ghost door (in obs1, absent from notebook, absent in obs2). FULL's ANY-contradicting-door rule cannot tell 'new contradiction' from 'old tension still there', and fires on both.

Why the STOP still stands: bars were frozen pre-fire and post-hoc rescoring is void under house rules; moreover rescoring by 'revise iff any contradiction persists' would make FULL correct by construction (the rule IS that criterion — circular), including seed 31017 where preserve was equally 'epistemically correct' under a same-cluster prediction. The challenge-type scoring was trying to measure cause classification (noise vs world-change vs wrong-theory), which persistence alone cannot perform.

Refined requirement for any Tier B / Tier A-v2 design (from this objection): investigate must classify before deciding — (1) door new vs notebook? (2) persists across both observations? (3) was the theory tension already present at build time (door in notebook yet predicted non-edge)? Decision matrix over (new? × persists?) with pre-existing tensions routed to a separate 'theory imperfect, known' bucket that does not trigger revise-on-challenge. Owner's hypothetical (first visit, no notebook entry) is the WRONG-type case, where revise is correct — and FULL did score 13/13 there.


## Addendum 2 (2026-12-21, owner question — correction to 'coloured differently' wording)

Owner: does the mouse think it teleports between neighbourhoods? How does it conclude different-neighbourhood rooms are not connected? CORRECTION/CLARIFICATION: it does not, and never did. B13 assigns each visited room a label by embedding it (degree-damped normalised-Laplacian eigenvectors of the observed graph) and k-means into 3 clusters. Labels record position in abstract map-space, not beliefs about individual doors: a single bridge door between two rooms whose OTHER connections pull their embeddings apart lands them in different clusters — like two towns in different counties joined by a border road. The mouse traverses notebook doors normally; no teleport, no denial.

Where 'different neighbourhoods => predict no door' came from: Stage 1.5's frontier-prediction scoring convention (predict a held-out door exists iff endpoints share a group; accuracy ~0.88-0.94, a probabilistic bet, never certainty). Stage 2 Tier A's decide rule imported that convention as its definition of 'contradicting door' (different T0 labels => contradicting). Owner's question exposes the flaw in that import: a notebook door between differently-labelled rooms contradicts only the betting convention, not anything the mouse believes — the mouse wrote that door down itself. Genuine contradictions for a redesigned stage are therefore: (a) door NOT in notebook (new existence claim), and (b) grouping placement itself (WRONG-type: revise means regroup, not discover a door). Tier B / Tier A-v2 designs must define contradiction against the notebook first, theory second.
