# Tier D0.3 trav-sole — feasibility scan closeout (2026-12-23, REPORT-ONLY, pre-countersign)

Run: ×1 throwaway scan, seeds 75001–75040 SPENT, ledger `stage2-tierD03-travsole-feasibility-scan.json`, canonical hash `a28f5d3f`, wall 990 ms. Driver `stage2-tierD03-travsole-driver.js` (72109 chars, SHA `85c0242a`, parse PASS constructed-only pre-run; built from D0.2 driver `4304e718` + trav-sole firing + per-ruler diagnostics — line diff vs D0.2 verified: firing condition, rulerDetail collection/returns/rows, seeds, scope only). Battery R1 complete (`stage2tierD03-battery-adjudication.md`: Leg1 FAITHFUL-truncated, Leg3/Groq REJECT adjudicated 0 patches — all kernels priced in draft). Draft UNCOUNTERSIGNED; claim 76001–76040 + conf 77001–77020 remain reserved unscored.

## Scan criteria (predeclared) — 1 PASS, 2 FAIL (closest yet)

| Criterion | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | **240/240** | PASS |
| FULL-MESO ≥ RESET+4 (scan) | +4 | **+2** (159 vs 157) | FAIL (by 2) |
| NOISE guard | ≥64/80 | **56/80** | FAIL (by 8) |

Arms: FULL-MESO 159, RESET 157, TIERD2 166, TIERA 181, EF 160, INCORRECT 163, NONE 160, TIERB 141, PARTIAL 80; rig 105; route 230/240. Permutation MESO−RESET p=0.82 (null). Investigations 79, supersedes 48. **First positive persistence margin in six resident-policy scans** (v1 −5, v2 −9, v3 −4, D0.2 −10, D0.3 +2).

## Per-type diagnosis (eligible)

| Type | n | D0.3 MESO | D0.3 RESET | D0.3 TIERD2 | D0.2 MESO |
|---|---|---|---|---|---|
| NOISE | 80 | **56** | 45 | 66 | 39 |
| CHANGE | 80 | 79 | 80 | 80 | 74 |
| WRONG | 80 | **24** | 32 | 20 | 52 |

1. **Tav-sole firing: persistence finally rescues somewhere.** NOISE rescues 11 / losses 0 (FULL preserves 11 rooms RESET sole-t false-fires — evolved-L alignment removing trav dissent). CHANGE −1 (single loss). WRONG −8 (0 rescues/8 losses): FULL correct 24 (all sole-t relabels) vs RESET 32. Net +2 = +11 −1 −8.
2. **NOISE false revises: 24, all sole-t relabels.** Half (12/24) are rooms with **genesis coalition size 0** — no ruler dissented at genesis; trav dissent at decide time is drift-created (evolved trav/L), not genesis evidence. The other 12 have genesis size 1. All 24 false have strictWinners={t}; 11 NOISE-correct episodes had s as sole strict-winner (veto worked). Trav margin does not separate (margin≥2 sweep: NOISE false 24→8 but WRONG correct 24→12).
3. **WRONG misses (56): 33 with empty coalition under evolved L — and none of those rooms was presented before in its seed** (presentedBefore=0 for coal-none misses; overall only 6/56 misses were previously presented). So coalition-emptying is caused by *neighbour* relabels + trav drift, not self-alignment: FULL edits to neighbouring rooms shift u's masses until no ruler dissents under current L, while RESET (genesis L) retains genesis dissent and fires (32). Veto-priced misses: s-sole-strict 8, c-sole 2, cs 3, cst 2, ct 1 — majority clause would recover 6 WRONG (episode-local), t-inclusive 3, at 0 NOISE cost on this block's recorded flags.
4. **Episode-local counterfactual pricing** (applying alternative rules to recorded per-ruler flags; ignores state knock-ons — soleT reproduces actuals 159/157 exactly, validating the pricing frame): soleT+genesis-coalition-nonempty → FULL 171 (NOISE 68, WRONG 24) vs RESET 175 (NOISE 63, WRONG 32) = −4. soleT-gen-or-majority → 177 vs 181 = −4. tStrict+genesis → 174 vs 178 = −4. **The genesis filter passes the NOISE guard episode-locally (68≥64) but helps RESET more (+18 NOISE) than FULL (+12) — margin stays −4 before knock-ons.** The unpriced term is knock-on: 12–18 fewer false edits per arm means less neighbour poisoning, which is the measured cause of WRONG coalition-emptying (point 3) — only a fresh scan measures it.
5. **TIERA (episode-local flat) 181 beats every resident policy again** (166 TIERD2). Within-episode deciding from genesis state remains the bar resident memory must beat; Tier C v2 PASS scope untouched.

## Ruling (predeclared return path + owner directive)

Eligible PASS, margin FAIL by 2, NOISE FAIL by 8 → **draft returns unsigned, bars unchanged, no tuning on seeds 75001–75040.** Claim recommendation: none. Per owner directive, D0.4 drafted now (generation-side): trav-sole firing + genesis-coalition-nonempty requirement (stored genesis snapshot; rooms unanimous at genesis cannot be relabelled on drift evidence), majority clause NOT included (single-change isolation; flags already record its price), fresh scan seeds 78001–78040, same bars. See `stage2-tierD04-genesisanchored-prereg-DRAFT.md`.

Record: six resident policies built-and-tested, none beats RESET by the +4 scan margin. D0.3 is the first with positive persistence net (+2, NOISE rescues) — the remaining blockers are precisely measured: drift-created sole-t NOISE false fires on genesis-unanimous rooms (12/24), and neighbour-edit coalition-emptying on WRONG (33 misses). Both are addressed by the D0.4 genesis anchor (first directly; second via reduced false-edit poisoning — measured, not assumed).
