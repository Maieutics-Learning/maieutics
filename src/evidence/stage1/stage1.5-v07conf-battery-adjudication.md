# Stage 1.5 v0.7-confirmatory — battery adjudication (2026-12-17)

Owner orders, verbatim (chat, 2026-12-17): countersign — "countersigned what did we learn?"; battery/§7 election — "complete all that you can complete and have access to".

Artifact: `stage1.5-v07-confirmatory-prereg-DRAFT.md` (6997 chars), countersigned version (see `stage1.5-v07-countersign.md`). Countersigned after the draft was presented but before this battery ran; the battery obligation was explicitly not waived by that countersign. This battery cannot patch the countersigned text; an adopted patch would require a new version + fresh countersign. All raws saved verbatim to evidence BEFORE any extraction (house §3), via `page_eval` resultPath against the pool/`generateText` on the exact artifact bytes (6997 chars verified both sides).

| Leg | Raw file | Result |
|---|---|---|
| Leg1 reconstruction (`generateText`, neutral) | `stage1.5-v07conf-battery-leg1-raw.json` (7167B, hash 44a3afaf) | Faithful through §3 evidence/builder start, then truncated at generation cap |
| Leg3 rival (`generateText`, hostile) | `stage1.5-v07conf-battery-leg3-raw.json` (6308B, hash 13d24f54) | VERDICT: REJECT, 5 findings |
| Gemini math/implementation audit attempt 1 (`gemini-flash-latest`, maxTokens 3000) | `stage1.5-v07conf-battery-gemini-raw.json` (304B, hash 7e898389) | ok:false, reason "timeout>60000ms", wallMs 60002 |
| Gemini attempt 2 (`gemini-flash-latest`, maxTokens 2000) | `stage1.5-v07conf-battery-gemini-retry-raw.json` (409B, hash 7470f8a1) | ok:false, reason "This model is currently experiencing high demand…", wallMs 10559 |
| Gemini attempt 3 (`gemma-4-26b-a4b-it`, maxTokens 3000) | `stage1.5-v07conf-battery-gemini-gemma-raw.json` (407B, hash b2648da4) | ok:false, same high-demand reason, wallMs 812 |
| Groq rival/alternative-explanation attempt 1 (`openai/gpt-oss-20b`, maxTokens 4000) | `stage1.5-v07conf-battery-groq-raw.json` (376B, hash d894c4fe) | ok:true but outputs empty (4000 completion tokens spent reasoning) — no usable text |
| Groq retry (maxTokens 12000, <600-word cap added) | `stage1.5-v07conf-battery-groq-retry-raw.json` (4128B, hash f5e6bde3) | ok:true, wallMs 11538, completionTokens 9104, VERDICT: PARTIAL, 7 findings |
| OpenRouter red-team attempt 1 (`liquid/lfm-3-1.7b:free`, maxTokens 4000) | `stage1.5-v07conf-battery-openrouter-raw.json` (314B, hash e5e40e63) | ok:false, reason "no-text finish=length", wallMs 23938 |
| OpenRouter retry (`openai/gpt-oss-20b:free`, maxTokens 4000) | `stage1.5-v07conf-battery-openrouter-retry-raw.json` (314B, hash ef5c8de2) | ok:false, reason "http-404", wallMs 404 |
| Hugging Face review attempt 1 (`ibm-granite/granite-4.2-3b`) | `stage1.5-v07conf-battery-huggingface-raw.json` (396B, hash 3dd0e1b7) | ok:false, reason "The requested model … is not supported by any provider you have enabled." |
| Hugging Face retry (`meta-llama/Llama-3.1-8B-Instruct`) | `stage1.5-v07conf-battery-huggingface-retry-raw.json` (492B, hash 94d11c17) | ok:false, authOk:true, reason "inference-blocked: 402 Purchase pre-paid credits…" |

Defined §7 owed legs for this prereg: Gemini (Leg2) and OpenRouter/other-provider (Leg4). Groq (vault-keyed, run in v0.3) completed here as the independent other-provider leg; Hugging Face was attempted additionally and is not a defined leg. All pool calls used the browser vault keys via `src/pool/sources/*`; no key material appears in any raw.

## Leg1 ruling — PASS as reconstruction, PARTIAL as file

Faithful and exact on the portion produced: §1 evidence-table rows (hypothesis, mechanism, baseline, controls, primary metric, failure criteria incl. degenerate=0, replication, generalisation primary graph `068a7f88`, limitations incl. disclosed B11 selection, next-stage permission), basis (v0.7 sweep hash `fcebf673`, B11 36/40), §2 bench verbatim (48 nodes 3×16, p_in .22/p_out .022, seeds 1001–1020, salts nav=1/nb=2/rand=3, T*=48, policy definitions), §3 evidence object. Truncated mid-sentence in §3 ("any adj/label access aborts = VO") by the generation cap — the established Leg1 pattern (v0.1/v0.3) — so the B11 parameter detail, §4 bands/rep formulas, H2 rules, and §5 checklist tail were not reconstructed in-output. No discrepancy found in the reconstructed portion. 0 changes.

## Leg3 rulings (5 findings, VERDICT: REJECT)

1. **Selection bias / winner's curse (Fatal: yes) — REJECT as a patch; priced residual already on record.** Selection is disclosed in the draft Limitations ("supplied/selected by us from calibration sweep — selection disclosed; fresh confirmatory seeds + unchanged bars are the protection") and in the v0.7 closeout caution. Pre-specifying B11 before any sweep is impossible after the fact; a held-out-graph criterion would rewrite the frozen primary-graph-only scope. The confirmatory design prices exactly this: if B11 was block luck, H1 fails at unchanged bars on fresh seeds and the claim dies. No text change adopted.
2. **Power: n=20, p<.01 (Fatal: no) — REJECT.** The gate is the exact one-sided sign-flip over paired diffs (all 2^20 assignments, observed included), not a binomial sign tail; attainability and the binding ≥16/20 sign bar were adjudicated identically for v0.3 (Stage 1 v4 passed the same form at 19/20). The 34/40 calibration potency gate is the predeclared power protection (selected config dz 1.12). n≥100 or p→.05 is bar-moving post-countersign — rejected.
3. **Donor-band circularity: cyclic next-seed donor + "calibration-v2 quantile" undefined (Fatal: yes) — REJECT/PARTIAL-split.** Cyclic same-arm donor is the frozen v0.3 E3 convention carried into §4 E3 verbatim-as-adapted; confirmatory seeds are independent streams (1001–1020, salts fixed) and no periodicity mechanism is named — the donor control's job is a wrong-evidence null band, which cyclic assignment serves identically. PARTIAL documentation point only: the binding definition is the three frozen band constants printed in §4 E3 (nav [0.5719657289961884, 0.5838241537814651], nb [0.5640563370346744, 0.5713995628924855], rand [0.5672344599432876, 0.5764989671516594]) with their bootstrap basis stated (9999 resamples, mulberry32(20491201+armIndex), central-95%); the driver compares against the constants, not a recomputation. No text change adopted.
4. **Rig R1 logic gap (Fatal: no) — REJECT.** R1 is the validity rig by the owner-approved diagnosis (builder sensitivity to destroyed correspondence, explorer held constant); the policy effect is isolated by H1's paired same-builder comparison. A pseudo-nav R2 tests a different claim and would re-open the diagnosed rig conflation. Restates the design decision; no patch.
5. **H2 report-only as backdoor (Fatal: no) — REJECT.** §4 E2: "No H2 PASS/FAIL is computed or claimed"; §1 next-stage permission requires H1 PASS + rig PASS to license *drafting* a Stage 2 prereg (own countersign still required). H2 output cannot gate or justify anything under this text. The requested explicit statement already exists in substance; no patch adopted.

## Groq rulings (7 findings, VERDICT: PARTIAL)

1–3. **Builder-necessity / trivial-builder ablation / builder-off condition (Fatal: yes ×3) — REJECT in gating form.** The claim is explicitly labelled "assisted internal formation" (§3 honest label): same builder fed nav vs nb evidence, paired. The builder-off/trivial-builder arms test a different claim (policy without representation), and their functional equivalents are already gated in the design: the donor control prices wrong-evidence builder performance against frozen bands (§4 E3, outside ⇒ VALIDITY FAIL), and rig R1 requires real-evidence builder accuracy to beat correspondence-destroyed builder accuracy at the same bars (validated 37–40/40 in calibration, 40/40 for B11). Adding arms post-countersign would need a new version; not adopted.
4. **Single graph / single seed set (Fatal: no) — REJECT.** Disclosed limitation; Generalisation row freezes primary-graph-only, no pooling. Cross-graph gating contradicts the frozen scope (second graph report-only by owner D4 precedent, never pooled).
5. **No T* sensitivity (Fatal: no) — REJECT.** T*=48 is the verbatim Stage 1 bench; horizon was swept in calibration (v0.4C: T=24 tied, T=32 worse) with the gate unchanged. Confirmatory scope excludes it.
6. **Arbitrary plurality frontier (Fatal: no) — REJECT.** Plurality is the frozen v0.3 convention; likelihood alternatives were calibration-tested (v0.6 B7, v0.7 B9: dz up, wins down) and not selected under the frozen rule. Changing the rule now = new version.
7. **Audit/twin insufficient for meaningfulness (Fatal: no) — PARTIAL, documentation only.** Audit and twin are leakage/isomorphism validity gates, never claimed as meaningfulness tests; meaningfulness is priced by the H1 + rig + donor outcomes themselves. No patch adopted.

## Waived legs rulings

- **Gemini (defined Leg2): WAIVED unreachable-usable** under the owner's election wording ("complete all that you can complete and have access to"): three attempts across two models (`gemini-flash-latest` ×2 — 60s timeout, then high-demand error; `gemma-4-26b-a4b-it` — high-demand error). Transport reached the API each time; no usable text. Attempt failures, not review verdicts.
- **OpenRouter (defined Leg4): WAIVED unreachable-usable:** attempt 1 no-text finish=length (same failure as both v0.3 attempts); retry model `openai/gpt-oss-20b:free` answered http-404. The other-provider slot is nonetheless satisfied by the completed Groq leg.
- **Hugging Face (additional, not defined): WAIVED unreachable:** model not enabled on the account; retry inference-blocked (402, authOk).

## Score and stop rule

Confirmatory battery on this artifact: Leg1 faithful (truncated at cap, 0 discrepancies), Leg3 5 findings all rejected/priced, Groq 7 findings all rejected/priced — **0 spec changes adopted**. Pool legs: Groq COMPLETE (retry); Gemini/OpenRouter/HF waived-unreachable after documented attempts. This is one barren round on the confirmatory text (no adoptable patch); combined with the calibration-tournament history that produced B11, no further battery round is owed before the driver step. Any future textual patch = new version + fresh countersign + fresh battery.

Status: COUNTERSIGNED (technical version; §7 election now recorded in the countersign addendum — satisfied conditionally as owned), NOT FIRED. Next in chain: driver written + parse-checked (constructed only, NOT run), then a separate explicit fire order.
