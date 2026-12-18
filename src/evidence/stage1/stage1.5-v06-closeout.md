# Stage 1.5 v0.6 builder-refinement closeout — STOP (B8 closest, 32/40) (2026-12-17)

**Verdict: STOP per v0.6 §4 — best config B8P0@48 at 32/40 winsNN < 34 gate.** Bar unchanged; seeds 1101–1140 spent; confirmatory untouched; nothing pushed.

Fire record: draft filed before runs (`stage1.5-mini-prereg-v0.6-DRAFT.md`); driver `stage1.5-v06-calibration-sweep.js` parse-checked (17348 chars, constructed only); two runs bit-identical hash `1f2b0633`, ledger 91917 bytes, walls 1106/1047ms.

| Config | winsNN | mean dNN | dzNN | winsRig | Arm means nav/nb/rand |
|---|---|---|---|---|---|
| B1P0@48 (anchor) | 30/40 | +0.07902 | 0.667 | 40/40 | .8934/.8143/.7823 |
| B7P0@48 (+likelihood frontier) | 28/40 | +0.08094 | 0.711 | 40/40 | .8982/.8173/.7865 |
| B6P0@48 (refine+likelihood) | 28/40 | +0.05839 | 0.402 | 40/40 | .8649/.8066/.7737 |
| B6QP0@48 (refine+plurality) | 29/40 | +0.07790 | 0.561 | 40/40 | .8785/.8006/.7705 |
| **B8P0@48 (normalized spectral)** | **32/40** | **+0.10485** | **0.875** | 39/40 | .8901/.7852/.7766 |

Diagnostics (within-block paired vs B1): normalized-Laplacian geometry improves wins (+2), mean diff (+0.026) and dz (+0.21) — best single change seen. Likelihood frontier (B7) raises dz (+0.04) but lowers wins (−2). Greedy SBM refinement hurts both metrics under either frontier rule (B6/B6Q) — dropped. Direction taken (v0.7): normalized geometry variants — B8 replication, B8+likelihood, B8 consensus, embedding dims 2/5 — on a fresh block, same gate.
