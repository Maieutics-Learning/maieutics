# Fresh-eyes licensing singles v1 (2026-12-04, this session)
Method: 1x page_eval Promise.all, 4x root.generateText stateless, single-check prompt (VERDICT + HARDEST FLAW + MISSING CONTROL, <=200 words). Artifacts: w13a-prereg-v1.md, w13b-prereg-v1.md, a1-prereg-v1.md, n-spec-v1.md.

## Verbatims
### w13a
1. VERDICT: LICENSE
2. HARDEST FLAW: Sample size (n=12) is statistically insignificant for a boundary probe; a single stochastic failure in the "sharp" arm could be misread as a threshold effect.
3. MISSING CONTROL: Baseline run with mgs=200 (or similar distant value) to verify the census accessor isn't returning a constant 1 regardless of input.
### w13b
1. VERDICT: LICENSE
2. HARDEST FLAW: Phase-shift granularity (0.1u) is too coarse to distinguish true sub-voxel stability from sampling-rate aliasing if the underlying grid response is non-linear.
3. MISSING CONTROL: Zero-shift baseline (Phase 0) for the A-scale to establish a reference census before applying the 0.1-0.5u translation.
### a1
1. VERDICT: LICENSE
2. HARDEST FLAW: None. This is a low-risk, static verification and dependency audit; the "frozen bars" explicitly prohibit generative claims or training, eliminating the risk of overclaiming or compute waste.
3. MISSING CONTROL: SHA-256 checksum of the downloaded zip file against the original 2026-12-03 record to ensure data integrity before the inventory.
### nspec
1. VERDICT: LICENSE
2. HARDEST FLAW: Sample size insufficiency. N=28 tests with a baseline of 0.5556 is statistically fragile; the "fine grid" effect will likely be noise.
3. MISSING CONTROL: Random router baseline (shuffling routing decisions) to determine if grid-induced shifts in margin are significantly different from chance.

## Adjudication (owner, this session)
- W13a flaw ACCEPT as filed scope (bars are descriptive + leak flag, no rate thresholds — n=12 fragility already owned). Distant-mgs control REJECT: accessor non-constancy already proven by W11/W12 fine-arm censuses (63–426 nodes; a const-1 accessor could not produce those). No patch → W13a v1.0 LICENSED as-is.
- W13b granularity PARTIAL: steps follow R3 exactly — file as limitation, keep design. Zero-shift baseline REJECT (reviewer error: phase list [0, 0.1, 0.25, 0.4, 0.5] includes 0). → v1.1 (limitation note only).
- A1 checksum PARTIAL: no 2026-12-03 SHA survives the scratch wipe — forward-pin current SHA instead. → v1.1.
- N-spec random-router ACCEPT as post-hoc analysis (1000× shuffle, frozen seed, no new compute). → v1.1.
- Round score: 4/4 LICENSE, 3 adoptions (limitation note, forward-pin, random-router post-hoc), 2 reviewer errors logged.
