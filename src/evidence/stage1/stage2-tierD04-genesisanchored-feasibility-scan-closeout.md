# Tier D0.4 genesis-anchored — feasibility scan closeout (2026-12-23, REPORT-ONLY, pre-countersign)

Run: ×1 throwaway scan, seeds 78001–78040 SPENT, ledger `stage2-tierD04-genesisanchored-feasibility-scan.json`, canonical hash `c24358c5`, wall 770 ms. Driver `stage2-tierD04-genesisanchored-driver.js` (73132 chars, SHA `d951a5f3`, parse PASS constructed-only pre-run; built from D0.3 driver `85c0242a` + genesis anchor + genesis-strict diagnostics — line diff vs D0.3 verified: firing condition, genCoal0/genStrict0 build, meso row fields, seeds, scope only). Battery R1 (`stage2tierD04-battery-adjudication.md`: Leg1 FAITHFUL-truncated, Groq REJECT adjudicated, Leg3 Gemini unreachable after 4 attempts/3 ids — waiver precedent documented; 0 patches). Draft UNCOUNTERSIGNED at scan time (owner standing directive: "until it is done and working"); claim 79001–79040 + conf 80001–80020 reserved unscored.

## Scan criteria (predeclared) — ALL PASS (first resident-policy scan PASS)

| Criterion | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | **240/240** | PASS |
| FULL-MESO ≥ RESET+4 (scan) | +4 | **+8** (183 vs 175) | PASS |
| NOISE guard | ≥64/80 | **68/80** | PASS |

Arms: FULL-MESO 183, RESET 175, TIERA 175, TIERD2 157, INCORRECT 160, EF 160, NONE 160, TIERB 136, PARTIAL 80; rig 94; route 232/240. Permutation MESO−RESET p=0.077. Investigations 79, supersedes 48.

## Per-type diagnosis (eligible)

| Type | n | D0.4 MESO | D0.4 RESET | Rescues | Losses |
|---|---|---|---|---|---|
| NOISE | 80 | **68** | 56 | 12 | 0 |
| CHANGE | 80 | 79 | 79 | 0 | 0 |
| WRONG | 80 | 36 | 40 | 0 | 4 |

1. **The knock-on hypothesis paid:** vs D0.3's episode-local −4 projection, the genesis anchor's reduction in false edits (anchor-blocked sole-t NOISE decisions recorded: 5 FULL-side this block) plus reduced poisoning flipped margin to **+8**, with all 12 rescues on NOISE episodes (ep1:2, ep2:2, ep4:3, ep5:5 — late-episode alignment: earlier correct edits remove trav dissent on later NOISE rooms where RESET, at genesis L, false-fires). Losses: 4 WRONG (ep4:1, ep5:3), neighbour-poisoning coal-emptying persists at reduced scale (30 WRONG misses wins=none).
2. **NOISE false revises: 12, all genesis-anchored sole-t relabels** (drift-only dissent fully suppressed by the anchor: 0 false fires on genesis-unanimous rooms). Guard passes with headroom 4.
3. **WRONG correct 36 (all sole-t anchored relabels)** vs RESET 40: WRONG remains the persistence-negative type (−4), CHANGE neutral (79=79, 1 foreign-path miss each side… 79/80 both). The resident advantage is NOISE-preservation through aligned L — exactly the cross-episode memory signature: theory edits from earlier episodes correctly preserve later rooms.
4. Tier-2 inert fourth consecutive block (0 episodes, max probe 7). TIERA 175 ties RESET; FULL beats TIERD2 by +26.

## Ruling (predeclared path)

**SCAN PASS (all three criteria).** Per draft: licenses drafting the calibration claim (79001 block) through battery→countersign→fire. Cross-episode resident memory is still NOT established — scan is report-only throwaway; claim requires countersigned calibration ×2 bit-identical PASS + confirmatory PASS on untouched blocks. Calibration draft filed same day (`stage2-tierD04-calibration-prereg-DRAFT.md`, seeds 79001–79040, gates predeclared there before any claim compute). Bars unchanged; scan seeds 78001–78040 spent and never reused.
