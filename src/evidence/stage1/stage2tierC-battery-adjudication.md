# Stage 2 Tier C baseline — battery adjudication R1 (2026-12-21)

**Artifact:** `stage2-tierC-baseline-prereg-DRAFT.md` v1.0 → iterated **v1.1**. Raws verbatim first:

| Leg | Raw | Verdict |
|---|---|---|
| Leg1 faithful | `stage2tierC-battery-raw-leg1.txt` | DISCREPANCIES (both non-discrepancies, below) |
| Leg3 ruthless | `stage2tierC-battery-raw-leg3.txt` | REJECT (core sub-point adopted; conclusions rejected) |
| Gemini-lite tb1024 | `stage2tierC-battery-raw-gemini.json` (ok:true wallMs 11515) | REJECT (proof adopted; loss/≥39 claims rejected) |
| Groq `openai/gpt-oss-20b` | `stage2tierC-battery-raw-groq.json` (ok:true) | ACCEPT (fabricated numbers struck) |

## Adjudication (own enumeration; all claims recomputed)

**Theorem (Leg3/Gemini core sub-point — ACCEPTED): misPrimary ⟹ crossFrac ≥ 0.5.** Proof: crossFrac<0.5 ⟺ count(p) > total/2 ⟺ p is strict plurality ⟹ q=p ⟹ ¬misPrimary. Contrapositive gives the claim. Consequences adopted into v1.1: (i) on WRONG seeds (misPrimary + known q-door persisting) TIERB also revises (known tension + crossFrac≥0.5) — WRONG cell is a **tie**, not a divergence; (ii) draft v1.0's "strictly weaker trigger" wording was imprecise and is corrected.

**Correct paired enumeration (FULL-C vs TIERB, eligible seeds):** NOISE (foreign transient, ¬misPrimary): FULL-C preserves; TIERB revises iff another known tension persists AND crossFrac≥0.5 — sub-cell **split-opposition** (p plurality, crossFrac≥0.5; exists arithmetically, e.g. door counts A3 B2 C2: q=A=p, crossFrac=4/7) is the sole divergence = FULL-C rescue. CHANGE (foreign new door, ¬misPrimary): both revise (foreign persisting / NEW persisting) — tie. WRONG: both revise (above) — tie. Ineligible: both incorrect — tie. **FULL-C ≥ TIERB structurally; diff = NOISE split-opposition rescues only; no loss cells.** Leg3's "ghost cell" rejected (it attacked the wrong cell — misPrimary-with-low-crossFrac, which the draft never claimed diverges; the claimed cell is ¬misPrimary with crossFrac≥0.5). Gemini's "LOSS cells" paragraph constructed no valid loss (its trigger-subset observation actually implies FULL-C⊆TIERB revise-set, whose only error source would be WRONG-threshold cases — excluded by the theorem). Both legs' "≥39/40 required" rejected: gates are paired margins on the same seeds (TIERB-on-TierC-episodes score is not 37 by fiat).

**Foreign-door feasibility (Leg3/Gemini scarcity claims) — PRICED, scan-measurable.** Per-room notebook doors ≈4–6 spanning 1–2 of 3 clusters typically; foreign candidates are rooms of the untouched cluster(s) (16-room clusters), subject to distTrue≤8 + ladder30. Neither leg numbered scarcity (cf. Tier A v2 Groq "<5%" falsified by scan). The pre-countersign scan (eligible ≥35/40 + FULL-C≥TIERB+2 report-only) is the measurement.

**WRONG tautology — fenced as Tier B precedent:** picker-conditioned generation (warrant mouse-accessible: plurality traffic contradicts primary), single fixed decide function across types; non-tautological content = NOISE split-opposition rescues + CHANGE foreign adoptions + paired contrasts (EF fails WRONG known doors; TIERB fails split-opposition NOISE traps). v1.1 adds the fencing paragraph + enumeration (Tier B v1.1 pattern).

**Leg1 mismatches — rejected:** FULL-C rule differing from TIERB rule is the manipulated variable, not a discrepancy (facts panel describes the control arm); TierB calib 37/40 as TierC gate ≥37 is the draft's inherited bar shape, panel omission ≠ mismatch. Leg1's restatement was otherwise accurate.

**Groq ACCEPT — fabrications struck:** invented cell counts (12/10, 5/4…), "0.02% tautological", gate evaluations (38≥37…), and its misPrimary examples (A4B3C1 has q=A=p, ¬misPrimary — Groq labeled it misPrimary) are struck from the record. Retained only its directional conclusions where they coincide with the enumeration above (no loss cells; foreign supply asserted plentiful — unnumbered, scan decides).

## Iteration (v1.1; no gates/seeds/arms/decide-semantics changed)

1. Paired-diff enumeration paragraph (diff = NOISE split-opposition rescues only; WRONG ties via theorem).
2. misPrimary⟹crossFrac≥0.5 theorem stated; "strictly weaker" wording corrected.
3. Tautology fencing paragraph.
Election: COMPLETE 4/4 (Gemini-lite first-try). NEXT: driver build + parse-check NOT run → scan 48001–48040 → countersign → FIRE order (separate).


## Addendum — Round 2 process-briefed battery (2026-12-21, owner-ordered review)

Owner ordered: review v1.1 myself, ensure fresh-eyes agents understand the process and attack the right thing. Method: my line-by-line review (3 open surfaces handed to legs: scan-vs-calib bar gap, foreign supply under joint constraints, split-opposition prevalence) + R2 battery with process brief (settled list + targets A–F). RAW2 verbatim: Leg1 `stage2tierC-battery2-raw-leg1.txt` FAITHFUL w/ correct claim restatement (comprehension confirmed: '+2 = >=2 more NOISE rescues, same seeds'); Leg3 `stage2tierC-battery2-raw-leg3.txt` REJECT; Gemini-lite `stage2tierC-battery2-raw-gemini.json` REJECT; Groq `stage2tierC-battery2-raw-groq.json` REJECT (meta).

**Accepted kernel (all three hostile legs + Leg1): Target A** — scan eligibility >=35/40 vs calib gate1 >=37/40 mismatch: scan must evidence the bar it de-risks. **Patch v1.2: scan eligibility >=37/40** (+ per-type eligibility/rescue reporting in scan ledger). No claim gate changed.

**Rejected:** Leg3 B/C/E/F + Gemini B/C/E/F — digest-compression artifacts: my R2 prompt digests abbreviated the picker paragraph; legs claimed distTrue/ladder30/truth-crossing/rig/route/sign-flip 'absent' — all present in full draft (lines 22 ladder, 33 rig, 45-46 gates). C: draft gate4 >=TIERB+2 IS the rescue-count gate via enumeration (diff=rescues only). E: no enumeration hole constructed by any leg; my review + R1 enumeration stand (NOISE split-opp rescues; CHANGE tie; WRONG tie by theorem; ineligible tie both-wrong). F (Gemini 'fencing bypass'): gibberish, no mechanism stated — rejected. Groq R2 audited the prompt summary instead of the draft and demanded pre-compute prevalence counts — inverts prereg->scan chain; rejected wholesale.

**Process lesson filed:** battery briefs must quote the picker paragraph and gate list VERBATIM (digests caused 2 legs' false fatals); comprehension restatement (Leg1 R2 format) retained for future rounds.

Disposition: draft v1.2 ready for driver build + parse-check -> scan48001-48040 -> countersign -> FIRE. Election R2 COMPLETE 4/4 (no new legs needed; R1 election stands + R2 complete).

## Scan R1 addendum (2026-12-21, v1.2 picker, throwaway 48001-48040)
Driver built (56137ch, parse PASS constructed-only, claim seeds unscored), scan x1 hash f8b79bdc: eligible 39/40 (N14/C13/W12) PASS vs >=37, but FULL-C 39 = TIERB 39, rescues 0/14 -> criterion geTIERBplus2 FAIL per draft. Ledger diagnosis: NOISE rooms drawn crossFrac<=0.25 (max), zero split-opposition traps; rescue cell structurally narrow (exact tie + primary-smaller-id + |M|=2). FULL-C perfect on eligible 39/39 regardless. Draft returned to owner bars unchanged; owner approved v1.3 trap-seeking NOISE picker amendment (picker-conditioned margin fenced openly, re-battery, fresh scan seeds 49001-49040).

## Battery R3 addendum (2026-12-21, draft v1.3, picker quoted verbatim)
Election COMPLETE 4/4, raws verbatim in stage2tierC-battery3-raw-{leg1,leg3,gemini,groq}.txt (gemini via gemini-3.5-flash-lite attempt1; pool JSON wrapper unwrapped for storage, attempts preserved in scratch).
- Leg1 (generateText comprehension): FAITHFUL restatement of trap-seeking picker + fallback, rescue mechanism step-through, gates, scan R2 criteria, chain of custody. Discrepancies: NONE.
- Leg3 (generateText rival): ACCEPT. +2 margin picker-manufactured in the sense of a hunted stress test, NOT a logical fallacy; measures capacity not prevalence, honestly fenced. Supply risk priced (scan R2 arbiter). Fallback dilution makes PASS harder (safeguard). FULL-C mathematically cannot lose a trap seed. 3 nonfatal findings.
- Gemini (pool, PARTIAL): F1 picker-manufactured gate/circular validation; F2 ladder supply/truncation risk; F3 fencing transparency vs claim inflation; F4 chain parse-check tension. Adjudication: F1/F3 kernel ACCEPTED as wording bound (negative-scope sentence added to fencing: no unconditioned-superiority claim; unconditioned prevalence 0/14 quoted wherever margin quoted) - the conditioning itself was owner-approved design, fenced in v1.3 before this battery. F2 priced: scan R2 measures supply (result below). F4 REJECTED (constructed-only parse + throwaway scan on identical code path is the programme-standard safeguard; no claim-seed execution pre-countersign anywhere in programme).
- Groq (pool, ACCEPT conditional on gate compliance): prevalence arithmetic (need P_trap>=1/7 per NOISE seed; per-room p>=~0.5% under independence) noted - its inference that scan R1 0/14 implies p<0.5% is REJECTED (v1.2 first-eligible selection measures selection order, not ladder prevalence; traps may exist deeper in ladder - scan R2 trapChosenNoise 8/14 settles supply empirically) and its F4 attainability sentence contradicts its own F1 inequality (noted, non-substantive). Core (fallback safe for eligibility; fencing bounds claim honestly) ACCEPTED.
Spec changes from R3: one fencing sentence (negative scope). No gates/decide/seeds changed.

## Scan R2 result (2026-12-21, v1.3 picker, throwaway 49001-49040)
Driver amended (56922ch, parse PASS constructed-only): NOISE trap-seeking implemented (first trap room cf>=0.5 in 30-draw ladder, else first eligible fallback held). Scan x1 hash 91e1468b (file stage2-tierC-feasibility-scanR2.json): eligible 39/40 (N14/C13/W12; ineligible seed49015 WRONG profile-unmet) PASS >=37; FULL-C 39 vs TIERB 31 (+8) PASS >=+2; trapChosenNoise 8/14; rescues 8; losses 0; permP FULL-C-TIERB descriptive 0.0078125; EF27 INC27 rig26 route39. Both scan criteria PASS. Claim seeds 51001-51040 and conf 52001-52020 remain UNSCORED. NEXT: owner countersign word (separate) -> FIRE order (separate) -> x2 calib.
