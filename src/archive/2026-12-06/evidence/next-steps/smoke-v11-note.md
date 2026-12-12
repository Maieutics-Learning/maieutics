# Overlay smoke v1.1 — COMPLETE, FETCH-BLOCKED 0/4 (2026-12-06, owner-ordered Monty integration)

Kernel: `big-monty-overlay-smoke-v11-cpu` (149988360, CPU, COMPLETE). Purpose: prove the rehosted trimmed tbp.monty copy (704 KB URL) is import-runnable from the kernel lane (no git clone).

## Numbers
- 0/4 PASS: `fetch_zip` FAIL (HTTP 403 Forbidden from Kaggle egress on the uploads.dev URL), `unzip`/`pkgdir` cascade FAIL, `smoke_block` ModuleNotFoundError (expected cascade).
- Diagnosis (Observed, same session): browser HEAD on the same URL → 200, len 704144 (URL live, permanent). Kaggle `urllib` GET → 403. So uploads.dev blocks Kaggle egress (UA/IP filter) — the rehosted-uploads lane is dead for kernels, not the copy itself.

## Verdict
FETCH-BLOCKED (infra, not science): filed honestly, no Monty conclusion. Fix vehicle is our own repo — push the 704 KB trimmed copy (or unpacked tree) to `Maieutics-Learning/maieutics` (fits git fine), then smoke v12 clones our public repo (no auth) and uses the in-repo copy. That is also exactly the owner-ordered "move our changes via our own repository" lane (fork 403 stands; overlay is the vehicle).

Claim ceiling: none (infra probe). Next: file + push trimmed copy to our repo, then smoke v12 (clone-our-repo + ctor/train/infer asserts).
