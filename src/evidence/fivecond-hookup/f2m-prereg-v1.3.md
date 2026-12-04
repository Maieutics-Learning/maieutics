# F2M prereg v1.3 — synthetic-scope Stage 1 (AMENDED scope; supersedes v1.2 Stage 0)

License: standing user order "go for it ... full Monty with all bells/whistles/sensors attached" 2026-12-04.
v1.2 Stage 0 (reconstruction-with-parity) FAILED parity and HALTED Stage 1 on that code path
(src/evidence/fivecond-hookup/f2m-stage0-note.md). v1.3 replaces the input scope; v1.1/v1.2 Stage 1 (hookup
kernel, E0-E1, gates, hash-gate, order-invariance, M1/M2 arms, novel gating per s11) stands UNCHANGED.
Any deviation = new version + new order. Novel (incl. H1–H6) NOT run — still gated per s11.

## Why amended (filed, not hidden)
The freeze specifies thresholds/semantics/trial structure but NOT the base stream distribution (lost R1 trunk
generator = missing operating point). With trial-mean B0, elev thresholds (2.0×B0) were unreachable and rank
extremes ubiquitous (gaps 0/0/0). Fit-to-stats recovery was REJECTED as validation (tuning-to-target, v1.2 note).
v1.3 therefore scopes Stage 1 to OWNED SYNTHETIC sensor streams (W11 lcg+smooth precedent: synthetic input is
the licensed owned deviation) built to fivecond diet SHAPES, with operating points KNOWN by construction.
This tests the Monty hookup mechanics (E0) + descriptive sensor responses (E1) — explicitly NOT a
reconstruction of lost v2, never claimed bit-identical to it.

## Synthetic input spec (FIXED here; single pass, no iteration)
- Generator: W11 lcg (seed filed in kernel: base 8400-series, same family as W11/W13a) + smoothing (0.5 mix),
  150 slots × 3 sensors (S0/S1/S2), raw r in [0.2,1.0], bright from 8-slot window mean — v2.0 emission SHAPE.
- Diets by shape (per arch-map P5 semantics): SWITCH = quarter-step slot occupancy change (slots 20–79);
  BLIP = mirror-complement tt25–32; STALE = mirror-complement whole exam; CLEAN = unperturbed.
- B0 (operating point, FIXED): per-sensor pass-slot mean over calibration slots 8–149 of the CLEAN stream
  (filed per sensor). Elev events constructed at 2.5× baseline (mean/B0 = 2.5 > 2.0 threshold REACHABLE by
  construction); collapse events at 0.4× baseline. Rank cells: k1=8, k2=16 with bounded synthetic dynamics
  (rank extremes controlled — the v1.2 over-fire mode designed out, filed as scope not tuning).
- Trial structure: 30 exemplars (switch-e0..9, blip-e0..9, stale-e0..9; eseeds filed in kernel) + familiar 45
  + clean 15 (same counts as v1.1 E1). BURN 8, REFR 20, CAP 6 per freeze.

## Stage 1 — hookup kernel (Kaggle CPU; unchanged from v1.1/v1.2 §Stage-1)
v1.6 trace-to-Message + v1.9 raw-channel fix + v2.0 two-dial defaults (c=1,g=1); _n4d_learn filing; v1.7
teaching protocol (per-trial exemplar objects, binary tables forbidden). E0 gates (parity, gain/thresh moves,
null-B/T, anti-firing-table, per-dot dump) then E1 descriptive (per-class acc, abstain, census, confusion;
familiar-collapse = HALT novel per s11). Arms dense-bright-only vs raw-fixed vs sparse (M1/M2).
Clarification filed pre-run 2026-12-04 (no data seen): LEARN is COMMON to all arms (sparse raw-fixed, W12
regime) so the arms isolate channel contribution at readout; grid fixed (32,200); learn seed 5101+ai, infer
seeds 6100+ai*100+i. No gate changed.

## Amendment A (filed 2026-12-04, pre-E1-data: M2 redefined after crash diagnosis, no E1 numbers seen)
M2 was "raw-fixed dense" (dense sampling, dials nulled => bright channel flat). Three runs died with no
traceback at the SAME structural point (M1-first v3/v4: during M2's block; M2-first diag: M2 infers 30/60;
M2-only pin: M2 infer i=2 es=1002 — nondeterministic manifestation) with torch's sparse-invariant SEGFAULT
warning present. M1 (dense dials-ON + raw-flat) survived 120 infers over 2 runs; W12's sparse-nulled readout
survived on real dots. Diagnosis: flat-bright DENSE streams (450 same-feature msgs) violate torch-sparse
invariants in Monty 0.58.0's voxel hashing => segfault (filed as a Monty-limitation finding, descriptive).
M2 is therefore redefined as DENSE-FULL (dials ON, bright AND raw live) — the arm contrast becomes
bright-only (M1) / full-dense (M2) / sparse-raw (M3), preserving the channel-ablation intent. The crash logs
(v3/v4/diag/pin kernel IDs filed in the run note) are the evidence; no E1 descriptive numbers existed when
this amendment was written, so nothing is tuned to pass.

## Amendment B (filed 2026-12-04, pre-E1-data: M2/M3 redefined after dense-live also crashes)
M2-dense-full (v5, kernel 149560046) died at the same structural point as dense-nulled M2 (M1 completes 3/3,
M2's block dies; M1 = dense-ON + raw-FLAT survives, M2 = dense-ON + raw-LIVE dies). The poison is therefore
not flat-bright per se but dense sampling with BOTH channels live on synthetic streams (450 live msgs/trial
vs M1's 225-live/225-flat) — consistent with a Monty 0.58.0 torch-sparse limitation under dense synthetic
load (RSS flat 1537MB rules out OOM; deaths nondeterministic in manifestation, deterministic in arm).
v1.1's "raw-fixed" label is ambiguous; the faithful operationalization is the W12 fixed pipeline itself
(sparse sampling, dials nulled). Redefined arms (learn-common + grid fixed unchanged):
M1 dense-bright-only (dials ON + raw flat — proven 3/3 here),
M2 raw-fixed = W12 default infer (sparse sampling, dials nulled — matched readout, W12-proven regime),
M3 sparse-full = sparse sampling, dials ON (both channels live — dials ablation in the safe sparse regime).
Contrast (explicit dials-ablation framing — adopted from review): identical sparse architecture throughout;
M2 = dials-OFF baseline, M3 = dials-ON test (the ablation the design already implements); dense-vs-sparse
contrast = M1 (dense sampling, bright-only) vs M2/M3 (sparse sampling). M2 matched readout is BY DESIGN the
control (trivial consistency expected — it calibrates the readout, not a discovery arm). If M2/M3 also
die on synthetic input, the finding is terminal for Stage 1 (Monty cannot take synthetic LCG streams) and
F2M closes with that limitation filed. No E1 numbers exist; nothing tuned.

## Amendment C (filed 2026-12-04, pre-E1-data: input scope synthetic -> real-dot-diets; ONE-RUN commitment)
Seed-isolation kernel (149562772, M2-only, forced learn seed 5102, fresh process) dies in learns 21/30:
learn seed 5101 passes 6/6, seed 5102 dies 5/5 (v3/v4/v5/v6 + isolation) — deterministic, position- and
torch-history-independent. Combined file: dense-live infers die (diag i=30, pin i=2, nondeterministic
manifestation); dense-nulled infers die (v3/v4); sparse-nulled learns die iff seed 5102. Verdict: the
synthetic-LCG x quantized-pipeline combination is a segfault minefield (Monty 0.58.0 torch-sparse), while
the real-dot x quantized-pipeline regime (W12/N: hundreds of learns+infers, seeds 7/7000+/9000+, ZERO
crashes) and synthetic x direct-obs regime (W13a) are clean. The poison is the COMBINATION, not one factor.
New input scope (replaces v1.3 synthetic generator; diet shapes, E0/E1, arms M1/M2/M3, gates all stand):
REAL-DOT-DIETS — W12's embedded real-dot trials as substrate; fivecond diets applied to rq byte streams
(switch slots 20-79 x2 capped 254; blip mirror-complement tt25-32; stale whole-exam mirror-complement;
clean unperturbed); B0 = per-sensor clean-trial mean (measured, KNOWN operating point); bq recomputed by
W12's exact windowing; classes switch/blip/stale/clean; 30 exemplars + 45 familiar + 15 clean (same counts).
Learn seeds 7-family (proven envelope: W11/W12/N hundreds of crash-free learns), infer seeds W12-family
(7000+/9000+). ANTI-TUNING COMMITMENT (filed, binding): exactly ONE Stage-1 run on this scope. COMPLETE =>
file E1 + countersign results. ERROR/crash => F2M CLOSES terminally with the Monty-limitation finding filed
(no more seed shopping, no more amendments). E1 science question preserved: fivecond-shaped diet responses
through the Monty pipeline, descriptive only.

## Frozen bars
Stage 1 PASS = E0 all green + E1 descriptive table filed. No discrimination claims, no "general" language,
no parity claims vs lost v2, no bit-identity claims. Input labeled synthetic-scope throughout.
Cost: one Kaggle CPU kernel (E1 match ≈ v1.7 3461s precedent); per-submit order still required before firing.
