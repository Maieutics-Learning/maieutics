# Fresh sweep — synthesis v2.4 (2026-12-13, owner-ordered; 4x fresh-eyes sealed + gemini)

Premise: `src/evidence/next-steps/selfdirected-machine-synthesis-v2.md` v2.4 (11938 chars fetched live). Asks disjoint: R1 joint, R2 numbers, R3 implementability, R4 rival; gemini whole-machine hammer. Caps 150/180 words. Round wall 33097ms.

## R1 STRATEGIST
**Verdict: PARTIAL**

1.  **The Leak:** Routing traces *before* ConMonty creates a critical synchronization gap. If L1 stores axis-regions but the "audit" occurs pre-translation, the L2 navigator is operating on stale or unverified state. You have a race condition between raw trace landing and ConMonty state update.
2.  **The Topology Trap:** Your stability bar (same ACCC+RSCC across unlinked CSCC) assumes a rigid mapping. If modules are "dedicated" rather than emergent, any drift in RSCC (drift) will be interpreted as a CSCC (context) shift rather than a sensor error, leading to "ghost" context proliferation.
3.  **Hardest Falsifier:** **The Cross-Context Drift Test.** Inject identical RSCC drift patterns across two logically unlinked CSCC contexts. If the system flags this as "stability" (holding $\theta$) rather than "systemic noise," the joint is a fluke of the priors, not a learned language.

## R2 SKEPTIC
1. **P1 Threshold**: $p < 0.01$ at $n=1000$ is robust for TD-learning, but the "bare loop" baseline is too weak. You need a Bayesian surprise or information-gain baseline to prevent promoting trivial state-transitions.
2. **Promotion Logic**: "3+ unrelated topics" is an anecdotal $n$. Without a formal distribution of "unrelatedness" (semantic distance), the 3-topic bar is a heuristic, not a proof. Risk: Overfitting to a specific cluster of "unrelated" tasks.
3. **Stability $\theta$**: The "same ACCC+RSCC topology" bar lacks a temporal decay constant. Without a decay/forgetting factor, $\theta$ will eventually trigger on any stable (even stagnant) system, masking learning-rate collapse.
4. **Missing Math**: No mention of variance reduction for the $p < 0.05$ trajectory-entropy. High variance in entropy estimates will trigger false-positive promotions.

**Verdict**: Theoretically sound, practically fragile.
**Hardest Test**: **Static-Symmetry**. 100 identical-structure/distinct-semantic contexts is the only bar that truly separates a "lookup table" from "navigation."

## R3 ARCHITECT
1. **Implementability:** High. The logic is essentially a state machine with strict predicates. L0 gating, budget breakers, and preregistered protocols are standard software guards. The ledger is a verifiable append-only log (Merkle tree). The code-chunk rule is a regex/AST constraint on the indexing pipeline.
2. **Unenforceable:** "Novelty" and "Reconstruction gain" are hyperparameters, not laws. Without a ground-truth oracle, the system cannot *algorithmically* distinguish "true novelty" from "high-variance noise" without human-defined reward functions or external benchmarks. "Quality" in the diploma is a subjective label unless mapped to a deterministic test suite.
3. **Verdict:** Implementable as a rigorous control system, but the "intelligence" remains a black-box dependent on the reward signal.
4. **Cheapest Killer Test:** **Zero-Input Baseline.** Feed L0 null bytes; if the system triggers any curiosity-family or proposes a bid, the L0 gate is leaking. Instant fail.

## R4 RIVAL
1. **Rival Mechanism: Vector-Quantized (VQ) Latent Space + Contrastive Divergence.**
Instead of ConMonty's complex state language (SECC/ACCC/RSCC/CSCC), use a VQ-VAE latent map with a contrastive loss objective. "Axis-regions" become Voronoi cells in latent space. "Curiosity" is simply the gradient of the quantization error (seeking high-error/low-density regions). This replaces the 2611 ensemble and ConMonty joint with a single differentiable objective, eliminating the need for the L1/L2 joint language and the explicit arbiter.

2. **Killer Test: The "Symmetry-Shift" Probe.**
Present two contexts with identical latent topology (structure) but inverted semantic labels. A VQ-rival promotes based on structural novelty; v2.4 promotes based on ACCC/RSCC stability. If the system promotes the second context as "novel" despite structural identity, the rival wins (cheaper).

3. **v2.4 Status:** Already contains this via the **"static-symmetry"** test in P3.

## GEMINI (gemini-3.6-flash, wall 5205ms, 3199+376 tokens)
1. **L0/Sensing (HOLD)**: Baseline zero-input check and health gating correctly bound the downstream attack surface.
2. **L1/Code-Chunking (BREAK)**: Vendoring chunk rules (scope/signature) *before* AST/tree-sitter integration guarantees brittle regex splits on multi-line lambdas, macros, or raw strings. Parser latency optimization premature before functional syntax correctness.
3. **ConMonty L1/L2 Joint (BREAK)**: Dedicated module topology requires strict module-silencing determinism. Demanding $ACCC/RSCC$ stability above $\theta$ across unlinked $CSCC$ contexts collapses under dynamic task variance; emergent cross-talk will register as false theory-kills.
4. **L2/Arbiter (BREAK)**: Hard-limiting curiosity to ONE family per wave via static scalars ($ACCC$ disagreement + $RSCC$ drift) fails in high-variance multi-modal spaces. The curiosity-lock breaker ($novelty \uparrow \land \text{error} \not\downarrow$) incorrectly kills legitimate exploration during non-linear representation shifts (e.g., latent representation collapse prior to structural optimization).
5. **L3-L5/Ledger (PARTIAL)**: Quantized ledger hashing mitigates low-level noise, but masking full-precision gradients hides subtle optimization loops.
6. **P0-P5 Gates (PARTIAL)**: P2/P3 static-symmetry requirements are over-constrained for stochastic environments.

**Hardest Falsifier (ConMonty Joint)**: Feed synthetic tasks with non-linear state dynamics where representation convergence requires transient structural instability ($RSCC$ drift spike). The Arbiter will trigger false positive curiosity-kills, deadlocking the system in an endless P3 loop.

## Tally (unadjudicated)
- Joint timing/race (R1 leak + gemini joint BREAK): traces-before vs state-update sync untested.
- Theta without decay (R2) + false theory-kill under variance (gemini): stability bar over-constrained.
- 3-topic unrelatedness undefined (R2): needs semantic-distance distribution.
- Novelty vs noise oracle (R3): ground-truth mapping for Quality/diploma.
- One-family arbiter brittle in multimodal (gemini L2 BREAK): transient instability killed as lock.
- Code-chunk vendored rule premature without parser (gemini L1 BREAK).
- VQ rival cheaper (R4): already covered by P3 static-symmetry per R4 itself.
- Zero-input baseline (R3) + cross-context drift (R1) + symmetry-shift (R4): cheapest tests, all already in P0/P3 except drift-sync.

Status: PROPOSED findings, no patch. Needs adjudication ACCEPT/REJECT/PARTIAL per point + version bump order.
