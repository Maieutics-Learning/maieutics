# Stage 1.5 fused-builder v1.0 — battery adjudication (2026-12-20)

Owner orders, verbatim (chat): track pick (2026-12-20) — "Claim-grade fused builder — freeze 'wfA explorer + builder vote' as a citizen and run it through a proper calibration gate (its own prereg)"; battery order (2026-12-20) — "Battery and then countersign?". Executed complete-all-attemptable, mirroring the v0.9-confirmatory battery (same prompts, same pool sources, same waivers-only-if-unreachable discipline). Unlike v0.9conf, this battery runs **before** countersign (owner's stated order), so an adopted patch would still have been possible pre-countersign — none was adopted (rulings below).

Artifact: `stage1.5-fused-builder-calibration-prereg-v1.0-DRAFT.md` (6053 chars). All raws saved verbatim to evidence BEFORE any extraction (house §3), via `page_eval` resultPath / pool `generate` calls on the exact artifact bytes (6053 chars verified both sides). Hashes below are djb2 over each raw file's contents (tool-reported at save).

| Leg | Raw file | Result |
|---|---|---|
| Leg1 reconstruction (`generateText`, neutral) | `stage1.5-fusedv10-battery-leg1-raw.json` (10090B, hash bb667f36) | Faithful through §1 mid-sentence, then truncated at generation cap (2937 chars output) |
| Leg3 rival (`generateText`, hostile) | `stage1.5-fusedv10-battery-leg3-raw.json` (9854B, hash e1b23986) | VERDICT: PARTIAL, 6 findings |
| Groq rival/alternative-explanation (`openai/gpt-oss-20b`, maxTokens 12000, <600-word cap) | `stage1.5-fusedv10-battery-groq-raw.json` (3228B, hash 37d337cc) | ok:true, wallMs 5308.15, completionTokens 3921, VERDICT: PARTIAL, 5 findings |
| Gemini audit attempt 1 (`gemini-flash-latest`, maxTokens 3000) | `stage1.5-fusedv10-battery-gemini-raw.json` (868B, hash eef16758) | ok:false, reason "timeout>60000ms", wallMs 60003.66 |
| Gemini attempt 2 (`gemma-4-26b-a4b-it`, maxTokens 3000) | `stage1.5-fusedv10-battery-gemini-gemma-raw.json` (873B, hash f8df2b43) | ok:false, reason "timeout>60000ms", wallMs 60006.60 |
| OpenRouter red-team attempt 1 (`liquid/lfm-3-1.7b:free`, maxTokens 4000) | `stage1.5-fusedv10-battery-openrouter-raw.json` (691B, hash a43a5cdb) | ok:false, reason "no-text finish=length", wallMs 12361.29 |
| OpenRouter retry (`openai/gpt-oss-20b:free`, maxTokens 4000) | `stage1.5-fusedv10-battery-openrouter-retry-raw.json` (676B, hash 48d27df0) | ok:false, reason "http-404", wallMs 369.85 |
| Hugging Face review attempt 1 (`ibm-granite/granite-4.2-3b`, maxTokens 2000) | `stage1.5-fusedv10-battery-huggingface-raw.json` (685B, hash 95e12b31) | ok:false, reason "not supported by any provider you have enabled", wallMs 500.55 |
| HF retry (`meta-llama/Llama-3.1-8B-Instruct`, maxTokens 2000) | `stage1.5-fusedv10-battery-huggingface-retry-raw.json` (765B, hash e9124c55) | ok:false, reason "inference-blocked: 402 Purchase pre-paid credits…", wallMs 243.17 |

Defined owed legs for this track (mirroring v0.9conf §7): Gemini (Leg2) and OpenRouter/other-provider (Leg4). Groq (vault-keyed) completed here as the independent other-provider leg; Hugging Face attempted additionally, not a defined leg. All pool calls used browser vault keys via `src/pool/sources/*`; no key material appears in any raw. The §7-style election (COMPLETE-or-WAIVE per unreachable leg) is recorded for the owner in the countersign document — no waiver inferred by the agent.

## Leg1 ruling — PASS as reconstruction, PARTIAL as file

Faithful and exact on the portion produced (2937 chars, truncated mid-sentence in §1 at "**wfA** exactly as v0.9 draft §2 (salt " — the established Leg1 cap pattern): owner-order status, Bonus hashes `56c4da82`/`f9fdf653` with exact paired records, predecessor verdicts incl. Stage 1 PASS `ed548662` and Stage 1.5 PASS `3068a86d`, bars unchanged (34/40; confirmatory p<.01 AND ≥16/20), fresh blocks 10001–1040 / 11001–11020, spent-seed list, claim label (new system claim, v0.3/v07conf not reopened), frozen components (graph `068a7f88`, sourceHash `abde4681`, T*=48, P0). No discrepancy found in the reconstructed portion. §§2–4 tail not reconstructed in-output due to cap. 0 changes.

## Leg3 rulings (6 findings, VERDICT: PARTIAL)

1. **Selection bias / winner's curse (Fatal: no) — REJECT as a patch; priced, affirms design.** Exactly as the draft's rationale states: candidate frozen *before* the calibration block by owner order; fresh-seed calibration + fresh-seed confirmatory at the unchanged bar is the priced protection.
2. **Leakage (Fatal: no) — REJECT; affirms.** Seed blocks disjoint and spent-list documented (verified in Leg1 reconstruction).
3. **Power / bar attainability (Fatal: yes) — REJECT as a patch; priced residual.** The concern (bonus effect sizes +0.015…+0.035 likely overestimated; 34/40 on two contrasts demanding) is precisely what a calibration gate on fresh seeds measures. Lowering or re-deriving the bar from exploratory blocks would be a bar move — banned by house rules and by this draft's frozen text. If the true effect is too small, the correct outcome is STOP, recorded as such.
4. **Rig/control logic (Fatal: no) — REJECT; affirms.** Same-builder donor isolation + R1 permutation rig as frozen.
5. **Donor-band dependence on calibration variance / band drift (Fatal: yes) — REJECT as a patch.** Same ruling family as v0.9conf Leg3 findings 1/5 and Groq finding 1: bands are estimated from a *disjoint* calibration block (10001–1040) and applied to fresh confirmatory seed controls (11001–11020) on the frozen mean-of-20 predictive basis adopted in v0.9 — the construction that fixed v0.7conf's undercoverage. An independent band-estimation block is a new design (new version), not a patch; the residual is priced on record.
6. **Claim label vs gates (Fatal: no) — REJECT; affirms.** Label is the frozen configuration claim; gates test exactly that configuration through the identical fused builder.

## Groq rulings (5 findings, VERDICT: PARTIAL)

Strongest rival explanation named: majority-vote variance reduction rather than a "novel fused-builder mechanism."

1. **Missing gated wfA-BVOTE vs wfA-B13 baseline (Fatal: no) — REJECT as a patch.** The claim label (frozen §Claim framing) is a *configuration* claim — wfA + BVOTE beats the comparator through the same fused builder — not a component claim that BVOTE > B13. Component attribution has its own precedent ruling (v0.7conf Leg3 finding 6 / Groq findings 1–3: configuration claim, gates test the configuration). The cleaner descriptive anchor contrast (candidate vs wfA-B13 paired, report-only) is already in §3. Gating the component would be a different claim needing its own prereg. Priced residual on record.
2. **Over-fitting to calibration seeds (Fatal: no) — REJECT; affirms.** Reviewer confirms the design contains the killer test (fresh confirmatory block 11001–11020 at p<.01 AND ≥16/20).
3. **Exploration bias / no cross-explorer test (Fatal: no) — REJECT as a patch.** One citizen frozen by owner order (wfA); cross-explorer attribution (nb-BVOTE vs nb-B13 etc.) is Bonus territory already measured descriptively (Bonus 5), not this claim.
4. **Majority-vote vs random baseline (Fatal: no) — REJECT as a patch; priced.** The rig R1 permuted-label control (99 reps through the fused builder's voted labels) is the frozen shuffled-correspondence null; a random-vote builder is a different comparator class and would be a new design element. Donor validity on fresh seeds is the confirmatory protection.
5. **Arbitrary 34/40 threshold, no sensitivity analysis (Fatal: no) — REJECT.** The bar is the frozen house bar (v0.3→v0.9 lineage, unchanged through seven rounds); varying it to assess "stability of the PASS outcome" is bar shopping, banned. Calibration reports the exact wins/dz so the margin is inspectable without moving anything.

## Waived legs rulings

- **Gemini (defined Leg2): WAIVED-candidate unreachable-usable:** two attempts, two models (`gemini-flash-latest` timeout>60000ms wall 60003.66; `gemma-4-26b-a4b-it` timeout>60000ms wall 60006.60). Transport reached the API; no usable text. Attempt failures, not review verdicts. Election recorded for owner at countersign.
- **OpenRouter (defined Leg4): WAIVED-candidate unreachable-usable:** attempt 1 no-text finish=length (wall 12361.29); retry http-404 (wall 369.85). The other-provider slot is nonetheless satisfied by the completed Groq leg (v0.9conf precedent).
- **Hugging Face (additional, not defined): WAIVED-candidate unreachable:** model not enabled on the account; retry inference-blocked 402.

## Score and stop rule

Battery on this artifact: Leg1 faithful (truncated at cap, 0 discrepancies), Leg3 PARTIAL 6 findings (2 fatal as priced residuals, remainder rejecting/affirming), Groq PARTIAL 5 findings (1 strongest-rival as priced component-attribution residual, remainder rejected/affirming) — **0 spec changes adopted**. Pool legs: Groq COMPLETE; Gemini/OpenRouter/HF unreachable after documented attempts (election for owner at countersign). This is one barren round on the draft text (no adoptable patch); no further battery round is owed before countersign. Any future textual patch = new version + fresh battery + fresh countersign.

Status: DRAFT battery-complete, **NOT countersigned, NOT FIRED**. Next in chain per owner order: countersign document (prepared unsigned; §7-style election recorded for the owner) → owner countersign → calibration driver written + parse-checked (constructed only, NOT run) → separate explicit fire order for the calibration sweep.
