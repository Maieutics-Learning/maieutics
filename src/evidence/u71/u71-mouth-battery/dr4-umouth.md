Delta 4 (fresh, contextless, MOUTH v1.1->v1.2 canon gloss, 2026-11-28):

1. **Verdict: STANDS.** The transition from v1.0 to v1.2 is a technical correction of a precision mismatch (float32 vs float64) aligning with established MESH v1.3 precedent. The "canon gloss" does not introduce new hyperparameters, training loops, or architectural changes.

2. **Hardest Falsifier:** **Pointer-Identity Leak.** If the `SELF` smoke's "live-weight" check (iv) is satisfied by Monty accessing the weights via a memory address offset derived from the JSON ledger's load-position—rather than traversing the graph nodes via the `CMP` API—the verdict is an artifact of memory mapping, not "self-seeing." To be uninterpretable, the graph-walk must be logically decoupled from the physical layout of the weight matrix in RAM. If `node_id` maps directly to `row_index` via simple arithmetic, Monty isn't "walking a graph"; it's just indexing an array.
