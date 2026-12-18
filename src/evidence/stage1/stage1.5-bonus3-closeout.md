# Stage 1.5 BONUS 3 — commit-then-combine: closeout note (2026-12-18)

Owner order 2026-12-18: "Lets try that" (commit-first/combine-later design). Draft `stage1.5-bonus3-commit-combine-DRAFT.md` filed before compute. REPORT-ONLY bonus pilot: no gate, no claim, no verdict reopened.

## Run

Sweep `stage1.5-bonus3-commit-combine.js` (40881 chars, parse-checked constructed-only), fresh seeds **7001–7040**, horizons **12/48/192**, graphs G + twin G′, run twice **bit-identical**, canonical hash **`09870a6c`** (walls 26835/26462 ms), ledger `stage1.5-bonus3-commit-combine.json`. Audits asserted in-sweep: graph hash, ablation entered-counts, rebuild entered = union of per-arm ablated entered, vote labels defined on all union/rebuild rooms. G′ summary means identical to G except rigWins at T=12 (wfB 35 vs 32, wfA 34 vs 33, nb 34 vs 32) and T=48 rand (40 vs 39) — isomorphic relabelling again; tables below are G, full G′ in the ledger.

Members commit fully (own book each, full T steps): wfB + wfA + nav. Combine-after-learning variants: **ENS-UNION** (merged book → one builder), **ENS-VOTE** (separate models → aligned label plurality). Damage variants: each book independently ablated (50% of entered rooms deleted, per-arm draw); **ENS-UNION-ABL** (delete 50% from the merged book once), **ENS-VOTE-ABL** (vote over per-arm ablated models), **ENS-REBUILD** (union of the three per-arm ablated books → one builder; same damage draw as ENS-VOTE-ABL).

## Core results (intact books, G means)

| T=48 | distinct | ARI_all48 | frontier acc (eligible) | rigWins |
|---|---|---|---|---|
| wfB | 41.3 | 0.6187 | 0.9239 (40) | 40 |
| wfA | 40.975 | 0.6170 | 0.9489 (40) | 40 |
| nav | 39.25 | 0.6295 | 0.8950 (40) | 40 |
| ENS-UNION | 46.475 | 0.8347 | 0.9780 (32) | 32 |
| ENS-VOTE | 46.475 | 0.8347 | 0.9660 (32) | 32 |

- ENS-UNION replicates Bonus 2 on fresh seeds (ARI paired vs members 38-2/37-3/37-3, md +0.216/+0.2178/+0.2053; vs per-seed best member 36-4 md +0.1316; frontier vs best member 13-14-5 md +0.0146 on 32 eligible).
- **ENS-VOTE frontier never beats ENS-UNION**: T=12 paired 7-32-1 (md −0.0646; vote .6690 vs union .7336), T=48 1-12-19 (md −0.012; .9660 vs .9780). ARI rows are identical by construction (outside decoder on the same union visited set). Prediction-level fusion is *weaker* than evidence-level fusion for the internal frontier test here: the single builder on the merged book resolves pairs better than a plurality of three separate builders' labels. Vote still beats each member individually on frontier at T=48 (20-9-3 / 17-11-4 / 23-7-2) but not the per-seed best member at T=12 (6-33-1).
- T=192 intact: all competent configs saturate identically (distinct 48, ARI 0.936809, frontier empty) as in Bonus 2.

## Ablation + rebuild results (50% entered-room deletion, G means)

| config | T=12 dist/ARI/front | T=48 dist/ARI/front | T=192 dist/ARI/front |
|---|---|---|---|
| ablated singles (best frontier) | 6.65 / .0118 / .6434 | 20.8 / .0749 / .7275 | 24 / .0818 / .7257 |
| ENS-UNION-ABL | 10.325 / .0313 / .6343 | 23.45 / .0680 / .7240 | 24 / .0789 / .7187 |
| ENS-VOTE-ABL | 14.225 / .0671 / .6092 | 37.875 / .4765 / .6701 | 41.6 / .5719 / .6898 |
| **ENS-REBUILD** | 14.225 / .0671 / **.6892** | 37.875 / .4765 / **.8702** | 41.6 / .5719 / **.8911** |

- **Independent per-book damage + cross-book rebuild is a landslide**: ARI paired 40-0 vs every ablated single and vs ENS-UNION-ABL at T=48 (md +0.40…+0.41) and 39-1 / 39-1 / 39-1 at T=192 (md ≈ +0.49…+0.51). Frontier: ENS-REBUILD beats ENS-UNION-ABL 36-4 (T=48, md +0.1462) and 33-7 (T=192, md +0.1723), and beats the per-seed best ablated member 30-10 (T=48) / 33-7 (T=192). Mechanism is arithmetic: a room deleted from one arm's book (p≈½ per arm, independent) survives in the union unless all three arms delete it (p≈⅛), so the rebuilt book recovers most of the intact union's breadth (37.875 distinct at T=48 vs 46.475 intact, vs 23.45 for delete-once-from-merged).
- **ENS-VOTE-ABL is the cautionary cell**: same restored coverage (ARI identical to ENS-REBUILD by construction) but frontier accuracy *loses* to ablated singles at T=48 (paired 13-27 / 14-26 / 15-25, md −0.032…−0.057) and T=192. Plurality label voting over damaged models degrades pair decisions even when the room set is restored — fusion point matters: rebuild the *evidence*, then build once.
- At T=12 rebuild frontier .6892 beats each ablated member paired (30-10/32-8/26-14) but not the per-seed best member (16-24, md −0.0276) — thin books are noisy everywhere.

## Reading

1. **Commit-then-combine works, and the combine point should be the evidence, not the predictions.** ENS-UNION (merge books → build once) ≥ ENS-VOTE (build thrice → vote) on frontier accuracy at every horizon, descriptively significantly at T=12. Separate voting throws away the merged book's extra edges that a single builder exploits.
2. **Supplementation under damage is real and large — when damage is per-book.** Keeping books separate through damage and rebuilding across them recovers ~⅞ of rooms by construction and most of the performance (T=48 ARI .4765 vs .8347 intact, vs .0680 merged-then-deleted). This is the flip case identified after Bonus 2, now measured: redundancy pays exactly when failures are independent per copy.
3. **Where damage is applied to the merged book, ensemble advantage collapses** (ENS-UNION-ABL ≈ ablated singles) — one more statement of Bonus 2's lesson: *when* you combine relative to *when* damage/limits hit decides everything.
4. Budget honesty unchanged: ensembles here spend 3T exploration steps. The ablation/rebuild comparisons are matched in a different sense — every config's books suffered 50% entered-room deletion — but ENS-REBUILD's three books still encode 3T of pre-damage exploration across copies.

Bonus status stands: exploratory, no claim. A confirmatory version of cross-book rebuild would need its own prereg (damage process, fusion point, and budget accounting frozen in advance) on unscored seeds.
