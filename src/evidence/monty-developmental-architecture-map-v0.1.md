# Developmental Learning Architecture Map v0.1 (proposed, no new runs)

Date: 2026-12-02. Source brief: `scratch/message-attachments/monty_developmental_learning_architecture_handoff.md` (516 lines, proposed direction, not approved plan).
Method: followed its required procedure — `src/agents-augment.md` first, CHATLOG tail, freeze + adapter source re-read. No compute, no Kaggle, no repo mods beyond this doc + logs.
Status: map only. No validation claims. Negative results preserved.

## 0. Preflight (before any large Monty run)

- P1 trace one sample end-to-end: DONE by inspection, FAILS for raw. Path: `scratch/v17-trace.js` slots `{pt,raw,bright}` -> `scratch/v17-compact.json` `d=[rq,bq]` (raw int16 x200, bright u8 x50, 255=null) -> `scratch/kaggle-v17-exemplar.py` `trial_obs()` reads `bq` only (`b = bq[pt]/50`), `rq` unpacked but unused -> `obs()` `hsv=[bright/4,1,1]`, `location=[sensor_x, pt*0.02, 0]`, constant `SurfacePoseVectors`, `principal_curvatures_log=[0,0]`. Raw never reaches Monty in a usable field.
- P2 null-dial semantics: WIRED but BLIND as currently built. `KNOB=null -> bright=1.0 flat, on=0, fired suppressed, hsv=0.25` (`src/evidence/fivecond-v2-freeze.md` s12, `scratch/v17-trace.js`, `scratch/fivecond-v2.5-demo-run.js`, unit 10/10 numeric unchanged). Intent was raw-only control; effect is no-signal control because of P1.
- P3 identity/time/value/relations: identity yes (`sensor_x` 0/1/2 spacing 1.0 vs `max_match_distance` 0.5 keeps sensors separate), time smeared (`0.5/0.02 = ~25 steps slop`), value = brightness only (tolerance hsv 0.15 = bright-tolerance ~0.6, weight `[1,0,0]`), relations = none (no slope/direction/pose variation, no cross-sensor features).
- P4 small inspectable proof: 12-exam demo exists (`scratch/fivecond-v2.5-demo.json`, parity 4/4 rankTopS triggers) but does not prove raw path — it proves trigger parity only.
- P5 schema/units/normalization/missing: `raw` = comp value (s2f tail-mean vs B0 / sib sig), `bright` = elev `mean/B0` / collapse `B0/mean`, 1.0 baseline, 2.0 firing threshold; `bright/4` clip 0-1 -> hsv; `pt<8` burn-in `bright=null -> hsv 0.25`; `B0` = pass-slot mean; units frozen per freeze s9.
- P6 anti-firing-table test: MISSING. Needed: test that fails if `rq` is dropped or if pipeline converts to triggers/`winHit`. Currently `triggers`/`winHit`/`on`/`fired` are debug-only by freeze s10/s11 but nothing enforces it in code.
- P7 reproducibility: PARTIAL. Frozen eseeds/diets/ebases (`switch 54500`, else `54600`, trunks s120+, H-map 9000-9599), drivers in scratch (regenerable), kernel source + compact + results in scratch (`v17-*.json/py`, 689KB compact, 1279B results). Durable record: freeze + CHATLOG. Gap: raw artifacts + recipes scratch-only; no committed dataset hash; no fixed config file.

Fix required before any null or Stage-1 representation claim: carry `raw` into a Monty field (e.g. second hsv channel, curvature, or location jitter with documented scale) with its own tolerance/weight, or prove why brightness-only suffices. Until then null = blindness control, not raw-only control.

## 1. Current Monty capabilities (code + MEASURED)

- C1 installs/imports: Monty 0.58 `EvidenceGraphLM` + `Message` + `RuntimeContext` green on Kaggle CPU (82 tests, 0 GPU). Proven recipe: clone v0.58.0 + RUNTIME_DEPS + torch-scatter/sparse CPU + editable. Smoke-v3 CPU 15/16 PASS (parity 0.36/0.28/0.37 exact, heldout B 1.0/1.0 H1-H6, monty-block asserted, UA 403 noted; `shuffled_floor` live FAIL 0.0683 vs filed 0.035 — threshold variant-dependent, honest). Monty-GPU 4/4 PASS (matmul 0.2s, dataset 700/1200/172, held 0.5067 vs shuffled 0.4875 vs insample 0.6600 — accumulates in-sample, chance held-out).
- C2 exemplar learn/match plumbing: WORKS as transport, FAILS as discrimination. Adapter v1: 3 models learned, nothing discriminated (switch-wins-all-ties). Adapter v2: 6/6 in 68s, 0.04s/match, 3 models; held-out 0.3556 (switch 15/15, blip 0/15, stale 1/15), clean 0.0 abstain (15/15->switch), novel 119/120->switch. v1.7 analog exemplars (30 models `PROB-eK`, per-trial objects + problem vote, `max_match_distance` 0.5, `max_graph_size` 20000, informed poses): learn 2.0s, match 3461.3s (19.229s/trial) CPU 0 GPU, 9/9 checks pass. MEASURED collapse: fam switch 0.0 / blip 0.0 / stale 1.0, clean 15/15->stale abstain 0.0, novel H1-H6 all 120/120->stale, confusion switch->stale 15 + blip->stale 15. Failure branch s11 FIRES on familiar fail — novel claims halt.
- C3 sensors measure+report: 172 cells (136 s2f + 40 sib, elev/collapse x k1/k2, canned-gated) x 700 trials = 120,400 cell-exams, zero trains. Union-OR fires 100% positives + 100% clean (always-respond as responder). Discrimination per-sense only: switch rankTopS collapse k1 +0.36, blip meanS elev k1 +0.28, stale minS elev k2 +0.37; 27 dead, 18 exact-dup groups. Three champions wired to Monty (S0/S1/S2). Sensors decide nothing; `raw`/`bright`/`on`/`fired` semantics frozen (s9-s10), firing table retired as product (s10).
- C4 dials: FROZEN, never learned. `c=1.0`, tolerance hsv `[0.15,1,1]`, weight `[1,0,0]`, `bright/4`, `time_step` 0.02. v1.8 adds `null` (flat 1.0 / hsv 0.25). Monty never changed a knob.
- What Monty currently does: memorizes whole-trial brightness buckets as graphs, matches by per-dot evidence sum. It does not discover categories, predict, abstain, choose experiences, consolidate, or improve its learning strategy. No evidence for any Stage 2/3 capability.

## 2. Missing vs autonomous-learning objective

Perceive continuous + relations: PARTIAL (lines exist, relations/time smeared, raw dropped). Discover without labels: MISSING (all teaching is supervised exemplar + problem vote). Persistent/continual: MISSING (exemplars stored, never consolidated; no overwrite/interference/transfer test). Predictive modelling: MISSING (no next-step prediction, no sensor-dependency learning). Uncertainty/self-eval: MISSING (abstain 0.0 in v1.7 and adapter v2; no calibration, no OOD detection). Active choice: MISSING (fixed 210-trial curriculum, no choosing). Developmental growth: MISSING (no multi-stage efficiency/transfer/revision test).

## 3. Existing components that could support each

- Continuous perception: `v17-trace.js` + demo-run + compact `rq/bq` + `obs()` mapping. Needs raw-field fix + tighter time tolerance + morphology/slope channel.
- Discovery: `EvidenceGraphLM` graph storage + `get_top_two_mlh_ids` + possible-matches (confusion already reported) + H1-H6 novel set (120 trials, 10 pos + 10 neg/class). Needs unsupervised/cluster probe + statistical baselines.
- Persistence: exemplar store (`get_all_known_object_ids`), LTM/STM (`update_ltm_from_stm`, `reset_stm`), durable trunks s120-139 + eseed map. Needs sequential-learn + retest protocol.
- Prediction: slot streams (150 pts x sensors) are prediction-ready; no harness yet. Needs next-step / masked-slot task.
- Uncertainty: `top-2` + `possible-matches` + clean controls (15 clean + 100 clean pool) + H1-H6. Needs threshold sweep + calibration curve + abstain rule.
- Active choice: constrained choice exists implicitly (which eseed/problem to sample next from frozen ranges). Needs bandit/choice harness with matched budgets.
- Development: H-series + near/double variants provide staged difficulty. Needs ordered curriculum + efficiency metric.

## 4. Candidate mechanisms (computational, no bio claim)

- M1 raw-preserving adapter: put `raw` (z-scored per sensor/B0) into `principal_curvatures_log` or second hsv channel with own tolerance/weight; keep `bright` in hsv[0]. Ablate bright-only vs raw-only (fixed null) vs both.
- M2 sparser encoding: emit Messages only for `above`/change-points (|d(raw)|, |d(bright)|) instead of all 450 dots; kills plateau-vote advantage. Compare dense vs sparse on familiar held-out.
- M3 time-tightening + pose: reduce `max_match_distance` / scale `time_step` up so ~3-5 step tolerance; add slope/direction to morphology (e.g. pose from local derivative sign). Tests shape-vs-bucket.
- M4 prototype consolidation: merge per-trial exemplars per problem (median graph / cluster centers) vs 30-exemplar vote; measures memorization vs structure.
- M5 uncertainty head: distance-ratio / margin between top-2 + absolute evidence floor -> abstain rule; calibrate on clean + familiar, test on novel.
- M6 prediction probe: mask last-k slots or next-slot prediction from prefix; baselines = persistence + per-sensor mean + linear.
- M7 choice harness: at each step agent picks next eseed class under fixed trial budget; reward = error reduction on held-out; compare vs random vs fixed curriculum.
- M8 continual protocol: learn A -> learn B -> retest A; measure forgetting/transfer; then revise with contradictory diet.

## 5. Biological principles (hypotheses only; evidence quality tracked separately)

- A developmental/hierarchical representation: simple contrasts -> reusable temporal motifs. Computational test: M2/M3/M4 transfer to H-variants. Bio evidence: developmental invariance literature (correlational + computational; causal link to Monty: none claimed).
- B consolidation/continual: STM->LTM already nominal in Monty API; test M8 retention vs overwrite. Bio: systems-consolidation (correlational/causal in mammals; Monty mapping: architectural analogy only).
- C intrinsic motivation/novelty: prediction error / margin as curiosity signal (M5/M7). Bio: novelty/uncertainty circuits (correlational + theoretical; causal for Monty: untested).
- D active sensing: movement/pose variation choosing informative views (M3 pose + M7 choice). Bio: sensorimotor contingencies (causal in behavior; implementation in Monty: proposed).
- E predictive processing: expectations + revision on violation (M6 + M8 contradictory diet). Bio: predictive-coding theory (theoretical + some correlational; Monty: untested).
- Levels kept distinct: computational (does Monty learn/predict/adapt) vs architectural (which mechanism caused it, ablated) vs biological (consistent with neuroscience, never proof from a benchmark).

## 6. Minimal experiments per capability (small, inspectable first)

- E0 pipeline proof (gate for all): 1 sensor x 4 trials (switch/blip/stale/clean, same eseeds as demo) -> dump per-dot `{location, hsv, curvature}` actually sent -> assert raw varies at null, bright flat; assert sensor separation holds; assert time tolerance in steps. Pass = raw reaches Monty in named field.
- E1 representation: fixed 30-exemplar learn, test familiar 45 + clean 15 only (no novel). Compare dense-bright-only vs raw-fixed vs sparse. n=60, CPU.
- E2 discovery: unsupervised cluster of E1 trial graphs (no problem labels) -> report cluster-vs-truth contingency + baseline (k-means on mean-bright). No new Monty runs beyond E1 graphs.
- E3 retention: learn switch-10 -> test switch-heldout, then learn stale-10 -> retest switch-heldout. Report forgetting delta.
- E4 prediction: next-slot / masked-slot on clean + stale plateaus vs blip transients; baselines persistence/mean/linear.
- E5 uncertainty: sweep abstain threshold on margin + evidence floor; report calibration (accuracy vs coverage), clean abstain rate, novel abstain rate.
- E6 choice (only after E1/E5 pass): fixed budget 20 trials, agent picks class order vs random vs fixed; reward = familiar-heldout gain.
- E7 development (only after E1-E5): ordered H-series curriculum (short->long, complement->near, single->double); measure trials-to-criterion vs from-scratch; test revision on contradictory diet.

## 7. Metrics, baselines, failure criteria, artifacts

- Representation: per-class accuracy + confusion + abstain rate (as v1.7), plus evidence/match counts. Baselines: chance (1/3 familiar), always-stale, mean-bright linear, k-means. Fail = familiar collapse repeats (any class 0.0 with mass confusion to one class) or sparse/raw variants do not beat dense-bright-only.
- Discovery: adjusted Rand / contingency vs truth + baseline gap. Fail = clusters =-exemplar identity (memorization) with no problem structure.
- Retention: forgetting = pre-post accuracy drop; transfer = novel lift vs from-scratch. Fail = catastrophic overwrite (drop > 0.3) with no recovery.
- Prediction: MSE/MAE vs persistence/mean/linear; error on transients vs plateaus separately. Fail = no beat on transients.
- Uncertainty: calibration curve + abstain precision/coverage; clean abstain target > 0.5 at fixed coverage before novel claims. Fail = abstain 0.0 at all thresholds (as now).
- Exploration: gain per trial budget vs random/fixed, repeated seeds. Fail = no separation with CIs excluding 0.
- Development: trials-to-criterion ratio + retention of earlier stages + revision success. Fail = no efficiency gain or no revision.
- Artifacts per experiment: question/hypothesis, prereg method + acceptance bar, code rev + env, dataset provenance + hash, seeds + config, raw obs + derived outputs, baselines, negatives + positives, interpretation + alternatives, next decision + rationale. Durable under `src/evidence/`, scratch only for regenerable intermediates with recipe. Exploratory marked exploratory.

## 8. Dependencies + proposed order

1. E0 raw-field fix + anti-firing-table test (gate; no Monty learning claims until pass).
2. E1 dense vs raw vs sparse on familiar+clean (CPU, n=60; novel gated on familiar pass per s11).
3. E2 discovery on E1 graphs + E5 uncertainty calibration (no new large runs).
4. E3 retention + E4 prediction (small, reuse E1 data where possible).
5. E6 choice harness (only if E1/E5 show signal + calibrated abstain).
6. E7 developmental curriculum (only if E1-E5 + choice show signal).
7. Bio lanes A-E attach one mechanism at a time with the 7-field record (phenomenon, evidence strength/limits, causal status, principle, Monty component, discriminating test + predictions, alternatives/failures). No bio validation claimed from benchmarks.

Decision rule (from brief s10): prefer the step that most clearly tests the transition from learning what we tell it to discovering what it needs. That orders raw-fix + sparse/shape (B: read output) before dial-calibration sweeps (A: teach dials), and representation + uncertainty before any choice/growth work.
