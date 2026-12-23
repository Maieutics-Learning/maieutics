# Tier D0.9 calibration battery R1 — adjudication + countersign record (2026-12-23)

Draft at battery: `stage2-tierD09-calibration-prereg-DRAFT.md` SHA `1341e36a` (3398 chars), full text in-prompt. Raws verbatim-first: `stage2tierD09calib-battery-raw-leg1.json`/`.txt` (1544 ch, COMPLETE), `-groq.json` (attempt1 ok:true outputs empty, saved) + `-groq-attempt2.json`/`.txt` (attempt2 COMPLETE 5979 ch), `-leg3.json` (attempt1: 3.5-flash timeout>60s) + `-leg3-attempt2.json` (lite high-demand) + `-leg3-attempt3.json` (flash-latest high-demand) + `-leg3-attempt4.json` (lite high-demand) + `-leg3-attempt5.json`/`.txt` (gemini-3.5-flash-lite attempt5 COMPLETE, 2743 ch). **Battery COMPLETE 3/3. 0 spec/bar/wording patches; draft SHA stays `1341e36a`.**

## Leg1 comprehension — FAITHFUL (complete)

Restates status, parent scan (`1df1da6d`: 240 eligible, +9 183v174 rescues13/losses4, NOISE70, CHANGE78, WRONG35, CHGW113, competence PASS), all six gates exact (216/+6/+6/66/108/rig200), seed blocks (94001 untouched, 95001 reserved), chain, licences. No discrepancies.

## Groq rival (gpt-oss-20b attempt2) — REJECT verdict

(1) "Gates never recomputed on calib seeds": battery is pre-FIRE by design; gates bind 94001 at FIRE. (2) "RESET≡FULL unattainable": false — RESET resets L/tensions/superseded per episode while FULL persists them; measured FULL−RESET ≠ 0 on every block (scan +9, D0.4 calib +7). (3) "CHGW mis-added 148": double-count — CHGW 113 = CHANGE 78 + WRONG 35 ✓ recomputed; 113+35 adds WRONG twice. (4) Countersign: recorded below before FIRE. (5) Parse-check: house guard = constructed-only parse, driver NOT executed pre-countersign (rejected identically in prior batteries). (6) ×2 hash: produced by the FIRE runs. (7)(9nf) "No-margin contradiction": no-margin names the FIRING rule (no trav-mass margin); +6 gates are the claim margin form — distinct quantities, defined in lineage. (8) Gate basis: basis is the −5 PROCESS from scan pace (113−5=108 here; 105−5=100 D0.5; 104−5=99 D0.7) — numbers differ per version by construction. (9) RIG gate: lineage anti-degeneracy ceiling (D0.4 calib precedent rig≤200; scan 102). (10) D0.4 scope: D0.4 rests at ITS calib PASS regardless; D0.9 is a new version on fresh seeds. Non-fatals: (1-5,7,8,10nf) same category errors or restated lineage forms; (6nf) pricing relevance stated in draft variance note (pace vs gate, gates frozen); (3nf) conf gates deferred to conf draft by declared design; (4nf) ledger produced at FIRE.

## Leg3 rival (Gemini lite attempt5) — REJECT verdict; attainability priced

Fatal (1) "Gate above expected value": priced variance note verbatim in draft (+5.4/240 pooled incl. scan block vs +6 gate; passage requires ordinary favourable draw; spent blocks 0…+9). +6 is the frozen lineage claim form — lowering it to the pooled pace would move bars to fit data. Fatal (2) "Countersign logic": sequencing is UNCOUNTERSIGNED at filing → countersign recorded here BEFORE FIRE (chain) — correct order, no simultaneous claim or bypass (precedent D0.7 calib). Non-fatal (1) CHGW −5 "ad-hoc": stated basis is the identical predeclared process (scan pace −5, D0.5/D0.7) declared BEFORE 94001 compute — method-priced, not fitted to claim data. (2) Conf scope: seed-reservation declaration is house form in every lineage calib draft; gates deferred to conf draft.

## Countersign (recorded before FIRE, per chain)

Owner standing directive (2026-12-23, verbatim): **"Go ahead, we aren't parking this until it is done and working"** — recorded as the countersign basis for this calibration claim under the standing interpretation carried through D0.4 calibration (PASS `acbe2883`), D0.4 confirmatory (STOP `cf2d2256`), D0.5 calibration (STOP `b13c2cf1`), and D0.7 calibration (STOP `024231de`): proceed generation-side versions on fresh seeds until cross-episode resident memory is done and working; bars never move post-hoc; claim compute only after battery + driver parse-check. Seeds 94001–94040 UNSCORED at this countersign. Election: battery Leg3 complete (lite attempt5), no waiver needed.

## Ruling

Battery R1 COMPLETE (Leg1 FAITHFUL-complete, Groq + Leg3 adjudicated, 0 patches). **COUNTERSIGNED as recorded above.** Proceed: calib driver from `9d9d539e` (else-branch seeds already 94001; CHANGE+WRONG gate 99→108 + scope strings only), parse-check constructed-only NOT run → FIRE ×2 bit-identical on 94001–94040 → ledger `stage2-tierD09-calibration.json` + closeout. Conf 95001–95040 reserved unscored. Bars unchanged (216/+6/+6/66/108/rig200).
