# Stage 2 Tier D0.4 — genesis-anchored CONFIRMATORY prereg DRAFT (2026-12-23, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT (filed after calibration PASS; nothing countersigned, nothing run on confirmatory seeds).** Parent: Tier D0.4 calibration PASS ×2 bit-identical (`acbe2883`, seeds 79001–79040 spent; closeout `stage2-tierD04-calibration-closeout.md`): eligible 240/240, FULL−RESET **+7** (186v179), NOISE **71/80**, all six predeclared calib gates PASS. This draft declares the CONFIRMATORY claim on untouched seeds 80001–80020. Policy/run/arms/diagnostics verbatim D0.4 calibration (`stage2-tierD04-calibration-prereg-DRAFT.md` `46be954e`, driver lineage `dbd33331`); only seed block + scaled gates change. Owner standing directive (2026-12-23, "until it is done and working") carries this chain; countersign recorded explicitly before FIRE (calibration precedent).

**Standing record (unchanged):** Tier A v2 PASSes; Tier B calib PASS + conf STOP; **Tier C v2.0 PASS calib+conf** (within-episode champion); D0/D0.1/D-full v1–v3/D0.2/D0.3 scans FAIL; **D0.4 scan PASS + calibration PASS** (cross-episode confirmation pending — this draft).

## Confirmatory gates (conjunctive; seeds 80001–80020; 120 episodes; run ×2 bit-identical)

Scaled proportionally from calibration gates (half block), declared HERE before any 80001-block compute:

1. **Eligible episodes ≥108/120.**
2. **FULL-MESO ≥ RESET+3** (calib +6 at 240 → +3 at 120, proportional).
3. **FULL-MESO ≥ TIERD2+3** (proportional; calib measured +24 at 240).
4. **NOISE ≥33/40** (66/80 scaled; calib measured 71/80, scan 68/80).
5. **CHANGE+WRONG ≥55/80** (110/160 scaled; calib measured 115/160).
6. **RIG ≤100/120** (200/240 scaled; calib rig 97/240). Route reported only; permutation reported, not gated.

PASS = all six. Any failure = confirmatory STOP (resident-memory claim not established; calibration PASS stands as its own scoped result per Tier B precedent — "rests at calibration PASS"). ×2 bit-identical required (canonical hash equal both runs; mismatch = invalid, STOP until wiring cause recorded).

**Attainability note (stated openly):** at 120 episodes the +3 margin gate has proportionally wider sampling variance than calib's +6 at 240 (Leg3 calib-battery priced this class). Gates are proportional scalings fixed before compute; no post-hoc adjustment either direction.

**Seeds:** confirmatory **80001–80020** (this draft; untouched to date — no ledger exists for the block). Spent never reused (79001–79040 calib latest).

**Chain:** battery (3 legs, full draft in-prompt, raws verbatim-first) → driver conf mode (from `dbd33331`: seeds 80001–80020 + gates above only) parse-check constructed-only NOT run → countersign recorded → FIRE ×2 bit-identical → ledger `stage2-tierD04-confirmatory.json` + closeout.

**What conf PASS establishes:** cross-episode resident memory — the genesis-anchored trav-sole resident mesostructure beats its genesis-reset ablation on confirmatory seeds at predeclared gates. Stage 2's remaining open definition (owned by owner: what counts as Stage 2 green for the Stage 3 gate) resolves against this result. **What conf FAIL licenses:** D0.4 rests at calibration PASS (Tier B precedent); iteration continues on fresh seeds 81001+ per owner directive; bars frozen.
