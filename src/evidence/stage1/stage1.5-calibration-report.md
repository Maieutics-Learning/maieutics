# Stage 1.5 calibration closeout

Recorded 2026-12-17. Status is calibration completed with protocol defects requiring resolution before countersigning the experimental wave.

## Authorization and scope

The owner ordered “alright, run the calibration then, (please refresh your memory on agents-augment, and your memory records as well)”. This covers the disjoint-seed calibration requested by the battery-amended v0.2 draft. The primary experimental wave remains pending countersign and its fire order. Stage 1 retains its recorded v4.0 PASS.

## Reproduction and artifacts

Run each script as an async function body with a workspace `fs` argument. Both scripts read their dependencies from `src/evidence/stage1/`. For example, construct an AsyncFunction with parameter `fs`, supply the script text as its body, and await its returned object. Serialize the returned object as JSON to the matching ledger path. The audit requires the original calibration JSON to exist first.

| Artifact | Purpose |
|---|---|
| `stage1.5-calibration.js` | Original executed calibration implementation |
| `stage1.5-calibration.json` | Original immutable result, canonical hash `2b9edc28` |
| `stage1.5-calibration-audit.js` | Post-execution reproduction, historical identity check, and donor diagnostic |
| `stage1.5-calibration-audit.json` | Audit result, canonical hash `5f341fe0` |
| `stage1-driver-v4.0.js` | Frozen graph, traversal, and D2 spectral source |
| `stage1-wave1-v4.json` | Historical trace hashes used for identity verification |
| `stage1.5-mini-prereg-v0.2-DRAFT.md` | Draft being calibrated |

All paths in this table are relative to this report's directory. No compilation is needed. The implementation is dependency-free JavaScript. Later experimental construction must resolve the issues below, freeze the complete driver and countersign version, and then execute under the existing fire chain. Calibration alone licenses no next-stage construction.

**Verified.** The original calibration was run twice with identical complete returned JSON, then reproduced in the live preview with the same canonical hash. The audit reproduced the original JSON exactly and was itself run twice with identical complete returned JSON. Historical traversal identity matched all **120/120** saved 48-move trace hashes across 20 seeds and six original/twin arms. Historical identity checks compute traces only. They produce no new Stage 1.5 wave scores. The graph hash remains `068a7f88`.

## Methods actually executed

- Calibration seeds are 401–420, with all three frozen exploration policies and their original salts. Each case has 48 initial moves. A separate ordinary 25-move continuation supplies a stability reference.
- Case order is shuffled independently within each seed and policy names are removed from stored case rows. No inter-arm H1 contrast or H2 experimental verdict is computed. The script necessarily knows policy identities to generate trajectories. This is pooled arm-blind analysis, with the source available for inspection.
- Graph/traversal helpers and the full D2 spectral helper block are extracted verbatim from the frozen Stage 1 driver. The evidence-only builder reconstructs the sparse graph from door lists of entered rooms. Frontier-to-frontier edges are absent. The spectral routine sees visited and observed frontier IDs in discovery order. Frontier pair predictions use the draft's visited-neighbor plurality rule and discovery-order tie break.
- The builder function is constructed separately from the graph and scorer closure. It receives a deeply frozen object with exactly `trace,counts,order,doors`. Runtime assertions check evidence support and counts. This is an accidental-data-access audit. JavaScript code isolation here does not constitute a general security sandbox.
- The scorer aligns visited spectral groups with planted clusters by maximum agreement over six permutations, taking the first permutation on ties. This was an implementation choice needed to define a mispredicted frontier cluster. The draft had left alignment unspecified. The scorer alone receives truth.
- Twin checks cover traversal, initial pair predictions, selected surprise room and origin, and the refit predictions used by the stability reference.
- For the stability reference, the earliest discovered frontier room supplies a reference true cluster. Pairs involving that cluster are excluded. Remaining initial pair IDs stay fixed while predictions are compared before and after ordinary continuation. Empty case references are omitted within seed and case losses are averaged per seed before resampling seeds.
- The script selects possible surprise rooms but performs no forced surprise traversal. Its ordinary continuation differs from the E2 intervention.

## E1 probe feasibility

**Observed.** All **60/60** calibration cases have a frontier probe set containing both same-cluster and cross-cluster pairs. Empty cases are **0/60** and single-class/empty degenerate cases are **0/60**. All 20 seeds are usable across all three policies. This supports the proposed E1 probe definition on these calibration seeds. It provides no estimate of the future H1 inter-arm effect.

## Shuffle-control defect and explicit erratum

**Retracted interpretation.** ~~The original ledger's `shuffled.sameGraphDonorMean` measures a different-seed donor control.~~ The stored value **0.8713918398758094** is the pooled accuracy of real calibration cases. The field was mislabeled. The original script and ledger retain their executed bytes, and the audit records this correction explicitly.

**Observed in the subsequent audit.** A literal different-seed donor diagnostic pairs each recipient seed with the next calibration seed cyclically, at the same independently shuffled case slot. Donor room IDs retain their meaning in the same fixed maze. The donor predicts on recipient visited-by-frontier pairs only when both IDs have donor model assignments. Across **60 cases**, empty support is **0**, mean retained support fraction is **0.8188755602201077**, and mean accuracy on supported pairs is **0.8870397588642173**. Per-case counts and scores are in the audit ledger. Support differs across cases, so this diagnostic supplies neither the original preregistered test nor a matched-support effect estimate.

**Inferred.** Changing traversal seed within the same maze preserves useful structural evidence about shared room IDs. The draft's requirement that this mismatch fall to chance therefore cannot diagnose leakage as written. Wave implementation needs a control that explicitly destroys the evidence–truth correspondence while specifying support and marginals.

**Observed diagnostic proposal.** The original calibration additionally applied independent uniform room-ID permutations when scoring cyclic different-seed donor models. There were **999** replicates, each averaging all **60 cases** over donor-owned probe support. The observed null mean is **0.5654720636937062** and its central empirical 95% interval is **[0.5592973663821248, 0.5713519877415719]**. The analytic expectation is **0.5654493255947158**. For distinct permuted IDs in three equally sized groups, the same-cluster probability is 15/47. The prediction-positive fraction determines the expected accuracy, explaining its non-50% baseline.

This room permutation is an added control proposal. It was absent from the draft's different-seed-only prescription. The interval describes 60-case pooled means under this particular diagnostic. A future per-arm gate averages 20 seeds. Its acceptance procedure and any multiple-control handling require explicit definition and appropriate calibration before freezing. The pooled interval must not be copied into that gate.

## H2 feasibility and stability reference

**Observed.** No mispredicted frontier room exists in **12/60** cases. Those cases already have a zero/non-win convention in the draft. A surprise exists but the unaffected pair set is empty in **1/60** cases. Unmapped cases are **0/60**. Ordinary-continuation stability references contain pairs in **59/60** cases, yielding valid seed-averaged reference losses in **20/20** seeds.

The mean frozen-minus-refit reference accuracy is **−0.053057133163944684**. A one-sided 95th-percentile bootstrap of seed-mean loss, using **9999** resamples and clipping the candidate tolerance below at zero, returns **0** in `nonDegradation.proposedMeanLossMargin`.

**Qualification.** That zero is a property of this ordinary-continuation reference and chosen calculation. It establishes no H2 noninferiority tolerance. The reference uses a different target-cluster selection and receives no forced surprise. A tolerance requires a scientific interpretation, an exact noninferiority decision procedure, and calibration matching the intervention. The affected-pair improvement gate was not evaluated.

## Items to resolve before experimental countersign

1. Replace the different-seed-only chance prescription with an explicit correspondence-destroying control. Fix recipient/donor support, missing-prediction handling, aggregation unit, and acceptance rule. Recalibrate the selected rule at the actual gate's 20-seed sample size.
2. Specify surprise access. The selected frontier door may be remote from the mouse's final position. The draft permits one forced observation followed by 24 ordinary moves, but supplies no routing or observation-transport rule. Decide how to reach the door, which observations/counts accrue during access, how moves are charged, and how policy state and step-keyed randomness resume. A proposed option is deterministic known-edge routing with separately charged travel. It remains a proposal.
3. Freeze the scorer's cluster-alignment and tie rules for choosing a misprediction. The implemented maximum-agreement convention is disclosed above for review.
4. Fix original affected/unaffected pair identities for H2 and specify the empty-unaffected convention. Decide how that case contributes to all tests and denominators before execution.
5. Define the update operator and comparator relationship. The current builder is a full spectral refit. Reusing it after new evidence makes the updated system rebuild-equivalent by construction. A stronger revision claim would need a separately defined update mechanism.
6. Calibrate the final H2 intervention and noninferiority decision procedure after those choices. The present ordinary-continuation result remains a stability diagnostic.
7. Complete the remaining countersign decisions D3/D5 and the owed independent-provider review or owner waiver. Freeze the report-only second-graph configuration with the experimental driver. The second graph was outside this primary-graph calibration.

## Disposition

E1 feasibility and reproducibility checks completed successfully. Calibration also exposed an invalid chance-control premise and incomplete H2 intervention and noninferiority definitions. The original measurements, explicit errata, and audit are filed together. The draft remains uncountersigned and the experimental H1/H2 verdict remains pending. Session files are unpushed after the recorded GitHub tip `ec75ae0857d031be1613f7a8acb7be83725100fc`.
