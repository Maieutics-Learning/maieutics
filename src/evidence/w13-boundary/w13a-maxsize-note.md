# W13a max_size diagnosis note (kernel 149552659 CPU COMPLETE, 21/21, 0 GPU — 2026-12-04)

Follow-up TRIGGERED by W13a LEAK-SUSPECT verdict (src/evidence/w13-boundary/w13a-note.md). Kernel:
scratch/kaggle-w13a-maxsize.py (W13a skeleton verbatim — same 12 synthetic exemplars seed 8400, same 12 tests —
arms A401(20050,50)/B399(19950,50)/C10(10,50) + attribute introspection). v1 (kernel 149551125) ERROR: my
enableInternet:false blocked the github clone (mechanical, owned); v2 with internet COMPLETE.

## MEASURED (src/evidence/w13-boundary/w13a-maxsize-results.json)
- A401: census med 1.0 (12/12 filed, max nodes 1), evmean -296.0603959733825, acc 0.4167.
- B399: BIT-IDENTICAL to A401 (reproduces W13a exactly; W11-O value reproduced again).
- C10 (cap 10): census missing 12/12 (nothing files), evmean 0, acc 0.5 → cap BINDS when small.
- Attrs: lm.max_graph_size=20050, gm.max_graph_size=20050, gm.max_nodes_per_graph=2000 (second cap, also non-binding here).

## Verdict: CAP-BINDS-WHEN-SMALL => A/B identical by construction, NOT leak
Graphs hold 1 node vs caps ~20k: both caps non-binding. A/B bit-identity follows from (identical dots +
1-node stores + non-binding caps) — the impl-reviewer's W13 resolution, now MEASURED. W13a label REFINED:
leak-suspect → untestable-at-these-caps. Lumping mechanism verdict STANDS (collapse to 1 node at L-scale is
itself the finding; the boundary probe cannot distinguish leak from non-binding caps at 399/401).

Fresh-eyes single: CONFIRM (chain logically closed; C10 null-result demonstrates binding threshold).
Quota: CPU-only, GPU still 20098/108000s.
