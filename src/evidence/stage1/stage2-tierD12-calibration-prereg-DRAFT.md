# Stage 2 Tier D0.12 — no-margin calibration claim prereg DRAFT (2026-12-23, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT (filed after D0.12 feasibility scan PASS; nothing countersigned, nothing run on claim seeds).** Parent: Tier D0.12 scan PASS (`01cf51ec`, throwaway 102001–102040 spent; closeout `stage2-tierD12-nomargin-feasibility-scan-closeout.md`): eligible 240/240, FULL−RESET **+4** (181v177, rescues 8/losses 4), NOISE **70/80**, CHANGE 77/80, WRONG 34/80, CHANGE+WRONG 111/160; competence judgement PASS (FULL 181 > TIERD2 163). Policy verbatim D0.12 scan (`stage2-tierD12-nomargin-prereg-DRAFT.md` as-patched `4a219325`, driver `b457637a`; firing = D0.4 verbatim, no trav margin, full persistence); only seed block + gates change. Owner standing directive ("until it is done and working", 2026-12-23) carries the chain; countersign recorded explicitly before FIRE (calibration precedent). D0.4 line rests at calibration PASS (`acbe2883`) regardless of this draft's outcome.

**Standing record:** Tier A v2 PASSes; Tier B calib PASS + conf STOP; **Tier C v2.0 PASS calib+conf**; D0–D0.3 scans FAIL; D0.4 scan+calib PASS, conf STOP; D0.5 scan PASS, calib STOP; D0.6 scan PASS-degraded; D0.7 scan PASS, calib STOP; D0.8 scan FAIL; D0.9 scan PASS, calib STOP; D0.10 scan FAIL; D0.11 scan FAIL; **D0.12 scan PASS** (report-only).

## Calibration gates (conjunctive; seeds 103001–103040; 240 episodes; ×2 bit-identical)

Arm definitions (from D0.12 scan lineage, verbatim): RESET = identical D0.12 policy with L/tensions/superseded reset to genesis labels0 every episode (book/trav retained); TIERD2 = episode-local count-ruler decide on genesis labels (foreign door or count-plurality dissent with persisting challenger door → REVISE, else PRESERVE); FULL/FULL-MESO = champion resident policy.

1. **Eligible ≥216/240.** 2. **FULL ≥ RESET+6** (claim margin form). 3. **FULL ≥ TIERD2+6**. 4. **NOISE ≥66/80** (scan 70). 5. **CHANGE+WRONG ≥106/160** (scan measured 111/160; basis stated: identical −5 process to D0.5 gate-100←scan-105, D0.7 gate-99←scan-104, D0.9 gate-108←scan-113 — gate set below scan measurement with headroom, predeclared here before any 103001 compute; for scale, episode-local TIERD2 pace on the scan block was 100/160). 6. **RIG ≤200/240** gated (scan 105). Route report-only; permutation reported not gated.

PASS = all six. Any failure = calibration STOP (bars frozen; no confirmatory). ×2 bit-identical required (hash equal; mismatch = invalid/STOP until wiring cause recorded). Priced variance note (standing): pooled no-margin pace ≈ +4.2/240 (12 blocks incl. scan) — below the +6 gate on average; passage requires an ordinary favourable draw (spent blocks −5…+9). Gates frozen regardless.

**Seeds:** calibration **103001–103040** untouched. Confirmatory **104001–104040 reserved unscored** — design (declared here, gates in its later draft): FULL 40-seed size with calib-strength gates, fixing the priced underpowering that stopped D0.4's 20-seed confirmatory.

**Chain:** battery (3 legs, full draft in-prompt, raws verbatim-first) → driver calib mode (from `b457637a`: else-branch seeds already 103001; gates above — CHANGE+WRONG 108→106 — + scope) parse-check NOT run → countersign recorded → FIRE ×2 → ledger `stage2-tierD12-calibration.json` + closeout → conf draft if PASS.

**PASS licenses:** full-size confirmatory draft (104001). **FAIL:** D0.12 rests at scan PASS; D0.13 fresh seeds 105001+ per directive; nothing tuned on 103001.
