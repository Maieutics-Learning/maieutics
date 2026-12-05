# Egress probe via alternate Kaggle key (2026-12-05) — account switch does NOT fix

## Question
Does switching to another Kaggle key/account restore container egress?

## Test
- Slot: `kaggle2` (account `danielzikuanli`; all prior kernels ran as `maieuticsai` on slot `kaggle`).
- Forced-auth submit: `SaveKernel` with slot-kaggle2 Bearer token only (no key material in logs).
- Probe: `egress-probe-cpu-16-k2` (fresh title, CPU, private, timeout 600).
- Source: minimal DNS check — `socket.gethostbyname('github.com')`, `curl --max-time 20 https://github.com`, `/etc/resolv.conf`, `/tmp` writability → `results.json`.
- SaveKernel: v1 ok, ref `/code/danielzikuanli/egress-probe-cpu-16-k2`.

## Result (COMPLETE, polls=6)
- `dns = 1`, `dns_err = [Errno -3] Temporary failure in name resolution`
- `curl_github = 28` (resolving timed out after 20000ms)
- `resolv.conf` = Docker internal resolver (same as slot-kaggle probes)
- `/tmp` writable = 1

## Auth/quota snapshot (same session, all 6 slots)
- `kernels/list` auth probe: all 6 slots ok (`entries=1`).
- `GetAcceleratorQuotaStatistics`: all 6 slots ok, GPU 0/108000s, TPU 0/72000s.

## Verdict
Account switch does NOT restore egress. Same DNS failure on a different account → outage is platform-wide container networking, not per-account. No further account-switch attempts warranted. Encoding v4 + U69 v2 refires stay queued on green egress (re-probe with any slot; all quotas untouched).
