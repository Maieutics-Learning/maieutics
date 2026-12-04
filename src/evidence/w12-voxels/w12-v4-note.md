# W12 v4 MEASURED (real memory, kernel 149526251, CPU, 43/43 PASS, ~15 min)
Source: scratch/w12-results-v4.json promoted verbatim (this file). Kernel v4 (census via lm.graph_memory.get_num_nodes_in_graph + node_ids/locations fallbacks; E0-fix6 line 191 verified). v2/v3 census FAILs were accessor bugs (owned, both filed); numbers identical across v2/v3/v4 except census.
CENSUS (mechanism bar, all 12/12 exemplars measured):
- O(20000,50): med 1.0 min 1 max 1 (12/12 exactly 1 node — collapse reproduced LIVE on real dots).
- A(32,50): med 63 (27-69). B(32,200): med 114 (33-174). C(32,500): med 129 (33-183). Monotonic up.
MARGINS (P0-native readout): O fam 0.0204/late 0.0363/novel 0.0318/clean 0.0336 vs A 1.76/4.56/8.31/17.67, B 3.89/4.34/1.61/4.58, C 3.03/3.61/4.83/12.04 (~100x scale-up).
ACC (descriptive, n=28): O chess 0.5/wiki 0.1667/late 0.833 vs A 0.167/0.667/0, B 0.167/0.833/0, C 0/0.833/0; novel O 5w+1c / A 4w+2c / B 5w+1c / C 6w; clean abstain 0 everywhere.
VERDICT: 1-node mechanism CONFIRMED on real memory (O==P0 parity exact + 12/12 single-node + margins 100x on fine grids). Confusion SHIFTS chess->wiki but never resolves (late 0.833->0.0): fine voxels change the vote landscape, not the discrimination. Consistent with P-F flat-verdict at higher evidence scale + W11 synthetic (O 1/A 69/B 267/C 426, evmean -296->+569).
W12 bars: parity PASS, census PASS (monotonic + O==1), evmean n/a (margin_median native), acc descriptive. Cost: CPU 0 GPU (~15 min v4; program total v1-err + v2 14m + v3 13m + v4 15m).
