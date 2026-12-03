# Big-Monty Port Gameplan v1.1 (proposed, NOT countersigned, no compute yet)

Date: 2026-12-03. Order: user "put all of it into the next step, single gameplan to port all of the ones measured + create surprise / forgetting / anytime; Big Monty should have all those existing in it; still no decisions, transparent + diagnostic, knobs even if Monty never turns them."
Method this session: Step 0 done (src/tools list + README); re-read src/agents-augment.md (71 lines); last-push audit from files only (CHATLOG 4581 lines / 838530B ending at W3; backfilled W2b + dial-demo + v23 + v24 + Q&A from scratch/*.json reads, no guessing); src 9996/10000 so this is the ONE new file — everything else via edits.
Principle (standing): Monty files + remembers + measures; it does NOT decide. Every line below is a diagnostic readout with an exposed knob. Monty itself turns no knobs (MEASURED: c,g frozen 1.0 in every kernel v18-v24/W1-W3; only demo rule + v23 ingest loop move dials, both outside Monty). An external decider may read the traces later.

**Always read src/agents-augment.md first, every session.**

## 1. What gets ported (MEASURED only, nothing inferred)

### P-A. Canonical sensor form (two-dial, user correction 2026-12-02, supersedes one-dial)
- Each sensor = raw wiggle line + Dial-T (threshold position, null-T = never fires / reports raw only) + Dial-B (brightness gain, null-B = flat line). Mapping (v2.0, frozen): B0 = first-8 mean per 150-slot exam; raw = byte/B0; bright = 4-pt mean/B0; bright_T = 1+(bright-1)/c; h0 = clip((1+(bright_T-1)*g)/4); h1 = clip((raw/B0)/4). Null-T+null-B (v24): h0 = 0.25 flat, h1 varies. Sources: scratch/kaggle-v21-twodial.py, scratch/kaggle-v24-nullself.py, freeze s14.
- 172-cell suite: 136 s2f + 40 sib (elev/collapse x k1/k2, canned-gated, minN dupes dropped). Regenerable via freeze + drivers; matrix scratch/fivecond-v2-matrix.json (700 x 172), snapshot scratch/fivecond-v2-snapshot2.json.

### P-B. E0 pipeline gates (must pass before any learning claim)
- bright varies (sd ~0.06-0.08), raw varies (sd ~0.07-0.08), null-bright flat sd 0.0, null-raw varies, raw-not-dropped (rq via rq/200+B0 into hsv[1]), gain-moves-h0 (g2 vs g1), thresh-moves-h0 (c0.5 vs c1), nullT-flat-h0, curv-varies (sd>0.05). MEASURED 14/14 (v18) → 21/21 (v21) → 23/23 (v22) → 25/25 (v23) → 24/24 (v24), CPU, 0 GPU.

### P-C. S2 sparse change-point emission
- Emit Message only on |d(BT)|>=0.5 or |d(RN)|>=0.5, pt>=8. Dots vs dense 450: sw71/bl57/st100/cl135 (loose 0.25/0.10 rejected at 267 dots, barely sparse). Null-sparse stays nonempty (65/129 dots) with raw variance (sd 0.1052/0.0920). Sources: scratch/kaggle-v19-sparse.py, v20-tighttime, v21+.

### P-D. Shape channel M3b
- Per-dot cv = [clip(d_rn), clip(d_bt)] into principal_curvatures_log (was [0,0] ignored), tol [0.35,0.35] w [1,1] accepted by LM (no fallback). MEASURED v22 familiar 13/2/3 (total 18/45) vs v21 10/1/4 (15/45): shape lifts switch only; blip/stale still collapse to switch. Grid-vote ceiling stands. DEFINITION (R1-1 fix): 'fails' = no encoding gets 2/3 classes right; best total 18/45 (40% vs 33% chance, weak, within-run jitter).

### P-E. Touch-while-learning (v24, record-only)
- Each new exemplar matched vs current LTM BEFORE filing; log (pred, margin, dots). MEASURED: es100 empty; es101-105 all ->chess (m null/0.045/0.006/0/0.022, recognition from ONE exemplar); es200 first wiki ->chess (m 0.005, monopoly at birth); es201 ->wiki; es202-204 ->chess; es205 ->wiki. Linegraph scratch/v24-touch.png verified by eye.

### P-F. Inward streams W1-W3 + v24 selfmon (the flat verdict — port the recorders, not a fix)
- W1 (4 trials, ids): leader locks at dot 1, never wavers (61/61, 1+138, 1+89, 135/135). W2 (60 trials, ids-only): margin_seen 0.0 (bound-method trap), 60/60 lock01, flips 15 (0.27) vs flat 45 (0.31) — no signal. W2b: signatures only (efg -> (ids, maxEvidence); empty -> (["patch_off_object"],[0])). W3 (60 trials, scored via evidence_for_each_graph()): margins flat at dot 1-2 forever — switch ~0.033, blip ~0.010 (one 0-tie), stale ~0.005, clean ~0.066; medians overlap (0.022/0.016/0.034/0.005). v24 (28 trials, every-5-dots): leader locks at capture 0 (only flip es400 e100->e101 @1); margins flat (0.020/0.036/0.032/0.034). Plots scratch/w1-inward.png, scratch/w3-margins.png, scratch/v24-leaders.png, scratch/v24-margins.png (Kaggle-side PNGs absent from output lists despite savefig PASS — render locally). Verdict: every dot matches every exemplar; decision is microscopic accumulated difference. Port the stream recorders verbatim.

### P-G. E5 doubt shape (offline, v22 60 saved trials — first run with trials persisted; v17-v21 tops lost)
- disagree(top1 vs top2 problem): cov 22, acc 0.4091, cleanAbstain 0.7333. dots-floors anti-signal (dots<100: cov 17 acc 0.1176; disagree|dots<100: cov 8 acc 0.0, cleanAbstain 0.9333). Doubt filters clean/novel-ish, does not fix discrimination. Source: scratch/v22-e5-calibration.json. Real calibration data still needed (N3).

### P-H. v23 ingest + reflection (real text as memories)
- 12 exemplars (chess PGN 100-105 + wiki-body 200-205; 3 sensors w8mean/w4mean/w2min; per-exam B0; rq=byte, bq=bright*50); per-exemplar Dial-T/Dial-B dot-count calibration (no Monty inside); global DIALS at test (c=0.977 g=1.0; 11/12 exemplars needed NO move, only e104 c 1->0.722). Tests n=28 (chess-fam 6, chess-late 6, wiki-fam 6, novel readme 6, clean random 4). MEASURED: learn 0.5s, match 136.6s (4.88s/t). Fam chess 0.333 / wiki 1.0 / late 0.5 (7 chess misses ->wiki monopoly); novel 5->wiki 1->chess; clean 3->wiki 1->chess; abstain 0. Reflection (forced dense re-sample @0.25 on margin<0.05): cov 18/28, flips 2/18 (109 wiki->chess CORRECT, 110 chess->wiki WRONG), acc 0.833->0.833 net zero, clean abstain 0->0. Margins 0.0109/0.0519/0.0263/0.0583 (overlapping). Dots clean 302 vs 131/144/158 (loudness exists, unused).

### P-I. v24 null-selfmon tests
- Null/raw-only: chess-fam 0.5, wiki-fam 0.167, late-chess 0.833, novel 5->wiki 1->chess, clean 4/4 claimed, abstain 0; dots clean 283 vs 116-137. Same flat thinking as P-F.

### P-J. v2 battery context (why this is diagnostic, not a responder)
- Union-OR of all 172 fires 100% positives + 100% clean (always-respond). Discrimination per-sense only: switch rankTopS collapse k1 +0.36; blip meanS elev k1 +0.28; stale minS elev k2 +0.37. 27 dead, 18 exact-dup groups. Source: src/evidence/fivecond-v2-record.md.

### P-K. Dial demo (local, no Kaggle)
- Frozen fire real text 0.295-0.326 (chessPGN 0.324/20, readme 0.326/9, wikiBody 0.295/20) vs random 0.581/20; exam0 0.303/0.331/0.317/0.718. Demo calibration rule moves real-text dials barely (chess c 1->0.867; readme none; wiki g 1->1.2) while random pegs c 1->5, g 1->2.488. Null control: frozen 43 dots = raw-only 43 dots (bright contributed 0). Plots scratch/dial-traces.png + scratch/dial-moves.png.

### P-L. U71 observer pattern (reference only — NOT ported logic)
- No fork exists (every kernel clones clean tbp.monty v0.58.0). Mouth (MISSING) + want (per-episode) + inspector (TRACE) are observer harnesses around the old Big-Monty YCB benchmark (src/evidence/u71/README.md), not fivecond adapter logic. Reuse the harness SHAPE (report-not-gate, per-episode logs, trace) for N1-N3, not their thresholds.

## 2. New builds (diagnostic modules, adapter-side, no Monty fork)

### N1. Prediction-error (surprise) emission — memory upstream of sensors; nothing predicts today
- What: per-sensor next-step predictor over the ALREADY-recorded slot streams (raw + bright_T). Baselines first: persistence (x[t+1]=x[t]), per-sensor mean, linear trend. Error line per sensor: e_raw[t] = |raw[t+k]-pred_raw[t]|, e_bt[t] likewise; horizon k knob (default 1, range 1-5). Emitted as (a) separate diagnostic trace (same 150-slot axis, saved alongside raw/bright_T), (b) optional Message field (second hsv slot or curvature slot ONLY if E0-style gate proves it reaches Monty; default OFF — surprise is recorded, not fed, until gated).
- Knobs (exposed, Monty turns none): predictor {persist, mean, linear} default persist; horizon k default 1; error normalization {none, per-exam-B0, z-per-sensor} default B0; emission threshold default none (emit full error line; threshold only for dot-overlay parity with S2).
- Bar: on blip transients (tt25-32 type) error must beat persistence/mean MAE with 95% Wilson/Fisher CI excluding 0; on stale plateaus may tie (report separately). Fail = no beat on transients. No decision use: surprise is logged per slot + per exam (peak, mean, peak-slot), never abstains anything by itself.
- Provenance: needs slot streams (already in kernels) + predictor code in-kernel; small n first (same 4-trial E0 shape: switch/blip/stale/clean).

### N2. Forgetting / overwrite rules — untested M8
- What: exemplar store with explicit retention policy + contradictory-diet revision test. Store = per-problem exemplar list (starts as v23 12 or v24 12). Knobs: capacity per problem {unbounded, 6, 3} default unbounded (diagnostic: report growth); eviction rule on overflow {oldest, lowest-touch-margin, lowest-win-rate} default oldest (record which would evict, do not auto-evict until policy arm is ordered); consolidation {none, median-prototype per problem} default none (prototype computed + reported alongside, never replaces store until ordered); contradictory diet {none, label-flip late exams} default none in port, armed in M8 test only.
- Protocol M8 (small, CPU): learn A (e.g. 6 chess) -> test A-heldout -> learn B (6 wiki) -> retest A-heldout. Report forgetting delta (pre-post accuracy drop) + transfer (B gain vs from-scratch) with Wilson CIs. Then contradictory revision (1 flipped exemplar) -> retest. Fail = overwrite drop >0.3 with no recovery path logged.
- Bar: retention curves + per-exemplar touch history (P-E log reused) must show WHICH memory was overwritten, not just score drop. No auto-forget: forgetting is measured + logged, never silent.

### N3. Anytime readout + abstain threshold with calibrated coverage — E5 shows the shape; needs real calibration data
- What: readout head over the ALREADY-recorded per-step streams (leader + margin every 5 dots, P-F/v24 format). At every capture k reports (top1, top2, margin_k, dots-so-far, dot-rate). Abstain rule (record-only sweep, no steering): ABSTAIN if margin_k < T_m OR top1-evidence < F_e OR dots < F_d. Sweep grid frozen in prereg (T_m {0.01,0.03,0.05,0.10}, F_e {quantiles}, F_d {40,60,100}).
- Calibration data (the missing piece E5 names): FRESH exams only — held-out chess/wiki-late + novel readme + clean random, n>=60, never the v22 60 (those are shape-only). Report calibration curve: accuracy vs coverage + clean abstain rate + novel abstain rate, all with 95% Wilson CIs; Fisher exact vs no-abstain baseline.
- Bar: clean abstain >0.5 at fixed coverage before any novel claim (gate, not proof) + accuracy-vs-coverage curve with 95% Wilson CIs + abstain-signal separability acc_abstained - acc_covered > 2 sigma (R1-6 fix). E5 exact fractions: disagree 9/22 = 0.4091, dots<100 2/17 = 0.1176, disagree|dots<100 0/8 = 0.0 (n small — CIs wide, shape only). Adapter top-1 abstain stays 0.0 everywhere (MEASURED); E5 abstains are offline disagree-rule analyses (record-only), not adapter behavior (R1-2 fix). Fail = abstain 0.0 at all thresholds (as in every kernel to date) or coverage->0 before accuracy lifts. Anytime property: curve must be reported per capture k (early k=0-2 vs late), proving or killing "wait longer helps" (P-F predicts flat — report it, do not assume it).
- Knobs: T_m, F_e, F_d, capture stride (default every 5 dots, matching v24), sweep grid. Monty turns none; external decider reads the curve.

## 3. Big-Monty integration (adapter-side, no fork, transparent)
- Message per S2 dot (unchanged from v22-v24): location = [sensor_x, pt*TS, 0] (sensor_x spacing 1.0 vs max_match_distance 0.5 keeps sensors separate; TS default 0.10 tight, 5-step tolerance; report TS in every kernel); morphology constant calibrated; hsv = [bright_T/4, raw/B0/4, 1]; curvature = [clip(d_rn), clip(d_bt)] (M3b); tolerances / weights reported (hsv [0.15,0.15,1] + curv [0.35,0.35], w [1,1] + [1,1] or ablated with E0 re-gate).
- Per-exam provenance: {eid, true source, B0 per sensor, c/g applied, dots, fire, sd} (v23 dial table format). Touch log (P-E), stream log (P-F: leader+margin per capture), surprise log (N1: error line + peak/mean/slot), retention log (N2: store roster + evictions-considered + deltas), anytime log (N3: per-capture readout + sweep table). Inspector-TRACE shape: every log row carries {exam, capture, top1, top2, margin, dots} — report-not-gate.
- What is NOT ported: 12-exemplar shared-grid VOTE as decision (the disease); firing tables / winHit / triggers as product surface (legacy/debug only); dense matching (killed by S2); any threshold that steers learning (all knobs record-only until a mini-prereg with comparative bar passes).

## 4. Knob table (all knobs, defaults, who turns them)
- Dial-T c default 1.0 (null = raw-only), range [0.2,5]; Dial-B g default 1.0 (null = flat), range [0.2,5]; per-exemplar calibration loop (v23 dot-count rule) default OFF in port, armed per-order. Turner: NOBODY (Monty never; external rule only when ordered).
- TS (time step) default 0.10; sensor_x spacing 1.0; max_match_distance 0.5; max_graph_size 20000. Turner: nobody (frozen; change = new E0 gate).
- S2 thresholds |dBT|,|dRN| default 0.50; pt burn-in 8. Turner: nobody (change = S0 re-gate).
- Shape tol/w default [0.35,0.35]/[1,1]. Turner: nobody.
- N1 predictor/horizon/norm/threshold (above). Turner: nobody (diagnostic).
- N2 capacity/eviction/consolidation/contradiction (above). Turner: nobody until M8 ordered.
- N3 T_m/F_e/F_d/stride/sweep (above). Turner: nobody (sweep is reporting, not steering).
- Reflection (dense re-sample @0.25 on margin<0.05, v23): default OFF in port, decision-risk ledger (R1-5 fix; net-zero MEASURED: 18/28 cov, 2 flips, 0.833->0.833). Any re-sample that changes accuracy is steering, not measurement — armed only as record-only look-back log with firewall: thresholds never feed back into matching. N3 sweep likewise REPORTS (never steers).

## 5. Acceptance bars + failure criteria (eval-harness)
- E0 must pass 100% (all gates green) or no learning claim. Statistics: 95% Wilson everywhere; arm contrasts Fisher exact + Wilson difference-CI with preregistered margin (GAMEPLAN Conventions carry over); pilots never count; fresh seeds for confirmation.
- Port acceptance: reproduce P-B→P-I MEASURED shapes on frozen exams within CI (flat streams flat; monopolies documented, not hidden; null = raw-only per E0).
- N1 passes only on transient beat; N2 passes on measured curves (even catastrophic forgetting is a PASS if logged with roster); N3 passes on calibrated curve with clean-abstain bar (discrimination NOT required — calibration is).
- Failures that halt next claims: familiar-class 0.0 with mass confusion (v17 pattern); abstain 0.0 at all thresholds; surprise no-beat; silent eviction (any store change without log row).

## 6. Build order (small, CPU, inspectable first)
1. Port kernel P0: E0 + S2 + shape + touch + streams + TS-jitter + dead-cell-trace + zero-input + determinism-50x + inventory-stability on frozen v23/v24 exams (n=28 + 60 familiar/clean; novel recorded, ungated). No N1-N3 learning; logs only.
2. N1 kernel: + surprise lines + predictor-vs-baseline table on 4-trial E0 shape first, then full 28.
3. N2 kernel: + retention store + A->B->retestA on 6+6 subset, then 12.
4. N3 kernel: + anytime sweep on FRESH calibration exams (new eseeds, frozen generator) — the only step needing new data.
5. Each step: local shape checks (11/11-style) before submit; CPU; fresh slug per submit (never version-2 onto ERRORed kernel); absolute indents in try; verify key health via KNOWN-COMPLETE slug on any 403.

## 7. Files + provenance (src cap respected)
- This file: src/evidence/bigmonty-port-gameplan-v1.md (the single new file this session).
- Code sources (regenerable, scratch-only until ordered): scratch/kaggle-v17-exemplar.py → … → scratch/kaggle-v24-nullself.py (chain via scripted surgery), scratch/kaggle-w1/w2/w2b/w3-inward.py, scratch/v17-trace.js + scratch/fivecond-v2.5-demo-run.js (mapping), scratch/dial-demo.json + plots, scratch/v22-e5-calibration.json, scratch/v23-results.json, scratch/v24-results.json (+ touch/leaders/margins PNGs, local renders).
- Durable records: src/evidence/fivecond-v2-record.md (v2 battery), src/evidence/monty-developmental-architecture-map-v0.1.md (M1-M8/E0-E7), src/CHATLOG.md (this session backfill + all MEASURED numbers above), scratch/CURRENT_TASK.md (working record, private).
- No push without explicit owner order + PAT. No compute beyond what is ordered. Counts: learn/match seconds, sec/trial, dots, margins, fires, dials — quoted exactly from result JSONs above, never rounded beyond source.

## 8b. Port-acceptance firewall (R2 adjudication preview — discrimination is NOT the port bar)
- The R2 red-team restates the filed negative result (best familiar 18/45, ~chance) as if it kills the port. It does not: the port's acceptance is REPRODUCING the MEASURED shapes (flat streams, monopolies, null=raw-only, E5 shape) within CI — not achieving accuracy. N2 passes on measured curves even if catastrophic; N3 passes on a calibrated curve even with low accuracy. Discrimination failure is the priced residual, not a halt (user scope: diagnostic, no decisions).
- Two ADOPTED controls (cheap, CPU, P0): (a) determinism: 1 fixed familiar exemplar x 50 repeats, expect 50/50 same top-1 (U71 50x-det precedent); deviation = instability, logged; (b) inventory stability: recompute dead-27 + 18 dup-groups on frozen exams, expect same sets (drift = pipeline change, halt).

## 8. v1.1 patch — R1 fresh-eyes adjudication (2026-12-03, 6 reviewers, premise scratch/port-premise-v1.md)
- R1-1 MATH (NEEDS-PATCH): ACCEPT wording fix (fails = defined above) + exact-fraction note (E5 CIs wide). REJECT implication of fluke-as-dismissal (fractions exact, shape claim only). Hardest test (leader-lock as passive trace) ACCEPTED: firewall already in §3/§4 — leader/margin logs record-only, no re-vote; flip es400 e100->e101 logged as the single counterexample.
- R1-2 IMPLEMENTATION (NEEDS-PATCH): REJECT contradiction (adapter abstain 0.0 vs E5 offline-rule 0.73 are different modules — reconciled in N3 bar above). ACCEPT dead-sensor-trace check: P0 must dump raw traces for the 27 dead cells during a flat-stream exam (E0 varies gates already cover alive cells).
- R1-3 ALTERNATIVE (NEEDS-PATCH): REJECT re-integrating VOTE (parked disease; plan §3 already excludes it). ACCEPT rival named explicitly: shared-grid vote + constant morphology + time smear (TS 0.10, ~25-step slop). Killer test ACCEPTED: TS-jitter control in P0 (re-run 4-trial E0 shape with TS 0.10 +- jitter; flat streams persisting = structural, collapsing = sampling artifact).
- R1-4 RED HALT: REJECT (reviewer error: null variance EXISTS in raw channel sd 0.07-0.09; null-bright flat sd 0 is the control). No port change except zero-input control stated: random/clean serve as noise reference (clean dots 283-302 vs 116-158 MEASURED); P0 cross-correlates dead-cell raw vs zero-input.
- R1-5 SCOPE (NEEDS-PATCH): ACCEPT (reflection to decision-risk ledger, N3 reporting-only firewall — patched above).
- R1-6 CALIBRATION (NEEDS-PATCH): PARTIAL-ACCEPT (keep clean>0.5 as gate, add 2-sigma separability + Wilson CIs — patched above). N1 predictor-beats-linear test already in N1 bar — confirmed, no change.
- Score: 0 HALT stands, 5 patches accepted (wording, dead-trace, jitter, firewall, bars), 2 reviewer errors logged (R1-2 contradiction, R1-4 null-variance). Next: R2 red-team closer on v1.1.
- Always read src/agents-augment.md first, every session.

## 8c. v1.2 patch — R2 red-team adjudication (2026-12-03, 3 reviewers, premise scratch/port-premise-v1_1.md)
- R2-1/2/3 KILL (familiar ~chance so port/N1/N2 meaningless): NOT ADOPTED as halt — restates the filed negative result + scope misread. Plan §5/§8b already price it: port acceptance = reproduce shapes, N2/N3 pass on curves without requiring discrimination (user-ordered diagnostic scope). No accuracy bar added; adding one would re-import the parked VOTE-as-decision.
- R2-2 hardest test (100x fixed-exemplar stability): ADOPTED as determinism-50x control in P0 (expect 50/50 same top-1; deviation logged as instability).
- R2-3 hardest test (cross-battery dead/dup consistency): ADOPTED as inventory-stability control in P0 (expect same 27 dead + 18 dup groups on frozen exams).
- Score: 0 halts stand, 2 controls adopted. Next: R3 closer on v1.2.
- Always read src/agents-augment.md first, every session.
