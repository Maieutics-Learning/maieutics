# alien-graph — edge log over the alien + dependent bench evidence (prototype)

Kill rule (filed 2026-12-06, owner-asked background tooling): KEEP iff the 3 queries below answer faster AND correctly vs grep on the existing pile, judged once against a manual grep check. Else OBITUARY (one paragraph, why it lost) and delete this folder's log (keep the obituary).

## Edge vocabulary (fixed; new relations need a one-line amendment here)
sampled-from, reconstructs, preregs, fires-as, measures, analyzes, reviews, countersigns, amends, supersedes, blocks.

## Files
- `edges.jsonl` — one JSON object per line: {"s": subject-file, "r": relation, "o": object-file}. Paths relative to src/evidence (alien/…) or src/tools/kernels (…); subjects point AT their parents (note analyzes results).
- `query.js` — runs in execute_js (has fs): `lineage(file)`, `dependents(file)`, `orphans()`. Usage: set globalThis.Q = {op, file} then run file body.
- Verdicts of the keep/kill test live in CHATLOG (with the manual-grep cross-check), not here.

## Sync rule
Append edge lines when filing: kernel fired (fires-as prereg), results filed (measures kernel), note filed (analyzes results), review filed (reviews note), countersign filed (countersigns note/twin). Amend lines point at the version they change.
