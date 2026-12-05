# A2-recon note — inference reconstruction top-3 (v5 kernel 149682889, 10/10 PASS)

Kernel: `maieuticsai/a2-alien-reconstruction-top3-v5-cpu` (149682889), COMPLETE, 10/10 checks PASS.
Prereg: `a2-recon-prereg-v1.md` v1.1 (released CLI only, no training/sampling).

Input: filed `a2-sampled-k3-beta07-results.json` (20 triplets, β=0.7), embedded in-kernel (11,167 B); clusters `papers/clusters_80.json` (41.6 MB) from released `papers.tar.gz`.

Command (per triplet namespace):
`python alien.py reconstruct --method inference --results input/results.json --clusters papers/clusters_80.json --top-k 3 --reconstruct-top-k 3 --reconstruction-model gemini/gemini-3.8-flash --max-concurrent 1 --usage-log usage_flash.jsonl --cache-dir reconstructions/cache-flash --output-dir reconstructions/flash`
Note: prereg named gemini-2.0-flash; provider retired it (v4 404: "use models/gemini-3.8-flash"). v5 adopts the provider-directed successor. Groq fallback not needed (flash 3/3), so no groq namespace was produced.

Results:
- flash_successes 3/3, times 56.7 s / 48.5 s / 59.9 s.
- metadata: `a2-recon-metadata-flash.json` (3 samples, all success:true, cluster ids [36,161,162] / [64,130,184] / [125,194,250]).
- proposals (verbatim, no quality judgment): `a2-recon-flash-seq0.md` (9,085 B), `seq1` (9,396 B), `seq2` (8,346 B); plus cache duplicates counted in-kernel (6 md total).
- usage: `a2-recon-usage-flash.jsonl` — model gemini/gemini-3.8-flash; costs $0.0112995 + $0.0088185 + $0.0100313 = $0.0301493 total; tokens 3,558 + 2,874 + 3,191 = 9,623.
- cli log: `a2-recon-flash-cli.log` (3× OK).
- firewall: no train imports (loaded=).

Failed attempts (filed for honesty, not counted): v2 (template paren typo, ERROR), v3 (output-dir missing, 7/10), v4 (retired gemini-2.0-flash + retired llama-3.1-8b-instant + Groq /models 403, 7/10 with 0 proposals). v5 fixes: mkdir output/cache dirs, provider-directed gemini-3.8-flash, groq candidate-try loop (unused).

Key handling: Gemini + Groq keys vault→worker-memory→private-kernel-env only; never in chat/files/git/push. Kernel is private. Keys visible to the Kaggle account holder by construction (disclosed in prereg).

Verdict: recon PASS (3 proposals + metadata + usage log filed).
