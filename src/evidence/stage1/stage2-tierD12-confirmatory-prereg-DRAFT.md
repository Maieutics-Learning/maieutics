# Stage 2 Tier D0.12 — no-margin confirmatory claim prereg DRAFT (2026-12-23, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT (filed after D0.12 calibration PASS; nothing countersigned, nothing run on confirmatory seeds).** Parent: Tier D0.12 calibration PASS ×2 bit-identical (`7c3a58c4`, claim seeds 103001–103040 spent; closeout `stage2-tierD12-calibration-closeout.md`): eligible 240/240, FULL−RESET **+8** (192v184), FULL−TIERD2 +39, NOISE **68/80**, CHANGE+WRONG **124/160**, rig 97 — all six gates PASS. This is the no-margin policy's second independent calibration PASS (first D0.4 `acbe2883` @79001; disjoint seeds). Policy verbatim D0.12 calibration (`stage2-tierD12-calibration-prereg-DRAFT.md` `6a326cc3`, driver `d8c4271c`); only seed block + gate block-size basis change. Owner standing directive ("until it is done and working", 2026-12-23) carries the chain; countersign recorded explicitly before FIRE (confirmatory precedent: D0.4 conf countersigned under same directive form).

**Standing record:** Tier A v2 PASSes; Tier B calib PASS + conf STOP; **Tier C v2.0 PASS calib+conf**; D0–D0.3 scans FAIL; D0.4 scan+calib PASS, **conf STOP (20-seed scaled, `cf2d2256`)**; D0.5 scan PASS calib STOP; D0.6 scan PASS-degraded; D0.7 scan PASS calib STOP; D0.8 scan FAIL; D0.9 scan PASS calib STOP; D0.10/D0.11 scan FAIL; D0.12 scan+calib PASS (confirmatory pending — this draft).

## Confirmatory design (declared here, predeclared before any 104001 compute)

**FULL 40-seed size (104001–104040, 240 episodes) — fixing the priced underpowering of D0.4's 20-seed scaled confirmatory** (declared since D0.5 calibration draft; D0.4 conf measured +1 vs scaled +3 with CHGW 54 vs 55 on 120 episodes). Gates = **calib-strength values identical to the D0.12 calibration gates** (basis: D0.4 confirmatory precedent scaled the calibration gate VALUES by block size — full-size identity scaling leaves values unchanged):

1. **Eligible ≥216/240.** 2. **FULL ≥ RESET+6.** 3. **FULL ≥ TIERD2+6.** 4. **NOISE ≥66/80.** 5. **CHANGE+WRONG ≥106/160.** 6. **RIG ≤200/240.** Conjunctive; ×2 bit-identical required (hash equal; mismatch = invalid/STOP until wiring cause recorded). Route report-only; permutation reported not gated.

PASS = all six = **cross-episode resident memory ESTABLISHED claim-grade** (scoped: GM0 graph, this policy family). Any failure = confirmatory STOP (bars frozen; D0.12 rests at calibration PASS). Priced variance note (standing): pooled no-margin pace ≈ +4.5/240 (13 blocks incl. calibration) — below the +6 gate on average; confirmatory passage requires an ordinary favourable draw. Gates frozen regardless; no gate is derived from the calibration block's measurements (values are the predeclared calib form, unchanged).

Arm definitions verbatim D0.12 calibration lineage. **Seeds:** confirmatory **104001–104040** untouched. No further reserved blocks declared in this draft (next-version seeds fresh ≥105001 if STOP).

**Chain:** battery (3 legs, full draft in-prompt, raws verbatim-first) → driver conf mode (from `d8c4271c`: conf-branch seeds already 104001; conf-branch gates set to full-size values above + scope) parse-check NOT run → countersign recorded → FIRE ×2 → ledger `stage2-tierD12-confirmatory.json` + closeout.

**PASS licenses:** establishment record (RESULTS/CHATLOG/index Stage-2 status update; result stands scoped as above). **FAIL:** D0.12 rests at calibration PASS (second scoped instance alongside D0.4); next version fresh seeds 105001+ per directive; nothing tuned on 104001.
