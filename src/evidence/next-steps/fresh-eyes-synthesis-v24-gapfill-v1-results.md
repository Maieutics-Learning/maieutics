# Gap-fill round — synthesis v2.4 (2026-12-13, owner-ordered; 4x fresh-eyes + gemini)

Premise: v2.4 artifact + sweep-v1 7 gaps. Asks: missing piece, kill-order, cheaper subtraction, measurement. Round wall 56307ms.

## GF-R1 missing piece
1. **Missing Piece: Temporal Gradient Buffer (TGB).**
Existing parts (L1 Anchor/L4 Ledger) record *states* and *hashes*, but not the *velocity* of representation shifts. Without a sliding-window buffer of gradient norms, the Arbiter cannot distinguish a "non-linear representation shift" (legitimate) from "high-variance noise" (kill-worthy). The current "novelty without reconstruction gain" rule is a binary snapshot; it lacks the temporal context to see if error is plateauing or actually oscillating.

2. **Why Existing Parts Fail:** L1 Anchor is frozen (no velocity). L2 Arbiter is a gated switch (no memory of trend). L4 Ledger is a post-hoc audit (too slow for real-time gating).

3. **Cheapest Test: The "Slow-Burn" Probe.**
Inject a signal with a decaying-amplitude oscillation. If the system kills the wave before the oscillation stabilizes (despite the trend being convergent), the TGB is missing.

## GF-R2 kill-order
1. **The Kill-Order:**
   - **Gap 1: L0-L1 Sync.** Raw traces landing *before* ConMonty state updates creates a race condition. L2 navigates on stale data, triggering immediate "ghost" theory-kills.
   - **Gap 2: Static-Symmetry/$\theta$ Rigidity.** Lack of temporal decay on stability bars causes "stagnation" to be read as "stability," masking learning collapse.
   - **Gap 3: Code-Chunk Regex.** Pre-AST chunking breaks on multi-line syntaxes, poisoning L1 indexing.

2. **The Master Fill:** Implement a **Temporal Decay Constant ($\lambda$)** for the $\theta$ stability bar. This transforms a static threshold into a dynamic window, preventing the system from mistaking a frozen state for a stable theory.

3. **Verdict:** Implementation-ready but prone to "stagnation-lock."

4. **Test:** **The Drift-Symmetry Probe.** Inject a slow, linear drift into RSCC. If $\theta$ (without $\lambda$) fails to trigger a theory-kill, the system is blind to degradation. If $\lambda$ corrects this, the joint is validated.

## GF-R3 cheaper subtraction
1. **L1 Chunking**: Delete "keyword-first" retrieval. Force immediate scope-chain validation. This prevents the regex-split race condition without adding new modules.
2. **ConMonty Stability**: Clamp $\theta$ to a sliding window of the last $N$ successful theories. This replaces the static bar with a relative baseline, preventing "ghost" context proliferation.
3. **L2 Curiosity-Lock**: Add a "grace-period" counter to the breaker rule. Novelty without reconstruction gain only triggers a kill after $X$ consecutive waves, allowing for non-linear representation shifts.
4. **L4 Ledger**: Freeze the "quantized" requirement for breaker decisions. Log raw scalars for kill-events only; keep quantized for steady-state. This exposes the optimization loops previously hidden.
5. **P2/P3 Symmetry**: Relax "100 identical-structure" to "statistically significant cluster" ($\text{mean} \pm \sigma$). This prevents deadlock in stochastic environments while maintaining the falsifier.

## GF-R4 measurement
1. **L0 Leak**: Feed $10^4$ null-byte sequences. Bar: 0 bids/curiosity triggers. Failure = instant void.
2. **L1 Chunking**: $10^3$ files with nested multi-line lambdas/raw strings. Bar: 100% signature-to-scope matching via regex before Tree-Sitter. $\text{Error rate} < 0.01$.
3. **L2 Joint Stability**: $n=50$ pairs of structurally identical but semantically inverted tasks. Bar: $\text{Topology Variance} < \theta$ across all pairs. Twin-exclusion: remove one pair; stability must persist.
4. **Curiosity-Lock**: $10^2$ non-linear representation shifts (latent collapse $\to$ recovery). Bar: $\text{Reconstruction Error}$ must fall *after* a transient novelty spike. $\text{Kill-rate} < 5\%$ during valid shifts.
5. **Static-Symmetry**: 100 identical-structure/distinct-semantic contexts. Bar: Promotion occurs only if $\text{Trajectory-Entropy}$ diverges from frozen-weight baseline ($p < 0.05$). Shuffle control: randomized semantic labels must not trigger promotion.

## GEMINI (gemini-3.6-flash, 4013ms, 4434+189 tokens)
1. **MISSING PIECE: Asynchronous Memory-Write Replay Buffer.**
2. **WHY EXCLUSIVELY NEEDED:** Gemini spot-on: trace-landing *before* ConMonty state updates causes race-conditions between raw L1 ingress and L2 navigation state. Mid/Slow loops pay plasticity taxes without atomic memory-barrier semantics. L4 Merkle leaves hash post-facto execution, but no gate enforces deterministic serialization of concurrent trace updates prior to L2 action selection.
3. **CHEAPEST KILLER TEST: Concurrent-Trace Ingestion Race.** Inject two parallel L0 traces ($T_1, T_2$) with overlapping semantic keys within a single wave step. If L2 reads an intermediate ConMonty vector where $T_1$ scope attaches to $T_2$ RSCC drift before L1 Merkle commit, the system fails state determinism. Instant void.

## Tally
- New part proposed 2x: velocity/replay (TGB + async replay buffer) for the traces-before race — not in v2.4.
- Master fill: theta+lambda decay / sliding window (R2+R3 agree).
- Cheapest subtractions: delete keyword-first, grace-period counter, raw scalars on kills only, relax 100 to mean±sigma cluster.
- Measures: n=10k nulls, 1k files, 50 inverted pairs + twin-exclusion, 100 collapse→recovery with <5% kill, 100 symmetry with p<0.05 + shuffle.

Status: PROPOSED, no patch. Needs adjudication.
