# A2 note — Alien Phase B sampling RUN PASS descriptive (2026-12-04)

Kernel: maieuticsai/a2-alien-phase-b-sampling-cpu (id 149632201, CPU, enableInternet, timeout 7200) — COMPLETE. Log 11/11 PASS, 83 s wall (clone 1.7 s, pip 4 s, HF download 3 s, sample 74 s CPU).

## Frozen-bar disposition (prereg v1.1)
- Intake-complete: HF released assets fetched byte-exact vs manifest (local) + in-kernel model bytes match. NO training, NO reconstruction, NO LLM keys (GEMINI/ANTHROPIC/OPENAI popped in-kernel).
- Firewall: (a) train files present-but-not-executed (train_availability.py, train_coherence.py); (b) outputs scored only with released models; (c) no UNVERIFIABLE numbers — all three checks resolved to MATCH/PRESENT. Runtime: no train_* module imported (loaded=empty).
- Sampling inventory filed: n requested / produced / scored + candidate pool + config; results JSONs promoted verbatim.

## Asset hashes (local fetch, byte-exact vs manifest)
Models (alejandrohdez/alien-models):
- coherence_model/model.pt 171,080,342 B sha256 93468cae4555f7e0ce3797a846fcdd2ac446 (manifest MATCH; in-kernel bytes identical)
- coherence_model/token_mapping.json 18,274 B 2e8643… (MATCH)
- availability_model/model.pt 104,596,293 B 11a6286c… (MATCH)
- availability_model/token_mapping.json 18,274 B e6e8208… (MATCH)
- availability_model/author_embeddings.pt 81,493,636 B 16bfdf7d… (MATCH)
- availability_model/author_id_to_index.json 1,121,013 B ad4b12e2… (MATCH)
Data (alejandrohdez/alien-data):
- research-assets.tar.gz 3,053,006 B 258cc880… ✓ —untarred 1204 entries: fixed_proposals alien 300 / random 301 / claude 301 / gemini 301 files + README. DATA.md says Alien 299 / Random 300 / Claude 300 / Gemini 300 combos + combinations.json indices (file counts include combinations.json → consistent).
- papers.tar.gz 98,106,326 B a7699f3a… ✓ — 48,206 entries: 16,068 blog.md + 16,068 ideas.json + 16,068 refined_ideas.json + clusters files → 16,068 papers.
- data.tar.gz 20,088,514 B e23c43e6… ✓ — coherence_train.jsonl 12.9 MB + coherence_val 1.4 MB + metadata + token_mapping + llm-papers.db 43.8 MB + vocab.json 999 KB. vocab.json has 50,257 token-ID keys (tokenizer, NOT atoms — correctly not conflated).
- availability-compact.tar.gz 1,806,072,602 B + contrastive JSONLs: deliberately NOT fetched (training data, out of scope per prereg).
Clusters: papers/clusters_80.json keys = summary / clusters / atom_assignments; clusters object has exactly 273 keys "0"–"272" with name = canonical atom text → 273-atom vocabulary MATCH (resolves A1 UNVERIFIABLE-in-zip). atom_assignments 82,255 rows. 40-idea eval PRESENT via fixed_proposals.

## In-kernel verification
- Repo: github.com/alejandrohdez00/alien-space-of-science (depth-1 clone ok; README sample command + model-card repo link + inference files ~358 MB all consistent).
- cohv mapping 273 atoms, avail mapping 273 atoms, sets match True → atoms_273 PASS.
- Sampler (released generation/sample.py, defaults): --ks 3 --n-gen 1000 --top-k 20 --betas [0.7] --gen-top-k 0 --gen-temperature 1.0 --tt-top-k 10 --batch-size 64 --device cpu --seed 42.
- Results: n_candidate_sets 976 distinct triplets from 1000 draws; req top-k 20 → prod 20 → scored 20 (every entry carries coherence + unavailability). First ids [36,161,162] (rank_fused 1, z_coh 0.656, z_avail 3.323; note rank_coherence 341 vs rank_availability 6 — fusion picks alien-dominant tradeoff at β=0.7, descriptive only). Sweep mean_coh_z_top −0.541, mean_avail_z_top 2.774.
- Files: src/evidence/alien/a2-results.json (kernel OUT, 1870 B), a2-sampled-k3-beta07-results.json (11,167 B, 20 sequences with cluster_ids/coherence/availability/ranks/z-scores), a2-sampled-k3-sweep.json (590 B).

## Verdict
RUN PASS descriptive: released sampler runs CPU-only with released models, no LLM calls, inventory complete, no quality/novelty judgments (counts only). No held-out, nothing to confirm — same descriptive label as N. Nothing trained, nothing reconstructed.
