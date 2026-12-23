# Tier D0.2 ANY — feasibility scan closeout (2026-12-23, REPORT-ONLY, pre-countersign)

Run: ×1 throwaway scan, seeds 72001–72040 SPENT, ledger `stage2-tierD02-any-feasibility-scan.json`, canonical hash `c5f5f68b`, wall 843 ms. Driver `stage2-tierD02-any-driver.js` (71587 chars, SHA `4304e718`, parse PASS constructed-only pre-run; built from v3.0 driver `11f67139` + ANY change + diagnostics only — line diff vs v3 verified: picker gate, firing threshold, seed blocks, scan gates, per-seed ANY count, RESET decide diagnostic). Battery R1 complete (`stage2tierD02-battery-adjudication.md`: Leg1 FAITHFUL-truncated, Leg3 REJECT with denominator kernel patched, Groq REJECT priced; 0 spec/bar changes, 2 wording patches; draft SHA `db56addd`). Owner word before battery: "Go ahead, we aren't parking this until it is done and working". Draft UNCOUNTERSIGNED; claim 73001–73040 + conf 74001–74020 remain reserved unscored.

## Scan criteria (predeclared) — 1 PASS, 2 FAIL

| Criterion | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | **240/240** (NOISE 80, CHANGE 80, WRONG 80) | PASS |
| FULL-MESO ≥ RESET+4 (scan) | +4 | **−10** (165 vs 175) | FAIL |
| NOISE guard | ≥64/80 | **39/80** | FAIL |

Arms: FULL-MESO 165, RESET 175, TIERD2 154, TIERB 137, EF 160, TIERA 175, INCORRECT 163, NONE 160, PARTIAL 80; rig 141; route 214/240. Permutation MESO−RESET p=0.0063 (negative direction). Investigations 74, supersedes 93.

## Per-type diagnosis (eligible) vs v3.0 scan

| Type | n | D0.2 MESO | D0.2 RESET | D0.2 TIERD2 | v3 MESO |
|---|---|---|---|---|---|
| NOISE | 80 | **39** | 40 | 53 | 80 |
| CHANGE | 80 | 74 | 80 | 80 | 74 |
| WRONG | 80 | **52** | 55 | 21 | 23/38 |

1. **ANY picker solves eligibility completely:** 240/240 (v3: 198/240). Per-seed diagnostic: 0/40 seeds with zero ANY-coalition rooms (min 3 ANY rooms/seed; distribution 3–9). Majority-room counts unchanged as expected (9 seeds zero, 26 exactly one). Tier-2 again inert (0 episodes, max probe path 7).
2. **ANY firing destroys NOISE, as priced:** 39/80 correct (RESET identical policy 40/80 — the collapse is the firing regime, not persistence). False revises 41: strict-win count 1 in 37, 2 in 3, 3 in 1. All 39 correct NOISE decisions had strict-win count 0. By coalition: t-only 11, ct 11, s-only 9, cs 5, c-only 1 (wins=1 cases). Genesis coalition size 1 accounts for 35/41 false fires; size-0 rooms false-fire 6/35 (evolved-L dissent).
3. **WRONG correct firings are the mirror image:** 52/80 correct (44 wins=1, 5 wins=2, 3 wins=3; all relabel path). Wins=1 correct by coalition: **t-only 34**, ct 7, s-only 3. All 28 WRONG misses PRESERVE with wins=0 (23 with empty coalition under evolved L — room already aligned by earlier edits; RESET also PRESERVEs 25/28, so only 3 WRONG losses are persistence-attributable).
4. **No recorded scalar separates wins=1 WRONG-correct from wins=1 NOISE-false:** trav margins overlap (NOISE t-only false margins ≥ WRONG correct at every threshold; sweep: ratio ≥2.0 removes 22/41 NOISE false but loses 21/52 WRONG correct); genesis coalition size concentrates at 1 for both (WRONG correct 42/52 size-1; NOISE false 35/41 size-1); cfC0 bands overlap. The one separating feature is **ruler identity**: trav-only dissent precision 34/(34+11)=76% WRONG-correct, while semantic-only dissent is anti-correlated (3 correct vs 9 false) and count-involved wins=1 firings are mostly NOISE-false (17 false vs 7 correct ct).
5. **Persistence net −10 = 1 rescue / 11 losses** (NOISE −1: 1 rescue/2 losses; CHANGE −6: 0/6, of which 5 via foreign-adopt blocked under evolved L — RESET wins=null foreign path; WRONG −3: 0/3). False ANY edits early (NOISE ep≥3 correct drops to 4–6/13–14 per ep vs 8/13–14 ep0–2) poison L for later episodes in both CHANGE (foreign label pre-adopted by false relabel) and WRONG (coalition emptied).
6. **Battery Leg3 expectation borne out with correction:** ANY≡v2 ∃-strict-win firing measured NOISE 39/80 on this block (v2 block: 48/80) — worse than the point estimate; the "bound" framing was rejected in adjudication, the direction was right.

## Ruling (predeclared return path + owner directive)

Eligible PASS, margin FAIL, NOISE guard FAIL → **draft returns unsigned, bars unchanged, no tuning on seeds 72001–72040.** Claim gate recommendation: none. Per the owner's standing directive ("until it is done and working"), the next version is drafted now as a generation-side fix on fresh seeds (75001+): trav-sole-strict firing (fire iff trav ruler is the sole strict-winner) with ANY picker retained, per-ruler strict-win flags recorded — see `stage2-tierD03-travsole-prereg-DRAFT.md`. Bars (216 / +4 / 64) carry over unchanged; D0.2's 39/80 does not move them.

Standing record update: cross-episode resident memory still unproven. Four D-full policies + D0.2 built-and-tested, each fixing its target fault and exposing the next coupling: combined-mass under-fires; per-ruler over-fires NOISE + reuse inversion; majority+distinct+widen fixes NOISE/inversion, supply+picker-mismatch binds; ANY fixes supply+WRONG firing, NOISE collapses and persistence poisons via false edits.
