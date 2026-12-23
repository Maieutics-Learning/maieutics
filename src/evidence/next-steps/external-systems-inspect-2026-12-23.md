# External systems inspection — full primary-source pass (2026-12-23)

Owner order 2026-12-23: full read (and pull) of every external system suggested in the gameplan-review transcript, include in the external sources ledger where necessary, and give a plain-English Stage 2 recommendation.

Method: for each code system — GitHub repo API metadata, raw README + LICENSE, HEAD commit, and a full zip pull from codeload (stored in scratch/, not shipped; URLs + head SHAs below make every pull reproducible). Papers verified on arXiv (abs pages fetched). Life-science resources probed live at their APIs. Nothing here was run, installed, or adopted into any claim. Intake rule reminder (house, since 2026-12-06): no "easy graft" claim before repo inspection; shapes may be borrowed behind the relevant gate.

## Per-system findings

### 1. The AI Scientist (v1) + AI Scientist-v2 (SakanaAI)
- Repos: `SakanaAI/AI-Scientist` head `22eb79b7` (2026-12-09, 15,172★, zip 132.8 MB / 2,454 entries incl. example papers); `SakanaAI/AI-Scientist-v2` head `e248f3b4` (2026-12-09, 7,660★, zip 4.7 MB / 82 entries). Papers: v1 arXiv:2408.06292 (README link); v2 via sakana.ai (workshop-paper system, agentic tree search / BFTS in `bfts_config.yaml`).
- **License (verified, read in full): custom "AI Scientist Source Code License v1.0" (Dec 2025), based on Responsible AI License — NOT MIT/Apache (GitHub: NOASSERTION).** §3.2 prohibits use for surveillance profiling, undisclosed synthetic media, unsupervised medical diagnosis, criminal propensity inference, and — the "AI Scientist clause" — generating/disseminating scientific manuscripts without expressly disclaiming AI generation. Derivative reuse carries these restrictions forward (§3.3). Practical effect for us: **shape-only borrowing; do not vendor code.**
- Requirements (README): conda + PyTorch/CUDA, LaTeX toolchain, multiple commercial LLM API keys (ideation/writeup/review model slots), templates per domain; README itself says run in a controlled sandbox/Docker. v1 additionally needs external template repos cloned by hand.
- Already ours: indexed as B2 source on the page; trio-inspected 2026-12-07 (v3) with shapes-only-behind-P4 verdict — unchanged by this pass, now with the license read.
- Stage 2 relevance: none directly. It is a B2/B4-shaped reference (tree-search experiment selection, experiment loop), gated behind B1/B2 and P4 sandboxing. Adopting it into Stage 2 would change the claim and violate blocked items.

### 2. EvoScientist
- Repo: `EvoScientist/EvoScientist` head `459cc4fb` (2026-12-20, 5,069★, Apache-2.0 verified, zip 16.8 MB / 830 entries). Paper per Dec-07 trio: arXiv:2603.08127. Product CLI (PyPI `EvoScientist`, Python 3.11–3.13, uv/pip/Docker), multi-agent team (researcher/engineer/evolution manager), persistent memory + skills, messaging/cron channels, human-on-the-loop approvals.
- Already ours: fully trio-inspected 2026-12-07 — verdict: write-authority agent loop, graft UNVERIFIED, borrow shapes only behind P4 gate. This pass confirms license (Apache-2.0) and current head; verdict unchanged.
- Stage 2 relevance: none directly; B-stage shape reference (role separation, facts-vs-strategy memory split). Its persistent-memory claims are product claims, not measured evidence for our cross-episode question.

### 3. PaperQA2 (Future-House/paper-qa)
- Repo: `Future-House/paper-qa` head `c692d0df` (2026-10-26, 9,816★, Apache-2.0 verified, zip 28.0 MB / 218 entries). `pip install paper-qa`; agentic RAG over PDFs/Office/code with citations; needs LLM API keys (README has rate-limit guidance) — per-query cost is real.
- Stage 2 relevance: none for the GM0 blocker. Future researcher-role candidate at B-stage, and any adoption must first beat our existing `src/tools/` literature-search tooling on measured accuracy/cost (owner rule: benefit measured, not assumed). License clean for reuse if that day comes.

### 4. AMA-Bench
- Repo: `AMA-Bench/AMA-Bench` head `ddfd319e` (2026-06-15, 87★, MIT verified, zip 12.5 MB / 79 entries); paper arXiv:2602.22769 "Evaluating Long-Horizon Memory for Agentic Applications" (abs page fetched; no code link on abs page, repo org matches, homepage ama-bench.github.io). Dataset on HuggingFace (`AMA-bench/AMA-bench`). Evaluation runs need vLLM locally or API models + an LLM judge (README has a Judge Reliability section — judge-mediated scores are a caveat).
- Paper's finding (abstract): existing memory systems underperform because they miss causal/objective information and lean on semantic similarity — i.e., retrieval-by-similarity is the weak point, which is exactly the failure class our Tier B/C/D ablations guard against with evidence-only controls.
- Stage 2 relevance: **category source only.** Its trajectory QA categories (causal/objective info in long trajectories) can be checklist-compared against NOISE/CHANGE/WRONG when drafting future preregs. Running AMA-Bench itself would test LLM-agent memory stacks we don't have; it cannot answer our resident-vs-reset question and must not be imported into a countersigned Stage 2 claim.

### 5. Evo-Memory — paper real, official code NOT located
- Paper verified: arXiv:2511.20857v2 (2025-11-25) "Evo-Memory: Benchmarking LLM Agent Test-time Learning with Self-Evolving Memory" — streaming benchmark; agents must accumulate/reuse experience across evolving task streams; ReMem loop (action–think–memory–refine, per abs page full text search). This matches the transcript's description.
- Code: **no official repository is linked from the arXiv abs page.** The GitHub repo found by search, `devopsdymyr/Evo-Memory` (head `9da2cda` — created and last pushed the same day, 2025-12-03; 49★; MIT), is a third-party FastAPI demo ("implementation based on the research paper", business endpoints for risk/compliance/fraud) — **not the benchmark code, do not cite it as Evo-Memory.** Title/institution claims in its README do not match the arXiv record.
- Stage 2 relevance: paper's streaming-task-stream framing is the closest published analogue to our cross-episode question; usable as design-reading (what categories a serious cross-episode test should include), nothing to pull until official code appears.

### 6. LongMINT = MINTEval (name clarified)
- Paper verified: arXiv:2605.18565 "MINTEval: Evaluating Memory under Multi-Target Interference in Long-Horizon Agent Systems" (abs page fetched). "LongMINT" is the benchmark's in-paper name (Long-Horizon Memory under INTerference). Categories: state tracking, multi-turn dialogue, Wikipedia revisions, GitHub commits; single-target recall + multi-target aggregation under frequent updates.
- Repo: `amy-hyunji/MINTEval` head `3dd82be3` (2026-05-20, 6★, zip 641 KB / 110 entries) — official implementation per its README. **No LICENSE file (GitHub license: none) — no reuse rights granted; ideas/read-only study only.** Baselines include HippoRAG, MemAgent, AtomMem.
- Stage 2 relevance: multi-target interference/aggregation categories overlap our CHANGE/WRONG persistence costs (v3's −4 was 4 CHANGE losses from partially-aligned evolved theory). Checklist value for future preregs; code cannot be reused under any license terms as-is.

### 7. HippoRAG / HippoRAG 2
- Repo: `OSU-NLP-Group/HippoRAG` head `d5c83294` (2026-10-06, 4,202★, MIT verified, zip 28.0 MB / 142 entries). Papers: v1 arXiv:2405.14831 (NeurIPS'24); v2 arXiv:2502.14802 "From RAG to Memory: Non-Parametric Continual Learning..." (abs fetched: PPR over knowledge graph + dense retrieval; claims to fix v1's factual-memory drop). Install: conda py3.10 / `pip install hipporag`; backends OpenAI/Bedrock/vLLM; MCP server + Claude Code plugin included.
- Stage 2 relevance: a real, legally-clean (MIT) alternative memory baseline — but it is LLM-RAG machinery (embeddings + LLM extraction + PageRank), a different substrate from our tabular mice. Candidate for a future B-stage comparison prereg (own design, fresh claim), not a Stage 2 helper. Note MINTEval already benchmarks it.

### 8. Graphiti (Zep)
- Repo: `getzep/graphiti` head `2019b922` (2026-12-21, 33,820★, Apache-2.0 verified, zip 3.3 MB / 560 entries; also `Zep-CLA.md` — contributor license agreement for contributions, product license Apache-2.0). Temporal knowledge graph with provenance/bi-temporal facts; backends FalkorDB (Docker quickstart), Neo4j, Neptune, Relate, or embedded; LLM provider required for extraction.
- Stage 2 relevance: its provenance/temporal-belief semantics are the same neighbour as our designed L1 mesostructure (provenance edges, kill-conditions, supersedes) — convergent design evidence, useful as a semantics checklist. Runtime adoption would be a B4/L1 decision behind gates (and blocked items), and it needs an LLM in the loop our bench deliberately excludes. Nothing adopted.

### 9. AlphaFold 3 + life-science databases (probed live 2026-12-23)
- **AlphaFold 3 code:** `google-deepmind/alphafold3` head `0b0f0aab` (2026-12-21, 8,907★, zip 14.3 MB / 391 entries). Repo LICENSE = Apache-2.0 **for source code only**. Model parameters are under separate `WEIGHTS_TERMS_OF_USE.md` (parameters only if received directly from Google; free of charge for **certain non-commercial uses** per `WEIGHTS_PROHIBITED_USE_POLICY.md`, which lists prohibited uses) and outputs under `OUTPUT_TERMS_OF_USE.md`. Transcript's caution was directionally right, materially understated: weights are restricted, not a general bundle. Heavy deps (JAX/Haiku/HMMER/DSSP, databases via `fetch_databases.sh`).
- **UniProt:** REST API live (search returned 200). Data license CC BY 4.0 (UniProt help "License & disclaimer", verified via search snippet of the help page; the help site itself is a JS app). Attribution required.
- **NCBI GEO:** E-utilities live (esearch returned count JSON). Terms are per-dataset/submitter — check each series; no blanket reuse license asserted here.
- **Reactome:** ContentService live (search endpoint verified: TP53 → R-HSA-69488 / P04637 human). governed by the Reactome License Agreement on reactome.org — read it before bulk redistribution.
- **STRING:** API live (network JSON returned). All data/downloads CC BY 4.0 (verified snippet of STRING license text); credit STRING, note changes.
- **Open Targets Platform:** GraphQL API live (validation-error JSON proves endpoint; full queries need proper fields/POST headers). Data CC0 1.0 (verified via docs snippet: "Open Targets Platform is marked with CC0 1.0").
- Stage 2 relevance of the whole group: **none for the current blocker** (GM0 picker/supply). A future bio-domain bench would be a new-domain prereg with its own data-terms review per resource above.

### 10. Adam robot scientist (historical pointer in transcript §5.3)
Verified existence/identity only: King et al., "The Automation of Science", *Science* 2009 (search-verified titles/snippets; secondary summaries report ~1,000 yeast experiments/day — treat that figure as secondary). Hypothesis generation → experiment selection → execution → falsification loop on a fixed microbiology domain. Relevance: founding example of the loop our B1–B4 stages design toward; no code, no Stage 2 bearing. (Full-text read not performed; flagged as secondary-source verification.)

## Cross-cutting verdicts

- **Licenses:** clean to reuse if ever gated in: EvoScientist, PaperQA2, Graphiti (Apache-2.0); AMA-Bench, HippoRAG (MIT). Restricted: AI Scientist v1/v2 (custom RAIL-based — shapes only), MINTEval (no license — read-only), Evo-Memory findable repo is third-party (ignore), AlphaFold 3 weights (non-commercial terms). Databases: UniProt/STRING CC BY 4.0, Open Targets CC0, Reactome per its License Agreement, GEO per-dataset.
- **Nothing suggested unblocks Stage 2 mechanically.** The blocker is measured and internal (picker/firing mismatch + eligible-room scarcity on GM0). External memory systems are LLM-stack machinery; importing any of them changes the claim, needs its own prereg, and still has to beat RESET on our bench.
- **What is genuinely useful now:** (a) category checklists from AMA-Bench / MINTEval / Evo-Memory paper for drafting future preregs (interference, update damage, multi-target aggregation, causal-vs-similarity retrieval); (b) Graphiti's temporal-provenance semantics as an L1 design cross-check; (c) HippoRAG as a named future-baseline candidate (MIT-clean) for a B-stage comparison prereg. All behind existing gates.
- Already-inspected items (AI Scientist trio, EvoScientist) keep their Dec-07 verdicts; this pass adds the license reads and confirms heads.

## Stage 2 recommendation (plain English, in the companion chat answer)

1. **Next: one cheap D0.2 ANY-ruler feasibility scan** (firing rule ≥1 strict win instead of majority ≥2; everything else frozen from v3; fresh scan block named in the draft, clear of the 71001–71020 reservation). It directly targets the measured mismatch (9 of its 15 misses sat at exactly 1 strict win; ANY-eligible supply measured 16.3% vs majority 3.4% in the D0.1 universe) and costs minutes. Predeclare the guards: NOISE must not collapse (v2's single-ruler over-fire is the known failure), eligibility must clear the scan bar, FULL must beat RESET by the scan margin. If ANY rescues WRONG but breaks NOISE, the answer is "threshold was never the whole story" — move to step 2, don't tune further.
2. **Then active-probe design** (own prereg): mouse deliberately seeks rooms carrying ≥2 strict-winning rulers within the same probe budget — attacks the root scarcity (11/40 seeds have zero majority rooms in a passive walk). This is the bigger build; do it after the ANY scan prices the cheap hypothesis.
3. **Scale-harden Tier C: defer.** It strengthens a claim we already hold (within-episode) and says nothing about cross-episode persistence.
4. **Aligned-picker v4 alone: don't.** Its failure is arithmetic before it runs — picking only ≥2-strict-win rooms cannot fix the 11 zero-room seeds and shrinks supply the scan already failed on.
5. **External systems: adopt none into Stage 2.** Use the benchmark papers as category checklists when drafting 1–2 above; keep HippoRAG/Graphiti/PaperQA2/AI-Scientist-class systems for their gated B-stage slots.

Filed with this memo: index sources-ledger rows for the verified systems (marked NOT adopted), RESULTS_INDEX row, CHATLOG entry. No verdicts/bars/gates/seeds changed. Not pushed (needs owner order).
