# Stage 1.5 v0.5 new-builder trial closeout — STOP (2026-12-17)

**Verdict: STOP per v0.5 §4 — no config cleared 34/40; new builder classes underperformed the spectral anchor.** Bar unchanged; seeds 901–940 spent; confirmatory 1001–1020 untouched; nothing pushed.

Fire record: selection rule filed before runs (`stage1.5-mini-prereg-v0.5-DRAFT.md`, owner order "No parking, lets try a different builder?"); driver `stage1.5-v05-calibration-sweep.js` parse-checked (20649 chars, constructed only); two runs bit-identical hash `fceaf13a`, ledger 102645 bytes, walls 977/959ms.

| Config | winsNN | mean dNN | dzNN | winsRig | Arm means nav/nb/rand |
|---|---|---|---|---|---|
| B1P0@48 (anchor) | 30/40 | +0.08545 | 0.870 | 40/40 | .8853/.7999/.7502 |
| B4P0@48 (SBM-EM) | 23/40 | +0.04570 | 0.277 | 40/40 | .8215/.7758/.6954 |
| B5P0@48 (modularity) | 24/40 | +0.05513 | 0.390 | 40/40 | .8578/.8027/.7639 |
| B4P0@32 | 23/40 | +0.07914 | 0.296 | 36/40 | .7808/.7017/.6586 |
| B4P2@48 | 22/40 | +0.03065 | 0.179 | 40/40 | .8315/.8008/.7455 |

Diagnostics: replacing spectral clustering outright loses signal — variational EM (spec/disc inits, best-LL selection) and modularity agglomeration both trail B1 on every arm. Spectral partition quality is not the bottleneck EM/modularity assumptions can fix on these sparse visited subgraphs. Direction taken (v0.6): keep spectral labels; change one component at a time (frontier assignment rule, greedy SBM refinement, embedding geometry).
