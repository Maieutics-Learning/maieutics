# Tier D0.12 no-margin battery R1 — adjudication (2026-12-23, pre-countersign)

Draft at battery: `stage2-tierD12-nomargin-prereg-DRAFT.md` SHA `54a18426` (4105 chars), full text in-prompt (condensed background). Raws verbatim-first: `stage2tierD12-battery-raw-leg1.json`/`.txt` (2987 ch, faithful-truncated), `-groq.json` (attempt1 http-413) + `-groq-attempt2.json`/`.txt` (attempt2 COMPLETE condensed prompt, 5333 ch), `-leg3.json`/`.txt` (gemini-3.5-flash attempt1 COMPLETE, 3302 ch). **Battery COMPLETE 3/3. ONE wording patch taken (below); draft as-patched SHA `4a219325` (4136 chars). 0 spec/bar changes.**

## Patch (wording only, numeric correction)

Draft rationale claimed NOISE magnitude varies "(+3…+13)". Verified from pricing artifact + D0.10/D0.11 ledgers: no-margin block NOISE diffs are +6…+13 (78001:+12, 79001:+9, 81001:+11, 82001:+7, 87001:+7, 88001:+9, 90001:+12, 93001:+13, 94001:+8, 96001:+6, 99001:+7); the +3 figure belongs to a margin≥3-priced block. Patched to "(+6…+13 on the eleven no-margin blocks)". No policy, criterion, seed, or bar touched.

## Leg1 comprehension — FAITHFUL (truncated by output cap)

Restates status/lineage/policy/pricing/criteria/seed blocks; capped mid-chain. Accepted per precedent.

## Groq rival (gpt-oss-20b attempt2) — REJECT verdict (one kernel patched above)

(1)–(4) "Scan-result mismatch / mislabelled D0.9/D0.10 / draw count": Groq shifted the background scan list by one position. Actual ledgers: D0.8 scan margin 0 (`048082f8` FAIL), D0.9 scan PASS +9 (`1df1da6d`) + calib +5 (`4b40ade8`), D0.10 scan FAIL −5 (`8a2b20aa`), D0.11 scan +3 (`050f739d`) — exactly as draft enumerates ("D0.8:0, D0.9:+9/+5, D0.10:−5, D0.11:+3"). The background five-scan list (+8/0/+9/−5/+3) is D0.4scan/D0.8/D0.9scan/D0.10/D0.11 — consistent, not contradictory. (5) NOISE variation: kernel accepted — range corrected by patch above (evidence existed; draft figure was wrong). (6) Pace /240: 240 = 40 seeds × 6 eps/seed stated in draft; +46/2640 = +4.18/240 ✓. (7) Seed freshness: spent-through ledger enumerated in draft + RESULTS_INDEX (through 99001–99040; 102001+ unused anywhere). (8) Bars frozen: house enforcement = bars change only in owner-lineage drafts pre-countersign, every FAIL preserved at frozen bars in closeouts. Non-fatals: definitions/citations in draft+lineage (pricing JSON named; thresholds in criteria; directive quoted in status).

## Leg3 rival (Gemini 3.5-flash) — REJECT verdict

Fatal (1) "Pooling calib into scan draws / sixth-not-fifth": draft enumerates VERSION draws openly with values attached (D0.9:+9 scan AND +5 calib shown separately) — no hidden pooling; the 11-block pooled baseline explicitly mixes same-policy 240-ep blocks (scan and calib forms share decide policy; seeds disjoint — seed discipline intact, no block scored twice). Count label (fifth version-draw of the redraw sequence D0.8→D0.12) is stated with its enumeration; Leg3's sixth-scan count (incl. original D0.4 scan) is a different stated convention, not a concealment. Fatal (2) "Type-I inflation": sequential redraws inflate SCAN-pass probability, but scan is report-only progression gating — claim inference rests on single predeclared calib + conf blocks at frozen gates; owner directive governs iteration, escalation bound owner's call (D0.10 battery kernel). Priced (a)(b) verbatim. Non-fatal (1) block-seed mapping: in pricing JSON (block keys) + closeouts; arithmetic verified by reviewer itself (46/2640, 7/11). (2) Negative-EV calib: priced (b). (3) Parse order: house guard — parse-check constructed-only NOT RUN (driver not executed pre-fire; parse PASS recorded at build).

## Ruling

Battery R1 COMPLETE (Leg1 FAITHFUL-trunc, Groq + Leg3 adjudicated, 1 wording patch above). Proceed with AS-PATCHED draft `4a219325`: driver from `e93d911a` (seed branches 102001/103001/104001 + scope/mode only, firing identical), parse-check constructed-only NOT run → scan ×1 on 102001–102040 under owner standing directive → closeout with competence table. Claim 103001–103040 + conf 104001–104040 reserved unscored. Bars unchanged (216/+4/64).
