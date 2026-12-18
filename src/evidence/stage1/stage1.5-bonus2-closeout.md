# Stage 1.5 BONUS 2 — ensemble (multi-book): closeout note (2026-12-18)

Owner order 2026-12-18: ensemble on every core 1+1.5 test, best mice in our opinion, blind to test; limited / near-expected / ample steps; (1) each arm full steps vs each mouse individually, (2) shared total steps with mouse-chosen allocation. Draft `stage1.5-bonus2-ensemble-DRAFT.md` filed before compute (incl. the Amendment below, filed post-v1/pre-v2). REPORT-ONLY bonus pilot: no gate applied, no claim licensed, no frozen verdict reopened.

## Runs (two firings each, bit-identical)

- v1 (max-frontier allocator): sweep `stage1.5-bonus2-ensemble-v1.js`, ledger `stage1.5-bonus2-ensemble-v1.json`, canonical **`eb216e39`**, walls 6631/6847 ms.
- v2 (amended sweep `stage1.5-bonus2-ensemble.js` 35989 chars, parse-checked constructed-only): ledger `stage1.5-bonus2-ensemble.json`, canonical **`a64b509c`**, walls 17254/17700 ms. v1 singles/ENS-FULL/ENS-SHARED rows reproduced field-exact in v2 (cross-checked in the firing wrapper).
- Seeds **6001–6040** fresh; horizons **12 (limited) / 48 (near-expected, = T\*) / 192 (ample)**; graphs G (`068a7f88`) and twin G′ (`89d17730`). Audits asserted in-sweep: stepper identity vs `runArm`/`runArmWF` at T=192 all five policies; shared allocations sum to T and are prefixes of full traces; ENS-FULL union distinct ≥ each member.
- Ensemble members (our opinion, frozen in draft): **wfB + wfA + nav**. Union book = evidence of concatenated arm traces (wfB, wfA, nav). Tests per config: Stage 1 coverage, Stage 1 discovery ARI_all48/ARI_subset (outside spectral decoder), Stage 1 twin replication, Stage 1.5 H1 frontier accuracy (own-book B13), rig R1 (99 reps, per-config own labels). G′ summary means are identical to G for every config/horizon/metric except rigWins at T=12 (wfA 34 vs 33, nav 38 vs 37, nb 37 vs 35, rand 34 vs 30, ENS-SHARED2 33 vs 36 on G′ vs G) — the twin is an isomorphic relabelling, so traces/books are isomorphic; only permutation-label rig counts see node order. Tables below are G; G′ rows are in the ledger.

## Allocator amendment (why there are two shared variants)

v1 criterion "max frontierRooms" degenerated: the most-explored arm has the most frontier-adjacent rooms, so it won every batch — mean allocation T=12: wfB 12/wfA 0/nav 0; T=48: 48/0/0; T=192: 61.4/63.2/67.4. ENS-SHARED(v1) is therefore retained as a labelled degenerate control. The amended **ENS-SHARED2 (frontier-density)** allocator (score = frontierRooms/distinct, then min allocated, then cyclic [wfB,wfA,nav]) actually shares: T=12: 4/4/4 every seed; T=48: wfB 16.2/wfA 14.8/nav 17.0; T=192: 58.3/60.6/73.1 mean steps.

## Results — G (means over 40 seeds; ledger has exact values)

### T=12 (limited)

| config | distinct | ARI_all48 | frontier acc | rigWins |
|---|---|---|---|---|
| wfB | 12.475 | 0.0674 | 0.6487 | 34 |
| wfA | 12.525 | 0.0672 | 0.6379 | 33 |
| nav | 12.65 | 0.0585 | 0.6729 | 37 |
| nb | 11.05 | 0.0431 | 0.6602 | 35 |
| rand | 8.625 | 0.0230 | 0.6180 | 30 |
| **ENS-FULL** | **20.275** | **0.1644** | **0.7289** | 37 |
| ENS-SHARED (v1) | 12.475 | 0.0674 | 0.6487 | 34 |
| ENS-SHARED2 | 7.95 | 0.0219 | 0.6199 | 36 |

ENS-FULL paired: frontierAcc vs wfB 30-10 (md +0.0803), vs wfA 32-8 (+0.091), vs nav 28-12 (+0.0561), vs per-seed best member 20-20 (+0.0097); ARI_all48 vs wfB 36-4 (+0.0971), vs wfA 36-4 (+0.0972), vs nav 39-1 (+0.1059), vs best member 35-5 (+0.0905). ENS-SHARED2 loses ARI to every member 0-40/0-40/1-39.

### T=48 (near-expected)

| config | distinct | ARI_all48 | frontier acc (eligible) | rigWins |
|---|---|---|---|---|
| wfB | 41.2 | 0.6569 | 0.9201 (40) | 40 |
| wfA | 40.675 | 0.6577 | 0.9474 (40) | 40 |
| nav | 39.225 | 0.6213 | 0.9118 (40) | 40 |
| nb | 27.375 | 0.2976 | 0.7808 (40) | 40 |
| rand | 22.075 | 0.1908 | 0.7426 (39) | 39 |
| **ENS-FULL** | **46.4** | **0.8224** | **0.9697 (31)** | 31 |
| ENS-SHARED (v1) | 41.2 | 0.6569 | 0.9201 (40) | 40 |
| ENS-SHARED2 | 27.725 | 0.2823 | 0.8059 (40) | 40 |

ENS-FULL paired: ARI_all48 vs wfB 35-5 (md +0.1655), vs wfA 37-3 (+0.1647), vs nav 36-4 (+0.2011), vs best member 34-6 (+0.0845), all dz ≥ 1.05. FrontierAcc (31 eligible seeds; 9 degenerate because the union book's frontier is nearly empty — pairs mean 53.6 vs ~224–279 for singles): vs wfB 22-9 (+0.0621), vs wfA 14-17 (+0.0097), vs nav 21-10 (+0.0595), vs best member 9-22 (−0.0064). ENS-SHARED2 frontierAcc vs members 3-37/4-36/6-34 (md −0.1143/−0.1415/−0.1059); ARI vs members 1-39/2-38/1-39 (md ≈ −0.34…−0.38).

### T=192 (ample)

Every member, ENS-FULL and ENS-SHARED(v1): distinct 48.0, ARI_all48 = ARI_subset = 0.936809 (the full-graph spectral ceiling, identical to the Stage 1 detector self-assert), frontier pairs 0 (no frontier left to predict — the test itself saturates away). nb distinct 44.35 ARI 0.7758; rand 42.075 ARI 0.7051. ENS-SHARED2: distinct 47.95, ARI_all48 0.9311, vs members 0-2-38 (md −0.0057) — near ceiling but still behind, with only 2 eligible frontier seeds (acc 0.9787, meaningless n).

## Reading

1. **ENS-FULL (owner test 1) works as a coverage/ARI machine, at 3× the exploration budget.** Unioning three full books lifts distinct (20.3 vs ~12.5 at T=12; 46.4 vs ~41 at T=48) and Stage-1 discovery ARI by large margins (T=48: 0.8224 vs best single 0.6577, paired 35-5/37-3/36-4 vs members and 34-6 vs the per-seed best member). On internal frontier accuracy at T=48 the gain is thinner: 0.9697 mean but only on 31 eligible seeds, and vs the per-seed best member it is 9-22 (md −0.0064) — the union book has almost no frontier left to predict, so this test stops measuring. At T=12 (all seeds eligible) ENS-FULL frontier beats each member individually (28-12 to 32-8) but ties the per-seed best member 20-20. Honest label: most of the ENS-FULL advantage is buying 3× steps; whether 3× steps spent by one mouse would do as well is not isolated here (at T=192 singles catch up entirely via saturation, suggesting much of ENS-FULL is just reaching the saturated book sooner).
2. **ENS-SHARED2 (owner test 2, real sharing) loses badly at limited/expected budgets.** Splitting T across three sub-traces that all start at the same room makes each arm re-cover the same early neighbourhood: union distinct at T=48 is 27.7 vs ~40 for any single mouse spending all 48 alone, ARI collapses to 0.2823, frontier accuracy drops ~0.11–0.14 paired. At T=12 it is worse still (distinct 7.95 vs 12.5). Sharing only stops mattering at T=192 where total steps saturate the graph anyway.
3. **The degenerate v1 allocator accidentally found the best shared allocation**: give everything to wfB. ENS-SHARED(v1) ≡ wfB at T=12/48 and beats ENS-SHARED2 on every metric/horizon. Given the same-start overlap (reading 2), splitting a fixed budget across restarted sub-traces is dominated by spending it on the single best mouse — the "choice" the allocator should learn is concentration, not sharing. (A single-body strategy-switching mouse — one trace, one continuously updated book, policy switched per batch — avoids the restart overlap and is a different design from multi-book splitting; untested here.)
4. **Ample steps erase all differences among competent mice** (identical 0.936809 ceiling, empty frontier test). The informative regimes are limited/expected, exactly where budget accounting matters most.
5. Rig correspondence holds for every eligible book at T=48 (rigWins = eligible count for all configs incl. both ensembles); at T=12 rigWins are 30–38/40 for singles — the builder still responds to real correspondence on thin books.

Bonus status stands: exploratory. ENS-FULL's ARI gains are budget-confounded by construction (owner test 1); ENS-SHARED2's failure is a statement about split-restart budgets on this bench, not about ensembling in general (e.g. prediction-vote ensembles over a *single* shared trace, or sub-traces with different starts, are different untested designs). Any claim from either would need its own prereg on unscored seeds with the budget accounting frozen in advance.
