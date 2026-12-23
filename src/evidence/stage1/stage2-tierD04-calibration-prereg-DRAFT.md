# Stage 2 Tier D0.4 — genesis-anchored calibration claim prereg DRAFT (2026-12-23, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT (filed after D0.4 feasibility scan PASS; nothing countersigned, nothing run on claim seeds).** Parent: Tier D0.4 scan PASS (`c24358c5`, throwaway 78001–78040 spent; closeout `stage2-tierD04-genesisanchored-feasibility-scan-closeout.md`): eligible 240/240, FULL−RESET **+8** (183v175), NOISE **68/80** — first resident policy to pass all three predeclared scan criteria. This draft declares the calibration CLAIM on untouched seeds 79001–79040 with claim-strength gates fixed HERE, before any claim compute. Policy/run/arms/diagnostics verbatim D0.4 scan (`stage2-tierD04-genesisanchored-prereg-DRAFT.md` `efa4125f` as battery-patched, driver lineage `d951a5f3`); only seed block + gates change. Owner standing directive (2026-12-23, "until it is done and working") carries this chain; countersign is recorded explicitly below before FIRE.

**Standing record (unchanged):** Tier A v2 PASSes; Tier B calib PASS + conf STOP; **Tier C v2.0 PASS calib+conf** (within-episode champion); D0/D0.1/D-full v1–v3/D0.2/D0.3 scans FAIL (drafts returned, bars unchanged); **D0.4 scan PASS** (report-only, establishes nothing by itself).

## Calibration gates (conjunctive; seeds 79001–79040; 240 episodes; run ×2 bit-identical)

1. **Eligible episodes ≥216/240.**
2. **FULL-MESO ≥ RESET+6** (claim margin — stricter than scan +4; v3 draft's calib margin form).
3. **FULL-MESO ≥ TIERD2+6** (v3 calib form; scan measured +26).
4. **NOISE ≥66/80** (v3 calib form; scan measured 68/80).
5. **CHANGE+WRONG ≥110/160** (scan measured 115/160; NONE/PARTIAL floor 80). Basis stated openly: gate set from scan-block feasibility with headroom, predeclared here before any 79001-block compute; claim seeds untouched to date.
6. **RIG ≤200/240** (gated — FAIL if rig >200; v3 calib form; scan rig 94/240). Route reported only (not gated). Permutation FULL−RESET reported (effect size, not gated — Stage 0 house rule).

PASS = all six. Any failure = calibration STOP (draft returns; bars frozen; confirmatory not drafted). Run ×2: both runs must be bit-identical (canonical hash equal) — differing hashes = invalid run, STOP stands until wiring cause found and recorded (precedent: TierA attempt1 wiring fix).

**Seeds:** calibration **79001–79040** (this draft). Confirmatory **80001–80020 reserved unscored** (drafted only after calibration PASS, gates declared there). Spent blocks never reused (…78001–78040 scan latest).

**Chain:** battery (3 legs, full draft in-prompt, raws verbatim-first; Leg3 retry first — pool high-demand at D0.4 battery) → driver calib mode (from `d951a5f3`: seed block 79001 + gates above only) parse-check constructed-only NOT run → countersign recorded (owner standing directive, named here) → FIRE ×2 bit-identical → ledger `stage2-tierD04-calibration.json` + closeout → if PASS, confirmatory draft (80001 block) through its own battery→countersign→fire.

**What calib PASS would license:** drafting confirmatory on 80001–80020. Cross-episode resident memory established only after confirmatory PASS (Tier C v2.0 pattern). **What FAIL licenses:** nothing tuned on 79001–79040; next version fresh seeds 81001+ per owner directive; D0.4 scan PASS remains on record as feasibility only.
