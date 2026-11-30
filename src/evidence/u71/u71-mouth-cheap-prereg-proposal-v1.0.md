# U71-MOUTH-CHEAP prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + fresh countersign)

Track: stub transparent channel (cheap half of mouth-port; Big rewire parked). Local CPU only; zero Kaggle.

## Diagnosis
MOUTH-PORT v1.0 (Big-side) is filed but unbuilt; its best idea (T18 ids-only channel) is proven only as gates inside other tools. No end-to-end demo exists where a mouth writes ids+health into memory and an independent reader polls it same-step. Without that, the Big rewire would be a first try on an expensive lane.

## Change (spec + gates + one build, each gated)
- **P0 channel spec (filed before code):** readout = linear argmax over 8 label-ids from evidence vector (ids 0..7, no English in loop); health = [margin,hash,sep]→L (same bins 0.5/0.95 SCALE 0.585492437115307, sentinel -1 baseline); lie-catch/revert = hash-mismatch → abstain + revert to filed snapshot. Exact signatures + RNG threading + retention filed. Inspector polls graph memory in code (consumer stand-in for Big updater). JSON log = human receipt only.
- **T28 channel gates (HALT):** T28a no-English-in-loop (grep loop inputs for label names/JSON keys = NONE); T28b readback (inspector poll hook log proves same-step read, not JSON existence); T28c determinism (same seed → bit-identical id+health, 50 repeats); T28d lie-catch (all 12 sick abstain + revert, all 12 clean label + no revert). Fail = HALT.
- **P1 one build (local CPU only):** 12 clean + 12 sick + 12 composite-shaped, same seeds family as inspector (filed in spec). Locked verdicts on frozen bars: MOUTH-CHEAP-OPEN (channel + health live, T28 all green, clean 12/12 + sick 12/12-abstain) else BLOCKED. No wave beyond build in v1.0.

## Design
Single local diff (mouth module + memory store + inspector-poll hook + T28 + spec), stub graphs unchanged (filed W6 read-only). No Kaggle, 0 GPU. 36-query max. Firewall: absolute bars only; TRUTH/ACT/INSPECTOR/WISH verdicts immutable; K3 stands.

## Outcomes (FIREWALL)
- MOUTH-CHEAP-OPEN or BLOCKED + descriptives (latency, abstain rate, revert count).
- OPEN licenses: Big-rewire prereg (same channel, Big-side) + want-then-ask flow; nothing else. BLOCKED retires this wiring.
- Neither moves any filed verdict nor flips K3.

## Provenance
New files: channel spec + module + T28 + local ledger + analysis + closeout under `src/evidence/u71/`. No repo code, no weights transfer.

Next (nothing licensed): battery → countersign (covers spec + build) → execute → closeout. NO compute until countersign. NO PUSH without order + PAT.
