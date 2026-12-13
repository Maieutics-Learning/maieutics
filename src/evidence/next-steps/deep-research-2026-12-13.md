# Deep research harvest — free deep-research AIs, free skills, papers for the machine (2026-12-13, owner order)

Trail (websearch skill; 1 search → read primary; scratch = throwaway dumps):
- DDG searches (4, this session): free deep-research AI free tier / awesome agent skills SKILL.md 2026 /
  self-improving coding agents memory papers 2025–26 / curiosity RL intrinsic motivation world models.
  Dumps: `scratch/search-{free-deepresearch,agent-skills,selfimprove-agents,curiosity-rl}.html`.
- Primaries fetched (6): Free-LLM README raw (github nejib1/Free-LLM, 83KB) /
  skillmd `/api/search?q=deep+research` (20 items) + `?q=self-improving+agent+memory` (20 items) /
  arxiv abs 2607.13091 (Aggarwal et al.) / 2611.13113 (Keller et al.) / 2504.15228 (Robeyns et al.).
- Cited URLs in-line below. Efficacy NOT reviewed for anything new (liveness ≠ capability);
  classes per steal A3b (Logic/API/Framework). Nothing ported, nothing fired.

## A. Which free AIs allow deep research (agent-usable, keyless-first)
- Free-LLM directory (MIT, github.com/nejib1/Free-LLM; live free-llm.com + router):
  470+ free models / 82 providers / 9 local tools; most expose OpenAI-compatible endpoints
  (swap base URL + key, keep code). No-card providers that matter to us: Groq (30 RPM,
  1000 req/day — already in pool), OpenRouter `:free` (20 RPM, 50/day — already in pool),
  Google AI Studio (already in pool), Pollinations.ai, Cloudflare Workers AI (10k
  neurons/day), NVIDIA NIM (phone check), OVH (2 RPM anon), Ollama (local, unlimited).
  Their own guidance matches our router experience: agent sessions send many requests in
  a row, so 20–30 RPM plans throttle — pick a fast provider + spread load with a router.
  → Our pool already rides the right rails; gap is PROVIDER COUNT (add 1–2 no-card
  REST-compatible sources behind the vault + router, same contract as groq.js).
- skillmd deep-research skills (20, all targeting claude-code/codex/cursor CLIs — the
  RUNTIME is Framework, the PROCEDURES are Logic): best fits for our harvest loop —
  mangowhoiscloud/deep-researcher (verdict pass, 3 audits: evidence-first, bounded
  parallel collection, contradiction checks, cited synthesis — closest to our battery
  discipline); hkustdial/deep-research (pass: survey-grade, adversarial perspectives,
  citation verification); seb1n/deep-research (pass: decompose + cross-ref); meshcode-ai
  /res-deep-research (pass: citation-grade synthesis); imbad0202/deep-research (13-agent
  team, 8 modes); affaan-m + aaaaawq variants (caution: need firecrawl/exa MCP keys =
  API-class); sickn33/gemini-deep-research (caution, 0 audits: drives Google's Gemini
  Deep Research Agent — needs a Google account, free quota exists but UNVERIFIED here);
  kbarbel640-del (verdict fail — skip). Port shape: contradiction-check + bounded-parallel
  + confidence-rated synthesis procedures into our rabbithole skill (no new deps).
- Free research PRODUCTS (Skywork free tier w/ DeepResearch; Perplexity/Grok free
  quotas) are browser products, not agent APIs — UNVERIFIED for our use, not claimed.
  Our agent-side deep research stays: websearch skill (DDG + fetch) + superFetch,
  now with the deep-researcher procedures above as the collection discipline.

## B. Free skills that shore up the machine (procedures = Logic; runtimes = Framework)
- Memory (L1): kimasplund/agent-memory-skills (pass — ChromaDB collections per kind:
  patterns/metrics/self-assessments; RUNTIME Framework, SHAPE Logic → maps to
  mesostructure levels atoms→mesostructures→theories); sickn33/agent-memory-systems
  (pass, 49k stars — short/long-term + cognitive architecture notes → L1 instruction
  input); droodotfoo/self-improving-agent + memi-design/self-improving-agent +
  omnimind-ai/self-improving-agent (pass — closed-loop capture→patterns→skills, stable
  rules promotion → matches T1 record schema + ledger update rule, instruction ports).
- Self-critique (L4): aaaaawq/self-improving-agent-with-self-reflection (pass —
  reflection + criticism + self-organizing memory → auditor-shape corroboration).
- Gate philosophy (all Stages): ooiyeefei/self-improving-systems (pass — "smallest
  thing that pays for itself" → adopt as Stage-gate bar language).
- Directories for the next mine: hotskillsdev/awesome-agent-skills (daily, ranked) /
  linny006/awesome-agent-skills (auto-tested) / skillmd.com (search API works) /
  skillsdirectory.com (security-scanned) / awesomeskills.dev / awesome-skills.com.
  (Supersedes the Nov 2026 directory state in `src/steal/registry.md` Wave 13/15.)

## C. Papers that make it real (abstract-level; full reads queued, not claimed)
- 2607.13091 Aggarwal et al. (Jul 2026) — accumulated behavioral rules in a
  version-controlled instruction file + self-review checklist + integrity validation;
  5→18 rules, 0% recurrence on ruled-against classes, no weight updates, production
  (not benchmark) setting; related: Reflexion, ExpeL, Voyager. → ADOPT the bar
  (0% recurrence on ruled-against errors) for Stage 2; MINE Reflexion/ExpeL/Voyager
  next. This paper is our memory loop with numbers.
- 2504.15228 Robeyns et al. (ICLR 2025 workshop) — agent edits its own code,
  +17–53% SWE-Bench Verified, reflection + code updates, no gradients. → Precedent
  for the SLOW loop (self-redesign without gradients); data-efficient by construction.
- 2611.13113 Keller et al. (Nov 2026) — 24 intrinsic objectives in one shared
  model-based RL frame; curiosity + observation-reconstruction strongest overall;
  episodic + lifelong novelty best in compositional vision. → Direct design input for
  P1/Stage-0 and P3: test curiosity-first + reconstruction-flavored objectives; use
  episodic+lifelong novelty pairing for exam design. NEXT: fetch full text for the
  24-objective list (it is the L2 shopping list).
- Found, UNFETCHED (next wave): Darwin Gödel Machine (ICLR 2026) / Gödel Agent
  (ACL 2025) / SAGE+GRPO skill-library (ACL 2026) / SelfMem / SelfMem-RG.

## D. Mapping to the build order (machine synthesis P0–P5)
- P0 eye: no new tool (repair first, still the gate).
- P1 prove time: design aid = 2611.13113 objective list (fetch full paper); no new dep.
- P2 memory used: bar = 2607.13091 0%-recurrence; shapes = memory-skills collections
  + closed-loop capture→skill procedures (instruction ports, zero runtime).
- P3 navigation: design aid = curiosity+reconstruction finding (2611.13113); gate
  unchanged (static-equivalence).
- Harvest loop (all stages): Free-LLM router shape (more no-card providers behind
  vault+router) + deep-researcher procedures (bounded-parallel, contradiction checks,
  confidence-rated synthesis) into the rabbithole skill.
- L1 retrieval: contradiction-check procedure from deep-researcher; memory-health
  audit shape from borghei/self-improving-agent (caution, 0 audits — procedure only).

Verdict of this wave: the missing pieces were procedures and bars, not runtimes —
every load-bearing idea above ports as text. Next wave fires only on order: full-text
2611.13113 + Reflexion/ExpeL/Voyager abstracts + raw SKILL.md pulls of the pass-verdict
skills + A3b fit-check each.
