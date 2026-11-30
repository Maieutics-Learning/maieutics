# U71-BIG-HALTS-ON analysis v1.0

Source: /code/maieuticsai/u71-haltson-v1-strict (kernelId 148339548) COMPLETE T4, 29 polls.

- SHA a82d8a08 ok, RUN_EXIT 0, CSV 101 lines (header+100), n=100 correct=100.
- stepsMean 29.00 (24-34 PASS), rotMean 5.6867 (4.69-6.69 PASS).
- detailCandidates 0 (per-step MISSING as in BIGDIAG), live dry-run ASK 0 SILENT by construction, ids MISSING-tagged.
- Banned-import grep on submitted source: NONE (T30d/T30f).
- T30a PASS / T30b PASS / T30c PASS / T30d PASS / T30e PASS-SILENT-on-MISSING / T30f PASS (vectors/ids only, post-hoc grep).
- Verdict: HALTS-ON-PASS.
- Spend: 4133.287039 -> 6149.784/108000 GPU (+2016.50s). Refresh 2026-12-05.
