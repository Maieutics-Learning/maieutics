# Stage 1.5 BONUS 4 — budget-matched ensembles: closeout note (2026-12-18)

Owner order 2026-12-18: push, then address the 3×-resources confound — an ensemble must beat any actual mouse run 3× as long (same total steps). Draft `stage1.5-bonus4-budget-matched-DRAFT.md` filed before compute. REPORT-ONLY: no gate, no claim, no verdict reopened.

## Push record (this turn, before Bonus 4 compute)

Pushed to Maieutics-Learning/maieutics main via in-page vault PAT (Git Data API, 6 chunks ≤90 files / ≤1.4MB): 113 changed/new files (6,672,080 bytes) vs tip `ec75ae08`, final commit **`a25dc99afc221c148c9d41a08b5cc8492c898bf4`** (tree `b2ada43bb57e1547be56c53d4391ab7860cb493b`), verified post-push: remote tree matches all 113 local blob SHAs (113/113, 0 mismatches). Remote-only archive paths retained (overlay policy, as in prior pushes). Bonus 4 files created after that push are pushed in a follow-up chunk the same turn.

## Run

Sweep `stage1.5-bonus4-budget-matched.js` (44522 chars, parse-checked constructed-only), fresh seeds **8001–8040**, total budgets **B=36 and B=144 steps for every config**, graphs G + twin G′ (summary means identical on G′ — no diffs at all in this run), two runs **bit-identical**, canonical hash **`56c4da82`** (walls 19400/19368 ms), ledger `stage1.5-bonus4-budget-matched.json`.

## Results (G; every config spent exactly B steps)

### B=36

| config | distinct | ARI_all48 | frontier acc |
|---|---|---|---|
| wfB@36 | 32.725 | 0.4130 | 0.8137 |
| wfA@36 | 32.55 | 0.4211 | 0.8478 |
| nav@36 | 32.5 | 0.4498 | 0.8684 |
| ENS-FULL (12×3, same start) | 20.35 | 0.1610 | 0.7350 |
| ENS-SWITCH (shared book, fixed rotation) | 31.5 | 0.3781 | 0.8287 |
| ENS-SWITCH-ADAPT | 31.5 | 0.3781 | 0.8287 |
| ENS-DIFFSTART (3 bodies) | 26.825 | 0.3203 | 0.7642 |
| wfB-BVOTE (builder vote, same book) | 32.725 | 0.4130 | 0.8491 |

Paired vs wfB@36: ENS-FULL frontier 10-30 (md −0.0787), ARI 0-40 (−0.2520) — the Bonus 2/3 ENS-FULL advantage inverts completely at matched budget. ENS-SWITCH frontier vs wfB 22-18 (+0.0150) but vs wfA 15-24 and vs nav 15-25; ARI vs all singles negative (vs wfB 17-23, md −0.0349); vs per-seed best single frontier 7-33. ENS-DIFFSTART loses to all singles on both metrics. wfB-BVOTE frontier vs its own base wfB-B13: **30-2-8, md +0.0354** — the only paired win against the confirmatory-proven single at matched budget in this bonus — but vs nav@36 (best frontier single here) 20-20 (md −0.0193) and vs per-seed best single 11-26. ENS-SWITCH-ADAPT ≡ ENS-SWITCH at B=36 by construction (only the 3-batch first cycle fits).

### B=144

| config | distinct | ARI_all48 | frontier |
|---|---|---|---|
| wfB/wfA/nav@144 (and ENS-SWITCH, ENS-SWITCH-ADAPT, wfB-BVOTE) | 48 | 0.936809 | empty (0 eligible) |
| ENS-FULL (48×3) | 46.825 | 0.8622 | 0.9646 (25 eligible) |
| ENS-DIFFSTART | 46.775 | 0.8588 | 0.9846 (26 eligible) |

At B=144 any single competent mouse saturates the graph; switching/BVOTE tie it exactly. ENS-FULL loses ARI paired 0-25-15 (md −0.0746) against singles@144 — i.e. **three 48-step mice unioned (ARI .8622) lose to one 144-step mouse (.9368)** on this bench. ENS-DIFFSTART likewise 0-26-14 (md −0.0780).

## Reading — how to get the benefit without 3× resources

1. **Don't buy exploration three times.** At matched total steps, partitioned restarts (ENS-FULL, DIFFSTART) lose to concentration on every metric — the restart-overlap tax from Bonus 2, now measured against the correct baseline.
2. **Shared-book switching removes the restart tax but not the interference tax.** ENS-SWITCH distinct 31.5 vs ENS-FULL 20.35 at B=36 — one life, one book, no re-covering. Still doesn't beat the best single (nav frontier .8684@36; switch .8287, ARI deficit to wfB −0.0349): rotating policies mid-life dilutes the strongest policy's coherence. Adaptivity didn't rescue it (identical at B=36, saturated tie at B=144).
3. **The one free lunch found: fuse builders, not explorers.** wfB-BVOTE spends zero extra exploration steps and beats its own B13 builder paired 30-2-8 on frontier accuracy at B=36. It does not beat the best *single* (nav) — so even this is supplementation within a mouse's build step, not a new exploration advantage. But it is the correct direction for "benefit without resources": diversity at build time (different builders/evidence subsets of the same book) costs compute, not steps.
4. **Redundancy can also be bought with memory instead of steps (untested here):** Bonus 3's rebuild benefit required independent copies; copies of one B-step book cost no exploration steps — their independence depends on storage/damage process, not on re-walking. That, plus builder fusion, is where a budget-matched ensemble advantage could exist without paying 3× traversal.
5. **Spend-more headroom is thin on this bench:** B=144 already saturates competent singles; extra budget beyond ~100 steps buys nothing here regardless of organisation. Any real ensemble advantage must live in the scarce regime (B ≲ 60), which is exactly where BVOTE's small frontier gain appeared.

Bonus status stands: exploratory. A claim-grade version (e.g. builder-fusion on a frozen explorer, or book-copy redundancy under a frozen damage process) would need its own prereg with total-step accounting frozen in advance.
