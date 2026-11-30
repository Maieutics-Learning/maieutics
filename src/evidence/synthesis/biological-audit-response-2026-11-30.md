# Adjudication: outside biological audit (2026-11-30)

Status: NO execution, NO compute, NO push ordered or performed in this pass.
This file answers the 15 questions in the outside handoff
(`src/evidence/reviews/2026-11-30-outside-biological-*.md`, promoted byte-exact
from user-supplied message attachments) against primary ledgers. Labels:
[DIRECT] = ledger/spec text, [INFERENCE] = my reading (owned, falsifiable),
[PROPOSAL] = new design (needs its own prereg+battery+countersign).

## Global verdict

The package is CONFIRMED with 3 qualifications and 1 caution below. Every
checkable number in handoff §2 matches primary ledgers (details per question).
No phantom experiments, no status errors, no invented correspondences found.
The transcript's reasoning is sound where it stays inside the ledgers; it is
careful to flag its literature leads as unverified (agreed — see Q-notes).

Qualification 1 — U64e "reset works" needs its attached quorum [DIRECT].
The transcript table says "Reset mechanism: works." The filed reading is
RESET-VALUE 16/20 MET (mean +0.092) with LOOP 4/20 DEAD
(`src/RESULTS_INDEX.md` U64e row; `src/evidence/conversations/2026-11-27-u64bcd-program.md:50`).
So: reset value works under oracle trigger; loop-closing does not. The handoff
itself is careful here; the transcript table is the looser statement. Keep the
quorum attached whenever "reset works" is cited.

Qualification 2 — "20 trunks x 80 streams" is per-cell [DIRECT].
`src/evidence/decomp/fresh-eyes-self-u58-v15-wave1-10x-results.md:3`: 80 ledgers
= 20 trunks x 4 cells x 80 streams. The handoff's "20 independent trunks x 80
streams" is a fair simplification; the load-bearing part (trunks are the
replication unit; streams improve within-trunk measurement) matches the filed
reconciliation exactly (`biological-prerequisite-audit-reconciliation.md:60-63`).
No correction to any conclusion; precision noted for future citations.

Qualification 3 — literature leads are unverified by me [INFERENCE boundary].
The 2023 LC-axon study, 2024 global-model-failure review, 2025 hippocampal-LC
interaction, plus transcript items 4-5: I did not verify these citations and do
not rely on them. The architectural three-way distinction they motivate (local
vs contextual vs model-failure error) stands as a useful hypothesis on its own
(see Q4). If the auditor's case leans on any of these papers, the bibliographic
details must be checked before filing.

Caution — H1 requirement-count drift (cosmetic).
Transcript §3 lists 4 H1 requirements; handoff §5 lists 6 (a-f). They overlap
(designated calibration set, frozen quantile/formula, outlier sensitivity,
distribution shift, no rate-targeting); the handoff is the stricter superset.
No conflict; cite the handoff's 6 as the operative list.

## Q1 — F1 before F2: source grounding [DIRECT]

Supported. `src/evidence/decomp/self-u64h-closeout.md:62-67` names, in order:
F1 (new signal family for elevation — "max/pick r.s carry no detectable
post-switch burst at any doubling threshold; look where the 1–2 slot evidence
actually lives (not another threshold on the same flat signals)"); F2 (revised
PRINCIPLED margin constant; "post-data sweeps forbidden — the constant must be
derived, not fit, in a new prereg"). So F1-first is not a reviewer preference —
it is the closeout's own ordering with an explicit rationale: F2 thresholds the
same flat scalars F1 declares exhausted. What F1 measures: the location (which
slots/channels) of post-switch evidence. What it does NOT measure: no validity
verdict, no magnitude tracking, no trigger — discovery only, thresholding comes
later. If the source did not specify this, I would say so; it does.

## Q2 — sensor-failure interpretation [DIRECT + INFERENCE]

Justified conclusions: (a) all three sensors invalid at Gate 1 (quorum 15/20;
senMax 0/20, senPick 0/20, senMargin 8/20) — verdict ORACLE-ONLY, filed in
`d-newai-self-u64h-verdict.json` and closeout `:22-29`; (b) downstream response
replicates (U64e RESET-VALUE 16/20; U64h orTrig 17/20; orTrig rec2/3 +0.163/+0.175)
— "mechanism works when told" is measured, third replication.
Live explanations, all unclosed: threshold (elevation doubling rule too strict —
closeout offers this explicitly, `:56-58`); calibration (senMargin FA 0.65 =
uncalibrated, fires at near-chance 0.52 vs 0.42); input distribution (evidence
not in r.s / flat surprise: window-means ~1.05 before/during/after per CHATLOG
kitchen note; 0 triggers in 3000 slots each for max/pick); missing representation
(U58 v1.5 upgrade makes architecture the leading explanation, reconciliation
`:60-63, :37-41`). What is NOT justified: promoting senMargin's 8/20 or its
graded diagnostic to a passed sensor (closeout: "diagnostic-only"); calling
0/3000 architectural proof (reconciliation `:70-76` forbids exactly this).

## Q3 — minimal sensor follow-up [PROPOSAL]

Design, needs its own prereg: positive control = injected burst of known
magnitude in r.s evidence (or oracle-labeled switch window with filed effect
size) — sensor must fire; stable condition = 20 stable trunks, false-trigger
rate with quorum bar (e.g., <=2/20 trunks with any trigger); graded = 3+
switch magnitudes, monotone dose-response with CIs; tracking = per-trunk rank
correlation between signal peak and switch magnitude > 0 with quorum; temporal =
latency distribution filed; replication unit = independent trunk (20); streams
pooled only WITHIN a trunk for that trunk's verdict (v1.5 precedent — streams
never count as replicates). Masquerade prevention: quorum counted over trunks,
each trunk one vote; report streams-per-trunk as measurement depth only.

## Q4 — signal ontology [mostly PROPOSAL, one DIRECT anchor]

Operational splits: sensory PE = prediction mismatch on a FIXED context
(measure: held-distribution error before/after switch); contextual/model error =
same input, changed latent assignment (measure: remapping-style probes — cf.
Sanders/Heald leads, unverified, labeled as such); novelty = first-exposure
response vs familiar baseline (measure: exposure curve); uncertainty =
calibration of confidence against accuracy (measure: reliability diagram —
currently ABSENT everywhere; v1.3 ent is dispersion, see Q12). One scalar for
several: legitimate only with demonstrated multiplexing — test = selective
perturbation (move one source while holding the others fixed; the scalar must
track only its source, or its components must demultiplex into separate
readouts). Until that test, one-scalar-does-all is a conjecture, and the U64
0/3000 pattern is consistent with three phenomena canceling or hiding inside one
number. [INFERENCE]: the LC three-way split (local/contextual/model-failure) is
the best hypothesis on the table precisely because it predicts the observed
pattern (oracle works, sensors silent) without extra machinery.

## Q5 — U58 implication [DIRECT + INFERENCE]

Measured: v1.5 20 trunks x 80 streams (6400 probes) still UNDERPOWERED
(gap_ROT 14/20, cross 2/20, spike_ROT 0/20); memo's own decision rule then says
architectural omission — reconciliation `:37-41` upgrades to "context
representation is missing, not merely under-resolved." What this establishes:
the CURRENT detector family fails (strong, replicated). What it does NOT close:
detector-exhaustion (only tested detector variants failed; an untested readout
of an existing representation is not ruled out) vs representation-absent
(leading, not proven). Precision kept: "detector fails" is measured; "missing
representation" is the leading architectural explanation per the memo's rule,
with one live alternative (wrong readout). The transcript's "architectural
problem, not sampling" matches the filed upgrade; "not simply insufficient
sampling" is exactly what 20 trunks establish.

## Q6 — U57/U59 mechanism [DIRECT + PROPOSAL]

Established: relative control gain is real and replicated (vetoA 0.051–0.068
-> 0.0059–0.0064, order of magnitude; SUP-CTX 15/20; vetoA replication 0.0589
vs 0.059; reconciliation `:24-31`). Absolute competence inadequate (FLOOR 0/20
both; MISFIRE 20/20 in U57, 0/20 in U59 — the shapes differ, noted). About
gradients NOTHING is established: no ledger isolates a diminishing gradient;
five live candidates filed (diminishing, misaligned, uninformative residual,
inadequate architecture, optimization dynamics; reconciliation `:64-66`).
Distinguishing measurements (add to Phase-2 logging, already queued): gradient
norms vs residual (diminishing = norms -> 0 while residual large); cosine sim
task-vs-veto grads (conflict = cos < 0 consistently); healthy norms + flat
residual (uninformative residual); capacity-matched control failing identically
(architecture); lr/batch sensitivity moving the verdict (optimization).

## Q7 — reset+sensor integration gating [PROPOSAL, constrained by filed rules]

Gating logic: (a) sensor passes Gate-1-style quorum on independent trunks;
(b) sensor-triggered loop arm meets the loop quorum (15/20 precedent);
(c) sensor-triggered >= oracle-triggered minus a pre-registered margin, OR a
dose-response (gain tracks sensor confidence); (d) controls: no-trigger,
shuffled-trigger, budget-matched random-trigger (same number of resets);
(e) interaction test: gain present where sensor fires, absent where silent —
interpret ONLY the interaction, never the main effect of "resets happened."
This is the quantitative form of the standing instruction (reconciliation
`:74-76`): downstream gain evaluated ONLY when sensor-triggered.

## Q8 — U67 biological fidelity [DIRECT status + honest boundary]

Status [DIRECT]: U67-STICKY prereg battery CLOSED 10/10 IMPLEMENTABLE; compute
UNLICENSED (no PROCEED) — `src/evidence/conversations/2026-11-26-u64-program.md:11-14,31`.
The transcript's "strongest existing foundation" and "I like this experiment"
are assessments of the DESIGN, correctly hedged by its insistence on
independent strong-event validation. Boundary (stated, not fudged): I did not
re-read the U67 prereg's exact tag-lifetime/capture/control text in this pass,
so I assert no numbers for tag lifetime, capture signal, or the
selective-capture control here — those live in the U67-STICKY prereg and must
be quoted from it before any claim. Requirement restated: the strong-event
signal needs Q3-style independent validation (positive control + stable
silence + graded response), otherwise U67 tests capture-under-oracle-label,
not an integrated process. Agreed with the auditor.

## Q9 — U68/U69 prioritization and dependencies [DIRECT + INFERENCE]

Statuses [DIRECT]: U68-THERMOSTAT and U69-STORE preregs battery-closed
(IMPLEMENTABLE 10/10; `fresh-eyes-self-u64-u69-10x-results.md:12`); compute
UNLICENSED for both (closeout `:70`: "U65–U69 UNLICENSED"; verdict-correction
file: "U65–U69 compute remains UNLICENSED (no PROCEED)"). Dependencies
[INFERENCE]: U69 (separate slow store, sparse routing) can be tested WITHOUT a
sensor for its architectural claim (interference down + transfer up vs a
single-store control) — sensor only gates the "consolidation of WHAT" claim;
U68 (BCM-style sliding threshold) needs a validated error signal for the
adaptive claim (fixed-schedule control testable now, adaptive claim waits);
U67 needs independent strong-event validation where its design requires it
(Q8). Nothing here is licensed; the F1 sensor program does not block U69's
architectural test, and saying otherwise would be an error — corrected here.

## Q10 — WANT arithmetic re-derivation [DIRECT]

From frozen v1.3 (walkthrough-v2 §2 / spec v1.3): C = (0.05 <= margin/maxMargin
<= 0.20 AND ent >= 1.5); M = (margin < SEP AND matches >= 2),
SEP = 0.585492437115307; H = zero-ev. Overlap needs margin >= 0.05*maxMargin
(C) AND margin < SEP (M): satisfiable iff 0.05*maxMargin < SEP — STRICT, because
at equality margin >= SEP and margin < SEP is empty. Critical bound
maxMargin < SEP/0.05 = 11.70984874230614. Filed run maxMargin = 32.997763:
C-window = [1.6499, 6.5996], M-window = [0, 0.5855): EMPTY. ASK 0/100 forced.
Hidden assumptions in my sweep — each checked: (1) maxMargin is run-global
(correct per spec: feelCtx.maxMargin = max over processed episodes THIS run,
walkthrough §2; the sweep used the filed 32.997763); (2) margins >= 0 by
construction (t2-t1 of ascending sort — no hidden negativity); (3) ent/matches
varied independently over [0,2]x{1,2,5} — this is legitimate because the claim
is existential ("NO (ent,matches) rescues the conjunction"), so independence
is the point, not a flaw; (4) margin grid [0, 0.30*maxMargin] fully contains
both windows ([0.05,0.20]*maxMargin) — exhaustive over the satisfiability
question, not a sample; no distributional assumptions anywhere. The transcript's
"strict inequality matters: equality is still insufficient" is CORRECT.

## Q11 — H1 anti-fitting [PROPOSAL]

Calibration/validation split: designate a calibration RUN (or episode block)
before any held-out evaluation; quantile + formula frozen in prereg; report ASK
rate on held-out ONLY. Robustness: leave-one-episode-out (no single episode
flips another's classification); outlier injection/removal (add/remove an
extreme margin, re-derive — classifications of the rest must stand).
Distribution shift: different object set / rotation distribution, same frozen
reference — report, do not refit. Firewall against rate-driven choice: the
quantile is justified by a stated principle (e.g., median of the FILED margin
distribution as a robustness estimator — descriptive statistics of already-filed
data, not peeking at new outcomes) BEFORE computing held-out ASK; one shot, no
quantile sweep; target ASK band stated as a descriptive check (in (0,30]), never
a success bar. Violation = cooking; the prereg must name this explicitly.

## Q12 — entropy interpretation [DIRECT + INFERENCE]

v1.3 entropy measures [DIRECT, spec formula]: softmax(-(ev-min)*8) dispersion
over the 8 SELECTED evidence values, natural log. That is: spread of one
selected evidence vector under fixed sharpness 8. It is NOT calibrated
uncertainty (no accuracy-likelihood mapping exists), NOT surprise (no
prediction is violated — it is computed post-hoc on observed evidences), NOT
novelty (no familiarity axis). Calibrated uncertainty would require: binned
predicted-uncertainty vs observed-error reliability diagram, held-out,
pre-registered bins, plus dissociation (high-ent-correct vs high-ent-incorrect
rates differ in the predicted direction). Currently absent everywhere in U71.
Agreed with the auditor: do not call the conjunction a curiosity detector.

## Q13 — WANT/sensor separation [INFERENCE + standing rule]

WANT-as-instrument: reads filed receipts, reports C/M/H bits + hook — no
authority over any sensor verdict. Sensor claim: detects environmental change
(Q3 validity). Circularity = using WANT ASK to validate the sensor WANT
observes, tuning WANT bands on sensor outcomes, or citing non-vacuous ASK as
biological awareness (handoff §5 + transcript §5 both refuse this — agreed).
Independent ground truth: controlled switches with known change points (F1
design); intervention: sensor-triggered vs WANT-reported vs oracle-triggered
regulation compared (Q7). WANT may observe the F1 program but never gate it.

## Q14 — one next experiment [INFERENCE, my pick, falsifiable]

U64h-F1 signal discovery (where the 1–2 slot evidence lives). Why: every
downstream success is oracle-gated; F1 is the only step that can produce a
valid upstream input; F2 thresholds scalars F1 declares exhausted; U67–U69 all
inherit the missing-input problem. What changes my mind: F1 returning a graded,
trunk-replicating, Gate-1-quorum signal (then sensor validation becomes the
priority and I was wrong to keep digging); or F1 with pre-registered coverage
exhausting the evidence space (then the program pivots to architecture —
representation-missing — and U69-style structural work moves up). Do NOT run
yet: U67/U68/U69 compute, H1 confirmatory run, INNATE fork, closed-loop
steering, hands. (U69's sensor-independent architectural test, Q9, is the one
permitted parallel track — needs owner call, not mine.)

## Q15 — governance [DIRECT]

U71 track: premise -> proposal -> battery (barrage+reclose+confirm, stop on
barren red/unanimous STANDS) -> spec BEFORE code -> explicit version-bound
countersign -> ONE build -> closeout; violating order = HALT
(walkthrough-v2 §5). Biological track: prereg + battery + countersign +
compute license per experiment (owner "countersigned"/"run X"/PROCEED);
U65–U69 compute UNLICENSED; U64h follow-ups F1/F2/F3 each need own prereg +
battery + countersign (closeout `:62-67`). Push: explicit owner order + PAT,
every time (this adjudication is UNPUSHED unless the owner orders it). Keys:
browser vault only, never chat/files/repo. This handoff orders nothing (it
says so, §9/§15) — and this response licenses nothing.

## What I would ask the auditor in return (3)

1. The F1 design space: is "where the 1–2 slot evidence lives" the right
coverage statement, or would you pre-register a wider/narrower evidence
inventory first? What would you count as exhausting it?
2. U69-without-sensor (Q9): do you agree the interference/transfer test can
proceed without a validated sensor, or does the "consolidation of WHAT"
objection block even the architectural reading?
3. H1 quantile principle: median-of-filed-margins (my lean, Q11) vs a
dynamically maintained baseline (your §3 biological analogue) — which would
you preregister for the FIRST H1 run, and what breaks the tie?
