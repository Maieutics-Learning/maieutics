# Stage 1.5 fresh-eyes review — 3 rounds (2026-12-21)

Owner order: no-context clarity summary → isolated "what did we miss" → integrated whole-project consequences. Method per round in raws (saved verbatim BEFORE extraction):

| Round | Leg | Raw file | Outcome |
|---|---|---|---|
| R1 Clarity | generateText | `stage1.5-fresheyes-r1-clarity-raw.json` (hash c1525971) | FLAWED LEG: input 25,190 chars middle-out truncated by plugin (~19,358 sent) — saw head+tail only. Retained as record, NOT used as primary. |
| R1 Clarity | Groq `openai/gpt-oss-20b` maxTokens 12000 | `stage1.5-fresheyes-r1-clarity-groq-raw.json` (hash 2cdc33e5) | COMPLETE full-document (24,704 chars) — primary R1 text |
| R2 Isolated | Gemini `gemini-3.5-flash-lite` thinkingBudget 1024 | `stage1.5-fresheyes-r2-isolated-gemini-raw.json` (hash 42389768) | COMPLETE |
| R3 Integrated | Groq attempts ×3 | `stage1.5-fresheyes-r3-integrated-groq-raw.json` (hash e638283) | http-413 ×2 (prompt > provider limit), then auth-403 — superseded |
| R3 Integrated | Gemini flash-lite think1024, compressed context (main log 9,325 + bonus titles + 200-char box summaries = 16,215 chars) | `stage1.5-fresheyes-r3-integrated-gemini-raw.json` (hash 7bed088b) | COMPLETE wallMs 8252.50 — primary R3 text |

Input document all rounds: Stage 1.5 box textContent from live index (24,704 chars; collapsed-`innerText` first attempt captured only 1,306 chars — discarded and re-run with textContent; note for future fresh-eyes work: use textContent on details).

## R1 Clarity — accuracy ruling: PASS with two reviewer-side conflations

Groq's no-context reconstruction (full text in raw) correctly recovers: Stage 1 decoder-side PASS context (coverage p=9.5367431640625e-07 20/20; discovery p=0.00000286102294921875 19/20); v0.3 first fire FAIL (14/20, p=0.039806365966796875; rig 10/20; hash c308fda1); builder rounds plateau (v0.4A 27/40, v0.4B 31/40, v0.4C 26/40, v0.5 23–24 vs 30, v0.6 32/40, B11 36/40 dz1.120, B13 31 vs 30 STOP c3307583); v0.9 explorer redesign gate wfB 38/40 dz1.784 / wfA 36/40 / nav 28/40 (9b767c47); confirmatory PASS 17/20 p=0.0001735687255859375, rig 20/20, hash 3068a86d, lost seeds 3002/3010/3011; H2 report-only 5/20 eligible 5/5; bonuses 1–6 tables with hashes; fused v1 VF 1dec78cd / v2 STOP a0447a14. Numbers above checked against RESULTS/closeouts — accurate.

Reviewer-flagged "confusions" ruled:
- **Rig R1 perfect vs ~75% consistency** — reviewer conflation, not a text inconsistency: R1 rig (comparator beats shuffled rig) is a different quantity from per-seed candidate win consistency. Text carries both correctly.
- **"Nav-claim FAILs unresolved"** — the standing v0.3/B11-confirmatory nav-explorer FAILs are verdicts on record by design (PASS is a new system claim, does not retroactively resolve them). Text states this; reviewer wanted resolution narrative that the project deliberately does not provide.
- Minor loose phrasing: "practice gate stopped three doomed attempts" compresses v0.4A/B/C STOP rounds (gate stopped *confirmatory drafts*, rounds themselves fired). Noted, no consequence.

**Clarity verdict:** the Stage 1.5 box *is* accurately reconstructable by a context-free reader — hashes, verdicts, order, and open items all survive transmission. The two flagged confusions are reader-side category errors the text already guards against.

## R2 Isolated — missed things (Gemini, text-only)

1. **H2 surprise-update never gated** (report-only, 5/20 eligible in confirmatory). TRUE and known: H2 eligibility is structurally scarce (surprise access rare); project priced it report-only from v0.3 onward. Reviewer is right that the stage's stated aim ("fixes its map when surprised") outruns its gated evidence — the honest caption is: formation/prediction gated PASS, update diagnostic-only. Suggestion (gate H2 with larger eligibility design) is a legitimate future prereg candidate, not a defect in the PASS as scoped.
2. **Attribution not isolated** (joint wfB+B13 claim). TRUE by design — Bonus 1 head-to-head partially separates explorer×builder (frontier > nav under both builders; builder diff small). Full factorial attribution (wfB on B11/B15/BVOTE etc.) remains open; reviewer suggestion already half-answered by Bonus 1.
3. **Grouping utility unproven** (Bonus 6: raw structure beats grouping-based prediction). TRUE and current — filed in Bonus 6 closeout the same day; R2 independently lands on the project's own conclusion.
4. Weaknesses named: winner's curse + band miscalibration (owned, fixed in v0.9 predictive-20 bands), ensemble step confound (owned since Bonus 4 budget-matching), single-graph/48-step scope (owned everywhere), degenerate seeds (owned, eligibility rules). No new confound found that the record doesn't already carry.
5. Suggestions: isolate explorer vs builder credit factorially; gate H2 properly; builders must beat raw-evidence baselines (Bonus 6 criterion); scale tests under budget parity. All four are consistent with the project's own next-step options — convergence, not correction.

**R2 verdict:** no missed defect outside the record; two standing scope truths (H2 ungated, joint-claim attribution) correctly identified as the stage's real open debts.

## R3 Integrated — what 1.5 changes downstream (Gemini, compressed context)

1. **Stage 2 augmented + constrained:** a working internal-model mechanism now exists (frontier explorer + regularised builder), but coverage breadth barely predicts success (r=0.343 cited) — Stage 2's represent/challenge steps cannot use naive coverage or unregularised builders; must inherit wfB+B13-class foundation. *Our ruling: agrees with design memo direction; Stage 2 draft should freeze representation class from 1.5 evidence and state it.*
2. **B1–B3 data-gathering redesigned:** evidence argues against random/local-wandering collection baselines; downstream evidence gathering must be frontier-directed mouse-side. *Ruling: sound; already implicit in Bonus 1 ranking.*
3. **Licensing strictly drafting-only:** joint-claim PASS + no-inheritance rule → Stage 2 needs own prereg+countersign+fire order. *Ruling: correct restatement of house rules.*
4. **B4/B5 clarified:** confirmatory bands must be sample-size-matched (average-of-20 bands for average-of-20 tests) to avoid false validity fails. *Ruling: correct; this is exactly the v0.7conf→v0.9 predictive-band fix, now a standing checklist item for any future confirmatory.*

**R3 verdict:** integrated consequences as read fresh match the project's own stated implications; no downstream step is newly argued-against beyond what the record already carries (Stage 2 inherits representation constraints; B4/B5 inherit band-matching).

## Method lessons filed

- generateText middle-out truncation at ~19k chars silently amputates long docs — long-document fresh-eyes must use pool legs or chunk; plugin warning is in consoleOutput only.
- Live-DOM extraction: use `textContent`, not `innerText`, on collapsed `<details>` (1,306 vs 24,704 chars).
- Groq prompt ceiling hit between 25,190 (ok) and 31,353 chars (413); auth-403 followed heavy use — pool legs degrade under load, rotate providers (Gemini flash-lite + thinkingBudget 1024 remains the reliable workhorse).
