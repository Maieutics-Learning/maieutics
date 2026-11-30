# U64h-F1 (signal discovery) prereg v1.1 — where the 1–2 slot evidence lives

**Changelog v1.0→v1.1 (re-close battery, no behavior change):** W1-readability
gloss in Controls (canned-vector reuse now stated where W1 is described — the
firewall already listed all three W1-readable sources; 7/10 v1.0 D reviewers
misread the old "filed trunks only" tail as excluding the canned vectors).
v1.0 retained frozen with its battery record (10x R1 IMPLEMENTABLE + 10x D).
**Track:** U64h-F1 (closeout-ordered first follow-up: `self-u64h-closeout.md:62-67`;
auditor-confirmed F1-before-F2; auditor follow-up binds the finite inventory +
exhaustion rule). Reads filed artifacts ONLY; zero new trains.
**Cover:** drafted 2026-11-30 under owner "go ahead, will countersign
everything" (= pre-countersign for prereg + battery now, same precedent as
2026-11-26); driver + Waves covered ONLY by a version-bound countersign on this
exact v1.1 (checked at build; else HALT). NO PUSH without order + PAT.
**Lesson encoded:** U64h proved three fixed burst sensors invalid (senMax/pick
0/20, senMargin 8/20 FA 0.65) with the response working when told (LOOP-O 17/20).
The closeout declares the max/pick r.s scalars exhausted (0 triggers in 3000
slots each at any doubling threshold) and forbids F2 from thresholding the same
flat scalars. F1 discovers WHERE the post-switch evidence lives; it validates
nothing (discovery ≠ validity — the auditor's standing rule; any qualifying cell
goes to a full Q3 sensor-validation prereg next, never to a verdict here).

## Design (reads-only on filed inputs + canned synthetic controls; zero new trains)
- **Inputs:** filed U64 det trunks + U64b exam operators as ARTIFACTS (same
  reads-only-validity argument as U64h v1.3 §Exam). No new exams, no new trains.
- **Finite inventory (auditor-bound; W0 audit enumerates, nothing else runs):**
  (a) every numeric evidence field present in the filed det-trunk ledgers +
  U64b exam operators, enumerated by EXACT field path in the W0 inventory audit
  (no fields invented; fields absent from filed artifacts are out of scope);
  (b) one-slot and two-slot post-switch windows; (c) corresponding pre-switch
  baselines (same widths, immediately pre-switch); (d) existing temporal and
  channel-specific representations present in the filed artifacts (per-window
  means, per-candidate trajectories — only as they exist in the filed fields,
  no new representations constructed); (e) explicitly permitted transforms ONLY:
  trailing-k means (k ∈ {1,2,4}), trailing min/max guards, burn-in-relative
  doubling/halving vs per-pass B0 (mean over pass slots 0..7, same construction
  as U64h v1.3), refractory ≥20, cap ≤6/pass. Anything not in this list is a new
  version, not a W1 improvisation.
- **Cell = (field path × window × baseline × transform).** W0 audit publishes the
  machine-checkable matrix with a cap: inventory ≤ 40 cells (more → HALT-FIX,
  split the prereg; unbounded search is forbidden).
- **Controls (canned synthetic vectors, never exam data):** positive control =
  injected burst of known magnitude in the same field (candidate MUST fire);
  stable condition = synthetic flat vectors + filed stable windows (false
  triggers counted). W0 builds the canned vectors; W1 evaluates cells on filed
  trunks, reusing the W0 canned vectors as the positive-control check (the
  firewall lists all three W1-readable sources: filed artifacts + W0-audit
  matrix + canned vectors).
- **Ledger per (cell,seed):** {cell, seed, triggers, nTriggers, hits ([b,b+20],
  same window as U64h), falseAlarms, detectRate (windows with ≥1 hit / 3),
  full-vs-partial split (7 full / 33 partial, filed), B0, rule, stackHash,
  examHash, driverHash, wallMs}. Full vector.
- **PIN:** stackHash literal on all ledgers; rule-ID vs filed U64 rules.

## Bars (quorum 15/20; discovery only — no validity verdict exists in this prereg)
- **F1-QUALIFYING(cell):** #{s: detectRate_s ≥ 2/3} ≥ 15/20 AND mean
  falseAlarms ≤ 3/pass (same Gate-1 constants as U64h v1.3 — deliberately
  unchanged) AND full-vs-partial direction correct (full detect earlier/more
  than partial, descriptive, no quorum). A qualifying cell is a CANDIDATE for
  full Q3 validation (positive control + stable silence + dose-response with
  CIs + rank tracking + latency, in a NEW prereg + battery + countersign) —
  never a valid sensor.
- **FLOOR:** exam accuracy <0.40 on ≥6/20 → INCONCLUSIVE (same floor logic).
- **Coverage (auditor-bound):** every matrix cell examined with its ledger, or
  the run is INCOMPLETE (not EXHAUSTED). A few failed candidates ≠ exhaustion.
- **Firewall:** W1 reads ONLY filed artifacts + W0-audit matrix + canned
  vectors. No post-data cells, no post-data transforms, no threshold fitting.

## Waves (COMPLETE-gated)
- **W0:** inventory audit (field-path enumeration + cell matrix ≤40, hash-filed)
  + canned-vector checks per transform (must-fire burst / must-silent flat,
  else HALT) + determinism twins + examHash COMPUTE-then-FILE + dry-run timing.
- **W1:** cells × 20 trunk re-evals (reads-only) + per-cell ledgers.
- **W2:** coverage report (matrix with PASS/FAIL + ledger pointers proving no
  planned source was omitted) + verdict file `d-newai-self-u64h-f1-verdict.json`.

## Verdicts (machine-readable `verdict` field)
- **F1-FOUND** (≥1 cell F1-QUALIFYING → sensor-validation prereg next for each
  qualifying cell; F1 was right to keep digging; priority flips to validation).
- **F1-EXHAUSTED** (all cells examined with complete coverage matrix, none
  qualifying → program pivots to architecture; representation-missing becomes
  the working hypothesis; U69-structural work moves up).
- **INCONCLUSIVE** (floor) / **PIN-FAIL** / **HALT** (incl. inventory >40,
  post-data improvisation attempts, examHash mismatch).
- Generation g=3 (U64h was g=2); W0 asserts 3 ≤ 6 else HALT.

## Filed expectations (hypothesis, not bars)
- At least one non-r.s channel (margin-family or temporal) shows a graded
  1–2 slot post-switch response where max/pick r.s showed none.
- Most cells silent (the flat-surprise pattern replicates); qualifying cells,
  if any, are few.

## Falsifiers
- Field/window/baseline/transform/cap moves post-W0, E2 added post-data, bar
  moves post-data, discovery promoted to validity inside this track → new
  version + battery + countersign.
