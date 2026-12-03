# FIVECOND-V2 freeze v1.0 — diverse "something seems off" sweep (NOT one problem)
Version binding: freeze v1.0, written 2026-12-02 BEFORE any v2 compute. License:
user order "run that sweep again, this time please do not only sweep for one
problem" (2026-12-02), executing under five-cond-v1.0 countersign lineage. Any
deviation = new version + new order. No compute on anything not in this file.

## 0. What v1 got wrong (filed, not re-litigated)
v1 swept thousands of candidates but all were elevation-threshold triggers on
score streams, then winner-takes-all kept ONE champion for ONE contrast
(quarter-switch vs stable). v2 keeps the mix-and-mush vision: sensors that
notice DIFFERENT kinds of wrong, kept for coverage across problems, ensemble
preserved as OR (breadth), judged on the decision endpoint.

## 1. Sensor families (cells = per-slot pure functions; edge rules frozen from
s2fCompValue/sibSignalSigs; k-trail mean>2*B0&min>B0 elev / mean<0.5*B0&max<B0
collapse; BURN 8, REFR 20 global-pt, CAP 6, qk.clear on fire, u46AlignedDraws
always — all verbatim; ONLY new (sig,k,rule) triples, no new math)
- F-elev (continuity reps): t03 streakUpN k2 / n05 k2mk1 k2 / c26c marginN k2
- F-collapse: marginN k1 col / scrErr k1 col / pickedS k1 col / entSN k1 col
- F-silence: trailStdN8 k2 col / trailStdS8 k2 col / flatN k2 elev
- F-churn: switchPair k2 elev / churn8 k2 elev
- F-score: scrErr k1 elev / scrErr k2 elev
- F-drop: dropN8 k2 elev / trailRangeN8 k2 elev
- F-rank: rankTopS k2 elev / rankBotN k2 elev
- F-entropy: entS k2 elev
Total 19 cells. Canned gate per cell (frozen): burst vec (1.0, mag 5.0/0.1 at
t=20..20+k) fires in [20,20+k]; flat 1.0 zero fires; standard-rec finite.
A cell that fails canned is DROPPED (filed, not fixed).

## 2. Problems (ground truth by construction; durable R1 trunks s120-139, NO trains)
- P-switch: switch-arm vs stable-arm, ebase 54500, eseeds 5000-5099 (100+100,
  arms share eseed = paired streams). The OLD problem, kept for continuity.
- P-blip: stable trunk, w1 tt25-32 complement-pair blip vs clean same eseed,
  ebase 54600, eseeds 6000-6099 (100+100). Unexpected-transient.
- P-stale: stable trunk, whole-exam complement diet vs clean, ebase 54600,
  eseeds 7000-7099 (100+100). Persistent low-surprise failure.
- P-clean: clean stable exams = false-alarm control for ALL (negatives above
  double as clean; plus eseeds 8000-8099 clean-only 100 for the cap estimate).
Masks seed = trial eseed (v1 convention); per-cell fresh dataRng (orig pairing).

## 3. Interestingness (frozen, diversity-first, NO single cross-problem score)
Cell is INTERESTING iff pos-rate >= 0.15 on ANY problem AND clean-neg-rate
<= 0.10 (n=100/problem). A cell that only sees blips is KEPT. Caps estimated
on pooled clean negatives (300+ trials).

## 4. Ensemble + endpoint
OFF-ANY = OR over one champion per covered family (champion = max pos-rate
under cap within family on its best problem). B = OFF-ANY. Fairer C = OR over
cells NOT selected (genuinely different control, answers v1 lesson). A/D/E and
utility (R=10/c=1/M=5) + 18-grid + verdict rule: UNCHANGED from v1 freeze
(B-WINS iff beats A&C&D paired CIs excl 0). Mixture confirmatory on FRESH
eseeds (70/10/20). If NO cell passes interestingness on some problem, that
problem is filed BLIND (a finding, not a failure to run).

## 5. Logging. ONE scratch session file (append-only verbatim) + CHATLOG lines
per wave + ONE durable src record at end (slots freed 2026-12-02 by deleting 8
more restructuring-victim stubs locally, no remote effect).

## 6. Amendment v1.1 (2026-12-02, user order: no narrowing, no countable gates)
- Wave-1 table stands as per-sense CHARACTERIZATION (descriptive, never a gate).
- s3 interestingness gate STRUCK: applied to wave-1 it keeps nothing (only the
  three zero-fire cells pass the clean cap) — filed as evidence the gate was
  misdesigned, not as a finding about the senses.
- Dead-instrument exclusion (not a selectivity threshold): flatN, rankTopS,
  entS never fired once in 13,300 wave-1 exams -> excluded. The other 16 senses
  form the network regardless of selectivity.
- Network B = OR (any-trigger) over the 16 alive senses. C = FUSION-1 v1 rule
  verbatim (needs n12 zMomN k2, n03 nMomN k2, p01 pickedN k2, c04 minS k1 run
  alongside t03/n05/c26c). A/D/E, utility (10/1/5), 18-grid, verdict rule:
  UNCHANGED (B-WINS iff beats A&C&D paired CIs excl 0).
- Held-out classes (disjoint by construction from characterization; eseeds
  9000-9599; trunk s=120+(e%20); 100+100 each, neg = clean same eseed):
  H1 blip w2 tt25-32 complement pair; H2 blip w0 tt25-32 complement;
  H3 short blip w1 tt25-27 complement; H4 whole-exam NEAR shift (pair sharing
  exactly one element with h0, first such); H5 double blip w1 tt10-13 + tt30-33
  complement; H6 blip w1 tt25-32 NEAR pair.
- Per trial save: pos + anyTrig/w1w2hit for all 20 senses (no recompute later).
- Claim discipline: success on H1-H6 proves generalization to unseen classes
  tested so far, never "general".

## 7. Amendment v1.2 (2026-12-02, user order: every sensor, all fields, snapshot)
- Battery: ALL s2fCompValue signals (34) x {elev,collapse} x k{1,2} = 136 cells
  + ALL sib base signals (10) x {elev,collapse} x k{1,2} = 40 cells = 176 total.
  No other restriction. Canned gate (v2Canned) per cell; failures DROPPED filed.
- Trial set = wave-1 identical (P-switch 5000-5099 x2 arms, P-blip 6000-6099,
  P-stale 7000-7099, P-clean 8000-8099; durable trunks; same ebases/diets).
  Per trial per cell: anyTrig + w1w2hit. Snapshot = full bitmatrix in scratch
  JSONs + co-firing/redundancy/coverage analysis in session log.
- Monty honesty: NO tbp.monty execution here (Python/Kaggle, needs own
  prereg+countersign+explicit order). Battery + snapshot + LOCAL co-firing
  analysis only, labeled local. Monty-ingestion queued.
- H1-H3 collected (scratch/fivecond-v2-h1h3.json); H4-H6 interrupted pre-write,
  recipes frozen in s6, rerunnable.

## 8. Amendment v1.3 (2026-12-02, user order: problems must span sensing axes)
- Four problems cannot exhaustively cover an open-ended event space (filed as
  impossibility, not attempted). Coverage is by AXES, not enumeration: each
  characterization problem differs along independent dimensions so no single
  loophole is shared: duration (transient blip vs persistent stale), expectation
  (in-window switch vs out-of-window blip), distance (complement vs near pair),
  kind (world-change vs model-failure vs clean control).
- Held-out classes (s6) live in the gaps between axes (new windows/lengths/
  doubles/near variants), disjoint by construction. Claim stays bounded:
  "generalizes to unseen classes tested so far", never "general".
- Compute note: 176-cell full battery timed out at 30min unwritten (2026-12-02);
  resume in smaller pieces with one-time preloads, identical trial set/gates.

## 9. Amendment v1.5 (2026-12-02, user order "Go for it", PRE-COUNTERSIGNED)
- Product change: primary output is per-trial trigger evidence, not yes/no.
  Advisory endpoint votes (B/C/A/D/E) may ride along labeled non-binding.
  Ingester decides.
- Brightness (per sensor, per slot, frozen): s2f comp = s2fCompValue tail-mean
  over trailing-k vs B0 (pass-slot mean); sib sig likewise vs B0=B0sum/8.
  bright = elev: mean/B0; collapse: B0/max(mean,eps). 1.0 = baseline,
  2.0 = firing threshold. Recorded all 150 slots (pt<8 included, ON forced 0).
- ON/OFF (per sensor, per slot, frozen): ON_raw(pt) = firing condition truth
  at pt IGNORING refractory/cap (pt<8 -> OFF): elev: mean > c*2*B0 && mn > B0;
  collapse: mean < c*0.5*B0 && mx < B0, same for sib on sigHist tail.
  Knob c = threshold multiplier; demo c=1.0 for all. Fire ticks = existing
  trig lists (refractory 20 + cap 6 + burn-in 8) VERBATIM, must reproduce
  matrix [anyTrig,w1w2hit] under matched streams (parity check filed).
- Demo scope (descriptive only, no validation claim): 3 sensors x 4 exams:
  s2f:rankTopS|collapse|k1 (switch champion), s2f:meanS|elev|k1 (blip champion),
  sib:minS|elev|k2 (stale champion); exams: switch-pos eseed 5000 (switch
  trunk s120), blip-pos eseed 6000 (stable s120, w1 tt25-32 complement),
  stale-pos eseed 7000 (stable s120, whole-exam complement), clean eseed 8000
  (stable s120). Diets mirror scen-driver lines 38-46 verbatim. Ebase per
  problem recovered by parity against matrix rows t=0/200/400/600 (candidates
  54000/54500/54600), filed in run output. 12 traced exams, JSON in scratch,
  swimlane+brightness+ticks plot. No new trains. Src cap respected (edits only).

## 10. Amendment v1.6 (2026-12-02, user-ordered)
- Canonical sensor output is per-sensor analog traces: one continuous line per sensor over slots; vertical motion carries the sensor value and brightness increases through threshold. A merged firing table is not a product surface.
- Ported payload must be trace-shaped: sensor/problem/eseed/knob/B0/threshold/samples[{pt,value,brightness,above}]. `triggers`, `winHit`, ON/fire-tick fields, and existing `*firing-table*.json` files remain scratch provenance/debug only and must not be presented or ingested as the sensor output.
- The v2.5 PNG remains a valid visual style, relabeled as analog sensor lines: line motion = value, brighter line = nearer/past threshold, threshold marker = calibration. Discrete ticks are not the message.
- Monty-ingestion mapping, triple-checked against v0.58 `EvidenceGraphLM` + `Message` usage: raw JSON is not directly ingestible; an adapter must emit one `Message` per trace sample. Frozen intent: location encodes sensor axis + time as displacement (`[sensor_x, pt*time_step, 0]`); morphology carries a constant calibrated pose with `on_object=1`; non-morphological `hsv`/curvature carries the continuous normalized value/brightness signal. `above` remains a helper/debug flag, not primary evidence. Exact normalization, sensor/time scales, tolerances, and feature weights still require a validation run; API compatibility is confirmed, discrimination is not.

## 11. Teaching protocol v1.7 (user-ordered 2026-12-02; queued, not run)
- Teach familiar problems the brain-plausible way: per-trial exemplar objects plus problem-vote, not one blurred model per problem. Each training trial becomes its own exemplar trace-object; inference matches all exemplars and votes by problem.
- Input must be analog traces through the v1.6 trace-to-message mapping: one `Message` per sample, sensor axis + time as displacement, constant calibrated morphology, continuous value/brightness in non-morphological features. Binary firing vectors/tables are forbidden as training or test input.
- Test both familiar held-out and new H1-H6 plus clean: familiar held-out 15/problem, clean 15, novel 20/class. Report per-class accuracy, abstention rate, confusion distribution, evidence/match counts, and nearest-model confusion on novel failures.
- Failure branches: familiar fail means encoding/plumbing is uncertain — halt novel claims and diagnose trace mapping, normalization, scales, tolerances/weights; novel fail means analyze nearest-model confusion and propose the path toward generalization (sparser encoding, exemplar consolidation, movement/pose variation, threshold calibration).
- Data dependency: this run needs analog-trace capture for all train/test trials; the 12-exam demo is insufficient and binary matrices cannot be substituted.

## 12. Amendment v1.8 null-dial (user-ordered 2026-12-02)
- Knob `c` may be `null` per sensor-trial. Null means: raw `value` still reported every slot as normal; `brightness` stays flat at baseline (1.0, never brighter/dimmer); `on` = 0 always; `fired`/triggers suppressed (no fire ticks); Monty `hsv` therefore constant baseline (bright/4 = 0.25) while location + raw motion still vary.
- Purpose: let Monty see line motion/shape without brightness voting, as a control against stale-plateau dominance. Numeric knob behavior unchanged.

## 13. Amendment v1.9 raw-channel fix (user-ordered 2026-12-02; E0 gate)
- BUG (found via external-review preflight): v1.7 kernel `trial_obs` decoded bright (`bq`) only; raw (`rq`, already in compact `d=[rq,bq]` per sensor) was unpacked but never fed to Monty. Null as wired = blindness, not raw-only. Verified in `scratch/kaggle-v17-exemplar.py` `trial_obs` + `obs` (hsv `[bright/4,1,1]`, weights `[1,0,0]`).
- FIX (v1.9 mapping, backward-compatible data): keep location/morphology/time-step/match-distance unchanged. `hsv = [clip(bright/4,0,1), clip((raw/B0)/4,0,1), 1]` with `raw = rq/200`, `bright = bq/50` (`None -> 0.25` for pt<8 burn-in only). Per-trial per-sensor `B0` from compact `b[si]`. At null (bright forced 1.0) `hsv[0]` flat 0.25 while `hsv[1]` still varies — null becomes the intended raw-only control. Numeric trials carry both channels.
- LM deltas: tolerances `hsv [0.15,0.15,1]` (was `[0.15,1,1]`), weights `hsv [1,1,0]` (was `[1,0,0]`); curvature still `[0,0]` ignored. Everything else frozen (sensor_x spacing, TS 0.02, max_match_distance 0.5, max_graph_size, informed poses).
- GATES: anti-firing-table test (fails if `rq` unused: synthetic null-bright trial must still vary `hsv[1]`; numeric trial must vary both channels) + E0 per-dot dump (1 sensor x 4 trials) proving raw reaches the named field before any learning claim. E1 = same 30 exemplars, test familiar 45 + clean 15 only (60 trials, novel gated on familiar pass per s11).

## 14. Amendment v2.0 two-dial model (user-ordered 2026-12-02; supersedes s12 one-dial reading)
- Each sensor = raw wiggle line + Dial-T (threshold position, ORIGINAL idea) + Dial-B (brightness gain, NEW idea). Both dials parameterized per sensor, applied on ALL sensors.
- Dial-T `c` (default 1.0): where the alarm fires. Brightness relative to threshold: `bright_T = 1 + (bright-1)/c` (c=1 reproduces v20 exactly; c=2 halves distance-to-threshold, c=0.5 doubles). `null-T` = threshold off: `bright_T` forced 1.0 flat, `above`=0 always — raw-only control via threshold path.
- Dial-B `g` (default 1.0): how bright the line gets. Gain applied: `h0 = clip((1 + (bright_T-1)*g)/4, 0, 1)` (g=1 reproduces v20; g=2 doubles excursion). `null-B` = gain off: `h0` flat 0.25 while `hsv[1]` (raw) still varies — raw-only control via gain path.
- Combined v2.0 mapping (defaults reproduce v1.9 bit-exact): `h0 = clip((1+(bright-1)*g/c)/4)`, `h1 = clip((raw/B0)/4)` unchanged, curvature still `[0,0]`. Sparse S2 emission uses `bright_T`-deltas: `|d(bright_T)|>=0.50 or |d(rawn)|>=0.50`. Either null flattens `bright_T` so emission is raw-change-only; provenance records which path.
- E0 gates (in-kernel): parity (c=1,g=1 reproduces v20 h0/h1), gain-moves-h0 (g=2 shifts h0, h1 unchanged), thresh-moves-h0 (c=0.5 shifts h0, h1 unchanged), null-B flat-h0/varies-h1, null-T flat-h0/varies-h1 + above=0. E1 = same 30 exemplars + familiar 45 + clean 15 (60 trials, novel gated per s11). Inference additionally saves full top-2 + dots per trial to enable E5 uncertainty calibration without rerun.

## 15. Inward sensors (user-ordered 2026-12-03): same shapes, Monty's stream as source
- Same three sensor forms (rankTop-like fall, meanS-like flash, minS-like floor) and same linegraph output (per-sensor line + Dial-T/Dial-B brightness), but computed over Monty's OWN per-step hypothesis-evidence vector during matching instead of the external 6-option decider's surprise vector. The external rig is retired as a source; it stays as provenance only.
- Staged: W1 recon (4 fixed trials switch/blip/stale/clean, introspect EvidenceGraphLM evidence storage via source-grep + dir dumps, incremental-match top-2 id trajectories, matplotlib linegraph PNG to output files, print-only gates, ~10 min CPU) then W2 inward E1 (score-grounded inward sensors from W1 findings, same 30-exemplar + familiar45+clean15 shape, novel gated per s11). W1 authorized here; W2 runs under the same user order once W1 findings land.
