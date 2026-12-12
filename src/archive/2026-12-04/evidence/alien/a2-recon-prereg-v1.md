# A2-reconstruction prereg v1.0 — proposal writing from sampled triplets (LICENSED by user order 2026-12-04 "pre-countersigning all three")

License: user forward-order (third track: A2 reconstruction) + user-supplied Gemini (vault:gemini ✓) and Groq (vault:groq ✓) keys. No compute fired by this file.

Scope (released CLI only, NO training, NO new sampling):
- Input: filed `src/evidence/alien/a2-sampled-k3-beta07-results.json` (20 triplets, β=0.7) embedded in-kernel; clusters from released papers.tar.gz (`papers/clusters_80.json`).
- Command: `alien.py reconstruct --method inference --results … --top-k 3 --reconstruct-top-k 3 --reconstruction-model gemini/gemini-2.0-flash --max-concurrent 2 --usage-log usage.jsonl --cache-dir reconstructions/cache`.
- Model note (decoder change, filed): repo default is gemini/gemini-3.1-pro-preview; free-tier-safe flash used instead → separate output/cache namespace per repo rule. Fallback on auth/rate-limit: `groq/llama-3.3-70b-versatile` → separate `*_groq` namespace.
- Key handling: keys travel vault→worker-memory→private-kernel-env only; never chat/files/git/push. Kernel is private; keys visible to the Kaggle account holder by construction (disclosed). Free-tier, revocable.
- Costs: per-namespace usage logs (usage_flash.jsonl / usage_groq.jsonl) filed; no cross-namespace telemetry. No novelty/quality judgments — proposals archived verbatim as the pipeline wrote them.
- Frozen bars: recon PASS = 3 proposals + metadata + usage log filed (or BLOCKED with provider error, priced). Firewall: train modules never imported; no model files needed (LLM-only path).

Cost: one Kaggle CPU kernel (~10 min) + free-tier LLM calls.

## v1.1 patch (single IMPL review 2026-12-05, NEEDS-PATCH → adopted)
- Per-namespace usage logs (flash vs groq separate files; no cross-namespace telemetry).
