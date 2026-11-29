# U71 start-here (contextless orientation, 2026-11-28)

> CURRENT STATE (2026-11-29 audit repair, logging-only): through WISH-D v1.2 EXECUTED + MOUTH-PORT v1.0 drafted. Verdicts: U71-0-PASS; FREEZE-PASS; U71-1 N/M/F triple PERSISTS/DEGRADES; B-COMB PERSISTS/DEGRADES; FULL-v11 triple PERSISTS/DEGRADES; KAG K0/K1c/K2b PASS + K3 FORCED-TO-USE; VH HALT@R0; DISTILL BLOCKED@D0; MESH-OPEN; MOUTH-OPEN; MOUTH-TRUTH; SELF-1 v1.1 BLOCKED-SENS then v1.2 SELF-CARRY; TWIN-1 v1.2 TWIN-TALK; SELF-2 SELF-ACT; TWIN-2 TWIN-REPAIR; WISH-M MENU-NONE FREE-NONE MISSING-FLAG; WISH-Q Q-FAIL Q-FLAG MENU-NONE FREE-NONE; WISH-C E-FAIL MENU-NONE FREE-NONE; WISH-D MODE 30/42 LOCUS 18/42 USEFUL 0/12. Licenses ONLY locus-directed head-repair proposal (WISH-D firewall). MOUTH-PORT v1.0 drafts NOT licensed, no battery yet. Quota 2940.918/108000. NO PUSH without explicit owner order + PAT.

## Battery / premise / ledger conventions
- Every battery: barrage (N fresh generateText scouts, sealed briefs, <=150-word verdict+falsifier) -> adjudicate (ACCEPT/REJECT/PARTIAL, all logged) -> patch once -> re-close on new version -> confirm -> stop on barren red / unanimous STANDS. Verbatims durable beside results docs. Never reuse reviewers across versions.
- Ledgers: `d-u71-0-oracle.json` (per-seed + pooled), `d-u71-0-gates.json` (T0 lines + T0f + pooled).
- Drivers: `u71-generator.js` (canonical gen) + `u71-oracle.js` (dwell-aware filter + T0a–T0g + recompute). U70 files are read-only references.

## Steps (in execution order)
| # | Step | Verdict / status | Key files |
|---|---|---|---|
| 0 | U71-0 prep | Step 0 + paper sweep filed | `src/evidence/conversations/2026-11-28-u71-0-prep.md` (stub) |
| 1 | U71-0 v1.0 battery | Barrage 10: 9 STANDS / 1 NEEDS-PATCH (r10 valid-ECE definition adopted) | `premise-u71-0-v1.0.md`, `u71-0-prereg-proposal-v1.0.md`, `u71-0-battery/r1..r10.md`, `fresh-eyes-u71-0-v1-results.md` |
| 2 | U71-0 v1.1 patch | r10 only: F12 v1.1 valid ECE/MCE + calTrace verbatim into §5 + T0f/T0g + G0 | `premise-u71-0-v1.1.md`, `u71-0-prereg-proposal-v1.1.md` |
| 3 | U71-0 v1.1 re-close | 4/4 STANDS + confirm 2/2 CONSISTENT → CLOSED | `u71-0-battery/re1..re4.md`, `dc1..dc2.md`, `fresh-eyes-u71-0-v11-reclose-results.md` |
| 4 | Monty intake | Filed analogy-only (no numbers, no mechanism taken) | `src/evidence/synthesis/monty-final-paper-intake-2026-11-28.md` |
| 5 | U71-0 EXECUTED | U71-0-PASS (countersigned v1.1 EXACT): G0 all green, 20/20, oracle table above | `u71-task-spec.md`, `u71-generator.js`, `u71-oracle.js`, `d-u71-0-oracle.json`, `d-u71-0-gates.json`, `self-u71-0-closeout.md` |
| 6 | Freeze + U71-1 EXECUTED | FREEZE-PASS; U71-1 triple-fail N/M/F all PERSISTS/DEGRADES (held oracle 0.9475) | `u71-freeze.json`, `d-u71-1-wave.json`, `d-u71-1-analysis.json`, `self-u71-1-closeout.md` |
| 7 | B-COMB + FULL v1.0 batteries | Both CLOSED STANDS v1.0 (barrage 10/10 + re-close 4/4 + confirm 2/2, 0 patches) — countersigned | `premise-u71-bcomb-v1.0.md`, `u71-bcomb-prereg-proposal-v1.0.md`, `premise-u71-2m-full-v1.0.md`, `u71-2m-full-prereg-proposal-v1.0.md`, `u71-bcomb-battery/`, `u71-2m-full-battery/`, 4 fresh-eyes results docs |
| 8 | B-COMB EXECUTED + FULL feasibility | B: TRAIN-PERSISTS (probe 0.6405, delay 9, lift +0.0468) + HELDOUT-DEGRADES; first true AGE (1hop +0.027 train vs N); B-vote PARKED. FULL: feasibility PASS (env NO, smoke s0 0.8133/s20 0.6633) | `u71-bcomb-driver.js`, `d-u71-bcomb-wave.json`, `d-u71-bcomb-analysis.json`, `self-u71-bcomb-closeout.md`, `u71-1-m-age-correction.md`, `u71-2m-full-envcheck.js`, `u71-2m-full-mapping.md`, `u71-2m-full-stub.js`, `self-u71-2m-full-closeout.md` |
| 9 | FULL v1.1 battery + wave | Battery CLOSED STANDS v1.1 (16/16, thrust = shuffle-gap). Wave 120/120 triple-PERSISTS/DEGRADES: gaps ≈0/negative (displacement disengaged); unfam 0.6755 beats GRU A0/B descr; oracle 0.9472 | `premise-u71-2m-full-v1.1.md`, `u71-2m-full-prereg-proposal-v1.1.md`, `u71-2m-full-v11-battery/`, 2 fresh-eyes v1.1 docs, `u71-2m-full-wave.js`, `d-u71-2m-full-wave.json`, `d-u71-2m-full-analysis.json`, `self-u71-2m-full-v11-closeout.md` |
| 10 | KAG v1.0 battery + execution | Battery CLOSED STANDS v1.0 (16/16). K0-PASS; K1-PASS (K1c: 91 tests); K2-PASS (K2b: RUN_EXIT=0, 100 eps, acc 1.0, rot-err 5.69); K3 FORCED-TO-USE (port fragment → future PORT prereg). GPU 2940.9s/≤7200s | `premise-u71-2m-kag-v1.0.md`, `u71-2m-kag-prereg-proposal-v1.0.md`, `u71-2m-kag-battery/`, 2 fresh-eyes docs, `kag/` (5 kernels + 5 ledgers + eval-stats-k2b.csv + k3-ruling.md + closeout) |

## Defects closed (were review-confirmed at 76d57604; now fixed in-code)
- A: oracle constant-psw vs dwell-25 generator → age-augmented semi-Markov filter from generator law.
- B: oracle double-draw vs neural single-draw on blocked switches → ONE switch draw, block counter, new bases.
- C: spec 1-trial lag vs code ctx[t] same-trial → lagged cue + filed t=0 rule, hypothesis-internal (no truth peek).

## Queued (each own prereg + battery + countersign; nothing licensed)
- U71-VH (vote held-out, v1.0 drafts filed) → U71-PORT (resampling/graph fragment, v1.0 drafts filed) → U71-DISTILL (solo student, v1.0 drafts filed). Order licensed by owner 2026-11-28 ("lets do those three"). Each needs battery → re-close → countersign before compute. U71-2M-PORT follow-up (if PORT engages) and multi-LM Kaggle phase queued behind.

## Push status
- Last push 8a5d8c84. UNPUSHED (2026-11-29 audit): U71-0 battery (16) + proposals/premises + spec/gen/oracle + ledgers + closeout + READMEs + intake + freeze/U71-1/B-COMB/FULL-v1.0/FULL-v1.1/KAG batteries + all execution ledgers/closeouts + kag/ phase files + receipts. NO PUSH without order + PAT.

| 11 | VH v1.1 + MESH v1.2/v1.3 + DISTILL v1.3 batteries + executions | VH HALT@R0 (60/60 regen mismatch, F11+F12 drift, weights never persisted); MESH-OPEN (UP 20 nodes/60 edges exact, DOWN echo exact, v2 kernel 148146864, CPU 0 GPU); DISTILL BLOCKED@D0 (same mechanism, no compute) | `u71-vh-driver.js`, `d-u71-vh-*.json`, `self-u71-vh-closeout.md`, `u71-mesh-spec-v1.2/v1.3.md`, `kag/mesh-*.py/json`, `self-u71-mesh-closeout.md`, `self-u71-distill-blocked.md` + 3 battery dirs + fresh-eyes docs |
| 12 | MOUTH v1.1/v1.2 + MOUTH-T v1.1 | MOUTH-OPEN (UP perfect, DOWN echo True v3 148176300, SELF 7/7, 0 GPU); MOUTH-TRUTH (sep 0.5855, truth 12/12, admit 72/72, trials 72/72, v3 kernel 148184142) | `u71-mouth-spec-v1.1/v1.2.md`, `kag/mouth-*.py/json`, `self-u71-mouth-closeout.md`, `u71-mouth-t-spec-v1.1.md`, `kag/mouth-t-*.py/json/weights`, `kag/self-u71-mouth-t-closeout.md` |
| 13 | SELF-1 v1.1/v1.2 + TWIN-1 v1.2 | v1.1 BLOCKED-SENS (spec gate unsatisfiable, 84/84 readback holds); v1.2 SELF-CARRY (84/84+84/84+12/12, kernel 148193416); TWIN-1 v1.2 TWIN-TALK (v4 kernel 148195691, 12/12+12/12, OID-PROOF True) | `u71-self-spec-v1.1/v1.2.md`, `kag/self-*.py/json`, `kag/self-u71-self-carry*.md`, `u71-twin-spec-v1.2.md`, `kag/twin-*.py`, `twin-parts/`, `kag/self-u71-twin-v12-closeout.md` |
| 14 | SELF-2 v1.0 + TWIN-2 v1.1 | SELF-ACT (sick-abstain 72/72, clean-abstain 0/12, kernel 148207981); TWIN-REPAIR (12/12, fresh-proc, v2 kernel 148212679) | `u71-self2-spec-v1.0.md`, `kag/self2-*.py/json`, `kag/self-u71-self2-v10-closeout.md`, `u71-twin2-spec-v1.1.md`, `kag/twin2-*.py`, `kag/self-u71-twin2-v11-closeout.md` |
| 15a | WISH-M v1.1 stub | MENU-NONE FREE-NONE NOT-CRUTCH MISSING-FLAG (healthy ok; base sep 0.585492 commit 2d8d77e7 admit 72/72; kernel v3 148221139) | `u71-wishm-trial-spec-v1.1.md`, `kag/wishm-kernel-v1.py`, `self-u71-wishm-closeout.md`, `wishm-battery/` + results |
| 15b | WISH-Q v1.1 | Q-FAIL Q-FLAG MENU-NONE FREE-NONE NOT-CRUTCH (12 graphs labels 4 margin ~0.094 L0 abstain 12/12 top2 0/12; kernel 148223658) | `u71-wishq-trial-spec-v1.1.md`, `kag/wishq-kernel-v1.py`, `self-u71-wishq-closeout.md`, `wishq-battery/` + results |
| 15c | WISH-C v1.1 | E-FAIL MENU-NONE FREE-NONE CRUTCH-formal (E 0.0<D 0.5<null 0.25 singles 0.0 p=1.0; kernel 148225691) | `u71-wishc-trial-spec-v1.1.md`, `kag/wishc-kernel-v1.py`, `self-u71-wishc-closeout.md`, `wishc-battery/` + results |
| 15d | WISH-D v1.2 | MODE 12/12,12/12,6/6,0/12 pool 30/42 LOCUS 12/12,0/12,6/6,0/12 pool 18/42 USEFUL 0/12 KNN 16/42 (kernel 148231109 CPU 0 GPU; log-head + 40 verdict lines filed) | `u71-wishd-trial-spec-v1.1.md`, `u71-wishd-json-schema-v1.1.json`, `kag/wishd-kernel-v2.py`, `kag/wishd-v2-log-head.txt`, `kag/wishd-v2-log-verdict-lines.txt`, `self-u71-wishd-closeout.md`, `wishd-battery/` + delta + results |
| 16 | MOUTH-PORT v1.0 drafts | premise + proposal filed 2026-11-29, NOT licensed, no battery yet (transparent mouth: ids-only loop, T18a-d) | `premise-u71-mouth-port-v1.0.md`, `u71-mouth-port-prereg-proposal-v1.0.md` |
