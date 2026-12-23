# Tier D-full v3 — feasibility scan closeout (2026-12-22, REPORT-ONLY, pre-countersign)

Run: ×1 throwaway scan, seeds 69001–69040 SPENT, ledger `stage2-tierDfull-v3-feasibility-scan.json`, canonical hash `82984af6`, wall 661 ms. Driver `stage2-tierDfull-v3-driver.js` (70558 chars, SHA `11f67139`, parse PASS constructed-only pre-run; built from v2.0 driver + the three owner-named changes + battery diagnostics only). Battery R1 complete (`stage2tierDfullv3-battery-adjudication.md`: Leg1 FAITHFUL-truncated, Leg3 REJECT with 1 diagnostic kernel accepted, Groq REJECT priced; 0 spec/bar changes). Draft UNCOUNTERSIGNED; claim 70001–70040 unscored.

## Scan criteria (predeclared) — BOTH FAIL

| Criterion | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | **198/240** (NOISE 80, CHANGE 80, WRONG 38) | FAIL (by 18) |
| FULL-MESO ≥ RESET+4 (scan) | +4 | **−4** (177 vs 181) | FAIL |

Arms: FULL-MESO 177, RESET 181, TIERD2 183, TIERB 150, EF 160, TIERA 130, INCORRECT 125, NONE 118, PARTIAL 80; rig 121; route 196/198. Permutation MESO−RESET p=0.125. Investigations 74, supersedes 23 (v2: 68).

## Per-type diagnosis (eligible) vs v2.0 scan

| Type | n | v3 MESO | v2 MESO | v3 RESET | v3 TIERD2 |
|---|---|---|---|---|---|
| NOISE | 80 | **80** | 48 | 80 | 65 |
| CHANGE | 80 | 74 | 78 | 78 | 80 |
| WRONG | 38 (v2: 53) | 23 (61%) | 33/53 (62%) | 23 | **38** |

1. **Majority firing solves NOISE completely** (80/80, both MESO and RESET; v2 single-ruler 48/80). The v2.0 over-fire fault is closed by Change 1.
2. **But the picker/firing mismatch (battery Leg3-a) is now measured exactly:** all 15 WRONG misses are PRESERVE with strict-win count 0 (6) or 1 (9) under current L; all 23 WRONG episodes with ≥2 strict-wins were relabelled correctly. TIERD2 (episode-local count decide) is correct on all 38, including all 15 MESO misses. The plurality-coalition picker selects rooms the majority-of-strict-wins policy cannot fire on. No WRONG episode this block took the foreign-adopt path (23 relabel / 15 preserve).
3. **Distinct-room WRONG removes the persistence inversion** (WRONG MESO 23 = RESET 23, 0 rescues / 0 losses; v2 was 33 vs 45) — Change 2 works as designed. Cost: supply falls 53→38. Per-seed diagnostic is exact: 11 seeds have zero majority-coalition rooms among all visited, 20 seeds have exactly one (its second WRONG slot locks under distinct-room), 9 seeds have ≥2. 80 − 22 − 20 = 38, to the episode.
4. **Tier-2 widening is inert on GM0:** 0 tier-2 episodes used. Maximum probe path over the block is 7 steps — distObs ≤10 already covers every reachable room from every track position, so the 10–24 band contains no additional qualifying rooms. Widening the reach ladder cannot manufacture rooms that do not exist (zero-room seeds) and reach was never the binding constraint.
5. **Net persistence −4 = 0 rescues / 4 losses, all CHANGE.** Each loss: MESO PRESERVE with strictWins=1 under its evolved L where RESET (genesis L) fired — earlier edits partially aligned L, leaving <2 strict-wins against the new door. Persistence now hurts only via CHANGE, not WRONG.

## Ruling (predeclared return path)

Both criteria fail → **draft returns to owner, bars unchanged. No tuning.** Countersign not recommended. Three built-and-tested D-full policies now stand on record, each fixing its target fault and exposing the next coupling: combined-mass (v1) under-fires WRONG 46%; per-ruler (v2) over-fires NOISE (48/80) and reuse inverts persistence (−9); majority-of-strict-wins + distinct-room + widening (v3) fixes NOISE (80/80) and the WRONG inversion (23=23) but under-fires picker-selected WRONG rooms (15/38 <2 strict-wins), distinct-room supply locks 42 slots, and widening is inert. The binding constraints are structural on GM0: majority-coalition room scarcity (31/40 seeds ≤1 room) and the plurality-picker vs strict-firing profile mismatch. TIERD2 remains unbeaten by any resident policy (183 vs best MESO 177; v2 block 200).

Owner options: (1) park the D-full line after three built-and-tested versions — machinery on record, resident policies rejected three times — and return to the owner sequence (D0.2 ANY-ruler / scale-harden Tier C / active-probe design); (2) D-full v4 with picker profile aligned to firing (strict-win≥2 selection instead of plurality coalition — aligns the mismatch but draws from a subset of the already-scarce mis_maj rooms, so eligibility worsens by construction unless the profile itself is rethought); (3) revisit Gate 1's eligibility budget as an owner bar decision (bars never moved by the agent; an owner-ordered bar change would be a new draft on fresh seeds, 71001+).

Bars never moved; Tier C v2.0 PASSes untouched; nothing pushed.
