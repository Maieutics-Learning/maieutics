# Stage 2 Tier D0.9 — no-margin calibration claim prereg DRAFT (2026-12-23, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT (filed after D0.9 feasibility scan PASS; nothing countersigned, nothing run on claim seeds).** Parent: Tier D0.9 scan PASS (`1df1da6d`, throwaway 93001–93040 spent; closeout `stage2-tierD09-nomargin-feasibility-scan-closeout.md`): eligible 240/240, FULL−RESET **+9** (183v174, rescues 13/losses 4), NOISE **70/80**, CHANGE 78/80, WRONG 35/80, CHANGE+WRONG 113/160; competence judgement PASS (FULL 183 > TIERD2 165). Policy verbatim D0.9 scan (`stage2-tierD09-nomargin-prereg-DRAFT.md` `c1ee908e`, driver `9d9d539e`; firing = D0.4 verbatim, no trav margin); only seed block + gates change. Owner standing directive ("until it is done and working", 2026-12-23) carries the chain; countersign recorded explicitly before FIRE (calibration precedent). D0.4 line rests at calibration PASS (`acbe2883`) regardless of this draft's outcome.

**Standing record:** Tier A v2 PASSes; Tier B calib PASS + conf STOP; **Tier C v2.0 PASS calib+conf**; D0–D0.3 scans FAIL; D0.4 scan+calib PASS, conf STOP; D0.5 scan PASS, calib STOP; D0.6 scan PASS-degraded; D0.7 scan PASS, calib STOP; D0.8 scan FAIL; **D0.9 scan PASS** (report-only).

## Calibration gates (conjunctive; seeds 94001–94040; 240 episodes; ×2 bit-identical)

Arm definitions (from D0.9 scan lineage, verbatim): RESET = identical D0.9 policy with L/tensions/superseded reset to genesis labels0 every episode (book/trav retained); TIERD2 = episode-local count-ruler decide on genesis labels (foreign door or count-plurality dissent with persisting challenger door → REVISE, else PRESERVE); FULL/FULL-MESO = champion resident policy.

1. **Eligible ≥216/240.** 2. **FULL ≥ RESET+6** (claim margin form). 3. **FULL ≥ TIERD2+6**. 4. **NOISE ≥66/80** (scan 70). 5. **CHANGE+WRONG ≥108/160** (scan measured 113/160; basis stated: identical −5 process to D0.5 gate-100←scan-105 and D0.7 gate-99←scan-104 — gate set below scan measurement with headroom, predeclared here before any 94001 compute; for scale, episode-local TIERD2 pace on the scan block was 98/160). 6. **RIG ≤200/240** gated (scan 102). Route report-only; permutation reported not gated.

PASS = all six. Any failure = calibration STOP (bars frozen; no confirmatory). ×2 bit-identical required (hash equal; mismatch = invalid/STOP until wiring cause recorded). Priced variance note (from scan draft, standing): pooled no-margin pace ≈ +5.4/240 incl. scan block — below the +6 gate on average; passage requires an ordinary favourable draw (spent blocks 0…+9). Gates frozen regardless.

**Seeds:** calibration **94001–94040** untouched. Confirmatory **95001–95040 reserved unscored** — design (declared here, gates in its later draft): FULL 40-seed size with calib-strength gates, fixing the priced underpowering that stopped D0.4's 20-seed confirmatory.

**Chain:** battery (3 legs, full draft in-prompt, raws verbatim-first) → driver calib mode (from `9d9d539e`: else-branch seeds already 94001; gates above — CHANGE+WRONG 99→108 — + scope) parse-check NOT run → countersign recorded → FIRE ×2 → ledger `stage2-tierD09-calibration.json` + closeout → conf draft if PASS.

**PASS licenses:** full-size confirmatory draft (95001). **FAIL:** D0.9 rests at scan PASS; next version fresh seeds 96001+ per directive (or escalation if family exhausted); nothing tuned on 94001.
