# Tier D0.12 calibration battery R1 — adjudication + countersign record (2026-12-23)

Draft at battery: `stage2-tierD12-calibration-prereg-DRAFT.md` SHA `6a326cc3` (3479 chars), full text in-prompt. Raws verbatim-first: `stage2tierD12calib-battery-raw-leg1.json`/`.txt` (1645 ch, COMPLETE), `-groq.json` (attempt1 ok:true outputs empty, saved) + `-groq-attempt2.json` (auth-403) + `-groq-attempt3.json` (auth-403) + `-groq-attempt4.json`/`.txt` (attempt4 COMPLETE 5726 ch; 403s transient), `-leg3.json` (attempt1: 3.5-flash timeout>60s) + `-leg3-attempt2.json`/`.txt` (gemini-3.5-flash-lite attempt2 COMPLETE, 2359 ch). **Battery COMPLETE 3/3. 0 spec/bar/wording patches; draft SHA stays `6a326cc3`.**

## Leg1 comprehension — FAITHFUL (complete)

Restates status, parent scan (`01cf51ec`: 240, +4 181v177 rescues8/losses4, NOISE70, CHANGE77, WRONG34, CHGW111, competence PASS), all six gates exact (216/+6/+6/66/106/rig200), seed blocks (103001 untouched, 104001 reserved), chain, licences. No discrepancies.

## Groq rival (gpt-oss-20b attempt4) — REJECT verdict

(1) Countersign sequencing: UNCOUNTERSIGNED at filing → recorded below before FIRE (chain). (2) NO COMPUTE scopes claim seeds 103001+ (unscored at filing); cited numbers are the parent scan's, hashed in closeout. (3) TIERD2 pace: 100/160 = CHANGE+WRONG subset (80+20, recomputed from scan ledger) vs 163 total — different quantities, no inconsistency. (4)(10nf) CHGW defined in draft gate 5 + parenthetical scan values. (5) Conf gates deferred to conf draft by declared design (house form). (6) "Bars frozen"/"gates frozen" are the same frozen-bar rule stated in two places. (7) ×2 hash produced by FIRE runs. (8) Chain is the standard lineage chain (battery→driver parse→countersign→FIRE×2→ledger). (9) −5 basis: process identical across versions; earlier scan values filed in D0.5/D0.7/D0.9 calib closeouts (105/104/113 ✓). (10) RESET defined in arm-definitions paragraph (identical policy, per-episode reset). Non-fatals: lineage shorthand / pre-FIRE artifacts (driver code, ledger, closeout are produced by the chain steps that follow) — same rulings as prior calib batteries.

## Leg3 rival (Gemini lite attempt2) — REJECT verdict; attainability priced

Fatal (1) "Gate above pooled pace": priced variance note verbatim in draft (+4.2/240 pooled vs +6 gate; favourable draw required; spent blocks −5…+9). +6 is the frozen lineage claim form; lowering to pace would move bars to fit data. Fatal (2) Countersign: sequencing correct (see Groq (1)). Non-fatal (1) −5 CHGW process: stated identical basis predeclared before 103001 compute (method, not fitted to claim data). (2) Parenthetical: 181−177=+4 correct; TIERD2 delta +18 also reported in draft/closeout competence judgement — no ambiguity in filed record.

## Countersign (recorded before FIRE, per chain)

Owner standing directive (2026-12-23, verbatim): **"Go ahead, we aren't parking this until it is done and working"** — recorded as the countersign basis for this calibration claim under the standing interpretation carried through D0.4 calibration (PASS `acbe2883`), D0.4 confirmatory (STOP `cf2d2256`), D0.5 calibration (STOP `b13c2cf1`), D0.7 calibration (STOP `024231de`), and D0.9 calibration (STOP `4b40ade8`): proceed generation-side versions on fresh seeds until cross-episode resident memory is done and working; bars never move post-hoc; claim compute only after battery + driver parse-check. Seeds 103001–103040 UNSCORED at this countersign. Election: battery complete 3/3 (Groq attempt4 after transient auth-403s; Leg3 lite attempt2), no waiver needed.

## Ruling

Battery R1 COMPLETE (Leg1 FAITHFUL-complete, Groq + Leg3 adjudicated, 0 patches). **COUNTERSIGNED as recorded above.** Proceed: calib driver from `b457637a` (else-branch seeds already 103001; CHANGE+WRONG gate 108→106 + scope strings only), parse-check constructed-only NOT run → FIRE ×2 bit-identical on 103001–103040 → ledger `stage2-tierD12-calibration.json` + closeout. Conf 104001–104040 reserved unscored. Bars unchanged (216/+6/+6/66/106/rig200).

## Addendum (2026-12-23, driver build): chain parenthetical corrected

Draft chain text reads "CHANGE+WRONG 108→106" (carried from D0.9 pattern). Actual else-branch gate in parent scan driver `b457637a` was 99 (`chgWrongGE99of160`, scan-lineage placeholder). Calib driver `stage2-tierD12-calibration-driver.js` SHA `d8c4271c` (74443ch, parse PASS, diff = 3 lines: mode/scope/gate) sets 99→106. The operative predeclared gate VALUE (106/160, gates section) is unchanged and correctly implemented; only the parenthetical parent-value reference was wrong. Recorded here; draft SHA `6a326cc3` untouched.
