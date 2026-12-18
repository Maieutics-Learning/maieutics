# Stage 1.5 mini-prereg v0.4B — Stage-B calibration amendment (DRAFT, UNCOUNTERSIGNED) (2026-12-17)

Status: DRAFT amendment filed **before** any v0.4B compute. Owner order 2026-12-17: "keep figuring out how to get it to pass (without moving the bar)". The bar does not move anywhere in this amendment: calibration potency gate stays **34/40 wins (85%) on both contrasts**; the eventual confirmatory bar stays **exact perm p<.01 AND ≥16/20 wins**. Only the instrument configuration may change, selected on fresh calibration seeds under a rule frozen here first.

Predecessor outcomes (all stand): v0.3 VALIDITY FAIL (`c308fda1`); v0.4A Stage-A STOP (`d8d059b2`, best B1P0 27/40 — full record in `stage1.5-v04-stageA-closeout.md`). Spent seed blocks, never reusable as confirmatory: 7–26, 401–420, 601–640. This round uses fresh **701–740** only. Confirmatory block 1001–1020 remains untouched.

Retry budget (predeclared to prevent open-ended calibration fishing): at most two further calibration rounds (this v0.4B and one v0.4C if warranted by filed v0.4B diagnostics). If neither produces a config clearing 34/40, the Stage 1.5 line parks at v0.3 VALIDITY FAIL + calibration STOPs. Every round's selection rule is filed before its runs; all configs are reported win or lose; confirmatory seeds are scored only after a config clears the gate on a fresh calibration block.

## 1. Frozen components (verbatim from Stage 1 v4.0 / v0.4A sweep)

Graph `068a7f88` asserted; policies/salts/`startNode`/`runArm`; evidence object E; builders B0/B1/B2 exactly as defined in v0.4A §3 (B1 = visited-only spectral; B2 = visited-only consensus); rig R1 correspondence exactly as v0.4A §4 (99 reps, seeds `940000+1009b+13i+1` with i now the index within 701–740); scorer-side truth only.

## 2. New probing variants (definitions frozen here)

- **P0 own-frontier** and **B-policy traces**: as v0.4A.
- **P2 support-conditioned:** like P0 but probe pairs restricted to frontier rooms u with **≥2 distinct observed visited neighbours** (distinct entered rooms v with u ∈ doors[v]). Scope note: the claim, if this config is selected, is scoped to multi-door frontier rooms.
- **P3 pairwise-common (H1 contrast only):** nav and nb scored on identical pairs V\*×F\* where V\* = visited by both nav and nb, F\* = frontier for both nav and nb (per-seed, from T48 traces). Rand reported on own pairs. Rig pairs = nb own-frontier (P0) pairs.
- **P4 macro frontier-room scoring:** per arm, accuracy = mean over frontier rooms u of the per-room pair accuracy over all visited v (equal weight per frontier room, instead of per pair). Degenerate if no frontier rooms or pooled pair truths are single-class. Rig scored micro (pair accuracy) on nb own-frontier pairs vs permuted assignment.
- **T96:** traces/evidence built at 96 moves instead of 48 (`runArm(...,96)`); builders/probing otherwise identical. Claim scoped to T=96 if selected.

## 3. Grid (8 configs, order frozen for tie-breaks)

1. `B0P0@48` — v0.3 reference replication on the fresh block.
2. `B1P0@48` — Stage-A winner validation.
3. `B2P0@48` — consensus validation.
4. `B1P2@48` — B1 + support conditioning.
5. `B1P4@48` — B1 + macro scoring.
6. `B1P3@48` — B1 + pairwise-common H1 pairs.
7. `B1P0@96` — B1 at T=96.
8. `B1P2@96` — B1 + support conditioning at T=96.

## 4. Contrasts, eligibility, selection (bar unchanged)

Identical machinery to v0.4A §4–5: per-seed diffs dNN (nav−nb accuracy under config probing) and dRig (nb real − permuted mean, micro pair accuracy on the config's nb rig pairs: P0/P2 = config pairs; P3/P4 = nb own-frontier pairs); degenerate/null ⇒ diff 0, counted. Eligible iff 0 degenerate seeds on both contrasts. Score = min(winsNN, winsRig); tie-breaks meanNN, meanRig, grid order. **STOP iff no eligible config or selected winsNN<34 or winsRig<34.** Donor control (E3-adapted, 999 reps, cyclic next-seed donor within 701–740, recipient pairs = config probe pairs — P4: micro own pairs; P3: common pairs for nav/nb, own for rand) computed only for a selected config and filed with seedControls for later band-setting; it does not affect selection.

## 5. If a config clears the gate

Next (separate acts, not licensed here): v0.4 confirmatory draft freezing the selected config (donor bands by central-95% bootstrap of the 40 Stage-B seed controls per arm, calibration-v2 procedure; H2 report-only; twin asserts retained) → battery → countersign → driver parse-checked (not run) → separate fire order → seeds 1001–1020, bars **p<.01 AND ≥16/20** on H1 and rig R1. If STOP: file closeout with per-config diagnostics; one v0.4C round may be drafted only if the diagnostics identify a specific untried lever (predeclared budget in Status).
