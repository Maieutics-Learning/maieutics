# Stage 1.5 v0.3 — independent-provider battery adjudication (2026-12-17)

Owner §7 election, verbatim (chat, 2026-12-17): "oh waive any that you can't reach, run any that you haven't tried yet."

Scope: the defined owed legs for this prereg were Gemini (Leg2) and OpenRouter/other-provider (Leg4). Groq (vault-keyed, not previously tried for Stage 1.5) was run as an additional independent other-provider leg. HuggingFace/Petals/etc. are not defined legs of this prereg and were not attempted. All raws below were saved verbatim to evidence BEFORE any extraction (house §3), via `page_eval` resultPath. This adjudication follows a countersign, so no finding can patch the countersigned v0.3 text; an adopted textual patch would require a v0.4 + fresh countersign. Rulings therefore record adopt/reject with reasons; reviewer verdicts are not vetoes (adjudicator owns the verdict).

| Leg | Raw file | Result |
|---|---|---|
| Gemini math/implementation audit (`gemini-flash-latest`) | `stage1.5-v03-battery-gemini-raw.json` (2867B, hash 4751e4a3) | ok:true, wallMs 58615.245, VERDICT: REJECT, 4 findings |
| Groq rival/alternative-explanation (`openai/gpt-oss-20b`) | `stage1.5-v03-battery-groq-raw.json` (3199B, hash 26c4869) | ok:true, wallMs 4690.705, VERDICT: PARTIAL, 8 findings |
| OpenRouter red-team attempt 1 (`liquid/lfm-3-1.7b:free`, maxTokens 1500) | `stage1.5-v03-battery-openrouter-raw.json` (305B, hash c1d7ed2d) | ok:false, reason "no-text finish=length", wallMs 6872.035 |
| OpenRouter red-team retry (`liquid/lfm-3-1.7b:free`, maxTokens 4000) | `stage1.5-v03-battery-openrouter-retry-raw.json` (315B, hash 950488d9) | ok:false, reason "no-text finish=length", wallMs 23229.59 |

## Gemini rulings (4 findings)

1. **D2 spectral internals unstated (reviewer Fatal: yes) — PARTIAL, documentation only.** §4 defines the builder by reference to the frozen Stage 1 v4.0 D2 block in `stage1-driver-v4.0.js`, and calibration-v2 already extracts that block (`jacobiEigen`…`spectralLabels`) verbatim with `sourceHash` logged. House pattern is version-bound definition by frozen code; the wave driver must extract the identical block and assert `sourceHash`. Prose parameters (Laplacian variant, restarts, tolerances) live in that frozen source. Settler: driver extraction + sourceHash assert. No v0.3 text change adopted (would need v0.4 + re-countersign).
2. **Donor assignment domain ambiguous (Fatal: yes) — REJECT.** $A_{donor}$ is the donor builder's `groups` map over its full `order` (visited rooms plus frontier rooms with plurality assignments per §4); §5 E3 scores only recipient pairs with both endpoints in the permuted domain and excludes/counts the rest. Unmapped IDs are exactly the unsupported case, already handled.
3. **Plurality tie ambiguity (Fatal: no) — REJECT.** §4 already freezes ties to the cluster whose earliest-discovered member is earliest; the reviewer's patch restates it.
4. **Sign-flip treatment of zero diffs (Fatal: no) — REJECT as a gap (clarification only).** §5 E1.4/E2.6 enumerates all $2^n$ sign assignments of the mean statistic; a zero diff contributes $s_i\cdot0=0$ under every assignment and is never dropped. Driver checklist item: enumerate all assignments, do not filter zeros (eligibility filtering for G1 is separate and predeclared).

## Groq rulings (8 findings)

1–2. **Builder = relocated external decoder; demand representation-identity abort (Fatal: yes) — REJECT.** Identity with the Stage 1 external D2 decoder on the same evidence is the single-variable design (D2-relocated, §4), honestly labelled "assisted internal formation"; the claim never asserts a novel algorithm. An identity abort would fail the intended design, not a validity breach. H1 gates evidence quality (nav vs nb builders), not algorithmic novelty.
3. **Edge-permutation invariance patch (Fatal: no) — REJECT.** Invariance is required only under label permutation (twin G′, gated); destroying/permuting evidence edges *should* change predictions.
4. **Expose intermediate representation (Fatal: no) — PARTIAL, non-gating.** The builder's output is a groups map consumed by frozen prediction code and twin asserts; it is inspectable in the driver. No additional harness metric adopted.
5. **Trivial-rule complexity threshold (Fatal: no) — REJECT.** The builder always returns k=3 spectral groups; nontriviality is gated by H1 + rig + donor control on measured predictions, not an arbitrary entropy threshold.
6. **Rebuild-equivalent update is vacuous (Fatal: no) — REJECT as undisclosed.** v0.3 explicitly scopes H2 as rebuild-equivalent by construction (§1, §5 E2.4); an incremental mechanism is a later-wave candidate needing its own prereg.
7. **Gate on a second graph (Fatal: no) — REJECT.** Owner D4 (2026-12-17) froze the second graph report-only, never pooled/gated; gating would contradict the countersigned decision.
8. **Decision-path logging (Fatal: no) — REJECT.** Predictions are derived from builder groups by the frozen plurality code (§4); logging paths adds no gate. Code auditability is the check.

## OpenRouter ruling

Transport reached (HTTP responded twice) but no usable text on either attempt from the pool's default free model (`liquid/lfm-3-1.7b:free`): "no-text finish=length" at maxTokens 1500 and 4000. Recorded **WAIVED (unreachable-usable)** under the owner's conditional election. This is an attempt failure, not a review verdict.

## Outcome

§7 election satisfied conditionally as owned: Gemini COMPLETE, Groq COMPLETE, OpenRouter WAIVED-unreachable after two attempts. **0 spec changes adopted** (Gemini F1 priced as driver-extraction checklist; all other findings rejected with reasons above). The countersigned v0.3 text stands. Fire chain next: driver written + parse-checked + NOT run; a separate explicit fire order is still required before any run.
