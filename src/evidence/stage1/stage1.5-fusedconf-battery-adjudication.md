# Stage 1.5 fused-builder v1.0-confirmatory — battery adjudication (2026-12-20)

Owner order, verbatim (chat 2026-12-20): "battery ? countersign" — executed battery first on the uncountersigned confirmatory draft, countersign document prepared unsigned after (owner's stated order, mirroring the calibration-track sequence). Complete-all-attemptable, same prompts/pool sources/waiver discipline as the calibration battery and v0.9conf.

Artifact: `stage1.5-fusedv10-confirmatory-prereg-DRAFT.md` (4753 chars). All raws saved verbatim to evidence BEFORE any extraction (house §3), via `page_eval` resultPath / pool `generate` calls on the exact artifact bytes (4753 chars verified both sides). Hashes are djb2 over each raw file's contents (tool-reported at save).

| Leg | Raw file | Result |
|---|---|---|
| Leg1 reconstruction (`generateText`, neutral) | `stage1.5-fusedconf-battery-leg1-raw.json` (8798B, hash 82d708d2) | Faithful through §2 rig line, then truncated at generation cap (3006 chars output) |
| Leg3 rival (`generateText`, hostile) | `stage1.5-fusedconf-battery-leg3-raw.json` (8517B, hash e2502e18) | VERDICT: REJECT, 6 findings |
| Groq rival/alternative-explanation (`openai/gpt-oss-20b`, maxTokens 12000, <600-word cap) | `stage1.5-fusedconf-battery-groq-raw.json` (3848B, hash f83feb5) | ok:true, wallMs 5676.74, completionTokens 4531, VERDICT: PARTIAL, 6 findings |
| Gemini audit attempt 1 (`gemini-flash-latest`, maxTokens 3000) | `stage1.5-fusedconf-battery-gemini-raw.json` (861B, hash 19fb70b1) | ok:false, reason "timeout>60000ms", wallMs 60003.86 |
| Gemini attempt 2 (`gemma-4-26b-a4b-it`, maxTokens 3000) | `stage1.5-fusedconf-battery-gemini-gemma-raw.json` (964B, hash 199ae4bf) | ok:false, reason "currently experiencing high demand", wallMs 1109.50 |
| OpenRouter red-team attempt 1 (`liquid/lfm-3-1.7b:free`, maxTokens 4000) | `stage1.5-fusedconf-battery-openrouter-raw.json` (684B, hash 9a224144) | ok:false, reason "no-text finish=length", wallMs 12766.75 |
| OpenRouter retry (`openai/gpt-oss-20b:free`, maxTokens 4000) | `stage1.5-fusedconf-battery-openrouter-retry-raw.json` (668B, hash d1492cd5) | ok:false, reason "http-404", wallMs 294.01 |
| Hugging Face review attempt 1 (`ibm-granite/granite-4.2-3b`, maxTokens 2000) | `stage1.5-fusedconf-battery-huggingface-raw.json` (676B, hash bdf2d999) | ok:false, reason "not supported by any provider you have enabled", wallMs 533.10 |
| HF retry (`meta-llama/Llama-3.1-8B-Instruct`, maxTokens 2000) | `stage1.5-fusedconf-battery-huggingface-retry-raw.json` (756B, hash fdaa3cdb) | ok:false, reason "inference-blocked: 402 Purchase pre-paid credits…", wallMs 271.06 |

Defined owed legs: Gemini (Leg2) and OpenRouter/other-provider (Leg4). Groq (vault-keyed) completed as the independent other-provider leg; HF additional, not defined. No key material in any raw. Pool-leg election recorded for the owner in the countersign document — no waiver inferred.

## Leg1 ruling — PASS as reconstruction, PARTIAL as file

Faithful and exact on the portion produced (3006 chars, truncated mid-§2 at the rig line — established cap pattern): status/predecessor hashes (`26332a95`, `3068a86d`, `ed548662`, bonus hashes), bars unchanged (p<.01 AND ≥16/20), seeds 11001–11020, claim label incl. the no-component-superiority sentence, §1 frozen config (wfA salt 11, nb 2, rand 3, BVOTE/`alignAndVote` frozen tie rules, B13 pair set, R1 99 reps, twin seed 20261216), §2 H1 exact-permutation form. The §3 band constants/mulberry32 basis and §4 chain were beyond the cap, not reconstructed in-output. No discrepancy in the produced portion. 0 changes.

## Leg3 rulings (6 findings, VERDICT: REJECT)

1. **Post-hoc selection / winner's curse (Fatal: yes) — REJECT as a patch; priced residual, design already contains the protection.** The candidate was frozen by owner order *before* the calibration block (10001–1040, fresh at freeze), passed the unchanged 34/40 gate there, and only then froze verbatim for these disjoint confirmatory seeds (11001–11020, never scored). Selection from exploratory bonuses is disclosed in §4 verbatim. This is the identical ruling family as v0.9conf Leg3 finding 1: the fresh-seed bar at unchanged thresholds is the protection; "a priori voided" overstates — the confirmatory seeds and gates were locked before any confirmatory scoring existed.
2. **Architectural leakage (Fatal: no) — REJECT.** Architecture development on prior blocks is the preregistered development path (bonuses → calibration prereg → confirmatory); scoring on fresh seeds has no per-seed or per-outcome tuning. Single-graph scope is the track-wide frozen scope, named in every predecessor.
3. **Power / regression to the mean (Fatal: yes) — REJECT as a patch; priced.** Calibration winsNN landing exactly at 34/40 is on record (§4). If the true win rate regresses, the confirmatory outcome is STOP/FAIL — the correct, predeclared verdict, not a design defect. Softening the bar would be a bar move.
4. **Rig logic (Fatal: no) — REJECT; affirms** (reviewer confirms R1 sound).
5. **Donor-band basis mismatch (Fatal: yes) — REJECT with factual correction.** The bands are NOT a bootstrap of the 40-control mean: each resample draws 20 controls with replacement and takes their mean (mean-of-20 basis, mulberry32(20261220), §3) — the sampling unit matches the confirmatory control's n=20 by construction. This is diagnosis option B adopted in v0.9 precisely to fix the v0.7conf mean-of-40-band undercoverage. The residual 5%-false-outside-per-arm property is the frozen validity convention; a breach voids the claim (v0.7conf precedent — the gate working, not noise-patching).
6. **Claim label vs gates (Fatal: yes) — REJECT.** The draft's claim (§Claim) is explicitly the *configuration* claim and explicitly asserts nothing about vote-vs-B13 component superiority. Gates test exactly the labelled configuration through the identical fused builder (v0.7conf component-attribution precedent). The reviewer attacks a component claim the text disavows.

## Groq rulings (6 findings, VERDICT: PARTIAL)

Strongest rival: post-hoc candidate selection (winner's curse) as the explanation for a PASS.

1. **Post-hoc candidate selection (Fatal: yes) — REJECT as a patch.** Selection procedure *was* pre-specified: calibration prereg §4 froze the chain (single owner-ordered candidate → unchanged gate on fresh block → PASS freezes verbatim for confirmatory). The "blind candidate list" killer test is a different design (a tournament), which this track deliberately is not — the tournament was the report-only bonuses, and its winner's-curse risk is priced by two fresh blocks at unchanged bars.
2. **Seed independence (Fatal: no) — REJECT; affirms** (contains the test; disjointness stated §Status).
3. **Band width 95% too wide (Fatal: no) — REJECT.** Note Leg3 finding 5 argues the opposite (too narrow) — the two cannot both be patched; 95% predictive is the frozen v0.9 convention and tightening/widening now would be a bar move.
4. **≥16/20 threshold too permissive (Fatal: no) — REJECT.** Bar unchanged since v0.3 lineage; gate is conjunctive (≥16/20 AND exact p<.01). Raising to 18/20 post-hoc is a bar move in the other direction.
5. **Exact permutation implementation risk (Fatal: no) — PARTIAL, documentation/driver-checklist only.** §2 already specifies the exact form (one-sided paired sign-flip, all 2^20 assignments, observed included). Recorded as a driver-build checklist item: independent recomputation of the permutation p at driver/closeout audit (frozen driver pattern from v0.7conf). No spec change.
6. **Novelty / component comparison (Fatal: no) — REJECT.** Novelty is not asserted; the claim is the configuration's predictive superiority through the same builder. Component-vs-fusion comparison stays descriptive (calibration anchor contrast filed).

## Waived legs rulings

- **Gemini (defined Leg2): WAIVED-candidate unreachable-usable:** attempt 1 timeout>60000ms (wall 60003.86); attempt 2 high-demand rejection (wall 1109.50). Election for owner at countersign.
- **OpenRouter (defined Leg4): WAIVED-candidate unreachable-usable:** finish=length (wall 12766.75); retry http-404 (wall 294.01). Other-provider slot satisfied by completed Groq leg.
- **Hugging Face (additional): WAIVED-candidate unreachable:** not-enabled; retry 402.

## Score and stop rule

**0 spec changes adopted; 1 driver-checklist item** (independent permutation-p recomputation at driver audit). Leg1 faithful-truncated 0 discrepancies; Leg3 REJECT/6 (fatal findings: selection + power priced, band-basis factually corrected, label finding attacks a disavowed claim); Groq PARTIAL/6 (fatal selection finding rejected as priced/by pre-specified chain; remainder rejected/checklist/affirming). Pool: Groq COMPLETE; Gemini/OpenRouter/HF unreachable after documented attempts. One barren round; no further battery owed before countersign. Any textual patch = new version + fresh battery + fresh countersign.

Status: BATTERY COMPLETE, **NOT countersigned, NOT FIRED**. Next: owner countersign (+ pool election) → confirmatory driver parse-check (constructed-only, NOT run) → separate fire order.


## Owner-ordered retry (2026-12-20)

Owner: "try it once more and then waive". One further attempt per unreachable leg, raws verbatim first: Gemini attempt 3 timeout>60000ms (wall 60008.97, raw hash 1a902620); OpenRouter attempt 3 no-text finish=length (wall 18016.41, hash 4bb8f9d4); HF attempt 3 not-enabled (wall 541.74, hash 23f8c48). All failed again; election then executed WAIVED in countersign Addendum 2. No battery ruling above changes.
