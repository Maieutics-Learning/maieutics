# Egress BLOCKED-on-infra (2026-12-05) — encoding + U69 refires queued on recovery
## Evidence
- N-heldout (149704136) COMPLETE pre-outage with the identical clone step.
- Encoding v1 (149706762), v2 (149707049), v3 (149707399): all ERROR, 0 files. Log: `git clone ... Could not resolve host: github.com` (rc=128) 1x, then 5/5 with 60s sleeps (retry loop verified working) → ModuleNotFoundError, 0 files.
- U69 v1 (149707501): same DNS wall; log shows PASS a3_exams 9/9 + dataset_load 84 → 87.5KB script syntactically valid.
- Probes egress-probe-cpu(-2..5,7..15): DNS gaierror Errno -3; curl github/raw/pypi all resolve-timeout; resolv.conf Docker 127.0.0.11.
- Probe-4: /etc/hosts writable (root) but TCP to 140.82.114.4 times out (curl 25s, git 90s) → no route, not just DNS. No script-side workaround exists.
- Outage duration at filing: ~4h with zero green probes (5→15, ~15-20 min spacing). CPU quota fine; GPU 0/108000s.
## Standing
- Sources ready (filed+pushed, retry-equipped): src/tools/kernels/kaggle-encoding-fix.py (48,559 B), src/tools/kernels/kaggle-u69-probe.py (87,620 B).
- Refire rule (license: fresh slug each, no version-2 onto ERROR): encoding v4 title `big-monty-encoding-fix-cpu-v4`, U69 v2 title `big-monty-u69-probe-cpu-v2`, same byte-exact sources, CPU, timeout 7200, private, no `slug` param (server assigns from title).
- Recovery test: fire egress-probe (DNS check, ~90s). When dns=0 → refire both immediately, then poll → fetch → notes → post-review singles → countersigns → INDEX/CHATLOG → push.
- Nothing else in the licensed program needs Kaggle: H1 CLOSED, N-heldout Part A CLOSED, F1 SUPERSEDED, E5 BLOCKED-on-material. Q3/E5-v1.1/V_live need owner decisions (separate licenses).
