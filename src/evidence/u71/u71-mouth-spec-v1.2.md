# U71-MOUTH M1 mouth spec v1.2 (canon gloss on v1.1, no bar moves)

Status: frozen spec for countersigned v1.1 execution. Code may not predate this file.

## UP object (mouth -> Monty graph)
- Mouth: vocab(8) ["cube","cylinder","sphere","wedge","torus","flat","curved","pose"] x query-dim 12 (10 MESH-DOWN qvec + smokeCtx + smokeProbe). W[8x12] mulberry32 seed 90000 in [-1,1), b[8]=0. Filed: src/evidence/u71/u71-mouth-weights-v1.1.json
- Elevator: E[12x19] mulberry32 seed 91000 in [-0.5,0.5), e[12]=0. Graph qvec 19 = means(17) + nodes + edges. Query = E dot qvec19 + e (12-dim). Smoke lifter query: [MESH DOWN qvec10 filed mesh-result-v2 values, stated reuse) + smokeCtx 0.85 + smokeProbe 0.70]. Filed: src/evidence/u71/u71-mouth-elevator-v1.1.json
- Graph: GraphObjectModel(object_id='mouth') at repo SHA a82d8a08, locs [[s,0,0] s in 0..7] float64, feats {w0..w11: W columns (len 8), bias: b, pose_vectors: [cos,sin,0] 8 rows}, k_n=2. Repo rule get_correct_k_n(2,8): k+1=3, 8>3 so k=3, 3x8=24 directed edges exactly. Assert: nodes==8, edges==24, x_equal (mapping-order assembly), pos_equal. Canonical form like MESH spec v1.3: float32 / C-order / payload tags (UP tag 0x55 struct <Q 1, DOWN tag 0x44 struct <Q 2). ALL value comparisons (x_equal, live_equal, row-sum, manual-logit) are exact equality AFTER float32 canon of both sides — the graph store is float32, so float64-original-vs-graph exact compare is a check bug, not a mechanism finding.
- DOWN object: qvec19 = [means(x cols=17), nodes(8.0), edges(24.0)], echo exact (tag 0x44, struct <Q 2). Logits = W dot query + b (8-dim), float64.

## SELF five checks (T20c, all must print SELF-CHECK lines)
1. ledger-hidden: query phase opens no weights/elevator JSON (runtime open-counter + grep).
2. perturbation-dynamic: g.x[a,col]+0.5 post-build -> graph-walk returns mutated value AND logits shift by exactly 0.5*query[col].
3. live-weight: logits computed FROM graph-extracted W (g.x columns), not the embedded array.
4. edge-following + row-sum: retrieve W[a,b] via neighbor path (node0 -> edge -> node a) + row-sum of node a via feature walk == direct row sum.
5. manual-logit match: hand recompute logits from retrieved W/b == elevator logits exactly.

## Gates
T20a SHA==a82d8a08; T20b this spec predates kernel (filed first); T20c exact identity no tolerance; T20d CPU-only (no Habitat/MuJoCo/LLM-API import; mouth forward single linear map).
Verdicts: MOUTH-OPEN (UP+DOWN+SELF all byte-identical) / BLOCKED-{UP,DOWN,SELF} with named blocker. No language claims; vocab is labels only.
