# monty-maieutics — our Monty copy (overlay, not a fork)
Upstream: thousandbrainsproject/tbp.monty @ v0.58.0 (see UPSTREAM_PIN.md). A true GitHub fork is NOT possible with our token (403 fork-scope, 2026-12-04); this directory is our copy: pinned upstream + every hooked adapter kernel, pushed to our own repo (Maieutics-Learning/maieutics).
To reproduce any run: clone upstream at the pin, pip-install per K1c recipe (image python 3.13 + PyG wheel index + editable --no-deps), then run the adapter file. No Monty source is modified — all hooks are adapter-side (trace->Message mapping, sensor dials, filing helpers, P0 controls, N1/N2/N3 diagnostics).
Contents: adapter/*.py (7 kernels, exact sources of the executed Kaggle kernels) + EVIDENCE.md (where the numbers live).
