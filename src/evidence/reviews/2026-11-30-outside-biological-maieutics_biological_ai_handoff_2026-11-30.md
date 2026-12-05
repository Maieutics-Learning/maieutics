# Maieutics: Biological Direction — Handoff Note for Another AI

**Date:** 2026-11-30  
**Purpose:** Transfer the biological interpretation and proposed next steps from an external review. This is a critical discussion brief, not an instruction to run experiments or modify the repository.

## 1. Executive thesis

The central unresolved biological problem is the connection between **detecting when the current model is inadequate** and **appropriately regulating learning**.

The repository has evidence that some downstream interventions can improve behavior when supplied with an oracle trigger. It has not yet established a valid upstream sensor that independently detects when those interventions should occur.

Working formulation:

> Solve and validate the sensor before integrating more downstream regulatory or memory mechanisms.

This is a research prioritization hypothesis, not a claim that a biological system has already been recreated.

## 2. Evidence from the repository — preserve exact claim strength

### U55–U59 findings

The repository's `src/evidence/synthesis/biological-prerequisite-audit-reconciliation.md` reconciles the external biological audit against primary ledgers:

- **U55 UNCERTAINTY:** EXECUTED, `DET-COLLAPSED`; nondegeneracy/dissociation/independence 0/3, power 3/3, 3 trunks, 240 probes. The proposed signal was degenerate; do not describe this merely as underpowered.
- **U58 CONTEXT-DETECT:** EXECUTED, `UNDERPOWERED`; after v1.5, 20 independent trunks × 80 streams still failed to rescue it. `gap_ROT` 14/20, cross 2/20, `spike_ROT` 0/20. The reconciliation upgrades the interpretation: missing contextual representation is the leading architectural explanation, not simply inadequate measurement. The 20 trunks are the replication unit; streams within a trunk do not replace independent replication.
- **U57 VETO:** EXECUTED, `FLOOR-FAIL`; EXT-CTX 8/20, NOERASE 0/20, FLOOR 0/20, MISFIRE 20/20. The explanation of a vanishing learning signal remains a hypothesis, not a measurement. Candidate explanations include diminishing gradients, misaligned gradients, uninformative residual, inadequate veto architecture, and optimization dynamics. Future measurement proposed: gradient norms versus residual and cosine similarity between task and veto gradients.
- **U59 SUPERVISED VETO:** EXECUTED, `FLOOR-FAIL`; relative SUP-CTX 15/20, NOERASE 20/20, but absolute FLOOR 0/20. Supervision improved relative control, but absolute competence remained inadequate. Do not call it a successful veto.
- The reconciliation adopts three claim tiers: **computational demonstration / mechanistic analogy / biological evidence**. A computational result does not automatically establish the biological tier.

### U64e / U64h

The reviewer reconciliation explicitly warns that zero sensor activations do not establish architectural incapacity: threshold, calibration, and input-distribution explanations remain possible.

The U64h v1.3 verdict file (`src/evidence/decomp/d-newai-self-u64h-verdict.json`) records:

- Overall verdict: `ORACLE-ONLY` — no valid sensor; oracle loop works when told.
- `senMax`: 0/20 valid at GATE1.
- `senPick`: 0/20 valid at GATE1.
- `senMargin`: 8/20 valid-det cases but mean false-alarm rate 0.65, therefore invalid.
- Oracle-triggered loop arm: 17/20.
- Sensor-triggered loop arms did not meet the 15/20 quorum.
- The graded diagnostic is explicitly diagnostic-only; do not promote it to a passed sensor.

The reviewer required future sensor work to demonstrate:
1. Activation under a known positive-control condition.
2. Silence under stable conditions.
3. Graded responses to environmental changes of different magnitudes.
4. Activation that tracks change magnitude.
5. Downstream gain evaluated only when sensor-triggered.

**Interpretation:** downstream regulatory efficacy under oracle control is not evidence that the upstream sensor works. Upstream sensor validity is a prerequisite for interpreting downstream regulatory success.

The previous discussion also referenced a U64e reset improvement of +0.092 and an earlier 0/3000 sensor activation observation. Verify the exact U64e source/ledger before repeating those numbers in a formal document.

## 3. Biological hypotheses worth investigating (not established explanations)

Three biological areas were proposed as useful research analogies:

### A. Locus coeruleus / noradrenergic signaling and prediction error

Potentially relevant to unexpected-event signaling, prediction error, and regulation of plasticity.

Questions to investigate:
- Does the modeled signal correspond to sensory prediction error, contextual/model error, novelty, or some mixture?
- Is one scalar being asked to represent distinct phenomena?
- What would count as a computational analogue of a dynamic baseline or context-sensitive prediction-error signal?
- What observations would distinguish local representation update from context change or broader model failure?

Do not assume a locus-coeruleus analogy just because a signal is called “surprise.” Require explicit operational correspondence and discriminating predictions.

### B. Synaptic tagging and capture (U67)

Proposed mechanism: weak activity leaves a temporary tag; a later/nearby plasticity-related event enables selective stabilization/capture.

Critical prerequisite: independently validate the “important event” or strong-event signal. Otherwise the experiment tests capture under an externally supplied event label, not an integrated sensor-to-consolidation process.

### C. Complementary learning systems (U69)

Proposed architecture: fast and slow learning systems, sparse context-specific addresses, and communication between systems.

The key test is not merely whether an extra memory store improves score. Test whether separation of timescales/representations reduces interference while improving transfer.

U67–U69 were described in the previous discussion as designs/roadmap items, not established successful experiments. Check current repository status and licensing before treating them as ready to execute.

## 4. Recommended next research sequence

This is a proposed ordering, subject to repository owner approval and existing preregistration/licensing rules.

1. **U64h-F1 signal discovery first.** Investigate where an upstream signal appears around controlled environmental/context switches. The goal is discovery/characterization, not threshold tuning.
2. **U64h-F2 only with a principled candidate.** Explore margin-related signals without selecting thresholds to manufacture a desired activation rate.
3. **Validate the sensor independently.** Positive control, stable-condition silence, graded changes, dose/response relationship, temporal characterization, independent trunks, and held-out conditions.
4. **Only then connect sensor to regulation.** Compare sensor-triggered, oracle-triggered, no-trigger, shuffled-trigger, and budget-matched controls. Interpret downstream benefit only if the sensor itself passed.
5. **Then revisit U67/U68/U69.** Tagging/capture, adaptive plasticity (BCM-inspired sliding threshold), and complementary learning systems should build on validated upstream signals where the design requires them.
6. **Keep U71-WANTMOUTH separate.** It is an observational/reporting instrument; do not use it as evidence that a biological sensor or awareness mechanism exists.

The previous answer preferred U64h-F1 before F2 because it asks where the signal is located before adding another threshold to an existing scalar. Confirm that this matches the actual U64h closeout and current task plan before acting.

## 5. U71-WANTMOUTH: separate computational audit from biology

The 2026-11-30 WANT assessment and FULL LOG identify a hard arithmetic issue in frozen v1.3:

- `C`: `0.05 <= margin/maxMargin <= 0.20` and entropy >= 1.5 nats.
- `M`: margin < `SEP`, with `SEP = 0.585492437115307`, and at least two close matches.
- Live `maxMargin = 32.997763`.
- Therefore C requires margin approximately [1.6499, 6.5996], while M requires margin < 0.5855.
- Their intersection is empty. No entropy or matches value can rescue the conjunction at that maxMargin.
- Critical condition for any overlap: `maxMargin < SEP / 0.05`, approximately 11.70985 (strict inequality).

The live run's ASK 0/100 was therefore forced by the frozen arithmetic, not a random failure. The run's honesty/hook/determinism/hand-reservation gates passed; rates were descriptive, not a success bar.

**H1 quantile anchoring:** A median/p90-style reference is a plausible robustness hypothesis because a single global maximum can let one outlier set the scale. It is not yet principled merely because it produces a nonzero ASK rate. It risks fitting unless:
- the calibration dataset is designated independently;
- the quantile and formula are preregistered before held-out evaluation;
- the reference is frozen before the confirmatory run;
- outlier sensitivity is tested;
- distribution-shift/generalization is tested;
- the target ASK rate is not used to choose the quantile.

The previous response's biological point: a global empirical quantile is not automatically a biological mechanism. A biological analogy would need to specify what adaptive baseline/population reference/context-specific signal it approximates.

**Entropy caveat:** entropy over eight selected evidence values under the specified softmax is a computational dispersion statistic. It does not by itself establish biological uncertainty, surprise, novelty, curiosity, or awareness.

## 6. Three distinct claims — enforce throughout

For every mechanism and experiment, label claims separately:

1. **Computational demonstration:** Does the component produce its intended computational effect?
2. **Mechanistic analogy:** Does its organization resemble the proposed biological process in a specified, testable way?
3. **Biological evidence:** Is there evidence that the modeled process corresponds to the actual biological mechanism?

Also distinguish component functionality from integration:
- mechanism functional;
- mechanism integrated with valid upstream inputs;
- biological interpretation supported.

Never let an oracle-triggered downstream success be described as a validated integrated biological mechanism.

## 7. Questions for the other AI

Please answer each question explicitly, citing repository paths/ledger rows where possible. Distinguish direct evidence, inference, and new proposal. Do not simply agree with the handoff.

1. **U64h source-grounding:** What exact U64h closeout or preregistration supports doing F1 before F2? What does F1 actually measure, and what does it not measure? If the source does not specify this, say so.
2. **Sensor failure interpretation:** Given `ORACLE-ONLY`, 0/20 valid `senMax`, 0/20 valid `senPick`, and 8/20 `senMargin` with mean false-alarm rate 0.65, what conclusions are justified? Which explanations remain live (threshold, calibration, input distribution, missing representation, other)?
3. **Positive controls:** Design a minimal U64h follow-up that can separately establish positive-control activation, stable-condition silence, graded response, change-magnitude tracking, and independent replication. Define the unit of replication and prevent streams within a trunk from masquerading as independent replicates.
4. **Signal ontology:** Operationally distinguish sensory prediction error, contextual/model error, novelty, and uncertainty in this model. What observable variables would separate them? Could one scalar legitimately represent more than one, and how would that be tested?
5. **U58 implication:** Does the 20-trunk v1.5 result support “contextual representation is missing” or only “the current context detector fails”? What alternative architectural explanations remain? Be precise about the difference between a failed detector and absent representation.
6. **U57/U59 mechanism:** What does the relative-vs-absolute result establish? What does it not establish about gradients? Propose measurements that distinguish diminishing gradients, gradient conflict, uninformative residuals, architecture, and optimization dynamics.
7. **U64e/U64h integration:** What evidence would be required before calling reset plus sensor an integrated regulatory mechanism? Specify the gating logic for interpreting downstream gain.
8. **U67 biological fidelity:** What is the exact modeled analogue of synaptic tagging, the tag lifetime, the capture signal, and the selective-capture control? How can the strong-event signal be independently validated rather than oracle supplied?
9. **U68/U69 prioritization:** What are the actual preregistered hypotheses, controls, and current statuses for U68 and U69? Which dependencies require a validated sensor, and which can be tested independently?
10. **WANT arithmetic:** Re-derive the empty intersection from v1.3 using the frozen definitions. Confirm the strict critical bound. Identify any hidden assumption in the assessment's use of `maxMargin`.
11. **H1 anti-fitting:** Propose a calibration/validation split, preregistered quantile choice, robustness checks, and distribution-shift tests. How will you prevent quantile selection from being driven by desired ASK rate?
12. **Entropy interpretation:** What exactly does the v1.3 entropy measure? What would be needed to claim calibrated uncertainty rather than evidence-score dispersion?
13. **WANT and biological sensor separation:** How can WANT be used as instrumentation without circularly validating the sensor it observes? What independent ground truth or intervention is needed?
14. **Research priority:** If you had to select one next biological experiment, what would it be, why, and what result would change your mind? State what should not be run yet.
15. **Governance:** What repository preregistration, battery, countersign, owner authorization, compute, and no-push constraints apply? Do not infer permission to run or push from this note.

## 8. Expected quality of the response

A good response will:
- identify which statements above are directly supported by repository evidence;
- correct any misreading using exact source paths and primary ledgers;
- preserve negative results and uncertainty;
- separate computational function from integration and biological evidence;
- propose discriminating experiments, not just more thresholds;
- state what evidence would falsify its preferred explanation;
- avoid inventing statuses, numbers, biological correspondences, or permission to execute.

## 9. Source map in the uploaded repository

Start with these files:
- `src/evidence/synthesis/biological-prerequisite-audit-reconciliation.md`
- `src/evidence/synthesis/biological-audit-reviewer-reply-2026-11-27.md`
- `src/evidence/decomp/d-newai-self-u64h-verdict.json`
- `src/evidence/synthesis/want-assessment-2026-11-30.md`
- `src/CHATLOG.md` — entry `2026-11-30 WANT thoughts — FULL LOG`
- `src/evidence/u71/u71-wantmouth-live-walkthrough-v2.md` — especially §7 file map
- `src/RESULTS_INDEX.md` — verify current experiment statuses and result labels

Important: this note is a handoff interpretation. It does not supersede frozen specs, preregistrations, closeouts, ledgers, or the repository's execution governance.
