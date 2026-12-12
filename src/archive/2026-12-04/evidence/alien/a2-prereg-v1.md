# A2 prereg v1.0 — Alien Phase B sampling (LICENSED by user order 2026-12-04 "All countersigned to go forward")

License: user forward-order 2026-12-04 (A1 → Alien Phase B; intake was Phase A only). User countersign = license. Fresh-eyes pre-countersign OWED (backend dead). No compute fired by this file beyond capped local sampling; any GPU/training needs a new version + order.

Background (Observed, filed): A1 intake PASS (src/evidence/alien/a1-intake.md, prereg src/evidence/alien/a1-prereg-v1.1.md): zip 738,337B SHA-256 a0132761…580d3, 72 entries; coherence path PRESENT, availability path PRESENT, sampling path PRESENT; 273-atom count UNVERIFIABLE in zip; 40-idea eval UNVERIFIABLE in zip; deps need HF downloads (alien-models + alien-data, GB-scale) + optional LLM keys; retraining = 4×A100 (out of scope).

Phase B (sampling only — NO training, NO novelty/diversity claims):
1. Fetch HF released assets only (models + data tarballs, version-pin + SHA-256 filed at fetch; if downloads exceed local caps, file BLOCKED with bytes needed — no partial claims).
2. Run released sampler on cached configs only (generation/sample.py + alien.py paths); score with released coherence/availability models where runnable CPU-only.
3. Static + sampled verification: atom inventory vs 273 claim (MATCH/MISMATCH/UNVERIFIABLE each), 40-idea eval presence, sampled outputs inventoried (counts + paths, no quality judgments).
- Frozen bars: intake-complete (assets hashed + inventory) + dependency table + the three claim checks labeled + sampling inventory (n requested vs n produced vs n scored). No "alien"/novelty judgments, no diversity numbers as claims (report counts only).
- Standing rule honored: Alien Space is a candidate generator, never the judge of its own ideas; Monty supplies the epistemic need (no self-grading).

## v1.1 patch (single IMPL review 2026-12-04, NEEDS-PATCH → adopted; "unverifiable leak" fix)
- Baseline resolution order (adopted): the 273-atom / 40-idea checks UNVERIFIABLE-in-zip must be re-resolved against the HF tarballs FIRST (data lives there per A1). If still absent after fetch, those checks stay UNVERIFIABLE and the corresponding comparative numbers are OMITTED (never zero-filled) — inventory-only filing.
- Firewall implementable as driver asserts (adopted): (a) no training code paths executed (import blocklist: train_coherence/train_availability); (b) outputs scored only with released models; (c) any check still UNVERIFIABLE → its numbers omitted. Driver fails closed (BLOCKED) on any assert trip.

Verdict: A2 PASS = assets durable + checks labeled + sampling inventory filed (or BLOCKED with priced requirements if HF/keys/compute unavailable). Cost: fetch + local CPU only, 0 Kaggle training, 0 keys unless sampling requires them (then BLOCKED, not worked around).
