# Stage 1.5 Bonus 1 — explorer head-to-head: closeout note (2026-12-18)

Owner order: "Go ahead and lets do this as 1.5 bonus" (after "First please format 1.5 in index.html as you did stage 0 and 1" — main 1.5 box reformatted first, verified live). Draft `stage1.5-bonus1-explorer-headtohead-DRAFT.md` filed before any bonus compute. Sweep `stage1.5-bonus1-explorer-headtohead.js` (25441 chars) parse-checked constructed-only, run twice on fresh seeds **5001–5040** — **bit-identical**, canonical hash `53902104` (walls 1674/1626ms), ledger `stage1.5-bonus1-explorer-headtohead.json`. REPORT-ONLY bonus pilot: no gate applied, no claim licensed, no frozen verdict reopened.

## Ranking (wins vs nb, same builder; rig 40/40 and 0 degenerate in every config)

| Rank | Config | winsNN | meanNN | dzNN | Explorer accuracy |
|---|---|---|---|---|---|
| 1 | wfA-B13P0@48 | 36/40 | +0.14470095859415727 | 1.2473875460326074 | 0.9544548626685829 |
| 2 | wfB-B13P0@48 | 35/40 | +0.1113848605816499 | 1.0457094646145273 | 0.921138764656076 |
| 3 | wfB-B11P0@48 | 34/40 | +0.10449926236985314 | 1.0054566809417758 | 0.9267833739376901 |
| 4 | wfA-B11P0@48 | 33/40 | +0.131934269633054 | 1.1382633029794396 | 0.9542183812008906 |
| 5= | nav-B13P0@48 | 28/40 | +0.0670612346704533 | 0.4964999968137976 | 0.8768151387448795 |
| 5= | nav-B11P0@48 | 28/40 | +0.06654302004852776 | 0.5323337675685927 | 0.8888271316163647 |

Comparator means: nb 0.809753904074426 (B13 rows) / 0.8222841115678371 (B11 rows); rand 0.7501476284665525 / 0.772152089037905. Distinct rooms (means): wfB 41.23, wfA 40.95, nav 38.75, nb 28.05, rand 23.23. Top-config losses: wfA-B13 — 5011, 5016, 5030, 5037; wfB-B13 — 5004, 5006, 5015, 5022, 5037.

## Reading

- **The explorer ranking survives the builder change:** both frontier-directed explorers beat nav by 5–8 wins under *both* builders (B13: 36/35 vs 28; B11: 33/34 vs 28) — the frontier-vs-nav gap is a property of the explorer family on this graph, not of the B13 pairing specifically. This retroactively supports the v0.9 reading that the explorer half was the bottleneck.
- **The builder effect is small by comparison:** B13 vs B11 same-explorer differences are +3 wins (wfA, mean +0.0128), +1 win (wfB, mean +0.0069), 0 wins (nav, mean +0.0005) — directionally consistent (tau-regularization never hurts) but within block noise.
- **wfA vs wfB order flips between blocks:** calibration block 4001–4040 had wfB 38/40 > wfA 36/40 (wfB selected, later confirmatory-proven); this block has wfA 36/40 > wfB 35/40 with wfA also ahead on mean/dz. The within-family gap is block noise; both frontier explorers sit clearly above nav on both blocks (28/40 both times for nav+B13). Per the frozen reporting rules wfA is **not** crowned here — it is a selected maximum on this block; wfB-B13 remains the only confirmatory-proven configuration.
- Bonus status stands: exploratory ranking only. A wfA confirmatory would need its own prereg on unscored seeds under a fresh order; nothing here moves any bar or verdict.
