# Dependency map + acceptances: auditor follow-up (2026-11-30)

Status: NO execution, NO compute, NO push ordered or licensed here.
Auditor text: `src/evidence/reviews/2026-11-30-outside-biological-followup-response.md`.
Prior record: `src/evidence/synthesis/biological-audit-response-2026-11-30.md` (15 Qs),
`src/evidence/synthesis/biological-audit-conversation-2026-11-30.md` (handshake).
Labels: [DIRECT] = ledger/auditor text, [INFERENCE] = my reading (falsifiable),
[PROPOSAL] = design a future prereg must contain (not licensed here).

## Acceptances (binding constraints on future preregs, not preregs themselves)

1. F1 = finite preregistered evidence inventory [DIRECT auditor + PROPOSAL shape].
   Accepted. The F1 prereg must enumerate, before any build: (a) every existing
   evidence channel examined; (b) one-slot and two-slot post-switch windows;
   (c) corresponding pre-switch baselines; (d) existing temporal and
   channel-specific representations; (e) explicitly permitted transformations —
   and nothing else. No unrestricted feature search. Exhaustion [DIRECT auditor]:
   every preregistered channel/window combination examined, no qualifying graded
   (Q3-style: positive control + stable silence + dose-response + rank tracking)
   signal, plus a coverage report proving no planned source was omitted. A few
   failed candidates do NOT establish exhaustion. My addition [INFERENCE]: the
   coverage report must be a machine-checkable matrix (channels x windows x
   transforms x baselines), each cell PASS/FAIL with its ledger pointer —
   prose claims of "we looked everywhere" are not exhaustion.

2. U69 controls [DIRECT auditor, accepted]. The U69 prereg must control all four:
   total representational capacity, compute budget, training exposure,
   memory-update opportunities — against a capacity-matched single-store
   control. Otherwise a complementary-learning "win" may be an
   additional-capacity win. Claim tiers [DIRECT auditor + standing tiers]:
   architectural evidence = reduced interference + improved transfer vs that
   control (no sensor needed); integrated biological-mechanism evidence =
   selective consolidation keyed on validated environmental significance
   (validated sensor required). Only the former can come out of the
   sensor-independent run.

3. H1 quantile [DIRECT auditor, accepted]. First H1 run uses
   median-of-filed-margins; dynamic baseline is H2, separately investigated
   (adaptation rate, history dependence, drift, environmental change are H2's
   questions, not H1's). Firewall [DIRECT auditor]: the median comes from a
   designated calibration distribution frozen before held-out evaluation, never
   selected on the resulting ASK rate. "Median-anchored" must be replaced by an
   exact formula in the prereg [PROPOSAL — required formula elements]:
   calibration set identity (which run/block/episodes), margin definition,
   median computation (incl. tie/NaN handling), band construction from the
   median (offsets/quantiles with constants stated), freeze point, held-out set
   identity, ASK reporting rule, and the no-reselect rule. No values are set
   here; this reply is not a prereg.

## Precise dependencies (what the auditor asked for)

Notation: A -> B = B's stated claim depends on A's output. "Independent" =
establishes its claim with its own controls, no upstream verdict needed.
"Integrated" = claim combines an architectural result with a validated
upstream signal.

- U64h-F1 (upstream signal discovery). Depends on: its own finite-inventory
  prereg + Q3 validity gates (positive control, stable silence, graded
  dose-response, rank tracking, latency, trunk quorum) [PROPOSAL]. Blocks:
  every integrated claim below. F2 is additionally blocked on F1 by the
  closeout's own ordering (F2 thresholds scalars F1 declares exhausted —
  post-data F2 fitting forbidden) [DIRECT closeout]. Outcome forks [INFERENCE]:
  (i) F1 finds a Gate-1-quorum graded signal -> sensor validation becomes the
  priority, integrated tracks unblock; (ii) F1 exhausts the preregistered
  inventory with coverage proof -> program pivots to architecture
  (representation-missing), U69-structural work moves up; (iii) anything else
  (partial/ungraded/unreplicated) -> no verdict, no unblocking.

- U69-architectural (complementary memory: separate slow store, sparse routing).
  INDEPENDENT of F1/sensor [DIRECT auditor agreement + my Q9]. Establishes:
  architectural evidence only (interference down + transfer up vs
  capacity-matched single-store control, four controls above). Does NOT
  establish: selective consolidation of WHAT (which memories are kept because
  they matter) — that integrated claim depends on a validated sensor (F1 or
  equivalent Q3-validated signal) [DIRECT auditor]. Owner authorization still
  required; compute UNLICENSED [DIRECT].

- U69-integrated (selective consolidation on environmental significance).
  DEPENDS ON: U69-architectural result + validated sensor [DIRECT auditor].
  This is the "consolidation of WHAT" claim. Not runnable until both inputs
  exist.

- U67 (synaptic tagging & capture). SPLIT [INFERENCE, consistent with auditor]:
  (a) mechanism-under-oracle — capture given an externally supplied event
  label: independent of F1 (tests the capture machinery, not the sensor);
  already the correct reading of any oracle-gated U67 result. (b) integrated
  selective consolidation — capture keyed on the system's own strong-event
  signal: DEPENDS ON independent Q3-style validation of that strong-event
  signal where the design requires it [DIRECT auditor]. U67's prereg must state
  which of (a)/(b) each arm tests; (b) results without the validation are
  capture-under-oracle-label, not an integrated process.

- U68 (adaptive plasticity, BCM-style sliding threshold). SPLIT [INFERENCE]:
  (a) fixed-schedule control: independent, testable now (owner call; still
  UNLICENSED). (b) adaptive claim: DEPENDS ON a validated error signal
  (Q3-style; may be F1-derived or separately validated — the prereg must name
  which) [DIRECT auditor + Q9]. No adaptive verdict without it.

- U71 (WANT/mouth sidecar). INDEPENDENT observational instrument [DIRECT
  auditor agreement]. Depends on: frozen receipts + band spec (H1/H2) for its
  own legibility/use questions. Gates: nothing — WANT observes F1 and all
  tracks but validates none and licenses none (Q13 firewall) [DIRECT standing
  rule]. Nothing depends on U71 for validity; legibility/use (A1-A3/B) is a
  separate claim from any biological verdict. H1 (median, frozen calibration)
  and H2 (dynamic baseline) are U71-internal and gate only U71's own
  non-vacuous-ASK regime; awareness-B is evaluated on the HARD ledger, not on
  v1.3's all-silent ledger [INFERENCE].

- Cross-track non-dependencies (explicit, to prevent false sequencing)
  [INFERENCE]: U69-architectural does not wait on F1, U67, U68, or U71.
  U67-oracle-mechanism and U68-fixed-schedule do not wait on F1. F1 does not
  wait on U69/U67/U68/U71. U71 waits on none of the biological tracks. The only
  hard sequencing: F2 after F1; integrated claims (U69-integrated, U67(b),
  U68(b)) after their named validations.

## Claim-tier table (auditor's organization, mapped)

| Track | Independent architectural result (no sensor) | Integrated biological claim (sensor-gated) |
|---|---|---|
| U64h-F1 | — (F1 IS the sensor program; its output is the gate) | Graded trunk-replicating Gate-1 signal (Q3 gates + coverage matrix) |
| U69 | Interference down + transfer up vs capacity-matched single-store, 4 controls held | Selective consolidation on validated significance (needs F1/equivalent) |
| U67 | Capture machinery works when told (oracle label) | Selective stabilization keyed on system's own validated strong event |
| U68 | Fixed-schedule control result | Adaptive (sliding-threshold) gain keyed on validated error signal |
| U71 | Legibility (A1-A3) + usefulness (B) of the instrument on HARD ledger | — (U71 makes no biological claim by design; citing ASK as awareness is forbidden) |

## What changes my mind (unchanged, restated against the new map)

- F1 returning a graded, trunk-replicating, Gate-1-quorum signal under the
  finite inventory + coverage proof: sensor program becomes the priority; I
  was wrong to keep digging.
- F1 exhausting the preregistered inventory with a complete coverage matrix:
  pivot to architecture; U69-structural moves up.
- U69-architectural win WITH the four controls held: complementary architecture
  established as architecture (not as biology).
- Any integrated claim without its named validation: rejected regardless of
  effect size — the interaction test (gain where the sensor fires, absent where
  silent) is the only interpretable readout.

## Governance (unchanged)

U71: premise -> proposal -> battery -> spec BEFORE code -> version-bound
countersign -> ONE build -> closeout; violating order = HALT. Biological track:
prereg + battery + countersign + compute license per experiment (owner
"countersigned"/"run X"/PROCEED); U65–U69 compute UNLICENSED; F1/F2/F3 each
need own prereg + battery + countersign; push needs explicit owner order + PAT.
This file orders nothing and licenses nothing. UNPUSHED unless the owner orders
a push.
