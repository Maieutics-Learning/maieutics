# U71 gate-freeze v1.4 closeout

Verdict: GATE-FREEZE-PASS (offline, read-only, zero GPU/sim; T34a-d green with provenance tiers; no invented rows).

## What ran
- Inputs (frozen, read-only): v1.3 EXPOSED receipts only — run-hits 36132, bigdiag-observer (baseA nCsvsA 0, baseB nCsvsB 1, foundBase baseB), bigdiag-eval CSV (100 rows 38 cols), hook (detailCandidates 2/0/2, liveAskDry 0, fabOk true), frag-dryrun (100 ids, 50/50 ca3dcbc7, idsOnly), sample-head 1MB (truncated schema-proof), plus filed 50MB-chunk 100x section counts + ep0 335 + T32a-e from v1.3 analysis. No new sim, no hook, no Kaggle, no motor/weight paths.
- Recomputed locally (determinism rerun identical): eval CSV 100/100 correct, stepsSum 2900, stepsMean 29.0 (min 21, max 55), rotMean 5.686673 (min 0.1979, max 22.3952), dry 50/50 ca3dcbc7. Wilson 95 percent for 100/100 rates: [0.963, 1.0].
- Filed from receipts (provenance-tiered, not locally re-extracted row-by-row): 100/100 episodes with detailed sections (50MB scan 100x), ep0 335, T32 pass + spend. Margin histogram DESCRIPTIVE-HEAD-ONLY (full-1.88GB histogram owed for v1.5; no ASK, no claim).

## Gates T34
- T34a PASS (all receipts present). T34b PASS (no invented rows; head schema matches filed scan; 50/50 holds). T34c PASS (zero sim/GPU/motor/weight; metrics exact). T34d PASS-WITH-TIERS (scale from filed 2900 + 100x + ep0 335 + head; eval rows recomputed; margins head-only).
- Disclosure: hook detailCandidates 2 vs observer 1 — counter-scope difference, same foundBase, sample exists; not a HALT.

## Firewall
Big SHA a82d8a08; stub numbers never transfer; v1.2 VOID stays VOID; 8 prior MISSING stand; K3 stands; steering OUT.

## Licenses
GATE-FREEZE-PASS licenses ONLY port-proposal drafting (new prereg + battery + countersign). Porting itself NOT licensed here. No verdicts moved, no K3 flip. NO PUSH without order + PAT.

## Next (each own prereg+battery+countersign; porting EXCLUDED from this prereg)
Grounding discussion note, H1/U65-68/F2/F3 freezes, then port-proposal drafting. Standing: pre-countersign up to (not incl.) porting; one build at a time; version-bound; logged.
