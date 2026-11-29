# U71-0 preregistration — task/oracle correction (v1.1 FROZEN for re-close, NOT licensed)

Status: FROZEN v1.1 for re-close battery. No driver edit, no compute until battery CLOSED + fresh countersign on this exact version. U71-0 trains NO neural nets.

Change from v1.0 (battery 9 STANDS / 1 NEEDS-PATCH r10 adopted, no bars moved, no arms added): §5 + T0f/T0g + G0 carry the filed F12 v1.1 valid-calibration definition verbatim (r10). Everything else v1.0 verbatim.

## 1. Objective
Deliver a correct, tested, archived task + oracle that all later U71 neural work consumes. Close A/B/C. Recompute every oracle number and oracle-vs-reactive gap per planned condition. Historical U70 oracle numbers are not reused as measurements of the corrected task.

## 2. Frozen base
Codebase at 8a5d8c84. Files under change (only these): `src/evidence/u70/u70-task-spec.md` (read-only reference; corrected spec filed as `src/evidence/u71/u71-task-spec.md`), `src/evidence/u70/u70-oracle.js` (reference; corrected implementation `src/evidence/u71/u71-oracle.js`), `src/evidence/u70/u70-neural.js` path-gen section (reference only — neural training NOT run; canonical generator lives in U71). No LR/scale/recurrence/loss change (no neural training exists in U71-0).

## 3. Required changes (implementation, auditable)

(a) Canonical generator `u71GenPath/us71GenObs` (single implementation, all arms):
- Streams: explicit RNG construction + call order (context init, reliability init, per-trial switch draw (one draw), rho draw, mask draw, cue draw, action draw (fixed-policy only where archived), reward draw). Dwell-25 enforced in exactly one place with a logged block counter.
- Event order (locked): 1. apply due context transition; 2. generate cue from lagged context (one-trial stale); 3. mask + reliability noise; 4. fixed-policy action (where archived) else documented placeholder; 5. reward under current context; 6. belief update slot for next trial.
- Initial-trial rule (locked): define cue-generating context at t=0 explicitly (no silent current-as-previous). Test it.
- Archive: every evaluation path writes realized arrays (ctx, dwell-age, rho, mask/mislead flags, cues, actions/rewards where fixed, switch times). All oracle + later neural evals read archives. Equality = array equality (hash compare), never seed equality.

(b) Dwell-aware oracle `u71Oracle`:
- Augmented `(context, dwell-age)` state or mathematically equivalent semi-Markov filter, derived from the generator's transition law. Document age init/increment/reset + transition equations.
- Constant-hazard filter is explicitly forbidden as the U71 oracle.
- Likelihoods: cue|mask/rho with lagged context; reward|action/current-context. Fixed-policy actions where archived; agent-selected actions only where the evaluation spec says so.

(c) Prohibited carry-overs: U70 oracle numbers, U70 path seeds-as-equality, same-trial cue code, constant-psw prediction. Each is a HALT if found by grep/test. The old fixed-0.95 ECE field is forbidden in new ledgers (F12 precedent: two fields named `ece` with different meanings is how the next audit fails).

## 4. Unit tests (pre-recompute HALT gate; all must pass, no exceptions)

- T0a dwell: 0 switches violate min-dwell-25 across all archived paths; block counter matches re-derived count; age track matches switch times.
- T0b lag: cue at switch trial equals previous-context prediction on high-rho switch trials (stale), not current-context; t=0 follows the filed initial rule (assert exact array on a pinned seed).
- T0c streams: canonical gen byte-identical across two calls per seed; archive hash stable; no second implementation in the diff (grep: no `u70GenPath`/`u70nGenPath` on the U71 eval path).
- T0d shared-path: every arm's eval manifest lists identical archive hashes (assert equality, not seed equality); mismatch = HALT.
- T0e filter correctness: synthetic known-state sequences (fixed ctx/rho, no noise) recover exact posterior by independent brute-force recompute (strict === on pinned cases); dwell-age transitions match generator law.
- T0f identifiability smoke: oracle beats reactive baseline per planned condition (headroom check descriptive in U71-0; thresholds are a LATER freeze, not this prereg). Uses valid-calibration fields only (no fixed-0.95).
- T0g retention: every archived path has full-length arrays, no NaN, switch list matches ctx diffs; every ledger row carries `calBins` + `calTrace` per §5 with bins summing to T and trace length T (retention integrity, F12 E4 precedent).

## 5. Oracle recompute (descriptive, no bars, no verdict)
- Conditions: ordinary + masked stretches + misleading trials + low-rho + post-switch/stale-cue + unfamiliar schedules ONLY where the corrected generator supports them (no invented conditions).
- Report per condition: ctxAcc, valid ECE/MCE + calTrace (defined below), detDelay median/mean + censored count (dwell-capped), FA/100 (grace-10 locked, report 5/15 sensitivity), rhoAcc/MAE, masked/mislead/low-rho accuracies, oracle-vs-reactive gaps, nSwitches. Archive per-seed ledger + pooled table + driver/spec hashes.
- Valid calibration (v1.1 patch, F12 v1.1 verbatim, descriptive only): 10 equal-width bins on max-prob confidence `conf = max(pC)` (oracle ctx posterior); per bin (n, acc, mean-conf); empty bins contribute 0; `ECE = sum_b (n_b/N)|acc_b-conf_b|`; MCE = max_b; plus meanConf + full 10-bin table per seed. Each row carries `calBins` (10x[n,acc,meanConf]) + `mce` + `meanConf` + N + `calTrace` per-trial `[conf_t,hit_t]` (conf 4dp, hit 0/1 iff ctx guess correct, length T, masked included). ECE/MCE 6dp, bins 4dp, recompute-from-bins tolerance 1e-4.
- No neural bars are set here. Threshold/power freeze is a separate document after this table (needs owner order).

## 6. Gates
- G0-HALT (only gate in U71-0): ALL T0a–T0g pass + archive hashes identical across arms + oracle table complete (including valid ECE/MCE + calTrace per §5 with bins-sum-T and trace-length-T) + spec/derivation filed. Any fail, any missing test, any carried-over U70 number used as corrected-task evidence = HALT, no neural training, repair + re-review.
- No TRAIN/GENERALIZES verdicts exist in U71-0 (no neural arms run).

## 7. Firewall (absolute)
- No neural training, no gradient steps, no weight updates in U71-0. Drivers may gain generator/oracle/test code only.
- No numeric neural bars invented here (oracle table is descriptive).
- No post-hoc spec moves: dwell, lag, t=0 rule, RNG order, valid-calibration definition are as filed above; change = new prereg version + re-battery.
- Everything U71-0 computes is filed (archives + ledgers + hashes); nothing gate-invisible.

## 8. Verdicts
- U71-0-PASS: G0 holds (all tests green, archives identical, table complete). Licenses the threshold/power-freeze step, not neural training.
- U71-0-HALT: any G0 fail. Names the failing test + artifact; no further U71 spend without repair prereg.

Next (each own prereg + battery + countersign; nothing licensed): threshold/power freeze → U71-1 neural arms → U71-2 interventions/transfer → gated U71-3. NO compute until countersign on exact frozen U71-0 vX.
