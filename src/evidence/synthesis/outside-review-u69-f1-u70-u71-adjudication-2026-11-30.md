# Outside review adjudication (2026-11-30): F1, U69, F15/F16, U71-v1.3, index staleness

Source: user-pasted review of repo state at `783564d`. Method: reads-only
re-examination of the cited artifacts (no new compute; inside bounded
diagnostic pre-countersign). Convention: **DIRECT** = bytes on disk I
recomputed or quoted; **INFERENCE** = my best reading, labeled with what
would overturn it; **PROPOSAL** = what should be done, not a finding.
I disagree in several places. Disagreements are marked DISAGREE.

## 0. Scorecard

- F1 discovery: well-formed, honestly framed; c05 fragile on its FA margin;
  c05/c26 distinct measurements, possibly one latent. AGREE with "promising
  lead, not a sensor," with one upgrade: the FA-margin fragility is worse
  than the review states.
- U69 INCONCLUSIVE: correct verdict. AGREE, with a harder edge: the overlap
  diagnostic (0.7433 on a sane cosine metric) kills the routing story
  independently of the floor, and the update asymmetry makes it a package
  comparison. The review understates how much this constrains U69b.
- F16 A0/F14 discrepancy: RESOLVED from filed ledgers — closeout vindicated
  40/40 exact; `f16-analysis.json` block is a script artifact. DISAGREE that
  it is "unresolved." Also: F16's "no synergy" headline overreaches; the
  honest reading is narrower.
- F15: AGREE fully — thinning not excluded, closeout says so itself.
- U71-v1.3: AGREE — observability only, closeout refuses every further
  inference explicitly; paper claims nothing about it.
- Index staleness: CONFIRMED as stated, with exact scope below. Implication
  is bounded: the repo has an explicit ground-truth precedence rule, but the
  F16 row cites the contradictory file without note, which is a live trap.

## 1. F1

### 1.1 Are c05 and c26 genuinely distinct? (INFERENCE: yes as measurements, maybe not as latent)

DIRECT: different fields (min over candidates of surprise `s` vs top1-top2
margin of novelty-count `n`), different slot scales (k1 vs k2), different
rules (collapse vs elev), different response shapes (contraction vs widening
gap), different pass profiles (c05: mostly clean 1.0 detections, FAs 1-4;
c26: mostly borderline 0.667 detections, FAs 0-3). Failure overlap from filed
ledgers (recomputed): c05 fails {seed 7} only; c26 fails {seeds 2, 7}.
Per-seed FA correlation 0.46 (moderate, n=20). If they were the same
statistic under two names, failure sets would coincide and FA correlation
would approach 1. They don't.

INFERENCE: both stories are consistent with one shared latent — post-switch
confidence concentration (belief mass commits to a leader: the least
surprised gets less surprised AND the novelty gap widens). c05 reads it in
surprise-space, c26 in novelty-space. What would overturn: Q3 graded
dose-response moving them apart (different slopes/thresholds), or rank
tracking showing they fire on different passes. Until then, treat as two
addresses, one suspect behind both.

### 1.2 Is c05's FA rate too close to the ceiling? (DIRECT: yes — worse than stated)

DIRECT: bar is mean FA <= 3/pass; c05 files 2.85. Margin 0.15/pass over 20
passes x up to 5 triggers. Per-seed FAs recomputed: [4,4,3,3,4,3,1,1,2,3,1,
2,3,3,2,4,4,3,3,4] — eleven of twenty seeds at 3-4. One additional false
alarm on any of several seeds flips the verdict. c26 (1.2, max 3) has real
headroom; c05 has essentially none. Related DIRECT: c35 went 19/20
dir-true but FA 3.15 and correctly failed — the cap has teeth, and c05
survived it by 0.3. Calling c05 "promising" is fine; calling it robust is
not supported. Q3 must re-estimate FA with CIs on independent trunks; if
the Q3 FA point estimate lands above 3, c05 dies no matter its detection
rate. The review should have named c05-first in the validation order for
exactly this reason (it doesn't).

### 1.3 Selection / multiple-comparison concerns (INFERENCE: real, contained, honestly framed)

DIRECT: inventory capped at 40 cells pre-data (prereg FORBIDS post-data
cells, transforms, thresholds; W0 audit hash-files the matrix; any violation
= HALT). Bars unchanged from U64h v1.3 Gate-1 constants. Firewall demonstrably
bites: raw 20/20 detection qualified nothing (c16/c18/c21/c23/c24/c33/c37 all
20/20, all rejected on FA cap or direction); 19/20 + direction failed on FA
alone (c35, 3.15).

INFERENCE: with 40 correlated cells (same 20 trunks, overlapping fields)
and best-2 selection, the chance that noise produces >=1 qualifier is not
negligible — no empirical null (permutation/shuffled-window calibration) was
filed, so no false-discovery estimate exists. That is the design's weakest
documented point. What contains it: discovery-only framing (no validity
verdict exists in the track), direction + FA gates doing visible work, and
Q3-on-independent-trunks as the actual selection control. The review's
concern is legitimate; the closeout's "discovery, not validation" framing is
the correct container, and it holds.

### 1.4 What would convince (PROPOSAL, mostly already in the Q3 prereg shape)

Independent trunks (no seed overlap with F1's 20); positive control grading
(known-magnitude injected events -> monotone response, not just must-fire);
stable-condition silence on windows matched for answer-narrowing WITHOUT a
switch (kills the task-structure confound in 1.5); dose-response with CIs;
rank tracking + latency; pre-registered FA re-estimation with upper CI below
cap. Plus one addition the current Q3 shape lacks: an empirical null arm
(permuted trigger windows or switch-free matched windows) so the next
"FOUND" carries a false-discovery estimate.

### 1.5 Plausible non-contextual alternatives (INFERENCE)

(a) Answer-narrowing artifact: post-switch fewer candidates stay plausible,
so min-surprise mechanically falls (c05) and the top1-top2 novelty gap
mechanically widens (c26) — both fire on task structure, not on detection
of change. This is the leading rival and the reason stable-silence controls
must match narrowing without switching. (b) Floor/ceiling mechanics: min and
margin operators saturate; a saturating operator that moves once looks like
a detector. Dose-response separates this (saturating operators don't
grade). (c) Single-latent coupling (1.1): even if both validate, they may be
one confidence signal read twice — rank/latency dissociation required before
claiming two sensors.

## 2. U69

### 2.1 Is INCONCLUSIVE correct? (DIRECT: yes, binding per prereg)

Floor rule (max arm two < 0.45 on 20/20 -> INCONCLUSIVE) fired 20/20 (twos
0.155-0.34, chance 0.25). STORE-WORKS needed 15/20 on both bars; filed 8/20
and 7/20. No discretion exists here; any other verdict would violate the
prereg. AGREE.

### 2.2 Update-frequency asymmetry (DIRECT + INFERENCE)

DIRECT: filed, disclosed, audited — not hidden. v1.2 control (d) requires
the S-update COUNT audited against dense (gated steps only, 1/step), and the
closeout files it: routed 261-357/800 (mean gate 0.38), dense 800/800.
AGREE with the review that this compromises causal interpretation, and
sharpen it: routed-vs-dense compares two packages (routing + fewer targeted
updates) vs (no routing + full updates). The confound cannot be signed from
filed data — fewer updates could handicap (less learning) or help (less
interference) — so neither direction of bias can be assumed away. The v1.2
count rule audits opportunity; it does not equalize it.

### 2.3 Are gated-dense / ungated-routed controls necessary? (INFERENCE: yes for any causal claim)

The minimal identifying 2x2: gated-dense (same 38%-ish update budget, no
addresses) x ungated-routed (addresses, update every step). Without them,
no U69b result can attribute an edge (or a null) to routing. This should be
a prereg hard requirement for U69b, not a nice-to-have — and it interacts
with the floor lesson: the 2x2 is only interpretable on a base that clears
the floor, otherwise four arms fail identically and nothing is learned
(which is nearly what v1.2 produced at 4x the cost of a floor check).

### 2.4 Is overlap the deeper problem? (DIRECT: yes)

DIRECT: overlap is mean cosine over the 6 quarter-pairs of read
distributions (driver lines 456-469 — a sane metric, filed per seed), mean
0.7433 routed vs <0.25 target (dense 1.0 by construction). Reads barely
differ by quarter: the gate fires (0.38 interior, not 0/100%) but the slots
don't separate by regime. This kills the routing story independently of the
floor and independently of update counts: even where the gate opened, no
regime-specific addressing resulted. Any U69b that keeps top-1 hard
addressing with fixed random addresses must explain why overlap would drop
before it is allowed to burn 120 trains.

### 2.5 What is legitimately learned (INFERENCE, bounded)

(a) Localization: transferAdapt 0.54-0.98 in BOTH arms while two sits at
chance — hot-pick survives novelty, compose doesn't. Failure is in
composition, not retrieval. (b) Gate-without-separation: interior gate rate
+ 0.74 overlap = the write gate is not the binding constraint; addressing
is. (c) Floor calibration: 0.45 floor miscalibrated for the rule-switch
diet, second occurrence (U64 same lesson) — floors must be diet-calibrated,
and a cheap floor probe should gate any v1.2-scale spend. (d) Effect bound:
any routing effect at H48/800st on this diet is below what 20 seeds can
resolve against this noise — a bound, not nothing, and it prices U69b's
required base accordingly.

## 3. F15 / F16

### F15 thinning (AGREE, nothing to add except priority)

Closeout verdicts F15-TRAIN-REGRESSED + F15-HELDOUT-DEGRADES-with-thinning;
text states the mechanism-vs-underexposure separation "cannot" be done here
and queues the exact rivals (25-epoch exposure-matched control,
block-vs-interleave, shuffled-order). The review's caution is already the
filed position. Priority: the 25-epoch single-traj control first — it is
the cheapest discriminator and every other F15 conclusion conditions on it.

### F16 synergy (PARTIAL DISAGREE — the headline overreaches)

DIRECT: all four arms train-regressed and heldout-degraded; interaction
catch 0 synergy / 0 interference graves of 40; A1 = z fed through FROZEN
random columns (noise injection by construction, probe 0.7183 -> 0.5473);
A2 = capacity alone (0.6163); B = 0.6002, between the separates.

INFERENCE: "no synergy under the filed test" is supported; "composition
shows no synergy" is not. A1 is closer to a lesion than a recurrence
manipulation, and two degraders failing to compose into a fix is the
unsurprising outcome — the test had little power to detect interaction
because neither separate preserves formation. The durable results are the
narrow ones: locus stability (ablation deltas match to ~0.01 across arms),
held ECE ~0.19 filed for the bar proposal, and the queued learnable-z-input
follow-up, which is the actual next experiment (frozen-noise was never the
 Bode plot of recurrence). Scope the headline to "z-noise plus capacity
don't interact to rescue formation" and the section stands.

### A0/F14 discrepancy (DIRECT: RESOLVED — closeout vindicated, JSON block is artifact)

DIRECT (recomputed from filed ledgers, reads-only): the two files store
different grains. `d-u70-neural-f16-wave1-A0.json` (180 rows) and the merged
`d-u70-neural-f16-wave1.json` hold TRAIN records (9/seed: optSteps,
chunkPasses, epLoss, initLog, weightHash...) plus flattened EVAL rows keyed
by evalKind (train-clean/train-true/held-clean/held-true/unfam x2/zzero/hcut
= 8/seed). `d-u70-neural-f14-wave1.json` (40 rows) holds EVAL records (2/seed:
train + heldout) with a nested `evals` label. Any row-count or
schema-blind comparison mismatches trivially (my naive seed-grain probe:
9 vs 2 rows, 20/20 "mismatch" — the same shape as the JSON block's
compared:20/mismatches:20, which is almost certainly what the script did).

DIRECT: the semantically correct comparison — 40 F16-A0 clean rows
(train-clean vs F14 train; held-clean vs F14 heldout) on every shared
numeric field (probeAcc, gap, ctxAcc, ECE/MCE, bins, traces, delays,
accuracies...) — is **40/40 EXACT, 0 mismatches**. Pooled bit-identity
follows. Config/spec/hash gates (A0 spec == F14, T10a-f, G4 initLog, hash
inequality A0-vs-A2) corroborate.

Classification: analysis error (comparison script matched mismatched
surfaces) compounded by indexing error (RESULTS_INDEX and README repeat the
closeout claim while citing `f16-analysis.json` without noting the
contradictory block). NOT a provenance problem: weights, configs, hashes,
and all 40 eval rows are consistent. Trust order: filed ledgers >
closeout prose > analysis-JSON block.

PROPOSAL (append-only, no filed bytes touched): file
`src/evidence/u70/f16-analysis-correction.md` stating the block at
f16-analysis.json:17-20 is superseded by the ledger-level comparison
(method quoted for rerun), and annotate the RESULTS_INDEX F16 row to stop
citing the JSON block as replication evidence. Awaiting owner order;
drafted below in section B.

## 4. U71-v1.3 (AGREE)

DIRECT: kernel COMPLETE, RUN_EXIT=0; dual-base fix verified in logged JSON
(foundBase = evidence_eval_runs, 100 CSV rows); sample schema-proof by
chunked scan (100 episodes x per-step sections); metrics exact
(100/100, stepsMean 29.0, rotMean 5.686673); honesty green (dry-run ASK 0
SILENT, no invented ids, hook held counts/booleans/paths only);
determinism ids-only on logged rows. Closeout verdict EXPOSED "licenses ONLY
v1.4 gate-freeze proposal... No verdicts moved... No ASK/move of prior
verdicts." The paper (index.html) contains no v1.3/ASK claims (grep clean).

INFERENCE: the distinction the review demands is the distinction the
closeout enforces — there is no daylight between them. Residual risk is
rhetorical, not procedural: an EXPOSED verdict adjacent to a 1.88GB diary
invites readers to infer validated interpretation. The current text resists
it in three separate sentences; that is sufficient maintenance, provided no
future row cites v1.3 as sensing evidence without the v1.4 freeze first.

## 5. Three threads (AGREE on separation; CHALLENGE on completeness)

The oracle-trigger caveat is correctly placed and load-bearing: U64e
RESET-VALUE 16/20 with LOOP 4/20 DEAD is exactly "mechanism works when told,
autonomy missing." F1 addresses thread 1, U69 thread 2, U71 thread 3 — no
conflation in the verdicts themselves.

Three challenges to the framing:

(a) The pipeline assumes detect -> regulate, but the architectures entangle
them. In U69 the gate IS the regulator; "no signal" vs "signal unused" is
not separated by any filed diagnostic (overlap measures reads, two measures
outcomes; nothing measures whether a present signal reached the regulator).
Every thread-2 verdict inherits this ambiguity until a use-vs-presence
diagnostic is preregistered.

(b) Thread 3 observes the wrong end. Exposing Big's diary entries validates
nothing about the sensor being observed — observation without a validated
target is diary-keeping. v1.3's restraint is correct; the track needs a
standing rule that no observation row may cite sensing language until its
target passes Q3, or the observations accumulate as implied evidence.

(c) Missing thread: grounding. All three threads are bench-internal; none
touches environmental consequence (reward, reuse, payoff). The actual gap
the review names — oracle vs autonomous — is not a fourth thread but the
empirical content of thread 1, and thread 1 currently has no paradigm that
generates its own ground truth (switches are experimenter-imposed). The
gap-declaration spec exists for exactly this; it stays the deepest
unexecuted item in the program.

## 6. Index staleness (CONFIRMED; bounded implications)

DIRECT: RESULTS_INDEX has no F1-execution row and no U69-execution row; the
U65-U69 row (line 143) still reads doc-only/UNLICENSED, which is now false
for U69 (executed under waived v1.2) and incomplete for F1; the F16 row
(line 181) repeats the correct 40/40 claim while citing the contradictory
`f16-analysis.json` as a source. The u70 README states the precedence rule
(closeouts + ledgers win over record/index), which bounds the damage for
readers who reach it — but an auditor entering via the index gets a stale
picture with a live trap in the F16 row.

INFERENCE: staleness here is lag, not rot — every executed result has a
filed closeout + verdict + ledgers; nothing is index-only. Reliability
impact: medium for navigation, zero for ground truth PROVIDED the
correction in 3 lands. Proposed rows are drafted in section B; index edit
awaits owner order (shared evidence-index state; quoted verbatim so any
session can apply).

## A. Reviewer's six questions

1. Genuinely new: F1's two addresses (c05/c26) — first concrete sensor
   candidates after a full invalid series (senMax/pick 0/20, senMargin 8/20
   FA 0.65). Everything else this window is nulls, negatives, or
   observability. The picture changes from "searching with no address" to
   "two addresses, zero validated."
2. Overinterpreted: (i) F16 "no synergy" as a general composition claim —
   scope to the tested pair. (ii) Any reading of F1-FOUND as sensorhood —
   the closeout refuses it; hold the line. (iii) U69's adapt numbers
   (0.54-0.98) as partial success — pick without compose is the failure
   signature, not consolation. (iv) The review's own "thinning
   explanation remains live" phrasing risks softening F15's filed
   REGRESSED/DEGRADES verdicts — they stand regardless of mechanism.
3. Strongest hypothesis: post-switch confidence concentration (1.1) as the
   single latent behind both F1 candidates, with the Q3 battery (positive
   control + matched-narrowing silence + dose-response + empirical null) as
   the existing path to confirm-or-kill it. Credible path to an autonomous
   detector exists for the first time: c05 -> Q3; c26 -> Q3. Still searching
   until one passes.
4. Priority (reasoned): FIRST c05-Q3 (fragilest, dies fastest if false;
   FA re-estimation first — if FA upper-CI exceeds cap, stop before
   dose-response spend). SECOND the F16 correction memo (10-minute doc fix
   unblocks index trust). THIRD F15 25-epoch exposure control (cheapest
   discriminator in the U70 line; gates all diversity conclusions).
   FOURTH U69b 2x2 prereg (gated-dense x ungated-routed on a
   floor-clearing base + overlap-drop pre-condition; no trains until the
   base clears 0.45). FIFTH c26-Q3. LAST v1.4 gate-freeze (needs no
   sensor; do it when GPU scheduling allows, not before the Q3 answers).
5. Blocked: anything claiming selective consolidation or sensorhood
   (U69-integrated, U67(b)/U68(b), F2 thresholding on margin scalars,
   v1.4-citing-sensing) waits on Q3. Independent now: F15 rivals, F16
   learnable-z, H1 v1.1 countersign path, U69b PREREG drafting (not
   execution), v1.4 freeze execution, all reads-only re-analyses.
6. Worst methodological weakness: no empirical null anywhere in the
   discovery line. Quorums, FA caps, and direction gates are absolute bars
   without a measured false-discovery rate — F1's 40-cell selection, F15's
   graves, F16's graves all read against bars, never against a null
   distribution the program itself generated. A standing permutation /
   matched-null arm (cheap, reads-only where possible) would upgrade every
   future FOUND/REGRESSED/DEGRADES verdict. Second: floor calibration is
   diet-relative but set as a constant (0.45 twice miscalibrated) — floors
   should be preregistered FROM pilot distributions, not inherited.

## B. Proposed artifacts (awaiting owner order; quoted for direct application)

B1. `src/evidence/u70/f16-analysis-correction.md` (new, append-only): quotes
f16-analysis.json:17-20, states supersession by ledger comparison (F16-A0
8 evalKinds vs F14 2-surface nested rows; 40/40 exact on shared fields;
method: match s+train/held-clean vs s+train/heldout, skip
hash/ms/spec/version/arm/meanEnt, compare JSON-serialized values), notes
probable script cause (grain mismatch: train-record vs eval-record rows),
re-affirms no recompute needed.

B2. RESULTS_INDEX replacement row for line 143 (U65-U69): split into
executed (U69 v1.2-arch INCONCLUSIVE; F1-FOUND c05/c26 discovery-only) +
still-preregistered (U65/U66/U67/U68, compute unlicensed, gates unchanged).

B3. RESULTS_INDEX F16 row patch: retain 40/40 claim, replace
`f16-analysis.json` citation with the correction memo, add
"(analysis-block artifact, see correction)."

B4. Q3 design addition (both c05/c26): empirical-null arm + FA
re-estimation-first ordering for c05.
