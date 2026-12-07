# Fresh-eyes on LearningEcosystem gameplan v1 — 3 batteries, 10 reviewers (2026-12-08)

Premise (frozen): `src/evidence/next-steps/learning-ecosystem-gameplan-premise-v1.md`
(v1.0, premiseChars 3252). Draft reviewed:
`src/evidence/next-steps/learning-ecosystem-gameplan-v1.md` (v1.0 PROPOSED DRAFT).
Backend: root.generateText live (probe Reply-OK + 10/10 replies on-brief, capped ≤150 words).
"Untested" verdicts EXPECTED + acceptable (T1–T4 proposed, not run). This file = raw replies
VERBATIM + adjudication (ACCEPT/REJECT/PARTIAL per point) + patch list → v1.1.

## Battery 1 — barrage breadth (4 parallel, disjoint angles)

### B1R1 (take-as-is/licenses) — raw verbatim
1. **Verdict:** PARTIAL.
2. **Technical Critique:** The "Take-as-is" claim for T1 (FOREST vocab, AIDE/RD fields) is legally precarious. While Apache-2.0 and MIT allow redistribution, "verbatim adoption" of specific schemas or proposal formats into a proprietary or closed-loop ecosystem often ignores the "derivative work" boundary. You are claiming "license-clean" based on the permissive nature of the source, but you haven't accounted for the **porting cost** of mapping external vocabularies to your internal "Relational-memory" state. If the schema is not 1:1 logically, "take-as-is" is a lie; it's a mapping.
3. **Hardest Falsifier:** The **T4 Head-to-Head Planner-vs-Fixed**. If the planner cannot beat the fixed baseline by $\delta=0.25$ (95% CI lower bound) over a 20-hit floor, the entire "LearningEcosystem" architectural overhead is unjustified noise.

Adjudication: PARTIAL. ACCEPT the mapping caution (verbatim = controlled vocabularies /
field names / checklist text; any field-mapping = Port — tightening owed). REJECT the
implication of license breach: file already states Apache-2.0/MIT with attribution, no
wholesale import (reviewer errs on our posture, not the licenses). Falsifier pointer (T4)
already the critical hypothesis — CONFIRM, no change. Patch P1.

### B1R2 (port shapes → byte traces) — raw verbatim
1. **Verdict:** BREAK.
2. **Analysis:** The architectural mismatch is fatal. You are attempting to port high-level symbolic/graph constructs (FOREST ledgers, AIDE allocators, SageAgent schemas) into 150-dimensional byte traces on a CPU lane. The dimensionality reduction alone will collapse the "memory schema" into noise; the "caged allocator" logic cannot be functionally represented as a trace without the underlying state machine, which is absent in the target. You are conflating *behavioral logging* with *functional porting*.
3. **Falsifier:** T4 (Planner-vs-Fixed). The "critical hypothesis" will fail because the 150-dim trace cannot maintain the causal coherence required for a planner to outperform a fixed heuristic.
4. **Status:** Untested.
5. **Cheapest Test:** T1 (Keyword-only retrieval). If the 150-dim trace cannot recover a keyword-indexed pointer with $\delta=0.25$ precision, the entire pipeline is a loss.

Adjudication: REJECT break / ACCEPT gate. Reviewer predicts T4 fail — that IS the hypothesis
under test, not a design flaw (T4-fail = value prop unproven, already filed). "Cannot be
represented without state machine" asserted without code inspection (reviewers can't run
code; parity 61/61 bit-exact through the same lane proves the lane carries filed arms).
ACCEPT T1-as-gate (already cheapest-first; T1 fail stops the pipeline). Patch P5 (one-line
reinforcement only, no structural change).

### B1R3 (rewrite/authority) — raw verbatim
1. **Verdict: PARTIAL.**
The structural rigor (parity checks, license mapping, 20-hit floors) is high, but the "authority" logic is a circular dependency. You claim a "log-only" state while defining a "seven-role org chart" that includes budget allocators and truth graders. If the system is truly log-only/blocked, the org chart is decorative; if the org chart is functional, the "blocked-list" is a facade. Authority leaks via the "truth grade" mechanism if the world-selector can influence the T4 planner.
2. **Hardest Falsifier: T4 Head-to-Head.**
The "critical hypothesis" is the only real test. The hardest falsifier is a **T4-fail where $\delta < 0.25$** despite passing T1-T3. If the planner cannot beat the fixed baseline, your entire "LearningEcosystem" is a complex wrapper around a random walk.
3. **T1-T4 Status: UNTESTED.**
Cheapest settlement: **T1 retrieval keyword-only** (verifies indexing before compute spend).

Adjudication: PARTIAL. The tension is REAL and already labeled (org chart = future lanes,
NOT fire order; blocked 9/10 hold). ACCEPT the leak-point: world-selector → planner →
truth-grade path needs an explicit sequencing firewall (selector output frozen + ledgered
BEFORE planner runs; planner blind to selector internals; truth draw pre-seeded). Patch P3.
Falsifier CONFIRM (already critical hypothesis).

### B1R4 (test program/bars) — raw verbatim
1. **Verdict: UNTESTED** (as permitted).
2. **Critique:**
- **Bars:** $\delta=0.25$ is arbitrary; without a baseline effect size, it's a "guess-and-check" metric.
- **Dual Gate:** The ratio $\le 2\times$ is too permissive for a "gate," potentially masking significant variance.
- **Controls:** Missing a "shuffled-control" for T4 to decouple planner intelligence from stochastic luck.
- **Symmetry:** T1 (keyword) is too weak to provide a meaningful floor for T4 (planner).
3. **Hardest Falsifier:** The **T4 Head-to-Head.**
Specifically: A "Fixed-Strategy" control that mimics the Planner's output distribution but lacks the "planning" logic. If the Planner fails to beat this control by $\delta=0.25$ with a 20-hit floor, the entire value proposition of the "LearningEcosystem" architecture is falsified as noise.
4. **Cheapest Test:** T1 Keyword-only retrieval. If it doesn't hit the 20-hit floor, the pipeline is dead.

Adjudication: PARTIAL. ACCEPT the shuffled-mimic control (fixed-strategy mimicking planner
output distribution, no planning logic — complements the filed random-proposal arm; patch
P2). REJECT δ-arbitrary as flaw: δ is a STIPULATED screening constant per GAMEPLAN v23
(adopted R12), reported at 0.10/0.20/0.30 regardless — cite, don't re-derive. REJECT
dual-gate-loose: gate requires BOTH |gap| ≤ 0.10 AND ratio ≤ 2× (reviewer misread AND as
OR — correction logged). ACCEPT T1-floor role (gate, not symmetric comparator).

## Battery 2 — staff audit (3 parallel)

### B2-MATH — raw verbatim
1. **Verdict: HOLD.** The premise is logically sound and statistically rigorous for a proposed draft.
2. **Technical Audit:**
- **$\delta=0.25$**: Meaningful; represents a 25% effect size, standard for behavioral/AI benchmarks at $n \ge 20$.
- **20-hit floor**: Sufficient to establish a baseline distribution before applying 95% CI.
- **Dual Gate**: $|base gap| \le 0.10$ AND $ratio \le 2\times$ is a strict, high-precision filter that prevents "noisy" success from triggering a PASS.
- **Controls**: WITHHELD/SHUFFLED/null-HOLD are standard, robust falsifiers.
- **T1-T4**: Status "Untested" is acceptable. Cheapest settling test: **T1 (Keyword-only retrieval)**.
3. **Hardest Falsifier:** **T4 (Head-to-head Planner-vs-Fixed)**. If the planner cannot outperform a static, high-quality fixed baseline under the 95% CI lower bound $\ge \delta$, the entire value proposition collapses.

Adjudication: ACCEPT (validates bars; independently confirms dual-gate AND-reading B1R4
missed). No patch.

### B2-IMPL — raw verbatim
1. **Verdict: PARTIAL.**
2. **Enforceability:** Keyword retrieval (T1), checkpointing (T2), and budget caps are trivial to enforce via wrapper scripts/Kaggle API. Caged allocators and frozen-final blindness are enforceable at the runtime/memory level.
3. **Unenforceable:** "Honesty audits," "curiosity bids," and "truth grades" require semantic judgment. Code cannot distinguish a "truth grade" from a "random guess" without an external, ground-truth oracle.
4. **Status:** T1–T4 are **Untested**.
5. **Cheapest Settling Test:** T1 Keyword-only retrieval. Run a script to grep/filter the 150-dim byte traces for specific tokens; if zero hits or 100% noise, the pipeline fails immediately.

Adjudication: PARTIAL. ACCEPT the enforceability boundary — that is WHY truth = world
(engine/sim/frozen rivals, §6b.7) and curiosity = bids-with-kill (never self-certifying).
Patch P4 (enforceability table: wrapper-enforceable vs oracle-required). REJECT
"cannot distinguish" as missing the filed machinery (frozen final + seeded draw +
transfer arm + sampling blindness — correction logged).

### B2-ALT (rival mechanism) — raw verbatim
1. **Verdict**: HOLD.
2. **Analysis**: The framework is a complex organizational mapping of AI agents. While parity is verified (bit-exact), the core value proposition—that the "Seven-role org chart" improves output over a single planner—remains an untested hypothesis.
3. **Rival Mechanism**: **Prompt Engineering Artifacts**. The perceived benefit of the multi-role "ecosystem" is actually just the result of expanded context windows and implicit "Chain-of-Thought" occurring within a single agent, rather than functional modularity.
4. **Killer Test**: **T4 (Head-to-head planner-vs-fixed)**. Specifically: a blind A/B test comparing the "Seven-role" output against a single high-reasoning model (e.g., o1/Claude 3.5) given the same system prompt goals. If $\delta \le 0.25$, the ecosystem is overhead, not an advantage.
5. **Status**: Untested. Cheapest settling test: **T1 (Keyword-only retrieval)**.

Adjudication: ACCEPT as rival with teeth, PARTIAL as comparator. The CoT/modularity rival
is well-formed; the filed shuffled-mimic control (P2) covers much of it without external
model cost/license. Single-external-model comparator PARKED (Kaggle CPU + byte-trace lane
≠ o1/Claude; needs cost/license + fresh prereg — not smuggled into T4). Patch P4 (park
+ rationale). Untested-status CONFIRM.

## Battery 3 — red-team kill-shots (3 parallel, by discipline)

### B3-RED-memory (cold-start) — raw verbatim
1. **Verdict: BREAK.**
2. **Kill-shot:** The "cold-start paradox" is listed as a "verified flaw" adopted in Wave-3, yet the architecture relies on a "read-only store from prior runs." If the system is truly read-only and keyword-restricted, it cannot resolve a cold-start paradox; it simply fails to retrieve or hallucinates a bridge. You are claiming a flaw exists while simultaneously using a mechanism (read-only memory) that prevents the system from ever evolving past that flaw.
3. **Cheapest Killer Test:** **First-run misuse.** Attempt a T1 retrieval task with a zeroed-out local cache but populated global "read-only" store. If the agent retrieves a keyword but fails to apply the context of the *current* session's constraints, the "memory decoration" is a facade for a simple lookup table. **Untested.**

Adjudication: REJECT break (misread). Read-only IS the flaw-exposer by design (tests whether
history helps at all); evolving past it is T3/T4's job, not T1's. First-run-with-zeroed-cache
= the filed cold-start misuse kill (WITHHELD/zero-history → VOID, never win). No patch
beyond P5 reinforcement. Reviewer error logged (argues against the control by restating it).

### B3-RED-proxy (proxy-gaming) — raw verbatim
1. **Verdict: BREAK.**
The architecture suffers from a fundamental "Proxy-Gaming" vulnerability. You have a caged allocator optimizing a proxy metric while the learner remains flat. The system is designed to reward the *appearance* of progress (proxy gains) without requiring actual cognitive/learning gain.
2. **Kill-Shot Test: T4 Head-to-Head.**
Run a "Fixed-Schedule/Random-Match" control against the Planner. If the Planner wins on paper metrics (proxy) but the held-out learner gain remains flat or matches the random baseline, the value proposition is dead.
3. **Cheapest Test:** T1 (Keyword-only retrieval). **Status:** Untested.

Adjudication: ACCEPT as CONFIRM (independently converges on the filed kill: proxy-high /
learner-flat = kill; fixed/random match retires allocator; choice-vs-learning split
reported separately). No new patch — kill already has teeth. Strengthens, doesn't change.

### B3-RED-audit (audit theatre) — raw verbatim
1. **Verdict: BREAK.**
2. **Kill-shot:** The "Honesty Audit" is logically positioned *after* the World-Selector but *before* the Truth Grade. In a state-explosion scenario, the audit becomes a rubber-stamp bottleneck. Because the World-Selector leaks into the Planner, the "Truth Grade" is auditing a rigged game: the planner has already optimized for the selector's bias. You aren't auditing truth; you are auditing the selector's ability to deceive the auditor.
3. **Cheapest Killer Test:** T4 (Head-to-head Planner-vs-Fixed). If the Planner outperforms the Fixed baseline using the same "Truth Grade" metrics, it proves the Planner is simply exploiting the audit's blind spots (leaking authority) rather than finding actual truth.
4. **T1-T4: Untested (Acceptable).**

Adjudication: PARTIAL. Ordering hazard ACCEPTED (same leak as B1R3, sharper phrasing) —
answered by P3 sequencing firewall (freeze order + blindness + pre-seeded truth draw +
artifact-only auditor). REJECT "proves exploitation" inference: planner-beats-fixed ON
pre-seeded frozen metrics is the CLAIM, not proof of gaming — gaming is decided by the
WITHHELD/SHUFFLED/mimic controls, not the margin alone (correction logged).

## Scorecard
10/10 on-brief (all capped, all verdict + hardest test). CONFIRM count: T4-as-critical-test
8/10 independent convergences (B1R1–R4, B2-MATH/ALT, B3 all three); T1-cheapest-first 9/10.
Adoptions: P1 (verbatim boundary) + P2 (shuffled-mimic control) + P3 (T4 sequencing
firewall) + P4 (enforceability table + parked single-model rival) + P5 (T1-gate
reinforcement). Rejects: B1R2 break, B3-RED-memory break (both restate filed hypotheses as
flaws). Corrections logged: dual-gate AND-reading, δ-stipulated, filed machinery
(frozen final/seeded draw/transfer), control-vs-claim confusion.

## Patch list → gameplan v1.1 (one pass, preserve-what-works)
P1 §1: verbatim = controlled vocabularies/field names/checklist text; any mapping = Port.
P2 T4: add shuffled-mimic control (fixed-strategy mimicking planner output distribution,
  no planning logic; planner must beat it by δ with CI lower ≥ δ).
P3 T4: sequencing firewall (world-selector output frozen + ledgered BEFORE planner;
  planner blind to selector internals; truth draw pre-seeded; auditor artifact-only).
P4: enforceability table (wrapper-enforceable vs oracle-required) + single-model rival
  PARKED with rationale (lane/cost/license).
P5 T1: one-line gate reinforcement (T1 fail stops pipeline; first-run = VOID).

Claim ceiling unchanged: plan + verification survey + design input. No compute fired.
No authority granted by this round. Next: apply P1–P5 → v1.1 → push on order + PAT.
