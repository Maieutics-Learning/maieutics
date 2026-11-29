# U71 task specification — corrected (U71-0, frozen v1.1)

Reference (read-only): `src/evidence/u70/u70-task-spec.md` (defects A/B/C filed, not reused as measurements).
Implementation: `src/evidence/u71/u71-generator.js` (canonical `u71GenPath`/`u71GenObs`), `src/evidence/u71/u71-oracle.js` (dwell-aware `u71Oracle` + T0a–T0g + recompute).
Base code: 8a5d8c84. No neural training in U71-0.

## Parameters (locked)
- T = 300 trials, seeds s = 0..19 (ordinary family; no unfamiliar family in U71-0).
- Contexts c ∈ {0(A),1(B)}; psw = 0.02; min dwell = 25 (enforced in exactly one place, §Streams).
- Rho levels [0.55, 0.75, 0.95]; prho = 0.03/trial to uniform over the other two.
- Mask eps = 0.10 (independent of c, rho). Payoff 0.8/0.2. Good arm: A→L(0), B→R(1).
- Fixed policy (archived): follow cue if present, else fair coin. Rewards Bernoulli under current context.

## Streams (locked order, single implementation)
- `pathRng = mulberry32(71000+s)`: context init draw, reliability init draw, then per trial t>0 exactly ONE switch draw + (rho decision draw, plus one level draw iff resampling). New bases (71000/73000) so no U70 seed-equality confusion.
- `obsRng = mulberry32(73000+s)`: per trial mask draw, cue draw (iff unmasked), action draw (iff masked), reward draw. Call order fixed as listed.
- Dwell enforcement (exactly one place, in `u71GenPath`): at t>0 draw sw once; if sw<psw then { if t-lastSw>=25 switch + record else blockCount++ }; no second switch draw exists. `blockCount` logged per seed.

## Event order (locked, per trial t)
1. Apply due context transition (path, single-draw rule above). 2. Cue from LAGGED context (one-trial stale, §t0). 3. Mask + reliability noise. 4. Fixed-policy action (archived) else documented placeholder (U71-0 uses archived only). 5. Reward under CURRENT context. 6. Belief-update slot (oracle filter step; no learning in U71-0).

## t=0 rule (locked)
Cue-generating context at t=0 IS c0 (the initial context). I.e. lagged(t) = t==0 ? ctx[0] : ctx[t-1]. No silent current-as-previous beyond this filed rule. Pinned-seed array asserted in T0b.

## Dwell age (locked)
age[t] = t - lastSw (0 on switch trials; 0 at t=0 with lastSw=-100 capped? No: t=0 age 0 by init). Increments by 1 while staying, resets to 0 on switch. Track asserted against switch list in T0a.

## Archive schema (every evaluation path; hash equality, never seed equality)
Per seed: `{seed, P, ctx[300], rhoIdx[300], dwellAge[300], mask[300](0/1), cue[300](-1 masked else 0/1), act[300], rew[300], switches[], blockCount, cueCtx[300](lagged ctx used), archiveHash}`. Hash = FNV-1a 32-bit hex over canonical JSON of the arrays (sync, no external dep). All oracle + later neural evals read archives; manifests list hashes; equality = hash compare.

## Oracle (dwell-aware, exact; constant-hazard FORBIDDEN)
State (c, a, r): c∈{0,1}, a∈{0..25} with 25 meaning ≥25, r∈{0,1,2}. 156 states. Prior t=0: c uniform 1/2, a=0 w.p.1, r uniform 1/3.
Transition (t>0, from prev age a): eligible = (a+1>=25); P(switch)=eligible?psw:0; if switch a'=0 else a'=min(a+1,25). Rho: P(stay)=1-prho else prho/2 each other. Context and rho independent.
Likelihood trial t: cueCtx = lagged(t) above; if masked L_cue=1 else P(cue|rho[l],cueCtx)=rho[l] iff cue==good(cueCtx) else 1-rho[l]. Reward: P(rew|act,current c)=0.8 iff act==good(c) matches rew==1 else 0.2 (Bernoulli). Fixed-policy archived actions; agent-selected only where eval spec says so (none in U71-0).
Posterior = normalize(predict × L_cue × L_rew). Guess = argmax marginal P(c); conf = max marginal; pTrue = marginal of true c.
This filter is the generator's exact law (semi-Markov via age augmentation). Any constant-psw prediction is a HALT (grep + T0e law check).

## Metrics (descriptive, no bars)
Per seed + pooled. ctxAcc; valid ECE/MCE + calTrace (§Valid calibration); detDelay (switch→first pTrue≥0.75, dwell-capped, censored count); FA/100 (P(wrong)≥0.75 outside grace; grace-10 locked, report 5/15 sensitivity); rhoAcc/MAE (posterior-mean); masked/mislead/low-rho accuracies; post-switch accuracy (switch trials, cue stale by construction); oracle-action vs cue-following accuracies + gaps; nSwitches; blockCount. Per-seed ledger + pooled table + driver/spec hashes archived.

## Valid calibration (v1.1, F12 v1.1 verbatim)
10 equal-width bins on max-prob confidence; empty bins 0; ECE=sum(n_b/N)|acc_b-conf_b|; MCE=max; +meanConf + full 10-bin table per seed. Rows carry calBins (10x[n,acc,meanConf]) + mce + meanConf + N + calTrace [conf_t,hit_t] (conf 4dp, hit iff ctx guess correct, length T, masked included). ECE/MCE 6dp, bins 4dp, recompute tolerance 1e-4. Old fixed-0.95 field forbidden in new ledgers.

## Conditions (U71-0: only what the corrected generator supports)
Overall + masked trials + misleading (cue wrong) + low-rho (0.55) + post-switch/stale-cue (switch trials). No unfamiliar family (no invented conditions).
