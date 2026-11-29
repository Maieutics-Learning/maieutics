Re-close 4 (fresh, contextless, MOUTH v1.1 re-close, 2026-11-28):

1. **Verdict: STANDS.** 
The proposal shifts from "black-box" inference to structural identity. By treating the weight matrix as a graph (nodes/edges) and requiring byte-exact retrieval (M2, M4), you eliminate the "stochastic parrot" loophole. The removal of training/tuning and the use of random-init (v1.0) isolates the interface feasibility from language performance, preventing "bar-moving" via hyperparameter tuning.

2. **Hardest Falsifier:** 
**Pointer-Aliasing / Index-Mapping.** 
If Monty "sees" its mouth not by walking the weight-graph, but by accessing a mirrored memory address or a pre-computed index map of the weights, the `BLOCKED-SELF` check is bypassed by a lookup table rather than actual graph traversal. To invalidate a `MOUTH-OPEN` verdict, one must prove Monty cannot resolve a weight value if the graph topology (edges) is perturbed while the flat binary remains constant.
