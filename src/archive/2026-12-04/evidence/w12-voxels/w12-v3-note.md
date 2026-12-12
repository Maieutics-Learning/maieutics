# W12 v3 MEASURED (real memory, kernel 149524009, CPU, 39/43 PASS, ~13 min)
Source: src/evidence/w12-voxels/w12-results-v3.json promoted verbatim. Kernel: same scratch/kaggle-w12-voxels-real.py with census accessor changed (lm.get_graph(eid).num_nodes attempt).
MEASURED arms: identical to v2 in all science fields (O==P0 parity exact; margins O 0.02 vs fine 1.7-17.7; acc chess->wiki shift, late 0.833->0.0). Only wall-time differs (adapter s/t 2.36 vs v2 2.554 — timing, not science; verified by field compare of checks/numbers blocks).
CENSUS: FAIL 4/4 again (med=None all arms) — get_graph() returns a dict, which has no num_nodes attr (owned). The working recipe (lm.graph_memory.get_num_nodes_in_graph, E0-fix6 line 191) was in scratch, unread twice — filed as process miss in CHATLOG 2026-12-04.
Bars: parity PASS; census PENDING (v4); evmean n/a (margin_median native); acc descriptive (n=28).
Status: SUPERSEDED by v4 (43/43) for census; kept as the accessor-bug record. Cost: CPU only, 0 GPU.
