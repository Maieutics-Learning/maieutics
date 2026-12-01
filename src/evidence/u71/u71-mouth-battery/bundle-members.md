# Archival bundle: src/evidence/u71/u71-mouth-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-umouth.md bytes=714 sha1=1be8722a50dc69f7980b647a8dd252a182b4b1e9
# - dc2-umouth.md bytes=409 sha1=cee9e0f5b0fc20eaa25aa9bf3bc409e6e042aa83
# - dr1-umouth.md bytes=899 sha1=33506bbe00be5f8394b980a6dab5f925d09365a7
# - dr2-umouth.md bytes=962 sha1=c662c28602f8b6cf15adbab5fa9e69abba374ed4
# - dr3-umouth.md bytes=969 sha1=312bb29c56dbf7c26683ea376bec885c0ab50b40
# - dr4-umouth.md bytes=937 sha1=eebe368b397245deee9d0fb88930aadf7bead029
# - r1-umouth.md bytes=901 sha1=d9638e1ab4db9b4d3095b3c13965abc29061ee81
# - r10-umouth.md bytes=887 sha1=aa0125c8431cbebdf4a0d5737437f34d04cce968
# - r2-umouth.md bytes=913 sha1=d03ed71d2d8fd24fe18b7ecccdc2ed72ef7dbb55
# - r3-umouth.md bytes=883 sha1=a3de800ace0255ccc9c505912a5c93c3f3344bed
# - r4-umouth.md bytes=803 sha1=9a854aee2b31313c3bf430a8aaf3692bf3208169
# - r5-umouth.md bytes=883 sha1=794e38ba7e0ff6630da38aba30b23451691b52c3
# - r6-umouth.md bytes=865 sha1=9b48cc11d74b4b2fd00563c886f404a080612eb9
# - r7-umouth.md bytes=910 sha1=50b3557b3c7afc9ff218a403e53fd4bdb945f458
# - r8-umouth.md bytes=943 sha1=8fc933cf255f276986903e71531d457e1a0d3243
# - r9-umouth.md bytes=855 sha1=5138d417fc7ef19a25b44eafd7874690ffcef06c
# - re1-umouth.md bytes=952 sha1=5ca426487fb508b00c6926d496d772cc429c7cdb
# - re2-umouth.md bytes=964 sha1=429a1fc17a1bd91fe420fd98dddf995af13e835e
# - re3-umouth.md bytes=979 sha1=679cef0e29f17b0b5328f27be843bdce3f25a3e9
# - re4-umouth.md bytes=965 sha1=0a2f6d2e822a5dd819b91974b8eaef292d1970f2
# - t1-umoutht.md bytes=735 sha1=7ebffffb41a0c0695cb8db8879b79dd0b52507bf
# - t10-umoutht.md bytes=1179 sha1=cafe1c746fa3604dcf3af61b7562e8d9b7af9460
# - t2-umoutht.md bytes=1093 sha1=7fb51029e7d777053c364adfb9d219c12427b549
# - t3-umoutht.md bytes=1023 sha1=c27863ab942a443e1e34f6afa5c23f0710343041
# - t4-umoutht.md bytes=748 sha1=810c0b96e8c98d713bc3bcd0d6497ef9c176c52e
# - t5-umoutht.md bytes=1030 sha1=d0e486578f47033d74022421f496fcdc476481df
# - t6-umoutht.md bytes=701 sha1=dabe64efb67a6e108f665e1afb9749ebeef3bc92
# - t7-umoutht.md bytes=1046 sha1=2d253a1744db97d23400626a9b46d24b83863b4f
# - t8-umoutht.md bytes=1094 sha1=a8f2ea51d816d4c13e1577ac7912090be1fdde6b
# - t9-umoutht.md bytes=1000 sha1=d065912e57e57c1edf9022e3d306dfcf592962c8
# - tc1-umoutht.md bytes=514 sha1=d805873a4e122ac42cc1ffa4aa35858b3fbce745
# - tc2-umoutht.md bytes=339 sha1=1b4af722b34fc56353caf2b02fad0dc512c46de9
# - td1-umoutht.md bytes=943 sha1=55d6d0e95a7812f5c1ebceeb395e4404275ce5ac
# - td2-umoutht.md bytes=1055 sha1=ebdac385c8a52ce3d6d136f7898d0e8fa936acee
# - td3-umoutht.md bytes=993 sha1=86cccea99079fdda272a79d36b6ad0920dd7bad1
# - td4-umoutht.md bytes=1017 sha1=d7a5dd9afe8b539ca9efdc2e40d40fe6d1f07c41
# - tr1-umoutht.md bytes=999 sha1=ede0d1419a3c49f9293ea9a3ad023bdfba77b23d
# - tr2-umoutht.md bytes=921 sha1=2b3f5a4e0a6b6ee6776efea40e26a95f615e9663
# - tr3-umoutht.md bytes=888 sha1=0fb90598d18e66f5635c18a7f394f3326aa2e62b
# - tr4-umoutht.md bytes=973 sha1=88d0acb1d96f94343b0856d3be86711e3e04f255
# Count: 40

@@@BEGIN FILE dc1-umouth.md bytes=714 sha1=1be8722a50dc69f7980b647a8dd252a182b4b1e9 @@@
Confirm 1 (fresh, MOUTH v1.2 confirm, 2026-11-28):

CONSISTENT.

1. v1.2 is a canon gloss (float32/C-order) to resolve the precision mismatch; no architectural or training changes introduced.
2. BLOCKED-DOWN (diffs ~1e-7) is the classic signature of float32/float64 casting errors during comparison; UP perfect (8/24) confirms the transport layer is intact, isolating the failure to the comparison logic.

Verdict: STANDS.

Hardest Falsifier: **The Perturbation-Dynamic Check (M4-ii).** If Monty retrieves the "correct" weight after a mutation without a fresh graph-walk, it is accessing a cached ledger/file, not "seeing" its own mouth. Without this, MOUTH-OPEN is just a byte-stream mirror, not self-perception.
@@@END FILE dc1-umouth.md @@@

@@@BEGIN FILE dc2-umouth.md bytes=409 sha1=cee9e0f5b0fc20eaa25aa9bf3bc409e6e042aa83 @@@
Confirm 2 (fresh, MOUTH v1.2 confirm, 2026-11-28):

CONSISTENT.

1. v1.2 is a formalization of the float32 canon to resolve the float64 precision mismatch encountered in v1.1; no architectural or training changes.
2. BLOCKED-DOWN (1e-7 diffs) vs. UP perfect (byte-exact) confirms the transport layer (plank) is functional, but the receiving side encountered a type-casting mismatch during the identity check.
@@@END FILE dc2-umouth.md @@@

@@@BEGIN FILE dr1-umouth.md bytes=899 sha1=33506bbe00be5f8394b980a6dab5f925d09365a7 @@@
Delta 1 (fresh, contextless, MOUTH v1.1->v1.2 canon gloss, 2026-11-28):

1. **Verdict: STANDS.** The v1.2 canon gloss correctly addresses the float32/float64 precision mismatch observed in Kernel v1 by enforcing a pre-comparison cast to float32/C-order, aligning with MESH v1.3 precedent without moving goalposts.

2. **Hardest Falsifier:** The "Self-seeing" loop (M4) is vulnerable to **pointer-aliasing or cached-view fallacy**. If Monty retrieves the weight $W_{ij}$ via the graph-walk API, but the system returns a cached copy of the filed JSON rather than the live memory address used by the elevator, the "perturbation" check (ii) and "live-weight" check (iii) are bypassed. To be uninterpretable, the system must prove that the graph-walk is the *exclusive* path to the value; if a hidden ledger-read exists in the query path, Monty is not "seeing" its mouth, but merely querying a database.
@@@END FILE dr1-umouth.md @@@

@@@BEGIN FILE dr2-umouth.md bytes=962 sha1=c662c28602f8b6cf15adbab5fa9e69abba374ed4 @@@
Delta 2 (fresh, contextless, MOUTH v1.1->v1.2 canon gloss, 2026-11-28):

1. **Verdict: STANDS.** The v1.2 canon gloss correctly addresses the float32/float64 precision mismatch identified in Kernel v1 by enforcing a C-order float32 cast prior to comparison, aligning with MESH spec v1.3 precedent without introducing new hyperparameters or "tuning" in the ML sense.

2. **Hardest Falsifier:** **The "Shadow Ledger" Attack.** If the graph-walk API in M4 (SELF) utilizes any cached metadata or a mirrored version of the JSON ledger—even indirectly—the "self-seeing" claim collapses. To be uninterpretable, the system must prove the weights were retrieved via *traversal of the graph structure itself* (edge-following) and not via a hidden pointer to the source file. If the retrieved $W_{ij}$ is simply a lookup of the filed JSON value rather than a traversal of the instantiated graph nodes, the "mouth" is not a graph Monty can walk, but a file it can read.
@@@END FILE dr2-umouth.md @@@

@@@BEGIN FILE dr3-umouth.md bytes=969 sha1=312bb29c56dbf7c26683ea376bec885c0ab50b40 @@@
Delta 3 (fresh, contextless, MOUTH v1.1->v1.2 canon gloss, 2026-11-28):

1. **Verdict: STANDS.** 
The v1.2 canon gloss correctly rectifies the float32/float64 precision mismatch identified in Kernel v1 by enforcing the MESH v1.3 casting precedent. The protocol remains a strict feasibility check (identity/transport) without leaking into performance or truth claims.

2. **Hardest Falsifier:**
The **M4 (SELF) smoke** is the critical failure point. To prevent a "bytes-only" victory, the perturbation test must be blind: if Monty retrieves a weight $W_{ij}$ after a runtime mutation, but the retrieval logic relies on a cached copy or a static JSON lookup rather than a live graph traversal of the mutated memory address, the "self-seeing" claim is falsified. If the system cannot distinguish between a live-memory mutation and a static file-read during the $W_{ij} \to \text{logit}$ round-trip, the "mouth" is merely a mirrored file, not a transparent internal graph.
@@@END FILE dr3-umouth.md @@@

@@@BEGIN FILE dr4-umouth.md bytes=937 sha1=eebe368b397245deee9d0fb88930aadf7bead029 @@@
Delta 4 (fresh, contextless, MOUTH v1.1->v1.2 canon gloss, 2026-11-28):

1. **Verdict: STANDS.** The transition from v1.0 to v1.2 is a technical correction of a precision mismatch (float32 vs float64) aligning with established MESH v1.3 precedent. The "canon gloss" does not introduce new hyperparameters, training loops, or architectural changes.

2. **Hardest Falsifier:** **Pointer-Identity Leak.** If the `SELF` smoke's "live-weight" check (iv) is satisfied by Monty accessing the weights via a memory address offset derived from the JSON ledger's load-position—rather than traversing the graph nodes via the `CMP` API—the verdict is an artifact of memory mapping, not "self-seeing." To be uninterpretable, the graph-walk must be logically decoupled from the physical layout of the weight matrix in RAM. If `node_id` maps directly to `row_index` via simple arithmetic, Monty isn't "walking a graph"; it's just indexing an array.
@@@END FILE dr4-umouth.md @@@

@@@BEGIN FILE r1-umouth.md bytes=901 sha1=d9638e1ab4db9b4d3095b3c13965abc29061ee81 @@@
Reviewer 1 (fresh, contextless, MOUTH v1.0 barrage, 2026-11-28):

1. **Verdict: STANDS.** The proposal is technically sound as a feasibility study. By restricting v1.0 to a single linear map with random initialization and CPU-only graph traversal, you eliminate "magic" and focus strictly on data-path integrity (byte-identity) rather than linguistic performance.

2. **Hardest Falsifier:** The **M4 SELF smoke**. To prevent a "bytes-only" victory, the test must prove Monty is not merely echoing a hardcoded string or a mirrored buffer, but is actively traversing the graph nodes to retrieve the weight values. If Monty cannot identify a specific weight change in the mouth matrix via a graph query—without that change being passed as a direct input to the query—the `MOUTH-OPEN` verdict is uninterpretable. It would prove Monty is reading a ledger, not "seeing" its own functional architecture.
@@@END FILE r1-umouth.md @@@

@@@BEGIN FILE r10-umouth.md bytes=887 sha1=aa0125c8431cbebdf4a0d5737437f34d04cce968 @@@
Reviewer 10 (fresh, contextless, MOUTH v1.0 barrage, 2026-11-28):

1. **Verdict: STANDS.** The proposal is a rigorous, low-entropy feasibility test. By stripping language quality and training from the scope, it reduces the problem to a verifiable data-transport and graph-query exercise. The gating (T20a-d) is sufficiently restrictive to prevent "magic" or hidden compute.

2. **Hardest Falsifier:** The **M4 SELF smoke**. To prevent a "byte-mirroring" illusion, the graph query must not be a direct read of the weight file, but a traversal of the Monty-ingested graph nodes. If Monty can retrieve a specific weight $W_{ij}$ by walking the graph edges without access to the raw JSON ledger during the query phase, the "self-seeing" claim is validated. If the system requires a ledger-lookup to resolve a node, Monty is merely reading a file, not "seeing" its own architectural weights.
@@@END FILE r10-umouth.md @@@

@@@BEGIN FILE r2-umouth.md bytes=913 sha1=d03ed71d2d8fd24fe18b7ecccdc2ed72ef7dbb55 @@@
Reviewer 2 (fresh, contextless, MOUTH v1.0 barrage, 2026-11-28):

1. **Verdict: STANDS.** The proposal is technically sound for a feasibility study. By stripping training, language quality claims, and GPU dependencies, it reduces the problem to a verifiable data-transport and graph-querying exercise. The constraints (CPU-only, fixed SHA, JSON weight ledger) prevent "black-box" success.

2. **Hardest Falsifier:** The **Symmetry/Reflection Test**. To prove Monty "sees" its mouth rather than just echoing a buffer, you must perturb a single weight in the JSON ledger and verify that Monty’s graph-query reflects that specific change in the resulting logit shift. If Monty reports the weight value correctly but the downstream "mouth" output does not mathematically align with that specific weight change (via the linear map), the system is merely reading a file, not "seeing" the mechanism of its own speech.
@@@END FILE r2-umouth.md @@@

@@@BEGIN FILE r3-umouth.md bytes=883 sha1=a3de800ace0255ccc9c505912a5c93c3f3344bed @@@
Reviewer 3 (fresh, contextless, MOUTH v1.0 barrage, 2026-11-28):

1. **Verdict: STANDS.** The proposal is a strictly bounded interface feasibility test. By stripping training, language quality claims, and GPU dependencies, it reduces the "mouth" to a verifiable data transport problem. The use of a random matrix and identity gates (T20) prevents "magic" or over-claiming.

2. **Hardest Falsifier:** **The Graph-to-Value Pointer Test.** To prove Monty "sees" its mouth and not just a byte-stream, the system must perform a non-linear query: retrieve a specific weight $W_{i,j}$ via a graph-node lookup, then use that value to manually compute a logit, and finally verify that the result matches the elevator's output. If Monty can only echo the matrix as a blob, it is reading bytes; if it can navigate the weights as a graph to predict its own output, it is "seeing" the mechanism.
@@@END FILE r3-umouth.md @@@

@@@BEGIN FILE r4-umouth.md bytes=803 sha1=9a854aee2b31313c3bf430a8aaf3692bf3208169 @@@
Reviewer 4 (fresh, contextless, MOUTH v1.0 barrage, 2026-11-28):

1. **Verdict: STANDS.** The proposal is technically sound as a feasibility study. It correctly decouples transport (MESH) from semantic utility, avoiding the "intelligence" trap by using random initialization and identity-only verification.

2. **Hardest Falsifier:** The **Self-Read Round-Trip (M4)**. To prevent the verdict from collapsing into simple byte-transfer (i.e., Monty just echoing a buffer), the graph query must be executed via Monty’s *internal* object-retrieval logic, not a direct memory dump. If Monty cannot treat the mouth weights as "objects" with attributes (nodes/edges) and reconstruct the matrix through its own graph-walking API, the `MOUTH-OPEN` verdict is uninterpretable; it proves I/O, not "self-seeing."
@@@END FILE r4-umouth.md @@@

@@@BEGIN FILE r5-umouth.md bytes=883 sha1=794e38ba7e0ff6630da38aba30b23451691b52c3 @@@
Reviewer 5 (fresh, contextless, MOUTH v1.0 barrage, 2026-11-28):

1. **Verdict: STANDS.** The proposal is technically sound for a feasibility study. It correctly isolates transport (MESH) from representation (Graph) and avoids premature claims of "intelligence" by using random initialization and a restricted vocab (≤32). The gating logic (T20a-d) is sufficiently rigid to prevent leakage or "magic" hidden layers.

2. **Hardest Falsifier:** The **M4 SELF-smoke**. To prove Monty "sees" its mouth rather than just echoing a buffer, the graph query must be performed via a non-trivial path (e.g., querying the weight of edge $E_{i,j}$ through a proxy node) rather than a direct memory dump. If Monty merely returns the JSON blob it was fed, the verdict is "bytes transferred," not "mouth seen." Identity must be verified via the graph-walk mechanism, not a file-system comparison.
@@@END FILE r5-umouth.md @@@

@@@BEGIN FILE r6-umouth.md bytes=865 sha1=9b48cc11d74b4b2fd00563c886f404a080612eb9 @@@
Reviewer 6 (fresh, contextless, MOUTH v1.0 barrage, 2026-11-28):

1. **Verdict: STANDS.** The proposal is a rigorous, low-level feasibility check. By stripping training, language quality, and GPU dependencies, it isolates the technical requirement: can the system treat its own weights as a queryable graph?

2. **Hardest Falsifier:** **Cross-node Pointer Integrity.** To prove Monty "sees" its mouth rather than just echoing a byte-stream, the `SELF` smoke must require Monty to perform a non-linear traversal of the weight matrix (e.g., "Find the weight of node $X$ by following edge $Y$ from node $Z$"). If Monty can only retrieve weights via a linear index (row $i$, col $j$), it is merely reading a file, not walking a graph. A `MOUTH-OPEN` verdict is uninterpretable unless the graph query mechanism is decoupled from the storage layout of the weight matrix.
@@@END FILE r6-umouth.md @@@

@@@BEGIN FILE r7-umouth.md bytes=910 sha1=50b3557b3c7afc9ff218a403e53fd4bdb945f458 @@@
Reviewer 7 (fresh, contextless, MOUTH v1.0 barrage, 2026-11-28):

1. **Verdict: STANDS.** The proposal is technically sound, restricted to interface feasibility, and avoids the common pitfall of claiming emergent linguistic capability from a random linear map. The constraints on CPU-only execution and SHA-locked repos prevent scope creep.

2. **Hardest Falsifier:** The "Self-Seeing" round-trip (M4). To prevent a verdict of "Monty saw its mouth" from being a mere byte-echo of a hardcoded string, the query must be **dynamic**. 

**The Test:** Perturb a single weight in the filed JSON matrix *after* the graph is constructed but *before* the query. If Monty returns the original filed value instead of the perturbed runtime value, it is reading a static ledger (bytes), not its own active operational state (the mouth). If it cannot detect a runtime mutation in its own weights, MOUTH-OPEN is an illusion.
@@@END FILE r7-umouth.md @@@

@@@BEGIN FILE r8-umouth.md bytes=943 sha1=8fc933cf255f276986903e71531d457e1a0d3243 @@@
Reviewer 8 (fresh, contextless, MOUTH v1.0 barrage, 2026-11-28):

1. **Verdict: STANDS.** The proposal is a rigorous feasibility test. It correctly decouples transport (MESH) from representation (MOUTH) and avoids "magic" by using random initialization and CPU-only graph walks. The constraints on SHA identity and the prohibition of hidden layers ensure the "transparency" is structural, not just anecdotal.

2. **Hardest Falsifier:** The **SELF smoke** (M4). To prevent a "just bytes" verdict, the system must demonstrate that the graph nodes Monty retrieves are the *exact same* memory addresses/values used by the elevator to compute logits. If Monty retrieves weight $W_{ij}$ via graph query, that specific value must be the same $W_{ij}$ used in the linear map $\text{logits} = W \cdot \text{vector} + b$. If the graph query returns a mirrored or cached copy rather than the live operational weight, the "self-seeing" claim is a facade.
@@@END FILE r8-umouth.md @@@

@@@BEGIN FILE r9-umouth.md bytes=855 sha1=5138d417fc7ef19a25b44eafd7874690ffcef06c @@@
Reviewer 9 (fresh, contextless, MOUTH v1.0 barrage, 2026-11-28):

1. **Verdict: STANDS.** The proposal is a strict feasibility test of data transport and graph-addressability. By stripping training, language quality, and GPU dependencies, it reduces the problem to a verifiable byte-identity check. The firewall between "transport" and "truth" is technically sound for v1.0.

2. **Hardest Falsifier:** The **M4 SELF smoke**. To prevent a "just bytes" verdict, the system must prove that the value retrieved via a graph query is used as a *pointer* to the weight matrix, not just a mirrored copy of the JSON ledger. If Monty cannot perform a transformation (e.g., summing a specific row of its own mouth weights via graph traversal) and output the result, the "self-seeing" claim is an illusion of simple memory retrieval rather than structural awareness.
@@@END FILE r9-umouth.md @@@

@@@BEGIN FILE re1-umouth.md bytes=952 sha1=5ca426487fb508b00c6926d496d772cc429c7cdb @@@
Re-close 1 (fresh, contextless, MOUTH v1.1 re-close, 2026-11-28):

1. **Verdict: STANDS.** The transition from v1.0 to v1.1 effectively closes the "byte-echo" loophole by requiring identity across three distinct vectors: transport (UP), execution (DOWN), and introspection (SELF). By forcing the mouth to be a graph Monty can traverse, you move from simple I/O verification to structural verification.

2. **Hardest Falsifier:** The "Graph-to-Logit Gap." If Monty retrieves the weight matrix as a graph (SELF) and confirms the values, but the actual forward pass (DOWN) uses a different, hidden, or cached set of weights (e.g., via a driver-level override or memory mapping trick), the SELF-read is a lie. To prove MOUTH-OPEN, you must demonstrate that a perturbation in the graph-node value *immediately* and *identically* alters the resulting logit output. Without this causal link, Monty isn't "seeing" its mouth; it's just reading a static ledger.
@@@END FILE re1-umouth.md @@@

@@@BEGIN FILE re2-umouth.md bytes=964 sha1=429a1fc17a1bd91fe420fd98dddf995af13e835e @@@
Re-close 2 (fresh, contextless, MOUTH v1.1 re-close, 2026-11-28):

1. **Verdict: STANDS.**
The proposal shifts from a "black box" output to a structural identity check. By treating the weight matrix as a graph that Monty must traverse to recover the same bytes used for the forward pass, it closes the "byte-echo" loophole. If Monty can retrieve the specific weight of the $i$-th connection via graph-query and that value matches the linear map's operation, the "mouth" is transparent.

2. **Hardest Falsifier:**
**The "Lookup Table" Attack.**
If Monty is not walking the graph but is instead querying a pre-computed index of the weights (a metadata layer), the `SELF` smoke is a tautology. To be interpretable, the `SELF` verdict must require Monty to perform a computation (e.g., a row-sum or checksum) *derived* from the graph edges that matches a value produced by the mouth's forward pass. Without a computational link, it's just byte-matching, not "seeing."
@@@END FILE re2-umouth.md @@@

@@@BEGIN FILE re3-umouth.md bytes=979 sha1=679cef0e29f17b0b5328f27be843bdce3f25a3e9 @@@
Re-close 3 (fresh, contextless, MOUTH v1.1 re-close, 2026-11-28):

1. **Verdict: STANDS.**
The proposal successfully pivots from a "black-box" inference claim to a structural feasibility test. By restricting v1.0 to a single linear map with filed weights and prohibiting training/tuning, you eliminate the risk of "overfitting to the prompt" or claiming emergent language capabilities. The transition from byte-echo to graph-walking (SELF smoke) creates a verifiable circuit: $\text{Weights} \to \text{Graph} \to \text{Query} \to \text{Weights}$.

2. **Hardest Falsifier:** 
**The Pointer Loophole.** If Monty retrieves the weights not by walking the graph as a data structure, but by accessing a cached "answer key" (the JSON ledger) via the elevator, the SELF smoke is a tautology, not a capability. To validate MOUTH-OPEN, you must prove Monty is traversing the edges of the graph to reconstruct the weight value, rather than simply echoing a stored string from the metadata.
@@@END FILE re3-umouth.md @@@

@@@BEGIN FILE re4-umouth.md bytes=965 sha1=0a2f6d2e822a5dd819b91974b8eaef292d1970f2 @@@
Re-close 4 (fresh, contextless, MOUTH v1.1 re-close, 2026-11-28):

1. **Verdict: STANDS.** 
The proposal shifts from "black-box" inference to structural identity. By treating the weight matrix as a graph (nodes/edges) and requiring byte-exact retrieval (M2, M4), you eliminate the "stochastic parrot" loophole. The removal of training/tuning and the use of random-init (v1.0) isolates the interface feasibility from language performance, preventing "bar-moving" via hyperparameter tuning.

2. **Hardest Falsifier:** 
**Pointer-Aliasing / Index-Mapping.** 
If Monty "sees" its mouth not by walking the weight-graph, but by accessing a mirrored memory address or a pre-computed index map of the weights, the `BLOCKED-SELF` check is bypassed by a lookup table rather than actual graph traversal. To invalidate a `MOUTH-OPEN` verdict, one must prove Monty cannot resolve a weight value if the graph topology (edges) is perturbed while the flat binary remains constant.
@@@END FILE re4-umouth.md @@@

@@@BEGIN FILE t1-umoutht.md bytes=735 sha1=7ebffffb41a0c0695cb8db8879b79dd0b52507bf @@@
Reviewer 1 (fresh, contextless, MOUTH-T v1.0 barrage, 2026-11-28):

1. **Verdict:** STANDS.

2. **Falsifier:** **Prototype Collision / Overfitting.** Because the "truth weights" are derived from the mean of the same fixture graphs used in the truth trial (nearest-mean classifier on a small, filed set), the "Truth Accuracy" metric is a tautology of the prototype rule, not an emergent property. The only meaningful result is the **CATCH** mechanism: if Monty localizes the flipped weight via hash-mismatch without access to the truth ledger, it proves structural integrity. If the "catch" is merely a result of the labels changing (behavioral shift) rather than weight-ledger verification, the MOUTH-TRUTH verdict is uninterpretable.
@@@END FILE t1-umoutht.md @@@

@@@BEGIN FILE t10-umoutht.md bytes=1179 sha1=cafe1c746fa3604dcf3af61b7562e8d9b7af9460 @@@
Reviewer 10 (fresh, contextless, MOUTH-T v1.0 barrage, 2026-11-28):

1. **Verdict:** NEEDS-PATCH.

2. **Technical Critique:** The proposal conflates *verification* (detecting a bit-flip via hashing) with *semantic truth*. Using a nearest-mean classifier (prototypes) creates a deterministic mapping, but the "self-correction" mechanism described is merely a checksum failure leading to a ledger-lookup. This is not "catching a lie" in a cognitive or ML sense; it is a parity check on a weight matrix. The "Truth" claim is trivialized because the weights are hard-coded prototypes, not learned representations.

3. **Hardest Falsifier:** **Prototype Overlap / Collision.** 
If the prototype rule $W[c] = \text{mean}(\text{query}_c)$ results in prototype vectors that are not linearly separable or are closer to each other than to the test fixtures, "Truth" is an artifact of the specific fixture set chosen, not a property of the model. To validate, you must prove that the "truth" accuracy isn't just a result of **lucky prototypes** (memorizing the mean of a small, non-representative sample) but holds across a statistically significant, non-overlapping set of fixture graphs.
@@@END FILE t10-umoutht.md @@@

@@@BEGIN FILE t2-umoutht.md bytes=1093 sha1=7fb51029e7d777053c364adfb9d219c12427b549 @@@
Reviewer 2 (fresh, contextless, MOUTH-T v1.0 barrage, 2026-11-28):

1. **Verdict**: NEEDS-PATCH.

2. **Technical Critique**: The proposal conflates "truth" with "prototype matching." Since $W[c]$ is defined as the mean of fixture graphs, "Truth" is merely a nearest-centroid classifier. The "Catch" mechanism is not a cognitive or ML discovery, but a simple checksum/hash comparison against a known-good ledger. You aren't testing if Monty "knows" the truth, but if a hashing algorithm can detect a bit-flip. 

3. **Hardest Falsifier**: **Hash-Collision vs. Semantic Correction.** If the "Lie" (weight flip) is crafted such that the resulting prototype $W[c]_{lie}$ remains the nearest neighbor to the fixture graph (due to high cluster variance), the "Catch" will signal a hash mismatch (ledger check) while the "Truth" label remains correct. If Monty reverts a weight that didn't actually change the classification outcome, the "correction" is computationally trivial and semantically void. This renders the MOUTH-TRUTH verdict uninterpretable: did it catch a lie, or just a checksum error?
@@@END FILE t2-umoutht.md @@@

@@@BEGIN FILE t3-umoutht.md bytes=1023 sha1=c27863ab942a443e1e34f6afa5c23f0710343041 @@@
Reviewer 3 (fresh, contextless, MOUTH-T v1.0 barrage, 2026-11-28):

1. **Verdict**: NEEDS-PATCH.

2. **Critique**: The proposal conflates "truth" with "prototype matching." Since $W[c]$ is simply the mean of fixture graphs, the "truth trial" is a trivial nearest-neighbor check, not a measure of semantic truthfulness. More critically, the "Catch" mechanism is a trivial hash-mismatch detection of a known ledger. Localizing a single-weight flip via a hash mismatch and a ledger is basic checksumming, not an emergent "self-correction" capability of the agent.

3. **Hardest Falsifier**: **The Ledger-Blindness Test.** To prevent a "mouth-truth" verdict from being a trivial check of the ledger, the agent must localize the flipped weight *without* access to the original truth-ledger's index/value during the "Catch" phase. If Monty requires the ledger to identify the lie, he hasn't "caught" a lie; he has simply performed a `diff` between two files. If he can't do it without the ledger, the verdict is uninterpretable.
@@@END FILE t3-umoutht.md @@@

@@@BEGIN FILE t4-umoutht.md bytes=748 sha1=810c0b96e8c98d713bc3bcd0d6497ef9c176c52e @@@
Reviewer 4 (fresh, contextless, MOUTH-T v1.0 barrage, 2026-11-28):

1. **Verdict**: NEEDS-PATCH.

2. **Hardest Falsifier**: **Prototype Overlap vs. Decision Boundary.** Since you are using a nearest-mean classifier on small fixture sets (4-8 objects), the "Truth" verdict is uninterpretable without a formal proof of class separability in the 12-dim projection. If prototypes are not linearly separable or if the "lie" (single-weight flip) does not actually shift the sample across the decision boundary, the "catch" is a trivial identity check of the weight matrix, not a functional correction of a labeling error. You must prove the weight-flip *caused* the mislabeling; otherwise, you are just hashing a file, not testing a "mouth" that speaks.
@@@END FILE t4-umoutht.md @@@

@@@BEGIN FILE t5-umoutht.md bytes=1030 sha1=d0e486578f47033d74022421f496fcdc476481df @@@
Reviewer 5 (fresh, contextless, MOUTH-T v1.0 barrage, 2026-11-28):

1. **Verdict**: NEEDS-PATCH.

2. **Reasoning**: The "Truth" claim is mathematically trivial. Using a nearest-mean classifier on fixed prototype weights (W[c]) without gradient descent is not "learning" or "truthfulness"—it is a hard-coded lookup table. The proposal conflates *data retrieval* (reading weights) with *semantic truth*. Since the "truth" is manually filed as a prototype rule, the trial merely proves the code can execute a distance metric.

3. **Hardest Falsifier**: **Prototype Collision.** If two fixture classes have overlapping mean-query vectors in the 12-dim space, the "Truth" trial fails regardless of the "Catch" mechanism. If the prototype weights are engineered to be orthogonal, the result is a "lucky prototype" (trivial separation) rather than a robust truth-finding mechanism. A MOUTH-TRUTH verdict is uninterpretable unless the prototype separation is proven independent of the specific fixture instances used in the held split.
@@@END FILE t5-umoutht.md @@@

@@@BEGIN FILE t6-umoutht.md bytes=701 sha1=dabe64efb67a6e108f665e1afb9749ebeef3bc92 @@@
Reviewer 6 (fresh, contextless, MOUTH-T v1.0 barrage, 2026-11-28):

1. **Verdict:** STANDS.

2. **Falsifier:** **Prototype Collisions.** If the prototype rule (nearest-mean) produces non-orthogonal vectors where class $c$ and class $c+1$ overlap in the 12-dim query space, a "correct" label in T2 could be a lucky prototype match rather than actual truth-mapping. To make the verdict interpretable, the proposal must include a **separation-of-means** check (e.g., $\min \| \mu_i - \mu_j \| > \epsilon$) filed in T21b. Without this, a "TRUTH" verdict cannot distinguish between a functioning classifier and a collapsed prototype space where most fixtures accidentally map to a single dominant cluster.
@@@END FILE t6-umoutht.md @@@

@@@BEGIN FILE t7-umoutht.md bytes=1046 sha1=2d253a1744db97d23400626a9b46d24b83863b4f @@@
Reviewer 7 (fresh, contextless, MOUTH-T v1.0 barrage, 2026-11-28):

1. Verdict: **NEEDS-PATCH**.

2. Technical Critique: The proposal conflates "truthfulness" with "prototype matching." Because you are using a nearest-mean classifier on fixed fixture graphs without training, "Truth" is merely a check of whether the prototype matrix was computed correctly. Furthermore, the "Catch" mechanism is trivial: it is a checksum/hash comparison between the live weights and a static ledger. This isn't a cognitive "correction" or an emergent property of the agent; it is a standard file-integrity check implemented as a loop.

3. Hardest Falsifier: **Symmetry of the Lie**. If the "catch" is actually a weight-level hash mismatch, it is agnostic to whether the weight was a "truth" weight or a "random" weight. To prove the "Truth" claim is not just a lucky hash-match, you must demonstrate that the correction restores the *specific* classification boundary required for the held-out fixtures, rather than just restoring a bit-string to a known state.
@@@END FILE t7-umoutht.md @@@

@@@BEGIN FILE t8-umoutht.md bytes=1094 sha1=a8f2ea51d816d4c13e1577ac7912090be1fdde6b @@@
Reviewer 8 (fresh, contextless, MOUTH-T v1.0 barrage, 2026-11-28):

1. **Verdict**: STANDS.

2. **Technical Critique**: The proposal is rigorously constrained. By replacing stochastic training with a deterministic prototype rule (nearest-mean), you eliminate gradient-based variance and "lucky" convergence. The reliance on a filed truth ledger for the SELF-walk ensures that the "catch" is a verifiable bit-level comparison rather than a semantic inference. The CPU-only constraint and SHA-identity lock prevent leakage or environment-dependent artifacts.

3. **Hardest Falsifier**: **Weight-Symmetry/Collision**. If the prototype weights $\text{W}[c]$ are not sufficiently separated in the 12-dim query space, a single-weight flip (the "lie") could potentially shift a sample from class $A$ to $B$ while remaining within the prototype radius of $A$ or falling into a dead-zone. If the "catch" is triggered by a label change rather than a ledger-hash mismatch, the verdict is uninterpretable (lucky prototype vs. actual detection). You must prove the hash mismatch *precedes* the label check.
@@@END FILE t8-umoutht.md @@@

@@@BEGIN FILE t9-umoutht.md bytes=1000 sha1=d065912e57e57c1edf9022e3d306dfcf592962c8 @@@
Reviewer 9 (fresh, contextless, MOUTH-T v1.0 barrage, 2026-11-28):

1. **Verdict**: NEEDS-PATCH.

2. **Reasoning**: The proposal lacks a rigorous definition of the "truth ledger" accessibility. If Monty has direct read access to the ledger during the `SELF-walk`, the "catch" is a trivial lookup rather than a weight-integrity check. To be a valid test of self-correction via weight-inspection, the ledger must be an external oracle used only for the final verdict, not an input to the recovery function.

3. **Hardest Falsifier**: **The "Oracle Leak" Check.** 
If the recovery mechanism relies on comparing the live mouth to a stored hash/value in a ledger accessible to the agent during the trial, the "Catch" is an interpretation of the ledger, not a detection of a weight-flip. The verdict is uninterpretable unless it is proven that Monty identifies the flip via **structural parity** (e.g., checksums of the weights themselves) without querying the ground-truth ledger for the "correct" value.
@@@END FILE t9-umoutht.md @@@

@@@BEGIN FILE tc1-umoutht.md bytes=514 sha1=d805873a4e122ac42cc1ffa4aa35858b3fbce745 @@@
Confirm 1 (fresh, MOUTH-T v1.1 confirm, 2026-11-28):

CONSISTENT.

**Verdict:** NEEDS-PATCH.
**Hardest Falsifier:** The "Catch" is currently a hash-comparison against a known-good ledger, not a semantic or structural discovery. If Monty identifies the flipped weight via hash-mismatch before checking the label, he hasn't "caught a lie"; he has simply detected a checksum error. To be interpretable, the system must prove the label flip *triggered* the audit, rather than the audit simply finding a corrupted bit.
@@@END FILE tc1-umoutht.md @@@

@@@BEGIN FILE tc2-umoutht.md bytes=339 sha1=1b4af722b34fc56353caf2b02fad0dc512c46de9 @@@
Confirm 2 (fresh, MOUTH-T v1.1 confirm, 2026-11-28):

CONSISTENT.

1. **Verdict:** STANDS.
2. **Falsifier:** A "catch" triggered by label mismatch rather than the prior hash-mismatch. If the system detects the lie via the output label before the weight-hash, it is a semantic guess, not a structural verification of the mouth's integrity.
@@@END FILE tc2-umoutht.md @@@

@@@BEGIN FILE td1-umoutht.md bytes=943 sha1=55d6d0e95a7812f5c1ebceeb395e4404275ce5ac @@@
Delta-Fixture 1 (fresh, MOUTH-T fixture amendment, 2026-11-28):

1. **Verdict: STANDS.**
2. **Technical Justification:** The amendment replaces an unavailable in-repo fixture set with a deterministic synthetic set (6 classes, fixed seeds, defined geometry). Since the original claim is scoped to "infrastructure" and "disclosed mapping" rather than "natural-object truth," the transition to synthetic patterns does not degrade the test's validity.
3. **Integrity Check:** The use of `GraphObjectModel.build_model` ensures the synthetic data passes through the same repo pipeline as MESH, maintaining structural consistency. 
4. **Constraint Validation:** CPU-only execution, zero-gradient requirement, and the oracle-only-at-revert mechanism remain intact. The $\epsilon_{floor}=1e-3$ and strict positive-margin requirements prevent prototype collapse, ensuring the "checkable truth-telling" claim remains verifiable. No loopholes introduced.
@@@END FILE td1-umoutht.md @@@

@@@BEGIN FILE td2-umoutht.md bytes=1055 sha1=ebdac385c8a52ce3d6d136f7898d0e8fa936acee @@@
Delta-Fixture 2 (fresh, MOUTH-T fixture amendment, 2026-11-28):

1. **Preservation of Claim**: The shift to synthetic patterns (6 classes) via `GraphObjectModel.build_model` maintains the infrastructure-only scope. Since "natural-object truth" was explicitly excluded from the approved claim, substituting repo-absent fixtures with deterministic synthetic patterns does not invalidate the checkable truth-telling property.

2. **Technical Rigor**: The pipeline remains CPU-only/no-gradient. The use of `eps_floor=1e-3` and strict positive margins on held labels prevents prototype collapse, ensuring the "truth" is mathematically grounded in the disclosed mapping.

3. **Loophole Analysis**: The "lie-admission" criteria (requiring $\ge 1$ held label shift) prevents trivial/null trials. The `oracle-only-at-revert` mechanism ensures the recovery image is not leaked during the trial, preserving the integrity of the self-correction test.

4. **Verdict**: **STANDS**. The amendment is technically sound and logically consistent with the v1.1 constraints.
@@@END FILE td2-umoutht.md @@@

@@@BEGIN FILE td3-umoutht.md bytes=993 sha1=86cccea99079fdda272a79d36b6ad0920dd7bad1 @@@
Delta-Fixture 3 (fresh, MOUTH-T fixture amendment, 2026-11-28):

1. **Preservation of Claim**: STANDS. The shift from "named repo fixtures" to "synthetic patterns via `GraphObjectModel`" preserves the infrastructure's checkability. Since the claim explicitly decoupled from natural-object truth, synthetic inputs are functionally equivalent for validating the truth-telling/self-correction logic.
2. **Technical Validity**: The use of `GraphObjectModel` (repo-native) for synthesis ensures the pipeline remains closed-loop. Seeds (1000+/2000+) and explicit gene mapping ($g_0..g_5$) prevent stochastic drift and ensure deterministic reproducibility.
3. **Constraint Audit**: No loopholes introduced. CPU-only, no-gradient, and hash-before-label constraints remain intact. The $\epsilon_{floor}=1e-3$ prevents prototype collapse without loosening the strict positive-margin requirement for held sets.
4. **Verdict**: STANDS. Amendment is technically sound and consistent with v1.1 constraints.
@@@END FILE td3-umoutht.md @@@

@@@BEGIN FILE td4-umoutht.md bytes=1017 sha1=d7a5dd9afe8b539ca9efdc2e40d40fe6d1f07c41 @@@
Delta-Fixture 4 (fresh, MOUTH-T fixture amendment, 2026-11-28):

1. **Verdict: STANDS.**
2. **Reasoning:** The claim is explicitly scoped to "truth-telling + self-correction infrastructure," not biological/natural-world accuracy. Replacing missing repo fixtures with synthetic patterns generated via the filed `GraphObjectModel.build_model` pipeline preserves the technical integrity of the test.
3. **Validation:** The shift to synthetic data does not loosen the bars; the "all-margins-positive" requirement and the strict `eps_floor=1e-3` maintain a high barrier against prototype collapse.
4. **Integrity:** The "lie-admission" logic (requiring $\ge 1$ held label flip) and the "oracle-only-at-revert" constraint prevent data leakage and ensure that the infrastructure's ability to detect and recover from perturbations is meaningfully tested.
5. **Conclusion:** No new loopholes introduced. The mapping is disclosed and the execution remains CPU-only/gradient-free. Amendment is technically consistent with v1.1.
@@@END FILE td4-umoutht.md @@@

@@@BEGIN FILE tr1-umoutht.md bytes=999 sha1=ede0d1419a3c49f9293ea9a3ad023bdfba77b23d @@@
Re-close 1 (fresh, contextless, MOUTH-T v1.1 reclose, 2026-11-28):

1. **Verdict: STANDS.**
The v1.1 patch successfully closes the "truth-triviality" loop by enforcing a strict Train/Held split and an explicit $\epsilon$-separation requirement for prototypes. The "ledger-leak" is mitigated by the mandatory sequence: Hash Mismatch $\rightarrow$ Localize $\rightarrow$ Oracle Revert. This transforms the "Catch" from a lucky guess to a verifiable secure-boot operation.

2. **Hardest Falsifier:** *The "Prototype-Symmetry" Failure.*
If the held fixture graphs are too similar to the train-mean prototypes, a "True" label may be a result of accidental prototype overlap rather than actual semantic truth. To avoid an uninterpretable verdict, the "Separation Check" ($\min \text{inter-prototype distance} > \epsilon$) must be calculated and filed *before* the held set is processed. If $\epsilon$ is negligible, any "Truth" verdict is a fluke of the fixture distribution, not a property of the mouth.
@@@END FILE tr1-umoutht.md @@@

@@@BEGIN FILE tr2-umoutht.md bytes=921 sha1=2b3f5a4e0a6b6ee6776efea40e26a95f615e9663 @@@
Re-close 2 (fresh, contextless, MOUTH-T v1.1 reclose, 2026-11-28):

1. **Verdict: STANDS.** 
The v1.1 patch effectively closes the "truth-triviality" hole via the enforced train/held split and the $\epsilon$ separation requirement. The "ledger-leak" is mitigated by the hash-first detection sequence; Monty must identify the bit-flip via hash mismatch *before* accessing the oracle ledger for reversion.

2. **Hardest Falsifier:** *The Oracle-Symmetry Trap.* 
If the "lie" (single-weight flip) is designed such that the resulting weight still falls within the prototype's $\epsilon$-margin for the correct class, the label remains correct despite the corruption. If Monty then "corrects" the weight to the ledger value but the label never changed, the "Catch" is computationally trivial and semantically void. To be interpretable, the lie must be proven to cause a label flip *before* the hash-check triggers the revert.
@@@END FILE tr2-umoutht.md @@@

@@@BEGIN FILE tr3-umoutht.md bytes=888 sha1=0fb90598d18e66f5635c18a7f394f3326aa2e62b @@@
Re-close 3 (fresh, contextless, MOUTH-T v1.1 reclose, 2026-11-28):

1. **Verdict: STANDS.** The transition from random weights to a fixed prototype rule (nearest-mean) removes the "truth-triviality" hole by forcing a committed mapping. The "secure-boot" sequence (hash $\rightarrow$ detect $\rightarrow$ localize $\rightarrow$ oracle revert) closes the ledger-leak by forbidding the oracle from being the primary detection mechanism.

2. **Hardest Falsifier:** **Prototype Overlap.** If the $\epsilon$ separation is not strictly enforced *across* the held set, a "Correct" label could be a result of prototype proximity rather than truthfulness. To prevent this, the verdict must require a filed margin report proving that the held sample's distance to its correct prototype is significantly smaller than to any rival prototype. Without this, "Truth" is just a lucky prototype centering.
@@@END FILE tr3-umoutht.md @@@

@@@BEGIN FILE tr4-umoutht.md bytes=973 sha1=88d0acb1d96f94343b0856d3be86711e3e04f255 @@@
Re-close 4 (fresh, contextless, MOUTH-T v1.1 reclose, 2026-11-28):

1. **Verdict: STANDS.** 
The transition from random weights (v1.1) to a deterministic nearest-mean prototype (vT1.0) removes the "truth-triviality" gap. By enforcing a `detect $\rightarrow$ localize $\rightarrow$ revert` sequence via hash-constants before accessing the oracle ledger, the proposal eliminates "ledger-leak" (where Monty simply reads the answer rather than verifying the weight state).

2. **Hardest Falsifier:** 
**Prototype Collapsed-Margin.** If the chosen "held" fixtures are topologically similar to the "train" prototypes, a `MOUTH-TRUTH` verdict represents mere interpolation/memorization of a small set rather than a functional truth-representation. To be interpretable, the prototype separation $\epsilon$ must be verified against the *held* set's margins, not just the train set's means. If the margin is negligible, the "Truth" is a lucky prototype, not a robust representation.
@@@END FILE tr4-umoutht.md @@@
