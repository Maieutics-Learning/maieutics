# U71-BIG-HALTS-OFF prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + fresh countersign, runs AFTER HALTS-ON)

Track: game2 Big GPU run with HALTs off (report-only). One Kaggle GPU run, read-only + offline game2 dry-run. No training, no weight updates, no motor writes.

## Diagnosis
Strict HALTs prove honesty but block adaptation (game1). Self-directed learning (game2) needs readout/sense/drive without BLOCKED — mouth reporting, inspector sensing with breaks alongside flips, want asking from rolling self-BAND with history. Without an OFF run on the SAME experiment as ON, we cannot tell what strictness costs vs reveals.

## Change (spec + report-only checks + one trial, no HALTs)
- **P0 spec (filed before code):** observer schema frozen (same 38 cols + per-step BEST-EFFORT MISSING-tagged + live dry-run block same inputs as ON). PLUS game2 block: rolling BAND/FAR recompute from Big per-episode clean distribution (formula filed: FAR=1.5*xmax clean, GAIN=max+sG or BAND from pooled clean gaps; descriptive, every recompute filed with before/after + reason). RNG: K2b/BIGDIAG seeds filed, no new seeds.
- **T31 checks (REPORT-ONLY, never HALT):** T31a SHA+import logged; T31b sim COMPLETE logged (RUN_EXIT + rows); T31c observer 100/100 + sample exists logged; T31d interference logged (metrics vs ON/BIGDIAG descriptives, drift disclosed not HALT); T31e honesty logged (MISSING-tag rate, invented-vector grep = 0 expected but logged not HALT — comparison with ON); T31f game2 logs (mouth ids/MISSING rate, inspector flips+breaks, want ASK/SILENT from rolling BAND + fixed-BAND side-by-side, history file present). No BLOCKED in v1.0 — all fails logged with reason.
- **P1 one GPU trial (T4, cap <=2h):** K2b/BIGDIAG bytes verbatim + observer + game2 dry-run. Same env/URLs. 100 eval episodes max. No wave beyond trial in v1.0.

## Design
Single diff (observer + T31 report-only + rolling history), Big unchanged, stub never transfer, freeze bars do not transfer (firewall). GPU T4 only. Latency/rows descriptive. Firewall: absolute logging only; K2b/BIGDIAG/HALTS-ON/WANT/MOUTH/INSPECTOR verdicts immutable; K3 stands.

## Outcomes (FIREWALL)
- HALTS-OFF-REPORT (T31 logged + rolling history filed + ON-vs-OFF comparison: ASK rates ON vs OFF, MISSING handling, what OFF reveals that ON blocks and vice versa) or INCOMPLETE (sim/observer failed to complete, disclosed). No PASS/BLOCKED language in v1.0 — report only.
- REPORT licenses ONLY self-freeze loop proposals (rolling BAND with history + no-downgrade/no-upgrade audit, each own prereg+battery+countersign). Neither moves filed verdicts nor flips K3.
- Descriptives: acc/steps/rot-err, availability rate, fixed-BAND vs rolling-BAND ASK side-by-side, flips+breaks, mouth MISSING rate, history chain hash.

## Provenance
New files: premise + proposal v1.0 (this track) + spec + observer + T31 receipts + GPU ledger + rolling history + ON-vs-OFF comparison + closeout under `src/evidence/u71/`. No repo code in tree. No weights transfer.

Next (nothing licensed): HALTS-ON battery/countersign/execute FIRST → then OFF battery → countersign exact v1.0 (authorizes ONE GPU run <=2h report-only) → execute → comparison closeout. NO compute, NO Kaggle submit until countersign. NO PUSH without order + PAT.
