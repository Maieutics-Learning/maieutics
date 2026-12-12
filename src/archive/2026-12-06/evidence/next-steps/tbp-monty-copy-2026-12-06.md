# tbp.monty v0.58.0 code copy — downloaded + reuploaded (2026-12-06, Task-4)

Upstream: thousandbrainsproject/tbp.monty tag v0.58.0 (the version all kernels clone; tag commit 11cc035d). Full zip 145,285,555 B (1524 files, mostly docs 106 MB + tests 42 MB) — too big to rehost as-is (100 MiB/file limit).

Trimmed working copy (code proper): 582 files, 704,144 B — `src/` (1.8 MB, EvidenceGraphLM + geometry + context + cmp) + `benchmarks/` + packaging (pyproject/setup/README/LICENSE). Excludes docs/, tests/, rfcs/, tools/ (regenerable from upstream).

URL: https://user.uploads.dev/file/1f970f73e8f45dc885386f1b0ab39967.zip
Local build recipe: `scratch/tbp-monty-v0580.zip` (full, fetched via fetch_url from `.../refs/tags/v0.58.0.zip`) → trimmed in `execute_js` with `@zip.js/zip.js` (keep `*/src/*`, `*/benchmarks/*`, packaging) → `scratch/tbp-monty-v0580-src.zip` → `upload_file`. Sources kept in scratch (private, regenerable); this note is the durable pointer.

Use: kernels can `fetch` this zip instead of cloning GitHub (pin-exact, no git needed). Not a git fork — no history, no refs — but a content-pinned working substitute for the overlay lane (fork still 403).
