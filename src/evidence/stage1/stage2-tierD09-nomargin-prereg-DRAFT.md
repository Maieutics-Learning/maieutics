# Stage 2 Tier D0.9 — no-margin validated-pricing feasibility scan prereg DRAFT (2026-12-23, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT (generation-side fix after D0.8 scan FAIL; owner directive: iterate until working). Nothing countersigned, nothing built, nothing run.** Parents: D0.4 rests at calibration PASS (`acbe2883`, conf STOP `cf2d2256`); D0.5 scan PASS / calib STOP (`bc97f50d`/`b13c2cf1`); D0.6 scan PASS-degraded; D0.7 scan PASS / calib STOP (`f79e3b95`/`024231de`); D0.8 scan FAIL (`048082f8`: margin 0 — NOISE +12 cancelled by WRONG −7 / CHANGE −5 losses; closeout `stage2-tierD08-nomargin-feasibility-scan-closeout.md`). After D0.8, all firing variants in this family were priced over ALL spent anchored-family blocks (7 blocks, 1680 episodes) with a frame that reproduces every actual ledger summary exactly (`stage2-tierD09-variant-pricing.json`): **no-margin (D0.4 firing) is pooled-best (+34 pooled margin; per-block +8/+7/+6/+2/+6/+5/0)**; margin≥1 ≡ no-margin (trav masses integer, strict-win ⇒ margin≥1); margin≥2 +26, margin≥3 +27; genesis-coalition compensation +26; current-coalition conditions ≡ no-margin or worse (+3..+34); anchored-incumbent strict-win +33; anchored+margin +26. Fifteen variants priced, none beats no-margin. D0.9 therefore re-runs the pooled-best policy on a fresh full-size chain — stated openly as a variance-resolve version, not a new mechanism.

**Standing record (unchanged):** Tier A v2 PASSes; Tier B calib PASS + conf STOP; **Tier C v2.0 PASS calib+conf**; D0–D0.3 scans FAIL; D0.4 scan+calib PASS conf STOP; D0.5 scan PASS calib STOP; D0.6 scan PASS (competence degraded); D0.7 scan PASS calib STOP; D0.8 scan FAIL.

## The D0.9 policy (verbatim; identical firing to D0.8/D0.4)

Firing: relabel fires iff strictWinners(u)=={t} (sole trav strict-winner under current L) AND |C0(u)|≥1 (genesis coalition). No mass-margin condition. Foreign-adopt unchanged. Picker ANY, distinct-room WRONG, tier ladder, arms, RESET identical. Driver lineage `bab7b94f` (seeds/scope only).

**Rationale (stated openly):** validated pricing over 1680 spent episodes ranks no-margin first (+34) and shows every tested filter transfers margin from NOISE/WRONG-pace into WRONG/CHANGE protection at a net loss; pooled per-type for no-margin: NOISE +67, WRONG −21, CHANGE −12. Per-240 pace +4.9 sits below the +6 calib gate — claim passage requires a favourable-but-ordinary block draw (spent-block margins 0…+8; scan bar +4 met on 5/7, calib bar +6 on 4/7). Fresh full-size chain (scan→calib→full-size conf) is the predeclared arbiter; all prior FAILs preserved.

**Priced risks (battery to attack):** (a) Identical policy to D0.8 — variance rescan: 90001 drew margin 0, 78001 drew +8; if this block draws low, D0.9 fails identically and the family is exhausted at this gate form. (b) Pooled pace below calib gate: even a scan PASS leaves calibration a ~coin-flip; predeclared now, bars frozen regardless. (c) CHANGE structural losses (−12 pooled, all variants incl. margin≥3) unaddressed by any priced variant — NOISE advantage must carry them. (d) Seed-shopping optics: policy choice is pricing-based (1680 eps, frame-validated), seeds fresh and predeclared below, no spent seed reused, no bar moved.

## Everything else (unchanged, restated for self-containment)

Run: wfB(salt12) 48 genesis → B13 labels0 → 6 eps/seed, ANY picker, distinct-room WRONG, tier ladder (inert 5 blocks). State/decide/arms as D0.8. Diagnostics as D0.8 (strictWinners, rulerDetail, genesisCoalition/Strict, per-seed counts). Fencing: picker-conditioned; paired FULL−RESET; GM0 scope. Closeout competence table (FULL vs TIERD2) required before any calib recommendation (standing).

## Feasibility scan criteria (predeclared, conjunctive; throwaway seeds 93001–93040; report-only)

1. Eligible ≥216/240. 2. FULL-MESO ≥ RESET+4. 3. NOISE ≥64/80. Same bars. Failure → draft returns unsigned; family exhausted → owner escalation memo (pricing + realized record) with fresh-seed mechanism options beyond this family; bars frozen.

**Seed blocks (fresh; spent through 90001–90040):** scan **93001–93040**; calibration **94001–94040 reserved unscored**; confirmatory **95001–95040 reserved unscored** (full 40-seed design if reached). Untouched stopped-line reserves remain unscored (83001, 85001/86001, 89001, 91001/92001).

**Chain:** battery (3 legs, full draft, raws verbatim-first) → driver (from `bab7b94f`: seeds 93001/94001/95001 + scope) parse NOT run → scan ×1 under owner standing directive → closeout → countersign decision → calib draft 94001…

**PASS licenses:** calib draft 94001 (gates redeclared there from scan pace, predeclared before claim seeds). **FAIL licenses:** escalation memo; D0.9 rests at scan FAIL alongside D0.8. Bars never move.
