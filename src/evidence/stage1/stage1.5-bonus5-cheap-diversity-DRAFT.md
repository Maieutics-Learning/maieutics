# Stage 1.5 BONUS 5 — cheap diversity: builder fusion over the best single's book + book-copy redundancy, at matched total steps (DRAFT, REPORT-ONLY) (2026-12-19)

Status: DRAFT filed **before** any bonus-5 compute. Owner continuation 2026-12-19 ("Continue please") after Bonus 4's closeout, which named this as the untested direction. Owner's criterion from Bonus 4 stands: **an ensemble-style config only counts as beneficial if it beats the best single mouse given the same total steps B.** Bonus 4 found exactly one free lunch — wfB-BVOTE (builder vote over wfB's own book, zero extra exploration steps) beat its own B13 builder paired 30-2-8 on frontier accuracy at B=36 — but it did **not** beat the best single (nav@36 frontier .8684; BVOTE vs nav 20-20). Bonus 5 tests the two cheap-diversity mechanisms Bonus 4's closeout§4 named, against the correct best-single bar. Exploratory bonus: NOT gated, no claim, no verdict reopened (Stage 1 PASS `ed548662`, Stage 1.5 PASS `3068a86d` stand).

Questions (all at matched total exploration budget B):
1. Does builder fusion help when applied to the *best* single's book (nav, wfA), not just wfB's?
2. Does evidence-subset fusion (subset books of one run, fused back) beat the full-book builder?
3. Does redundancy bought with memory instead of steps work: copy one B-step book ×3, damage each copy independently, rebuild by union — and how much does rebuild recover vs a single damaged copy and vs the intact book?

## Frozen design

- Bench/helpers/mice/builders verbatim as Bonus 2/3/4 (G `068a7f88` + twin G′, B13 builder, B11/B15 for votes, Stage-1 outside spectral decoder, P0 frontier probing, rig 99 reps). Fresh seeds **9001–9040** (never scored before). Total budgets **B ∈ {36, 144}** for every config (144 = saturation check, as Bonus 4). Traces are prefixes/slices of 144-step runs (36 = first 36 steps), so no config spends more steps than any other.
- **Single-mouse baselines (B13)**: `wfB`, `wfA`, `nav` (core comparators), plus `nb`, `rand` references — identical to Bonus 4.
- **Builder fusion (zero extra steps)**: for each single policy P ∈ {wfB, wfA, nav}, `P-BVOTE` = three builders (B13, B11, B15 consensus) fitted to P's *same* B-step book; labels aligned to B13 and plurality-voted exactly as Bonus 3/4 `alignAndVote`; frontier predictions from voted labels on the B13 pair set (`scoreVote`). ARI identical to P by construction (same visited set). `wfB-BVOTE` here is a fresh-seed replication of Bonus 4's mechanism, not a rescore of spent seeds 8001–8040.
- **Evidence-subset fusion** `wfB-SUBVOTE` (zero extra steps, wfB book only — the confirmatory-proven explorer): entered rooms in first-entry order; sub-book k (k=0,1,2) = the wfB trace with every entry whose room has `enteredIndex % 3 == k` removed. Each sub-book is built with B13. Voters = [full-book B13 (reference), sub0-B13, sub1-B13, sub2-B13], aligned/voted as above; pairs from the full-book B13 model. Isolates subset diversity from builder diversity (Bonus 4 BVOTE varied the builder, this varies the evidence).
- **Book-copy redundancy** (zero extra steps; cost is memory only, labelled as such; wfB book only):
  - Damage process frozen as in Bonus 3: per copy c ∈ {0,1,2}, salt = 31+c, delete set = first `floor(|entered|/2)` of the entered list shuffled by `mulberry32(seed*7919 + salt*104729 + B*131)` (Bonus 3's `deleteSetFor` with T=B).
  - `wfB-COPY1-ABL`: copy 0 alone after damage (ablated trace → evidence → B13).
  - `wfB-COPY3-REBUILD`: the three damaged copies' traces concatenated (a room survives iff present in any copy — expected survival 7/8) → evidence → B13, built once. (Bonus 3's rule: rebuild the evidence, never vote damaged labels.)
- Metrics per config: distinct/coverage, ARI_all48 (outside decoder), frontier accuracy (own/union pair set per config as in Bonus 2/3/4), rigWins (99 reps).
- Audits asserted in-sweep: graph hash; every config's trace derives from a ≤B-step single run (subsets/copies only delete entries); COPY3 union entered-set ⊇ copy-0 entered-set.

## Reporting rules (frozen)

Report-only. Per graph × budget × config: the metrics above. Paired descriptive contrasts (wins–losses–ties, mean diff, dz) on frontierAcc and ARI_all48:
- each `P-BVOTE` vs `wfB`, `wfA`, `nav`, its own base P, and per-seed best single;
- `wfB-SUBVOTE` vs `wfB`, `wfA`, `nav`, and per-seed best single;
- `wfB-COPY1-ABL` vs `wfB` (damage cost), `wfB-COPY3-REBUILD` vs `wfB-COPY1-ABL` (rebuild benefit) and vs `wfB`, `wfA`, `nav`, per-seed best single.
**The owner's criterion, descriptively**: a cheap-diversity config "clears the bar" on a metric/budget/graph only if it beats the best single @B paired (per-seed best-single contrast and vs nav/wfA/wfB) — no gate is applied and nothing is declared proven; this is a bonus ranking. Two runs bit-identical (canonical hash). Sweep parse-checked constructed-only before running.

Deliverables: sweep script, ledger, closeout note, RESULTS_INDEX row, Bonus 1.5-5 sub-box in index.html inside the Stage 1.5 box (st15 stays unticked — owner's to tick).
