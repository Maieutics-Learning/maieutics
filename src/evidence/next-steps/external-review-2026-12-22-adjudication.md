# External review adjudication — whole-repo review dated 2026-12-22 (clarity pass 2026-12-23)

Review filed verbatim: `external-review-2026-12-22.txt` (same folder). Owner order 2026-12-23: compare the review against the programme as designed/built; every misunderstanding it exposes becomes a clarification in our own docs. Verdict key: **FAITHFUL** (matches record) · **MISREADING** (reviewer error) · **OUR AMBIGUITY** (our docs invited it; fix filed same pass) · **STALE** (true earlier, superseded by v3 scan same day).

## Headline verdict

The review is numerically faithful on almost every headline it quotes (teaching chain, Stage 0, Stage 1, cheese v7, Stage 1.5 H1, Tier A v2, Tier C v2) and it correctly preserves the two fences that matter most (Tier C margin picker-conditioned; within-episode ≠ cross-episode). Its structural errors are three: (1) it credits capabilities one level too high at Stages 1 / 1.5 (grouping, update-on-surprise); (2) its Tier D fault list is the v1/v2 fault list, already closed by the v3 scan; (3) it reads the shipped-product role diagram as the intended architecture and never mentions Monty or the v2.5 L0–L5 stack at all — the review contains no occurrence of "Monty", "mesostructure" as a built layer, or "L0/L1/L2". Two of the three are partly our fault: stale lines in `src/README.md` and `index.html` still described Stage 1.5 as an unrun proposal, and the index legend pointed L1/L2 readers to v2.5 instead of defining them in place. Fixes for those are filed with this memo (listed at the end).

## Item by item

### §1 Executive summary — FAITHFUL, one scope note
Long-term objective list, "not yet a completed autonomous learning system", persistent memory unresolved: all match the record. "Established meaningful foundations in … cumulative learning" is fenced correctly by §2 (constrained task family, small n).

### §2 Phases A–D — FAITHFUL (numbers byte-checked)
- Teaching: fast fade 5/8, slow rescues 1/3, cold-copy 0/9, G-chain 35/40 — exactly `src/RESULTS_INDEX.md` lines 28–30, 57–59. Early D-series rows are SUPERSEDED by the G-series successor, which the review does not say; minor, numbers themselves correct.
- Gradient checks ~1e-9: `src/README.md` Phase 2 ("grad-checked to 1e-9"). FAITHFUL.
- Phase D table: curriculum CUT (mixed 3/8 vs curr 4/8, CIs overlap), staircase 1/8 vs fixed 3/8, breeding fitness-up/transfer-down, PBT not worthwhile, SSM baseline killA 0.465 / Hd 0.00 / transfer 0 — all match RESULTS_INDEX rows 69–89. FAITHFUL.

### §3 Evidence system — FAITHFUL on statuses, MISREADING on "reproduction"
CONFIRMED / THIN / PROSE-ONLY / SUPERSEDED definitions match RESULTS_INDEX header lines 4–8 verbatim in substance (review omits LITERATURE, harmless). "Some early records lost in scratch wipes, acknowledged" — correct (ledger-integrity audit, line 22). The later inference (§13 "Independent reproduction … Pending", §15.1, §16 priority 2) that this is an open debt misreads our vocabulary: **CONFIRMED means a ledger exists and numbers were byte-checked against the claim; claim runs are ×2 bit-identical same-code reruns; pre-countersign batteries are adversarial review legs. Independent reproduction was never a stage gate.** Clarification bullet added to RESULTS_INDEX header.

### §5 Stage 0 — FAITHFUL numbers, minor wording
20/20 wins, perm p = 0.0001: index tech lines 186–188 (wave 3 PASS 4/4 bars; b1 p=0.0001, b2 sign 20/20). "Successfully repeated across four gates" should read "passed 4/4 bars in wave 3" — gates are bars within one wave, not four replications. Fences (toy 2-state bench only; no navigation/memory/scale claimed) correct.

### §6 Stage 1 — numbers FAITHFUL, credit assignment MISREADING (partly OUR AMBIGUITY)
p = 0.00000286102294921875, sign 19/20, coverage PASS: exact (index line 193, 205, 214; ledger `stage1-wave1-v4.json`, hash `ed548662`). Two misreadings:
1. "The agent … needed to explore and collect evidence … established that exploration could produce useful information" + §12-style phrasing lets a reader credit the mouse with discovering neighborhoods. Record: **the mouse only counts visits; grouping is done by an outside checker** (index step 9, line 206; scope line 215 "decoder-side recovery"). Stage 1.5 exists precisely because of this gap.
2. "Original grouping evaluator was found defective … corrected before the agent's performance was judged" whitewashes the history: v1.2.4 was judged with the defective LPA checker and its FAIL/VOID stands permanently; v3.0 VOID (15/20, bar not moved to 16) stands; v4.0 is a fresh claim with a checker variant chosen blind on practice maps only. Index lines 201–204, 214 state this; the review compresses it into a single correction.
Fix filed: Stage 1 headline Simple box now states checker-outside-the-mouse at the top level, not only in the details.

### §7 Cheese / navigation resilience — FAITHFUL
Weighted frontier median cost 7111.5 → 5328, paired 17–3: `cheese-weighted-frontier-v7-note.md` lines 20–24 exact. TD mouse 17/20 completions, loses on cost: matches v9c record. Forgetting trade-off and "possessing / predicting / using are separate capabilities": matches pilot conclusions and is load-bearing for Bonus 6 / Stage 2 design. Note (review omits, not an error): all cheese pilots are exploratory, NOT gated; none licenses any stage.

### §8 Stage 1.5 — headline numbers FAITHFUL, scope MISREADING (partly OUR AMBIGUITY)
17/20, p = 0.0001735687255859375, rig 20/20: exact (`3068a86d`, RESULTS_INDEX line 338). Three scope errors:
1. **Update-on-surprise is not part of the PASS.** H2 was report-only diagnostics (confirmatory: 5/20 eligible, diagnostic 5/5, no verdict). The gated claim is H1 (frontier prediction) + rig. Listing "Update its representation when presented with new evidence" as a tested capability overclaims. Index Stage 3 box already fences this ("update-on-surprise stayed diagnostic-only (H2: 5/20 eligible)"); the Stage 1.5 headline did not. Fix filed: headline now carries the H2 qualifier.
2. **Joint claim, not component credit.** PASS licenses the joint wfB+B13 system (RESULTS line 338; Bonus 1 head-to-head is report-only and wfA/wfB order flips across blocks). The review's "agent construct its own representation" phrasing is fine, but any explorer-vs-builder attribution beyond joint is winner's-curse territory the record explicitly fences.
3. "Seven unsuccessful builder attempts": the record is seven calibration **rounds** (builder variants v0.4A–v0.8 series) plateauing 29–32/40 on fresh blocks, plus two confirmatory FAILs (v0.3, B11) that are claim verdicts, not builder attempts; the Stage 2 box says "six straight rounds" for unregularised builders. Fix filed: index now says rounds plateaued, winner came from explorer redesign.

Bonus 6 distinction ("raw structure sometimes outperformed representation-based predictions") is faithful but understated: evidence-only beat grouping-based answers on U1/U2 almost everywhere; use/understanding not demonstrated (`664d1a09`). The review preserves the distinction, which is the point that matters.

### §9 Stage 2 — mostly FAITHFUL, four corrections
- **Tier A v1 STOP 35/40, noise false-alarms:** faithful (`52a2a0ca`).
- **Tier A v2 PASS 40/40 + 20/20:** faithful (`1cf4a843` + `78c7b863`). Correction: "Evidence-filter control: 14 eligible successes. Incorrect-knowledge control: 16" mislabels. EF 14 and INCORRECT 16 are **decision-correct counts out of 20** (means 0.700 / 0.800, inside frozen bands); eligibility was 20/20 seeds. Sign-flip p = 0.03125, twin isomorphic: exact.
- **Tier B "Status: STOP":** headline correct, resting state wrong by omission. Tier B **rests at calibration PASS** (`3cc6b791`, FULL-B 37/40, perfect 37/37 eligible); confirmatory STOP (`8b006aed`) is margin-only: perfect 20/20, +1 over Tier A where +2 was gated, 57/57 eligible perfect across calib+conf. "Did not establish required improvement" is the right sentence; a flat STOP loses "rests at calib PASS".
- **Tier C v2 PASS, 38/38 + 19/19, picker-conditioned margin:** faithful (`34d710e7` + `05e2d56c`; 91/91 eligible across v1.3+v2 claim blocks). Correction: multi-label membership dates from Tier C v1; v2 is the fresh-seed WRONG-supply fix plus trap-seeking NOISE picker. The reigning-champion statement is correct.
- **Tier D issue list — STALE (v1/v2 faults presented as current).** By the v3 scan (`82984af6`, 2026-12-22, same day as the review): NOISE over-fire **closed** (48/80 v2 → 80/80 v3, majority firing); WRONG persistence inversion **closed** (33 vs RESET 45 in v2 → 23 = 23 in v3, distinct-room slots). What actually remains: eligibility 198/240 (11 zero-room seeds lock 22 slots + 20 single-room seeds lock 20 under distinct-room; tier-2 widening inert, 0 episodes used); Leg3-a picker/firing mismatch measured (all 15 WRONG misses are PRESERVE with strictWins 0/1 — the gate fires on rooms the picker did not select; TIERD2 catches 38/38); rescues 0, losses 4 (all CHANGE) vs RESET 181 vs FULL-MESO 177. "Under-firing on selected rooms" is backwards: the machinery fires (v3 investigations 74, supersedes 23); the picker and the firing rule point at different rooms. Drafts returned unsigned, bars unchanged, claim seeds unscored — review omits this but does not contradict it.
- Stage 2 assessment (remembering ≠ using ≠ maintaining; second established, third unresolved): **faithful and is the programme's own sentence.**

### §10 Intended architecture — MISREADING (partly OUR AMBIGUITY), largest structural error
The component list (World, Growth, Daily Operation, Explore, Time, Memory, Ledger, Vault) is the index's **shipped-product role diagram** (index lines 84–117), read back as if it were the build architecture. It is neither built nor the build stack:
- The build stack is v2.5 (`selfdirected-machine-synthesis-v2.md` lines 15–20): **L0 = Monty LM + adapters + health readout · L1 = mesostructured alien-graph memory (the store; provenance, kill-conditions, supersede edits) · L2 = neoRL navigator + arbiter · L3 = wallet/hand · L5 = world examiner + frozen rivals**, with ConMonty SECC/ACCC/RSCC/CSCC as the L1/L2 shared state language.
- **Monty appears nowhere in the review.** Monty is slotted at L0 (eye/sensors) and role 6 ("Work happens — Monty + decider, the hands", index line 161), with integration at B4. Memory proper in the plan is L1, not Monty's internal LM object-graph memories (comparison filed in CHATLOG 2026-12-23 Q&A).
- "Ledger: auditable append-only record" / "Vault: separate location for credentials" re-conflates what index v2.1 already separated: vault holds this project's keys in the browser, never in the repo, and is **not a product component**; the ledger box names a product mechanism whose project copy is `src/evidence/` + CHATLOG.
- "Deliberately separates product memory from documentation" — correct instinct, and the review's own qualification ("intended architecture, not evidence every component is implemented") is right; but several components it lists (Daily Operation crew roles) are org-chart roles with "zero authority today" (index line 139 heading), not subsystems.
Fix filed: index legend now defines L0/L1/L2/L3/L5 in place and states the diagram/strip distinction explicitly.

### §11 Stage 3 — FAITHFUL split, gates omitted
3A/3B/3C three-behaviour split, "noticing ≠ revising ≠ inventing": faithful to index line 346, including "without external recalibration" (3A) and fresh independently-designed family (3B). Omitted: Stage 3 is **gated on Stages 0–2 green** and each sub-behaviour needs its own mini-prereg + countersign + fire order; 3A tracking / 3C revision must gate their own update mechanism rather than inherit H2 (index line 346, Learned-from-1.5). **Open definition flagged, not fixed here:** what counts as "Stage 2 green" for Stage 3 purposes now that within-episode use is established but cross-episode resident memory is unproven — owner decision when Stage 3 drafting is ordered; this memo does not move that gate.

### §12 Build roadmap B1–B5 — B1–B3 FAITHFUL, B4 MISREADING
B1 proposer→grader→topic-picker with hypothesis records, B2 value-of-information allocator (immediate gain / information gain / uncertainty reduction / future experiments / cost — the review's list is the index B2 refinement, line 359), B3 topic-picker + license seat: all faithful in substance. Omitted gates: B1 gated on Stages 0–2 green; B2 on B1; B3 on B1.
**B4 is misread:** review = "Integrated operation and independent auditing; separate components connected." Record (index line 363): **B4 — Monty+decider integration** (artifact-only auditor, round gate), **gated on Stages 0–3 + B1–B3**, bar T2 (≥1 planted flaw caught per wave) + E5-48 + XF families. Monty integration is a named, gated build stage, not generic wiring — and per owner direction 2026-12-23 the port is reuse-first (fork of the pinned local tbp.monty copy, MIT; overlay + trimmed rehost; measurement kernels verbatim), still unlicensed to run. Fix filed: B4 Simple box now names Monty.

### §13 Capability table — FAITHFUL except reproduction row
Rows match the record with correct fences (constrained teaching; Stage 2 partial; cross-episode not established; integrated system not built). "Independent reproduction of all headline experiments: Pending" — see §3 above: not a programme gate or vocabulary; removed as a implied debt by the RESULTS_INDEX clarification.

### §15 Risks — directions FAITHFUL, one self-inflicted hit lands
Reproducibility/integration/persistent-memory risks are real and owned. §15.4 "completed stages should not remain described as proposals in newer documentation" is **correct and aimed at us**: `src/README.md` line 2 and index line 350 still called Stage 1.5 "(proposal, not run)" after its PASS. Both fixed in this pass. Note the review's own §15.4 reference to a "root README" — no root README exists (Perchance generator: `index.html` + `main.pjs` at root, docs under `src/`); `src/README.md` line 9's "Start here: README.md (root map)" is ambiguous about which file, also tightened in this pass.

### §16 Recommended priorities — recommendations, not programme decisions
Priority 1 (resolve persistent memory) pre-empts an owner decision already parked (D0.2 / scale Tier C / active-probe / aligned-picker v4 on fresh seeds; D-full v1–v3 all scan-FAIL, drafts unsigned). Priorities 3–5 skip the licensing chain and the Stage3-on-0–2 gate (§11 above). "Integration should follow once interfaces established" understates the actual gate: B4 waits for Stages 0–3 **and** B1–B3, and blocked items (9) no live decider / (10) no sensor-to-rule loop / (11) no memory-policy-budget writes lift only per-stage by license. Nothing here is wrong as advice; none of it is the plan.

### §17 Recommended documentation structure — MISREADING of platform layout
Root-level README.md / ROADMAP.md / ARCHITECTURE.md / IMPLEMENTATION_STATUS.md / REPRODUCIBILITY.md assumes a conventional repo. This project ships as a Perchance generator: root is `index.html` + `main.pjs`; durable docs live under `src/` (RESULTS_INDEX, CHATLOG, evidence/, tools/README, README). Adding root markdown files would not ship and would fight the layout. The suggested status vocabulary (PROPOSED…INTEGRATED) partially exists in spirit (draft/countersigned/fired/verdict per wave; RESULTS statuses) — adopt the clarity, not the filenames. If the owner ever wants a public repo-facing map, that is a deliberate new file decision, not a fix.

### §§18–19 Vision / final assessment — FAITHFUL
The evolved-research-question chain and "next breakthrough = capabilities operating together persistently" match the programme's own framing. Classification "Stage 2 research, earlier foundations established, persistent memory unresolved" is the correct one-sentence status — identical to the index Stage 2 status line.

## Clarifications filed with this adjudication (2026-12-23)

1. `src/README.md` lines 1–2: stale header ("Stage 1.5 is a PROPOSAL box … not run") replaced with current status through Tier D-full v3 + pointer here. ("Start here" map line tightened.)
2. `index.html` program-order line: "1.5 (proposal, not run)" → PASS chain with Tier D-full parked status.
3. `index.html` legend: L0/L1/L2/L3/L5 defined in place (Monty eye / mesostructure memory / neoRL navigator / wallet-hand / world examiner); shipped-product diagram explicitly labelled role picture, not build stack or built components.
4. `index.html` Stage 1 headline: checker-outside-the-mouse sentence added to the top Simple box.
5. `index.html` Stage 1.5 headline: H2 diagnostic-only qualifier on "updates on surprise"; "seven builder attempts" → seven calibration rounds plateaued, explorer redesign won.
6. `index.html` B4 Simple box: "hands" named as Monty (role 6).
7. `src/RESULTS_INDEX.md` header: vocabulary bullet — CONFIRMED = ledger + byte-checked numbers; ×2 bit-identical = same-code determinism; batteries = adversarial review legs; scans report-only, scan FAIL ≠ claim STOP, scan PASS establishes nothing. Independent reproduction is not a gate.
8. This memo + verbatim review filed (`external-review-2026-12-22.txt`); RESULTS_INDEX row + CHATLOG entry added.

Nothing pushed (push needs its own owner order). No verdicts, bars, gates, or seed blocks changed by this pass.
