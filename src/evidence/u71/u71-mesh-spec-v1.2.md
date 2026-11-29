# U71-MESH M1 format spec v1.2 (filed BEFORE code — T19b; code may not predate this file)

Status: MESH v1.2 M1. Implements T19b/T19c/T19e. Repo: thousandbrainsproject/tbp.monty @
a82d8a087240d03723a64c981187ec5cee6d556e (T19a). All hashes SHA-256 over canonical bytes.

## Canonical form (both directions)
- Arrays: float32 (MESH-F32), C-order contiguous, `.tobytes()`.
- Payload: `[seq:u64 little-endian][dir:1 byte, 0x55=UP, 0x44=DOWN][body]`.
- Body (fixed order): x, pos, edge_index, edge_attr (UP); qvec (DOWN).
- T19c: EXACT match, no epsilon (same machine, same dtypes; any nonzero diff is a finding).
- T19e record: python version + numpy version + platform + repo SHA, filed in output.

## M2 UP object (our net -> Monty graph)
- Constructor (public): `GraphObjectModel(object_id="f10vote").build_model(locations, features, k_n=2, graph_delta_thresholds=None)`
  (`tbp.monty.frameworks.models.object_model`; kNN edges via sklearn; thresholds None ->
  distance default 0.001, locations spaced 1.0 -> all points kept).
- locations (20,3) float64: row s = [s, 0.0, 0.0], s = 0..19.
- features (dict, insertion order fixed): vote_probe (20,), vote_gap (20,), vote_action (20,),
  split_rate (20,) — filed F10 VOTE rows (src/evidence/u70/d-u70-neural-f10-wave1.json,
  [voteProbe, voteGap, voteActionAcc, splitRate] per seed, matrix embedded in kernel source) —
  plus pose_vectors (20,3): row s = [cos(2*pi*s/20), sin(2*pi*s/20), 0.0].
- Expected NumpyGraph: x (20,8) [node_ids(1) + pose_vectors(3) + 4 vote feats, float32],
  pos (20,3), edge_index (2,40) [k=2 directed], edge_attr (40,3) displacements.
- Read-back: white-box via `model._graph` (disclosed — the checkable claim is value identity,
  not accessor purity) + public `num_nodes`.
- Asserts (else BLOCKED-UP + named blocker): nodes == 20 exactly ("node-drop");
  edges == 40 exactly ("edge-mismatch"); distinct values across feature arrays >= 6 ("degenerate")
  [filed count on source matrix+pose = 66+40 distinct -> floor max(1,10%) = 6].

## M3 DOWN object (Monty graph -> our-side query vector)
- qvec (10,) float64 = concat[column means of graph.x (8), num_nodes (1), num_edges (1)].
- Fixed length 10, distinct values >= 2 (else BLOCKED-DOWN "degenerate-vector").
- Our-side consumer stub (in-kernel, format-test harness, stated): checks shape (10,) +
  dtype float64, echoes bytes; identity = echo == source bytes (T19c payload seq=2).

## Handshake (answers silent-drop)
- Payload tags verified pre-hash: seq increments (1 UP, 2 DOWN), dir byte matches phase.
- Mismatch -> HALT "handshake" (not a verdict — environment/rerun issue, filed as such).

## Outcomes
- MESH-OPEN: UP exact + DOWN exact. BLOCKED-UP / BLOCKED-DOWN + named blocker otherwise.
- Scope openly = transport (pipe-proof); knowledge-crossing = v1.3 question.
