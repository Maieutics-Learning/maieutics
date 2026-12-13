# Egress "outage" resolution (2026-12-06) — no outage; missing `enableInternet` submit flag

## What happened
Probes 1–17 (CPU), K2 account-switch probe (slot kaggle2), TPU probe #20, and the encoding v1–v3 / U69 v1 workloads all returned `dns=1` (`gaierror(-3)`), curl 28, Docker `127.0.0.11` resolver — filed across ~6h as a platform-wide Kaggle container-networking outage (two regions, two accounts, three hardware pools, unschedulable T4).

## Root cause
Our lane's `submit()` only sends `enableInternet` when explicitly passed; probes #1–#20 and the v1–v3/U69-v1 workloads never passed it, so the Kaggle API created those kernels with internet OFF. An offline container looks exactly like dead DNS. Not Kaggle's fault, not Perchance's (the failing leg is container→internet; our API leg worked throughout), not phone verification (`enableInternet:true` accepted with no verification error, kernel ran with full internet).

## Proof
Probe #21 (`egress-probe-cpu-21-net`, identical source + `enableInternet:true`): COMPLETE, `dns=0`, `github.com → 20.27.177.113`, curl `200`, answered in 1.5s.

## Standing corrections
- Probes #19 (T4, still queued at filing) and #20 (TPU, `dns=1`) both lacked the flag — their results mean nothing; do not cite them as hardware evidence.
- Lane fix owed: always pass `enableInternet:true` on submits (one-line change in the refire path; not yet applied to `src/pool/sources/kaggle-jobs.js`).
- Encoding v4 + U69 v2 refired with the flag: both COMPLETE and green (see their notes).
