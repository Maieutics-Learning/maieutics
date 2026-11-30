# U71 live-port EXPOSE-FIRST gate (process fix, 2026-11-29)

Lesson from MOUTH-LIVE-MISSING: stub OPEN + import-ok + per-episode OPEN does NOT imply per-step port works. Big exposes per-episode (38-col CSV) but per-step `detailCandidates 0` x7 replicates (K2b/BIGDIAG/ON/OFF/mouth-live/want-live v1/v2). We built the mouth for the stub socket (W6/C8/SCALE 0.585, FAR 0.023) and measured Big's socket (38 cols, FAR 0.66) only at live-port time. That is the miss.

Rule from here on (all future live ports, no exceptions):

1. EXPOSE table BEFORE code. From the latest COMPLETE GPU CSV + RUNFILE + LOGS listing, file:
   - EXPOSED: exact column names + row count + metrics replicate (100/100, stepsMean, rotMean)
   - MISSING: `detailCandidates` count + grep counts + LOGS tree sample
   - No code, no kernel, no submit until this table is filed.

2. Socket-match check BEFORE spec freeze. Stub assumes (ids 0..7, W6, SCALE, FAR, BAND) vs Big EXPOSED list side-by-side. If any assumed field is in MISSING, spec MUST declare outcome MISSING-allowed (report-only) or HALT-if-required. Never assume per-step from per-episode.

3. Offline replay on filed CSV BEFORE GPU spend. Run FEEL/ASK/TRACE math on the filed `*-eval.csv` locally, file fixed-vs-rolling numbers. GPU then only confirms live replicate, never discovers the formula.

4. Import-ok != loop-ok. `IMPORT_OK + GRAPH nodes=N` proves library loads, NOT that the full Habitat/YCB loop exposes per-step. Name them separately: `MOUTH-PORT-OPEN (import+graph, CPU)` vs `MOUTH-LIVE-* (full sim, GPU)`.

Applied retroactively:
- mouth-live v1.0 DID file NEEDS preview but spec still attempted per-step hooks as primary; v1.0 verdict MISSING was correct, but the surprise was avoidable - EXPOSE table (detail 0 x4 already) predicted it.
- want-live v1.0 DID follow 1-3 (per-episode FEEL, offline replay filed, MISSING allowed) -> PER-EPISODE, no surprise.
- inspector-live v1.0 ALREADY follows 1-3 (per-episode trace primary, per-step BEST-EFFORT MISSING allowed, no synthetic swap) -> no change needed, ready to run.

This file is process, not science. No verdicts moved. No bars moved. K3 stands. NO PUSH without order + PAT.
