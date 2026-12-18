# Stage 1.5 post-v0.7-confirmatory diagnosis + path to PASS (2026-12-17)

Status: DIAGNOSIS ONLY (ledger-only analysis of `stage1.5-wave1-v07conf.json` + v0.7 calibration ledger; no new compute). Nothing here moves any bar. Any retry = new mini-prereg version + fresh never-scored seeds + battery + countersign + separate fire order (the standing reopening rule; `src/RETIRED.md` contains no Stage-1.5-specific retirement, and the v07conf closeout states this path explicitly).

## What happened, precisely

Confirmatory (seeds 1001–1020, B11 frozen, hash `96c00fde` ×2 bit-identical):

- **H1 gate failed independently:** nav>nb wins **15/20** (bar ≥16), exact perm **p = 0.010750770568847656** (bar <.01). Mean diff +0.061552302462896315, **dz = 0.558** — half the calibration-selected dz (1.120, mean +0.11523). Losing seeds: 1003 (−0.0210), 1004 (−0.1464), 1005 (−0.0511), 1009 (−0.1046), 1014 (−0.00042).
- **Donor validity failed:** nb arm control 0.5738453107840524 vs band [0.5640563370346744, 0.5713995628924855] (+0.0024457485915726 outside above). nav/rand in band.
- **Rig R1 perfect:** 20/20, p = 9.5367431640625e-07. Twin clean, identity 120/120, 0 degenerate.

## Why (ledger evidence)

1. **Winner's curse, quantified.** B11 was max-of-6 on a favourable block (anchor B1 also hit its best 33/40 there). Calibration 36/40 (90% wins) → confirmatory 15/20 (75%). The confirmatory dz 0.558 sits right at the pooled spectral-builder level (~0.6) measured across all blocks since v0.4A. B11's true win rate is ≈70–75%, not 90%. At true p_win = .75, the frozen ≥16/20 sign bar passes only ~41% of the time (p=.70: ~24%; p=.85 needed for ~83%). **No sample-size fix rescues this:** n=40 at the same 80% proportion passes *less* often at p=.75 (~30%) — the proportion, not n, is the binding constraint. Consistency must rise.
2. **Ceiling coupling persists.** corr(diffNavNb, nbAcc) = **−0.666** on confirmatory (v0.3 diagnosis: −0.670). In 4 of 5 losing seeds nav visited *more* distinct rooms than nb (1003: 37v28, 1005: 37v24, 1009: 42v28, 1014: 39v29; 1004 tied 32v32) yet lost, with nb accuracy .94–.97 leaving no headroom. Probe sets still differ per arm (e.g. seed 1009: nav 210 pairs vs nb 448) — nav's broader frontier leaves a smaller, apparently harder pair set. The tested composition fixes (common-support P1 infeasible; support-conditioning P2 and pairwise-common P3 hurt in v0.4B) have no new mechanism to offer; this is now a *builder effect-size* problem, not a scoring-format problem.
3. **Donor band was miscalibrated for n=20 — and nb genuinely shifted.** Frozen bands are central-95% intervals for a *mean of 40* seed controls (bootstrap basis in the draft), but the confirmatory arm control is a *mean of 20* — a wider sampling distribution, so the bands undercover (false-outside risk >5%/arm). Correct predictive-20 bands (normal approx from calibration seed controls): nav [0.5691743211302994, 0.5861204861625183], nb [0.5623663945365119, 0.5728205336884266], rand [0.5651057190960942, 0.5783006365461623]. Honest limit: confirmatory nb mean 0.5738453107840524 would *still* sit above even the corrected nb band (+0.00102) — nb donor accuracy genuinely rose vs calibration (conf mean .57385, sd .01299 vs cal mean .56759, sd .01193; nav/rand both shifted *down*). The band fix is calibration correctness for the next prereg, not a rescue of this wave (which fails H1 regardless).

## Options that do not move the bar (ranked)

**A. v0.8 calibration round — builder variants aimed at dz/wins (recommended).** Fresh seeds **2001–2040** (never-scored blocks to date: 7–26, 401–420, 601–640, 701–740, 801–840, 901–940, 1001–1020, 1101–1140, 1201–1240 — all spent). Gate unchanged: 34/40 winsNN + rig, selection min(winsNN,winsRig) then dz. Candidate configs (each addresses a measured weakness):
   1. **Tau-regularized normalized Laplacian d=2** (Qin–Hu: D_τ = D + τI, τ = mean degree) — the standard sparse-graph fix; our graphs are sparse and node degrees vary by arm, a plausible source of builder noise. Untested.
   2. **Normalized d=2 over visited+frontier observed graph** — frontier nodes enter the embedding with observed edges only (v0.3's B0 scope hurt with *unnormalized* geometry; the normalized version of this scope is untested).
   3. **Normalized d=2 consensus** (B10 consensus was tested only at d=3: 30/40).
   4. **B11 anchor replication** (same-block reference, as always).
   STOP if best <34/40, same as every round since v0.4A.

**B. Predictive donor bands in the next confirmatory draft** (validity calibration, not the H1 bar): bands = central-95% bootstrap of *mean-of-20* seed controls drawn from the calibration block's seed controls, frozen as constants before firing. Adopt regardless of which builder wins.

**C. Explorer redesign (strategic, deferred).** Nav is Stage-1-verbatim least-visited. A frontier-directed explorer could raise evidence quality itself, but that changes half the mechanism and the claim's framing ("assisted internal formation" with Stage-1 explorers). Legitimate only as its own preregistered system claim. Recommend: only if round A stops out.

**D. Revisit probe-conditioning (P1/P2/P3).** Not recommended: all hurt or were infeasible in v0.4B; the confirmatory ceiling pattern (finding 2) shows the loss mode is comparator accuracy saturation, which conditioning did not fix when tested.

**E. Park Stage 1.5.** Honest resting state if A stops out: effect real (dz≈0.56, rig perfect, means ordered), below the frozen bar. Stage 1 PASS (`ed548662`) untouched either way.

## Recommended next step (owner decisions needed)

1. Approve **v0.8 calibration draft + runs** on seeds 2001–2040, configs A1–A4 above, 34/40 gate unchanged (trim/extend the config list at approval; the draft freezes it before any run).
2. Adopt **B** (predictive mean-of-20 donor bands) for any subsequent confirmatory draft.
3. **Defer C** (explorer redesign) unless A stops out.

If A passes its gate: confirmatory draft on fresh seeds **3001–3020**, bars unchanged (p<.01 AND ≥16/20, H1 + R1), corrected bands, H2 report-only — then battery → countersign → driver parse-check → separate fire order, exactly as the v07conf chain just ran. If A stops out: park per E, or open C as a new system-claim prereg under fresh order.
