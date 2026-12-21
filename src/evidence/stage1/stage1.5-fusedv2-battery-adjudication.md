# Stage 1.5 fused-builder v2 (calibration) — battery adjudication (2026-12-20)

Owner orders, verbatim (chat 2026-12-20): retry pick — "Go ahead and do 1. Make sure it is proper this time and our validity doesn't fail"; approval + battery — "Approved. run the battery". Executed battery-first on the approved draft (owner's v1 sequence), complete-all-attemptable, same prompts/pool discipline as prior rounds.

Artifact: `stage1.5-fusedv2-calibration-prereg-DRAFT.md` (6195 chars), approved by owner as drafted before this battery. All raws saved verbatim BEFORE extraction (house §3), exact artifact bytes verified both sides. Hashes are djb2 over each raw file (tool-reported at save).

| Leg | Raw file | Result |
|---|---|---|
| Leg1 reconstruction (`generateText`) | `stage1.5-fusedv2-battery-leg1-raw.json` (10295B, hash 4f4aa13) | Faithful through §1 mid-sentence, truncated at cap (3039 chars) |
| Leg3 rival (`generateText`, hostile) | `stage1.5-fusedv2-battery-leg3-raw.json` (10194B, hash 1a1060b1) | VERDICT: REJECT, 6 findings |
| Groq rival (`openai/gpt-oss-20b`, maxTokens 12000) | `stage1.5-fusedv2-battery-groq-raw.json` (4128B, hash 1dfd0a39) | ok:true, wallMs 3168.44, completionTokens 2168, VERDICT: PARTIAL, 10 findings |
| Gemini attempt 1 (`gemini-flash-latest`, 3000) | `stage1.5-fusedv2-battery-gemini-raw.json` (954B, hash f760b855) | ok:false, high-demand rejection, wallMs 3235.40 |
| Gemini attempt 2 (`gemma-4-26b-a4b-it`, 3000) | `stage1.5-fusedv2-battery-gemini-gemma-raw.json` (959B, hash 35165e2f) | ok:false, high-demand rejection, wallMs 762.61 |
| OpenRouter attempt 1 (`liquid/lfm-3-1.7b:free`, 4000) | `stage1.5-fusedv2-battery-openrouter-raw.json` (680B, hash 407e8199) | ok:false, "no-text finish=length", wallMs 18557.11 |
| OpenRouter retry (`openai/gpt-oss-20b:free`, 4000) | `stage1.5-fusedv2-battery-openrouter-retry-raw.json` (664B, hash 95d87534) | ok:false, "http-404", wallMs 410.95 |
| HF attempt 1 (`ibm-granite/granite-4.2-3b`, 2000) | `stage1.5-fusedv2-battery-huggingface-raw.json` (672B, hash 6a66f031) | ok:false, not-enabled, wallMs 368.75 |
| HF retry (`meta-llama/Llama-3.1-8B-Instruct`, 2000) | `stage1.5-fusedv2-battery-huggingface-retry-raw.json` (752B, hash 49ae74e1) | ok:false, 402 inference-blocked, wallMs 401.93 |

Pool-leg election recorded for owner in the countersign document — no waiver inferred.

## Leg1 ruling — PASS as reconstruction, PARTIAL as file

Faithful on the produced portion (3039 chars, truncated mid-§1): v1 verdicts incl. `1dec78cd` with the exact nb miss values, `26332a95`, `3068a86d`, blocks 12001–12040 / 12041–12080 / 13001–13020, 80-control band fix, gate 34/40, 9999 reps. No discrepancy in the produced portion. 0 changes.

## Leg3 rulings (6 findings, VERDICT: REJECT)

Theme: v2's design change is itself data-driven (learned from v1's failure), so the retry is framed as apparatus-tuning toward PASS.

1. **Design adjusted after seeing v1 failure (Fatal: yes) — REJECT as a patch.** This is the house versioning process working as intended, not post-hoc tuning: v1's VALIDITY FAIL stands unamended; v2 is a new prereg on entirely fresh seeds (12001+/13001+ never scored), with the change (band-estimation block) declared *before* any v2 seed is scored and the candidate/gates/claim unchanged. Learning apparatus design from a prior *verdict* — while scoring zero overlapping seeds — is how v0.9 itself was designed from the v0.8 diagnosis. The protection against self-deception is unchanged: fresh blocks at unchanged bars. Note also the fix is not directional: 80-control bands estimate the true predictive quantiles better in *both* directions; nothing in the change widens a band to admit a known miss (v1's confirmatory numbers play no role in v2's bands).
2. **Design leakage from v1 results (Fatal: no) — REJECT.** Block structure is disjoint and predeclared (§2); "logic derived from v1" is finding 1 restated. Leakage in the scoring sense (seed/outcome reuse) is absent and auditable.
3. **Over-fitting design to reach PASS (Fatal: no) — REJECT; affirms bars frozen.** Reviewer confirms winsNN/winsRig ≥34/40 unchanged.
4. **Rig logic (Fatal: no) — REJECT; affirms.**
5. **80 controls not proven sufficient (Fatal: yes) — REJECT as a patch; priced residual (§4).** Correct that no finite estimation sample eliminates endpoint error — the draft says so verbatim ("proper means the estimation is honest and predeclared, not that failure is impossible"). Demanding a sufficiency proof for a specific n is unattainable for any n and would block every finite design; the frozen convention (central-95% predictive, mean-of-20 basis) is retained, only its estimation sample doubled. If a donor lands outside again, the recorded outcome is another VALIDITY FAIL.
6. **Validity gate decoupled from candidate performance (Fatal: yes) — REJECT.** The all-or-nothing donor gate is the frozen E3 validity convention since v0.3, reaffirmed in the v0.9 diagnosis (option B) — its purpose is precisely to void comparisons when a comparator's null behaviour shifted (the v0.7conf genuine-shift catch), which performance gates cannot detect. Redesigning gate semantics is beyond this retry's frozen scope and would itself be a new design requiring owner order.

## Groq rulings (10 findings, VERDICT: PARTIAL)

Strongest rival: pre-selection from exploratory bonuses.

1. **Pre-selection bias (Fatal: yes) — REJECT as a patch; contains the killer test at track level.** This artifact is the *calibration* prereg; the confirmatory block (13001–13020) exists in §4's chain and gates any claim. Judging the calibration draft as if it claimed final PASS misreads the stage. Selection was frozen before the calibration block; two fresh blocks at unchanged bars price it.
2. **Band-estimation residual error (Fatal: no) — REJECT; priced (§4).** "Increase sample or analytic CIs" is the direction already taken (40→80, predeclared); further enlargement is a new design choice, not a defect.
3. **Single-graph scope (Fatal: no) — REJECT; priced scope** (track-wide since Stage 1; multi-graph replication is a future stage's design, not this track's).
4. **Thresholds not justified as optimal (Fatal: no) — REJECT.** The 34/40 bar is the frozen house bar (unchanged through ten rounds); "tighten to stricter criterion" post-hoc is a bar move.
5. **Confirmatory not yet applied (Fatal: no) — REJECT; stage-appropriate.** §4 chain contains it downstream of calibration PASS.
6. **Band/gate seed independence (Fatal: no) — REJECT; affirms** (reviewer confirms disjointness present).
7. **Graph over-fitting (Fatal: no) — REJECT; same scope ruling as 3.**
8. **Single donor control per arm (Fatal: no) — REJECT with factual correction.** Each armControl aggregates **20 per-seed controls** (one per seed, 999 reps each) — not a single donor draw. The E3 procedure is frozen for continuity with v0.9/v1.
9. **Vary donor procedure (Fatal: no) — REJECT.** Continuity of the calibrated procedure is the point of a retry; robustness variants are bonus territory.
10. **Frozen mulberry32 constant sensitivity (Fatal: no) — REJECT.** A frozen constant is a reproducibility feature; sensitivity to it is part of the priced endpoint error (finding 2/§4).

## Waived legs rulings

- **Gemini (defined Leg2): WAIVED-candidate:** both attempts high-demand rejections (walls 3235.40 / 762.61) — transport reached API-key validation, no usable text, no timeout this round.
- **OpenRouter (defined Leg4): WAIVED-candidate:** finish=length (18557.11) + http-404 (410.95). Other-provider slot satisfied by completed Groq leg.
- **HF (additional): WAIVED-candidate:** not-enabled + 402.

## Score and stop rule

**0 spec changes adopted.** Leg1 faithful-truncated 0 discrepancies; Leg3 REJECT/6 (fatal findings: v2-adjustment objection rejected as house versioning on fresh seeds; 80-sufficiency and gate-semantics findings priced/frozen-convention); Groq PARTIAL/10 (selection fatal rejected via track-level confirmatory containment; one factual correction on donor aggregation; remainder scope/bar/stage rulings). One barren round; countersign next per owner sequence.

Status: BATTERY COMPLETE (owner-approved draft), **NOT countersigned, NOT FIRED**. Next: countersign document (prepared unsigned) → owner countersign (+ pool election) → calibration+band sweep driver parse-check → separate fire order.


## Addendum (2026-12-21) — countersign + waive + Gemini different-model retries

Owner verbatim: "countersign+waive (gemini used to be the most reliable, what happened? try a different model?)" Countersign EXECUTED (stage1.5-fusedv2-countersign.md Addendum); election WAIVED (Gemini/OR/HF); Groq COMPLETE row of slot. Different-model Gemini retries executed per owner question, raws verbatim first: `gemini-2.5-flash` ok:false "no longer available to new users... use models/gemini-3.5-flash-lite" wallMs 1327.78 (stage1.5-fusedv2-battery-gemini-retry2-raw.json hash aa437e75); `gemini-3.5-flash-lite` ok:false "Request contains an invalid argument." wallMs 456.70 (stage1.5-fusedv2-battery-gemini-retry3-raw.json hash 18c219b). Gemini now 0-for-4 on v2 artifact. Ruling unchanged: WAIVED-candidate stands; 0 spec changes. Why-degraded answer filed in countersign addendum context: provider-side (model retirements + high-demand throttling + earlier quota timeouts), artifact-independent — Leg1/Leg3/Groq completed on same bytes. 


## Addendum 2 (2026-12-21) — Gemini retry4 COMPLETE (diagnosis: thinkingBudget 0 invalid on lite model)

Owner probed retry3's "Request contains an invalid argument." (456.70ms). Pool source inspection (window.__pool.sources.gemini.generate): non-Gemma models always receive generationConfig.thinkingConfig={thinkingBudget: opts.thinkingBudget ?? 0}. gemini-3.5-flash-lite rejects thinkingBudget 0 (generic API 400). Retry4 with thinkingBudget:1024: **ok:true, wallMs 5991.93, completionTokens 286 — VERDICT: ACCEPT, 4 findings, all (Fatal: no)** (raw stage1.5-fusedv2-battery-gemini-retry4-raw.json hash 7e9fc7d4, saved verbatim before extraction; outputs begin 'VERDICT: ACCEPT' then attainability / mean-of-20 band basis / code enforceability / gate-inputs findings).

Rulings: (1) >=34/40 attainable exact — REJECT as patch (affirms frozen bar). (2) Resampling size-20 from pooled 80 for mean-of-20 band — REJECT (affirms draft s3 method). (3) All seeds/hashes/shuffle params enumerated, deterministic script — REJECT (affirms; driver built to it). (4) Gate inputs exhaustively defined — REJECT (affirms). 0 spec changes.

Leg status superseded: Gemini audit leg = **COMPLETE ACCEPT/4** (retry4). The executed WAIVE election for Gemini is moot by completion; OpenRouter/HF waivers unchanged. Lesson for future batteries: gemini-3.5-flash-lite requires thinkingBudget>0 via this pool (0 -> invalid argument); retired ids (gemini-2.5-flash) must not be retried.
