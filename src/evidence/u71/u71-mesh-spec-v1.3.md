# U71-MESH M1 format spec v1.3 (CORRECTION of v1.2 arithmetic; mechanism unchanged)

Status: replaces v1.2 edge/column lines only. v1.2 kernel run (148145912) observed 60 directed edges vs predicted 40 + x-order mismatch; both traced to MY arithmetic, not repo behavior (derivation below). T19b satisfied: this spec predates kernel v2.

## Correction 1 — edge count 40 -> 60 (repo-derived, not data-tuned)
`GraphObjectModel.build_model(..., k_n=2)` -> `_build_adjacency_graph` calls `get_correct_k_n(2, 20)` (tbp.monty.frameworks.utils.graph_matching_utils, filed repo code at SHA a82d8a08): k_n+1 = 3 (self counts as first neighbor), 20 > 3 so k stays 3 -> `kneighbors_graph(n_neighbors=3, include_self=False)` -> 3 outgoing edges x 20 nodes = 60 directed edges, deterministically. Spec v1.2's 40 ignored the +1. Corrected assert: edges == 60 exactly ("edge-mismatch" otherwise). DOWN qvec length unchanged (10): means(8) + nodes(20.0) + edges(60.0).

## Correction 2 — expected-x column order follows feature_mapping (repo ground truth)
`_build_adjacency_graph` emits columns as [node_ids, then features in dict insertion order]: node_ids[0,1], vote_probe[1,2], vote_gap[2,3], vote_action[3,4], split_rate[4,5], pose_vectors[5,8] (confirmed in kernel v1 mapping readout). Kernel v1 assembled [node_ids, pose, votes] — wrong order, MY bug. Corrected rule: kernel reads `g.feature_mapping` and assembles the expected matrix in mapping order before canonical hashing. The check (values identical) is unchanged and untuned.

## Everything else = v1.2 verbatim
Canonical form (float32/C-order/payload tags), nodes == 20 exact, distinct >= 6, DOWN echo + floors, handshake tags, T19a-e, firewall, BLOCKED-{UP,DOWN} with named blockers, scope openly = transport.
