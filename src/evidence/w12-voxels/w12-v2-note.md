# W12 v2 MEASURED (real memory, kernel 149521602, CPU, 39/43 PASS, ~14 min)
Source: scratch/w12-results.json promoted verbatim (this file). Kernel: scratch/kaggle-w12-voxels-real.py (42534B/406 lines, v2 of 2 submits; v1 ERRORed IndentationError dangling try, owned, fixed same session).
MEASURED arms (P0 adapter verbatim, grid-only delta):
- O(20000,50): fam_chess 0.5 / fam_wiki 0.1667 / late_chess 0.8333 / clean_abstain 0 / novel 5wiki+1chess / margins fam 0.0204 late 0.0363 novel 0.0318 clean 0.0336 / dots 116.2/125/137/282.8 / learn 13.2s match 71.5s (2.554s/t). PARITY with P0 30/30 EXACT (all numbers identical) — adapter unchanged, proven.
- A(32,50): 0.1667 / 0.6667 / 0 / 0 / novel 4w+2c / margins 1.76/4.56/8.31/17.67 / learn 18.7 match 94.4.
- B(32,200): 0.1667 / 0.8333 / 0 / 0 / novel 5w+1c / margins 3.89/4.34/1.61/4.58 / learn 31.8 match 129.7.
- C(32,500): 0 / 0.8333 / 0 / 0 / novel 6w / margins 3.03/3.61/4.83/12.04 / learn 121.3 match 132.8.
READING (descriptive, no decision): margins scale ~100x O->fine (0.02 -> 1.7-17.7) — same direction as W11 synthetic sign flip (-296 -> +569). Confusion SHIFTS (chess monopoly -> wiki) but does not resolve: fam_chess collapses 0.5->0.0, late 0.833->0.0. Fine voxels change the vote landscape, not the discrimination. Matches P-F flat-verdict (every dot matches every exemplar; decision is microscopic accumulation) at higher evidence scale.
CENSUS: UNKNOWN (accessor bug, owned — used lm.get_num_nodes_in_graph which does not exist; E0 recipe lm.graph_memory.get_graph(eid).num_nodes was in scratch all along, not read). Learn_12 + roster green all arms; node counts not measured. v3 re-fire with fixed census only (same prereg, grid-only isolation intact).
Bars: parity PASS (O==P0 exact); census PENDING (v3); evmean n/a (margin_median is the P0-native readout); acc descriptive (n=28).
Cost: CPU only, 0 GPU. Quota: kaggle slot was 20098/108000 at fire time.
