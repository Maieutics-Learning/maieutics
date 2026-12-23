# Tier D-full — feasibility scan closeout (2026-12-22, REPORT-ONLY, pre-countersign)

**Built and tested as ordered** (owner: "build the full thing"): resident mesostructure driver `stage2-tierDfull-driver.js` (68171 chars, SHA `d8ef8084`, parse PASS constructed-only pre-run) implementing genesis mesostructure with provenance edges, kill-conditions, dependents/blast radius, tension/supersede records, cheap-door investigations, and cross-episode graph edits — mouse-side only, no lab-filing machinery. Battery R1 complete (`stage2tierDfull-battery-adjudication.md`: Leg1 FAITHFUL, Leg3 PARTIAL-priced, Groq PARTIAL-definitions; 4 wording patches, 0 bar/policy changes). Scan ×1 on throwaway seeds 63001–63040 SPENT, ledger `stage2-tierDfull-feasibility-scan.json`, canonical hash `8d5841b9`, wall 306 ms. Draft remains **UNCOUNTERSIGNED**; claim seeds 64001–64040 unscored.

## Scan criteria (predeclared) — BOTH FAIL

| Criterion | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible episodes | ≥216/240 | **199/240** (NOISE 80/80, CHANGE 80/80, WRONG 39/80) | FAIL |
| FULL-MESO ≥ RESET+4 (scan) | +4 | **−5** (161 vs 166) | FAIL |

Arms (correct/240): FULL-MESO 161, RESET 166, TIERD2 190, TIERB 168, EF 160, TIERA 152, INCORRECT 119, NONE 119, PARTIAL 80; rig (FULL-MESO shuffled) 104; route 190/199 eligible. Machinery fired for real: 77 investigations (MESO) / 80 (RESET), 32 supersede relabels. Persistence contrast measurable: rescues 3, losses 8 vs RESET; late-episode (ep≥1) diff −5; permP descriptive 0.2266.

## Per-type diagnosis (eligible episodes)

| Type | n | FULL-MESO | RESET | TIERD2 |
|---|---|---|---|---|
| NOISE | 80 | 66 | 64 | 71 |
| CHANGE | 80 | 77 | 80 | 80 |
| WRONG | 39 | **18** | 22 | **39** |

1. **WRONG supply (presentation track):** 11/40 seeds have zero eligible WRONG episodes (19 seeds have 1, 10 have 2). Root cause: mis_maj rooms are scarce (D0.1's 3.4% finding) AND the track excludes already-presented rooms, so a seed with one mis_maj room cannot fill its second WRONG slot. Eligibility fails independent of policy.
2. **WRONG decide (policy):** FULL-MESO preserves on 21/39 eligible WRONG — the combined-mass contest (challenger trav+sem mass > incumbent support) too often favours the incumbent, whose same-cluster doors are numerous and semantically near. TIERD2 revises on all 39. The query policy as preregistered is incumbent-biased: provenance *mass* is not provenance *verdict* — a label can have more supporting mass and still be the wrong filing (that is exactly misPrimary).
3. **NOISE false revises:** 14/80 — under arm-evolved labels/dynamic trav, dissent appears at rooms the genesis picker certified ¬mis_maj, and mass contest sometimes relabels. Persistence damage also visible in CHANGE (MESO 77 vs RESET 80: three foreign doors missed after earlier edits changed M_L(u)). Net persistence measured negative (−5) — Leg3's error-propagation risk materialised mildly, as the contrast was designed to detect.

## Ruling (draft's predeclared return path)

Both scan criteria failed → **draft returns to owner, bars unchanged. No tuning done** (policy mass-contest and presentation exclusions are generation-side components; changing either is a new version with own draft+battery+fresh seeds). Countersign not recommended on v1.0. Claim seeds 64001–64040 stay unscored. The *system* (resident graph, investigations, edits, RESET ablation) demonstrably works as machinery — 77 investigations and 32 supersedes executed mouse-side within step asserts — what failed is this policy + presentation pairing, measured by the scan built for exactly that.

Owner options (pick one; none pre-claimed):
1. **D-full v2 policy draft:** relabel trigger per-ruler contest (any ruler whose challenger mass beats incumbent mass *under that ruler's own weights* — aligns decide with the mis_r definitions that present WRONG rooms) + presentation supply fix (allow room reuse across episodes with a different door, or genesis-side oversampling disclosed in draft). New draft + battery + fresh scan (65001+ block allocator's choice; 64001 stays reserved for stopped v1.0).
2. **Park D-full v1** (system built/tested, policy rejected), return to owner sequence: D0.2 ANY-ruler / scale-harden Tier C / revisit meso later with v2 policy.
3. **Rescan same design** — not recommended: eligibility failure is structural (11/40 seeds zero WRONG rooms), not block luck; and policy trails TIERD2 by 29 episodes, far outside rescan variance.

Bars never moved; Tier C v2.0 PASSes untouched; nothing pushed.
