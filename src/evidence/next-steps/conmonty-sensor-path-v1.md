# Path to ConMonty-style generalized Monty with our own sensors — v1 PROPOSED 2026-12-12

Status: DESIGN ONLY. Licenses nothing to build/fire (each phase needs its own
mini-prereg + battery-countersign + fire order). Subordinate to GAMEPLAN v23.
Gameplan insertion point: new §4 family (abstract-sensor ladder) + program-order
slot after T2 (cheap, no LLM) — gameplan file itself UNCHANGED by this note
(update needs its own version + order).

Owner direction recorded 2026-12-12: (1) zero-edits policy REVOKED —
subclass-first: our SensorModule subclasses live in our files importing upstream
tbp.monty bases (pin v0.58.0); upstream files copied in only where surgery is
unavoidable, each with UPSTREAM_PIN + license verification before edit.
(2) Supermemory = sidecar only (memory/provenance backend for what Monty is bad
at: fact retention, contradiction log, profiles) — NEVER a sensor.
(3) NeoRL + Matta = maximal borrow. (4) ConMonty = the generalization target.

## Target, plainly

Monty today learns cups by moving a sensor through 3D and predicting the next
sensation. ConMonty keeps the algorithm and drops the 3D requirement: any domain
with ORDER (one end meaningfully different from the other), NEIGHBOURHOOD (nearby
positions → nearby predictions), and RELEVANCE (the order matters to prediction)
can be a reference frame, and "movement" is any transition along it. Our job is
to build sensors and frames that give abstract domains those three properties,
then show columns learning them.

## Phases (cheapest first, each gated)

- Phase A — vendored foothold (no science): pin upstream v0.58.0 into
  src/monty-upstream/ (license verified first; if restrictive, import-only and
  subclass from installed package). Subclass skeleton: our
  src/monty-sensors/abstract_sensor.py with a 1D ordered-axis frame. Bar: smoke
  parity — unmodified upstream tests still pass; our sensor imports and steps.
- Phase B — abstract sensors (the walkable domains): B1 text/concept sensor
  (token stream → sparse codes with neighbourhood: paraphrases near each other);
  B2 research sensor (idea atoms: claim/evidence/method slots as sensor
  channels). Bar per sensor: displacement-style hypothesis test — same
  observation at two frame positions must yield different predictions, and
  nearby positions must predict similarly (neighbourhood property measured, not
  asserted). Controls: shuffled-position (no gain), permuted-neighbourhood (must
  break it).
- Phase C — movement loop (neoRL borrow): off-policy value-per-position maps
  (OVF-style) + modality gate (FE policy: context activates modalities, never a
  blind sum) + multi-resolution axes. Bar: positive scaling check — two
  modalities must beat one on time-to-criterion (the neoRL signature result),
  else the composition is decorative.
- Phase D — proto-concept layer (ConMonty functions, NOT four column types):
  co-activation detection → compatibility persistence → contextual reuse,
  implemented as distributed voting/attractor functions over existing columns.
  The axis-learning gap is the named falsifier: if no axis learns without
  hand-placed order, Phase D FAILS and is filed as such (this is the §6.1-style
  silencing test: remove a contributing modality → compatibility prediction must
  systematically degrade).
- Phase E — reuse test (concepts earned): a regime learned in domain X must
  transfer to domain Y on shared predictive-success structure with minimal
  sensory overlap (the Tom-splash test from the thread). Bar: transfer above
  shuffled-context control with Wilson CI; failure = proto-concept only, filed
  honestly.

## What we are testing (one line each)

A: can we stand on upstream code without breaking it. B: can abstract domains
be given order + neighbourhood. C: does gated multi-modal composition help or
decorate. D: do compatibility/persistence/context functions emerge from voting
(yes = ConMonty lives; no = file the death). E: does reuse cross the sensory
gap (the concept threshold).

## Borrow ledger (from the adjudication)

- neoRL: OVF decoupling + multi-res + modality gate. Reject: fixed Euclideanism.
- Matta: mesostructure (the middle layer we navigate) + hallucination typology
  as the Phase D/E debugger (departure / false attractor / bad stitch).
  Park: topological sensor.
- Supermemory (sidecar): provenance-logged fact store + static/dynamic profiles
  for the nursery loop. Never in the sensor path.
- ConMonty: ordered structures + earned-reuse + sleep-persistence +
  falsifiability hooks. Reject: four column castes.

## Kills (filed upfront)

Hand-placed order (axes that work only because we built the answer in);
shuffled-position gain (leak); single-modality beating multi (composition adds
nothing); transfer that needs sensory overlap (no abstraction crossed).
