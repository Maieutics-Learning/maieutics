# A1 prereg v1.1 (single-review adoption: forward-pin SHA — design otherwise unchanged from v1.0) — Alien Space Phase A standalone (intake + static verification only)

License: user order "resume authorizing everything" 2026-12-04, executing the 2026-12-03 queued Phase A ("standalone, parallel") + handoff §4.5 baselines. Intake and verification ONLY — no training, no generation-quality claims, no Kaggle GPU. Any deviation = new version + new order.

## Background (filed, not re-litigated)
Paper 2603.01092 verified 2026-12-03 (16,068 papers, <1% space, 35.9x, 3.24x novel, blind human/LLM/downstream eval). Repo alejandrohdez00/alien-space-of-science verified; zip fetched 2026-12-03 then lost to scratch wipe. Standing rule (handoff §4): Alien Space is a candidate generator, never the judge of its own ideas; Monty supplies the epistemic need.

## Steps (all local, capped)
1. Re-fetch repo zip (upstream, version-pin + SHA-256 filed at fetch — forward-pin for all future work; no 2026-12-03 SHA survives the scratch wipe, so backward comparison is impossible: filed, not attempted; ~738KB expected). Unzip + tree inventory to src/evidence/alien/ (durable).
2. Dependency audit (static): list the ML stack the full pipeline needs (litellm/gemini, sentence-transformers, leidenalg per 2026-12-03 note) and mark each present/absent/uninstallable-here. NO heavy installs in this phase.
3. Static verification against paper claims: 273-atom vocabulary (count atoms in repo data — match/mismatch/unverifiable filed exactly); 40-idea eval presence (present/absent); coherence vs availability code paths identified (file paths + one-line each, or ABSENT filed).
4. Intake report: what the repo can do here without its full stack (e.g., atom recombination logic importable? eval harness runnable on cached outputs?) + priced Phase B proposal (what running it would cost: compute, keys, data).

## Frozen bars
Intake complete = zip hashed + inventory filed + dependency table filed + the three claim checks each labeled MATCH / MISMATCH / UNVERIFIABLE + intake report written. No idea-generation runs, no novelty/diversity numbers, no "alien" judgments. Any generative claim = license violation.

## Verdict rule
A1 PASS = intake artifacts durable + all checks labeled + Phase B priced (or documented as unpriceable-with-available-info). Cost: fetch + local only, 0 Kaggle, 0 keys.
