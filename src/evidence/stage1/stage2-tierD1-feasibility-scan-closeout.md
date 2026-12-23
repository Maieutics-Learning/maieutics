# Tier D0.1 — feasibility scan closeout (2026-12-22, REPORT-ONLY, pre-countersign)

Run: ×1 throwaway scan, seeds 60001–60040 SPENT (never claimable), ledger `stage2-tierD1-feasibility-scan.json`, canonical hash `a941d129`, wall 642 ms. Driver `stage2-tierD1-driver.js` (69007 chars, SHA `c99d1400`, parse PASS constructed-only before run; one pre-run logic fix to descriptive arms — single-ruler arms now need ≥1 coalition ruler, majority flag false — no champion/picker effect). Battery R1 complete (`stage2tierD1-battery-adjudication.md`: Leg1 FAITHFUL, Leg3 ACCEPT, Groq PARTIAL-priced; 2 wording patches, 0 spec changes). Draft `stage2-tierD1-prereg-DRAFT.md` remains **UNCOUNTERSIGNED**. Claim seeds 61001–61040 unscored.

## Scan criteria (predeclared) — SPLIT: margin PASS, eligibility FAIL

| Criterion | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥37/40 | **36/40** (NOISE 14/14, CHANGE 13/13, WRONG 9/13) | FAIL |
| FULL-D1 ≥ TIERD2+2 | +2 | **+5** (36 vs 31; 5 rescues, 0 losses) | PASS |

FULL-D1 36/40 (perfect on its 36 eligible), TIERD2 31, TIERB 27, TIERA 26, EF 27, INCORRECT 21, rig 25, route 36/36 eligible. Count-cf traps chosen 9/14 NOISE. Coalition sizes on eligible: 0→18, 1→9, 2→4, 3→5. Descriptive arms on same episodes: ANY-D1 29, TRAV-D1 33, SEM-D1 33 (majority champion beats best single ruler descriptively here). Unconditioned prevalence over 1616 visited distObs≤10 rooms: mis_maj 55 (3.4%), mis_any 263 (16.3%), semantic-flip rooms 39 (2.4%). Permutation p (descriptive) 0.0625.

## Diagnosis

The majority mechanism works where presented (5 rescues, 0 losses, +5 margin — the vector decide earns its keep on dissent rooms), but **mis_maj rooms are scarce**: two-of-three rulers must dissent, and the semantic ruler rarely dissents (D0 v1.0 finding), so mis_maj ≈ intersections that occur in only ~3.4% of candidate rooms. WRONG exhaust already searches the whole ladder; 4/13 WRONG seeds simply contain no mis_maj room in the visited distObs≤10 set. This is profile scarcity, not a draw-cap defect (contrast Tier C v2.0's ladder fix). No picker change manufactures mis_maj rooms without changing the profile definition itself.

## Ruling (draft's predeclared return path)

Both scan criteria were required; eligibility failed → **draft returns to owner, bars unchanged. No tuning done.** Countersign not recommended on this draft. Claim seeds 61001–61040 stay unscored.

Owner options (pick one; none pre-claimed):
1. **D0.2 ANY-champion:** champion = mis_any (revise if any ruler dissents + coalition door). Supply-rich (16.3% rooms; WRONG exhaust over mis_any), rescues vs control then come only from WRONG sem/trav-dissent rooms (NOISE dissent cell empties since ¬mis_any excludes mis_c). New draft + battery + fresh scan block (63001+ if 61001/62001 stay calib/conf reservations — allocator's choice).
2. **Rescan same design on a fresh throwaway block** (Tier C v2 precedent: R1 FAIL → R2 PASS, 56001): variance argument only — 36 is one seed short; mis_maj scarcity is structural (3.4% rooms), so a rescan PASS would be luck-of-block, and the same scarcity would stalk calib eligibility (≥37 gate is over claim seeds, where it cannot be rescanned). Not recommended as more than a measured gamble; if ordered, scan block = fresh 63001–63040, calib stays 61001.
3. **Park Tier D0.1** (majority form rejected on supply), keep vector storage for D-full, proceed scale/harden Tier C per owner sequence.

Bars never moved; Tier C v2.0 PASSes untouched; nothing pushed.
