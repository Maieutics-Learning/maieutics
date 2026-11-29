# U71-MOUTH prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + fresh countersign)

Track: transparent mouth on the elevator — Monty-readable language decoder,
feasibility only. Base: MESH-OPEN plank (read-only) + repo at filed SHA
(read-only) + one random mouth matrix (stated, no claims).

## Diagnosis
MESH proved bytes cross the plank (UP/DOWN exact) but carried no knowledge
claim, and FULL v1.1 proved displacement carries no weight in the stub. Monty
has no mouth: its beliefs (object ID + pose + evidence) have no language
readout, and any black-box LLM head would hide how saying works from the very
system doing the sensing. MOUTH v1.0 asks only whether a transparent mouth can
EXIST on the elevator — weights filed openly, weights living as a graph Monty
itself can walk — before anyone asks whether the mouth says anything true.

## Change (interface + smokes, each gated)
- **M0 sides frozen (HALT):** repo SHA == a82d8a08 (T20a); elevator input =
  MESH DOWN format recomputed-to-identity (D0-style) or one named fresh smoke
  lifter (stated, no claims). Fail = HALT.
- **M1 mouth spec filed BEFORE code (T20b HALT):** exact UP object (mouth
  W [vocab x query-dim] + b filed as JSON ledger: dtype, shape, row→node
  layout, hashes) and DOWN object (Monty evidence → elevator vector → mouth
  logits: dims, order, no hidden nonlinearity in v1.0). Code may not predate
  the spec (filed hashes).
- **M2 UP smoke (one, CPU):** mouth W+b exported to UP format; Monty-side
  graph constructor ingests it; require node/edge-count identity + value
  equality (T20c). Fail = BLOCKED-UP.
- **M3 DOWN smoke (one, CPU):** one Monty evidence vector from repo test
  fixtures (no Habitat) → elevator vector → mouth logits; require
  shape/value identity on both hops (T20c). Fail = BLOCKED-DOWN.
- **M4 SELF smoke (one, CPU):** Monty reads its own mouth weight back via
  graph query (row → node → weight value); require value identity
  weights→graph→weights (T20c). Fail = BLOCKED-SELF.
- **T20 gates (HALT):** T20a SHA-identity; T20b spec-before-code; T20c exact
  identity (no tolerance); T20d CPU-only (grep: no Habitat/MuJoCo/LLM-API
  import) + transparency (grep: mouth forward = single linear map, no hidden
  activation). Fail = HALT.

## Design
Three one-shot smokes + identity gates. No training, no evals, no statistics
(n=1 per smoke, stated). Vocab ≤32 (object names + pose words, filed list —
no language claim). Mouth init random-in-v1.0 (seed filed, no tuning).
Firewall: Monty numbers never enter bench ledgers; frozen bars don't transfer;
F10/U71/KAG/MESH verdicts immutable; feasibility verdict moves nothing except
licensing v1.1 (content-truth wave: does the mouth say true things about what
Monty sensed — needs filed weights + own prereg).

## Outcomes (FIREWALL)
- MOUTH-OPEN (UP + DOWN + SELF all byte-identical) or
  BLOCKED-{UP,DOWN,SELF} with named blocker.
- OPEN licenses v1.1 truth wave (mouth truthfulness + self-correction: can
  Monty catch its mouth lying by rereading its weights — needs new prereg +
  battery + countersign); anything else stays closed. Neither moves any prior
  verdict.

## Provenance
New files: mouth spec + interface code + smokes + closeout under
`src/evidence/u71/`. No repo edits, no ledger edits, no weight claims beyond
the filed random mouth matrix + hashes. Elevator = documented lifter
(MESH DOWN reuse + one linear lift, fully filed).

Next (nothing licensed): MOUTH battery → countersign (covers spec + three
smokes) → execute → closeout. NO compute until countersign.
