# Stage 1.5 BONUS 2 — ensemble (multi-book) across the Stage 1 + 1.5 core tests (DRAFT, REPORT-ONLY) (2026-12-18)

Status: DRAFT filed **before** any bonus-2 compute. Owner order 2026-12-18: "Lets run a bonus-2. This time lets try an ensemble. Try it on EVERY test we have in the entire 1+1.5 series, with the best mice in your opinion in the ensemble. Obviously it won't know what test it is doing. Try it with this. Limited steps / Near what you would expect steps / Ample steps. Run the ensemble vs each mice individually with separate tests: 1) Each 'arm' of the ensemble gets the full amount of steps. 2) All arms of the ensemble needs to share the total amount of steps and the mice gets to choose to allocate the run from which mouse gets how many."

This is a **bonus experiment** in the Stage 1 bonus-pilot sense: exploratory, NOT gated, licenses no PASS/FAIL claim and does not reopen any frozen verdict (Stage 1 PASS v4.0 `ed548662`; Stage 1.5 PASS v0.9 `3068a86d`; v0.3 and v07conf VALIDITY FAILs and all calibration STOPs stand).

## Scope interpretation (frozen here, before compute)

"EVERY test in the 1+1.5 series" = every mouse-evaluable core test of the Stage 1 / Stage 1.5 series on the shared frozen graph bench, listed below. Excluded, with reasons:

- **Cheese pilots v1–v15**: different world (900-room weighted goal grid vs 48-room unweighted goal-free graph). No single blind ensemble specification spans both; adapting the mouse per test would violate the owner's blind condition. A cheese-world ensemble is a separate bonus if ever ordered.
- **H2 surprise-update (Stage 1.5, report-only)**: its frozen protocol continues a *single* policy's trace to a surprise room; it has no defined ensemble analogue, and eligible n was 5/20 in the confirmatory. Inventing an analogue would not be "the test we have."
- **Donor-band calibration**: a confirmatory-wave validity control (band-setting), not a mouse test. nb/rand singles are included as comparators instead.
- **Seed-7 rerun / twin bit-identity audits**: replaced by whole-ledger ×2 bit-identical reruns here.

Included tests, applied identically to every config at every horizon:

1. **Stage 1 coverage**: distinct rooms visited (coverage = distinct/48).
2. **Stage 1 discovery**: outside spectral decoder (`spectralLabels`, v4.0 verbatim) on the visited subset → ARI_all48 (unvisited = singletons, v4.0 `metric` verbatim rounding) and ARI_subset (report-only in Stage 1).
3. **Stage 1 twin-graph replication**: tests 1–2 (and 4) repeated on the twin graph G′ (`buildTwin` verbatim, permuted start), as in the Stage 1 twin test.
4. **Stage 1.5 H1 internal frontier prediction**: B13 builder (Bonus 1 `buildModelFor` verbatim) on the config's book, P0 own-frontier probing, plurality rule, scored vs truth (`scorePairs` verbatim).
5. **Stage 1.5 rig R1 correspondence**: per config, own-model labels on own pairs, real accuracy vs mean accuracy under 99 label permutations (`shuffleRooms(940000+1009b+13i+1)`, i = seed index in block), rigDiff = real − permMean, rigWin = rigDiff > 0.

## Frozen design

- Bench/graph/helpers verbatim as main track: primary graph `068a7f88` + twin G′, `mulberry32`/`choiceIndex`/`startNode` from `stage1-driver-v4.0.js` (sourceHash logged); mice `runArm`/`runArmWF` and evidence/modelling helpers from `stage1.5-bonus1-explorer-headtohead.js` (itself derived from the v0.9 sweep).
- **Ensemble members (owner: "best mice in your opinion")**: **wfB** (only confirmatory-proven explorer, Stage 1.5 PASS), **wfA** (top of Bonus 1 block; frontier family), **nav** (Stage 1 proven explorer; least-visited greedy is a different family from the frontier pair, so its book decorrelates the ensemble). Salts unchanged: wfB 12, wfA 11, nav 1. nb (salt 2) and rand (salt 3) run as single-mouse comparators only, not ensemble members.
- **Horizons (owner's three step levels, mapped onto Stage 1's frozen sensitivity horizons [12,24,48,96,192,768])**: limited **T=12**, near-expected **T=48** (= frozen T*), ample **T=192**.
- **Configs per graph × horizon (7)**: singles `wfB`, `wfA`, `nav`, `nb`, `rand`; `ENS-FULL` (owner test 1); `ENS-SHARED` (owner test 2).
- **Books / combining (multi-book cross-reference, frozen)**: each arm produces a book = its trace's evidence (visited rooms, doors observed at first visit). The ensemble book is the **union book**: evidence built from the concatenation of arm traces (wfB, then wfA, then nav order), i.e. visited = union of visited, doors = union of observed doors, order = first-seen in concatenation. All tests above then read the union book exactly as they read a single book. No per-test adaptation: the ensemble construction is identical on G/G′, all horizons, all tests — it is not told which test, graph, or horizon is being scored (allocator below likewise sees only mouse-side arm state and steps remaining).
- **ENS-FULL (test 1)**: each member arm gets the full T steps (books = the singles' own T-step books, reused field-exact); ensemble total exploration = 3T mouse-steps vs a single's T. Labelled budget-unmatched by construction — that is the point of owner test 1.
- **ENS-SHARED (test 2, adaptive allocation, frozen)**: total budget T steps shared across the 3 arms as three independent sub-traces (same seed/start per graph). Allocation decisions in batches of 4 steps (final batch truncated). At each decision the meta-controller sees only mouse-side state per arm — frontierRooms = # visited rooms with ≥1 neighbour with counts==0 (from that arm's own `doorsObserved`/`counts`), distinct visited — and picks: max frontierRooms, then min distinct, then next arm in cyclic order [wfB, wfA, nav] after the last chosen (first decision: wfB). Chosen arm advances 4 steps with its own frozen policy and its own step counter (so its book is a prefix of its single-mouse T-step trace — audited). Same rule at every horizon/graph/test; budget knowledge is only "steps remaining" for truncation.
- Fresh seeds **6001–6040** (never scored; spent to date: 7–26, 401–420, 601–640, 701–740, 801–840, 901–940, 1001–1020, 1101–1140, 1201–1240, 2001–2040, 3001–3020, 4001–4040, 5001–5040).
- Audits asserted in-sweep (throw on failure): graph hash `068a7f88`; stepper traces (used for ENS-SHARED) reproduce `runArm`/`runArmWF` field-exact traces at T=192 for all five policies on G; ENS-SHARED allocations sum to T and each shared book's trace is a prefix of the corresponding full trace; ENS-FULL union distinct ≥ each member's distinct.

## Reporting rules (frozen)

Report-only. Per graph × horizon × config: means of distinct/coverage, ARI_all48, ARI_subset, frontier accuracy (with eligible/degenerate counts), rigWin/40 and mean rigDiff; per-seed rows; ENS-SHARED mean allocation per arm. Paired descriptive contrasts (wins–losses–ties, mean diff, dz) of ENS-FULL and ENS-SHARED vs **each member individually** (wfB, wfA, nav) on frontier accuracy and ARI_all48, plus vs the per-seed best member (labelled descriptive selected-max baseline). **No gate, no p-value claim, no winner declared proven** — any claim would need a fresh frozen confirmatory prereg on unscored seeds under a new order. Two runs must be bit-identical (canonical hash in ledger). Sweep parse-checked constructed-only before running.

Deliverables: sweep script, ledger, closeout note with tables + reading, RESULTS_INDEX row, and a Bonus 2 sub-box inside the Stage 1.5 box in index.html (Stage 1 bonus-pilot format).

## Amendment 2026-12-18 (filed POST-v1-firing, PRE-v2-compute; v1 preserved verbatim)

The v1 firing (`stage1.5-bonus2-ensemble-v1.js`/`.json`, canonical `eb216e39`, ×2 bit-identical) exposed a degenerate allocator: criterion "max frontierRooms" is rich-get-richer — the arm that has explored most has the most frontier-adjacent rooms, so it kept winning every batch. Mean allocations (G and G′ identical): at T=12 and T=48, **wfB 100% / wfA 0 / nav 0** (ENS-SHARED books identical to the wfB single); only at T=192 did it split (wfB 61.4 / wfA 63.2 / nav 67.4 mean steps), once wfB's frontier exhausted. That is not owner's test 2 (shared budget, allocation chosen among arms), so v1 ENS-SHARED is retained only as a labelled degenerate-allocator control (`ENS-SHARED` v1 criterion) and a corrected allocator is frozen here before any v2 compute:

- **ENS-SHARED2 criterion (frozen)**: at each batch decision (batch 4, truncated), score each arm by frontier density = frontierRooms / distinct (mouse-side only; untouched arm = 1/1 = 1.0, explored arms typically < 1 as distinct grows); pick max score (1e-12 tie tolerance), then min allocated steps so far, then next arm in cyclic order [wfB, wfA, nav] after the last chosen. Same blind inputs (mouse-side state + steps remaining), same rule all graphs/horizons/tests.
- v2 sweep computes ENS-FULL, ENS-SHARED (v1 criterion, unchanged code path), and ENS-SHARED2 (new criterion) on the same fresh seeds 6001–6040 (already scored by v1 for singles/ENS-FULL — those rows are reused identically; this amendment adds no new seed usage and no claim). All other frozen elements (members, books, horizons, tests, audits, reporting) unchanged. v1 files preserved as `stage1.5-bonus2-ensemble-v1.js`/`.json`; v2 ledger written to `stage1.5-bonus2-ensemble.json` by the amended sweep `stage1.5-bonus2-ensemble.js`.
