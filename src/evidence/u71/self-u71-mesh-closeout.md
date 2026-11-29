# U71-MESH closeout — verdict MESH-OPEN (2026-11-28, precountersigned exact versions)

## Runs
- v1 (kernel 148145912, spec v1.2): BLOCKED-UP. Nodes 20/20, pos exact, DOWN echo exact — but edge assert (my 40 vs repo 60) + kernel column-order bug fired the blockers. Root-caused to MY arithmetic (get_correct_k_n +1 missed; mapping order), not repo behavior.
- v1.3 spec patch (repo-derived corrections) -> delta 4/4 STANDS (tuning-to-pass cleared 4/4) -> confirm 2/2 -> kernel v2 (148146864, filed bytes mesh-kernel-v2.py).
- v2 result (mesh-result-v2.json, 868 B): UP nodes 20 == 20, edges 60 == 60 (repo-derived), x_equal true, pos_equal true, distinct 81 >= 6, SHA-256 exact; DOWN qvec len 10, distinct 9 >= 2, echo exact. T19a SHA ok, IMPORT ok, T19d CPU-only (0 GPU spend), T19e env filed (numpy 2.1.3, Linux-6.18.55+, SHA a82d8a08). UP payload SHA identical across v1/v2 runs (determinism receipt).

## Verdict
MESH-OPEN (both directions byte-identical round-trip, structured non-degenerate artifacts).

## Firewall (holds)
Scope was openly transport: a pipe-proof, not knowledge transfer. Monty numbers never entered bench ledgers; no frozen bars moved; F10/U71/KAG verdicts immutable. OPEN licenses ONLY a v1.3 content-fidelity wave (needs filed weights + own prereg + battery + countersign) — NOT licensed, needs owner order.
