# Fresh-eyes v1 on external Dec-6 review (Monty decision-maker graft) — 4x sealed barrage + adjudication

Source: scratch/message-attachments/maieutics_monty_transcript_dec6_2026.md (reconstructed summary + 3 Q&A + handoff note).
Premise artifact: project/scope/verified numbers/GAMEPLAN-v23-frozen as filed in session (CT/E3/KS/SC/XF/smoke numbers per RESULTS_INDEX; blocked-list gates; version-bound approval; no-feedback rule).
Date: 2026-12-06. Reviewers: stateless root.generateText x4, parallel, sealed, <=150 words, verdict + hardest test.

## Raw replies (verbatim)

### 1. MATH AUDITOR — BREAK
1. **Verdict**: BREAK.

2. **Hardest Falsifier**: The "Mechanism-Works/Signal-Absent" paradox in A4. If coverage is 4/24 and empty is 19/24, the mechanism is functionally dormant. The author claims the mechanism "works" despite the data explicitly showing a lack of signal and a failure to meet the 0.75 bar in A5. This is an ontological failure: a mechanism that produces no signal cannot be verified as "working."

3. **Top 2 Accepts/Rejects**:
   - **Reject**: Claim (a). The summary is not "accurate"; it is a collection of null results (A6, XF, E3) rebranded as a "computational demonstration."
   - **Reject**: Claim (c). Deploying a sandboxed DecisionMaker is premature. The underlying memory/matching steps (EvidenceGraphLM) show no predictive value over shuffle/null baselines in KS and SC.

**Number that does NOT prove what author thinks**: `4/24` (A4/E5). This is used to suggest "coverage" or "chess-late" utility, but it is statistically indistinguishable from noise given the 19/24 empty rate.

### 2. IMPLEMENTATION AUDITOR — BREAK
1. **Verdict: BREAK**
The premise is architecturally inconsistent. (c) demands a "sandboxed read-only DecisionMaker" while (d) and (e) mandate the grafting of active agency frameworks (EvoScientist, DiscoveryAgent, AI-Scientist). You cannot maintain a "read-only" constraint (c) while implementing "self-directed agency" and "coordinator resolution" (e, f). The "no-feedback" gate of GAMEPLAN v23 is violated the moment an agent (d) is given a "recommend/evaluate" loop to guide the "memory wave" mentioned in (f).

2. **Hardest Test:**
Cross-version validation of the `DecisionMaker` interface: Attempting to call a `v2` specialized agent (e) using a `v1` read-only handle (c) while the `world selector` (v23) enforces a strict version-bound approval gate.

3. **Top Accepts/Rejects:**
- **Accept:** `Smoke v12` pass (verifies basic pipeline integrity).
- **Reject:** `E3` and `A5` (signal is absent or below bar; computational demonstration failed).

### 3. GAMEPLAN COMPLIANCE + RIVAL — BREAK
1. **Verdict:** BREAK.
Proposal (f) introduces "self-directed agency" (Phase 7) without a preceding P2-P6 completion sequence. Since v23 is "frozen" and "version-bound," any deviation into unapproved agency—especially while D1 remains read-only and sensors are unmet—violates the strict linear progression required by the countersigned Gameplan.

2. **Hardest Test:** Cross-validation of "structured-vs-random" gain (+0.55, +0.99) against a held-out, non-shuffle synthetic set. If the delta vanishes, the current signal is a readout artifact of the EvidenceGraphLM memory rather than true learning.

3. **Top Accepts/Rejects:**
   - **Accept:** Smoke v12 (8/8 PASS); confirms basic pipeline integrity.
   - **Reject:** A4/A5/A6. Combined results (empty 19/24, mean size 0.417, n.s. NULL) prove the current adapter-side memory is functionally inert.

### 4. EXTERNAL-CLAIMS AUDITOR — HOLD (text reads BREAK)
1. **Verdict: HOLD.**
The system is currently a "mechanism-works/signal-absent" state. EvidenceGraphLM is functionally active but lacks a predictive win; the "live decider" is gated by unmet sensor criteria. Grafting complex agents (EvoScientist/DiscoveryAgent) onto a system with no verified decision-making signal is premature optimization.

2. **Hardest Test/Falsifier:**
**Cross-domain transfer of "structured" signal to "chess-late" tasks.**
If the `structured-vs-random` lift (+0.55 to +0.99) does not translate to a statistically significant increase in `chess-late` accuracy (currently stagnant at 4/12) via the adapter, the EvidenceGraphLM is merely capturing surface-level correlations rather than functional memory.

3. **Top 2 Accepts/Rejects:**
- **Accept:** Sandboxed read-only DecisionMaker (Claim c). Essential to move from "computational demonstration" to empirical validation without risking the core loop.
- **Reject:** Grafting EvoScientist/DiscoveryAgent (Claim d). **Hallucination Risk:** Arxiv IDs `2603.08127` and `2611.21950` are chronologically impossible (future-dated 2026). Grafting non-existent papers is a critical failure.

## Adjudication (mine — ACCEPT/REJECT/PARTIAL per point)

1. Math auditor BREAK — PARTIAL. Accepts: none as verdict (our ledgers file nulls as nulls — A4 4/24 = perm 4/24 real==noise; A5 EASY FAILED; XF null-vacuous — no rebrand; "computational demonstration" is the ceiling, not a win claim). Rejects: "4/24 suggests utility" misreads the artifact (we filed it as noise). "Mechanism works with no signal" is our filed distinction (functional install vs integrated use) — the wording is intentional, not ontology failure. Hardest test is valid in spirit but already covered by perm/shuffle/cross-family controls; keep as residual, not new.
2. Implementation BREAK — PARTIAL. Accept: read-only-now vs agency-later must be staged with explicit gates, and the proposed `recommend_next_step` + coordinator needs a P4-style mapping table + transform or it breaches no-feedback (scores must stay thermometer, never thermostat). Reject: "architecturally inconsistent" overstates — external review stages sandboxed-first, autonomy-later; inconsistency only if built in one jump. Hardest test as worded is not runnable; replace with: score-WITHHELD vs score-SHUFFLED arms on the adapter before any planner output touches policy.
3. Gameplan compliance BREAK — PARTIAL. Accept: Phase-7-separate does NOT bypass version-bound approval; v23 frozen binds, new phase needs fresh prereg + battery + countersign + explicit license; D1 read-only and sensor gates hold. Reject: "strict linear P2-P6 prerequisite" overstates — v23 runs parallel arms and allows new-phase proposals, just never under old approval. Rival (readout artifact) has teeth but is already partially answered by shuffle/permutation/cross-family; cheapest *new* killer: held-out non-shuffle synthetic family with pre-registered margin (agrees with reviewer direction, narrower scope).
4. External-claims HOLD-text-BREAK — SPLIT. Accept: graft-readiness demand — no "easy graft" claim until repo inspected (interfaces, adapter surface, memory-write authority, audit hooks); start with adapter + 4-arm comparison as proposed, equal budgets, anti-gaming guards. REJECT: hallucination flag — both IDs verify live 2026-12-06 via fetch: arxiv 2603.08127 EvoScientist title resolves (scratch/evo-scientist-arxiv.txt), arxiv 2611.21950 DiscoveryAgent title resolves (scratch/discovery-agent-arxiv.txt). Dates are past (Mar/Nov 2026), not impossible. Reviewer cutoff error, logged.

## Patch list (from adopted points)
- Any planner work needs P4-entry-gate style mini-prereg: mapping table (score field -> knob -> who moves it) + transform + WITHHELD/SHUFFLED controls + direction check, before outputs touch policy.
- No Phase 7 compute under v23 approval; fresh prereg + battery + countersign + explicit fire order required. Blocked-list gates (sensor 5-criteria, then live decider) stand.
- Graft claims stay UNVERIFIED until repo inspection filed (EvoScientist/DiscoveryAgent/AI-Sci-v3 interfaces + adapter surface + write-authority design). Arxiv existence verified; content/efficacy not reviewed.
- No new memory wave on planner authority; finish sparse parity + narrow relational-memory prereg first (as external review itself recommends in (f)/next-steps-1/2 — adopted).

## Calibration note
Reviewers caught real risks (no-feedback breach surface, version-bound bypass, easy-graft overclaim) but misread our null-filing as rebranding (twice) and misfired on arxiv dates (cutoff error). Unanimity would not have equaled replication — code/ledger checks decided two points against the reviewers.
