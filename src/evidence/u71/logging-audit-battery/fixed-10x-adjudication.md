# Fixed-room 10x adjudication (2026-11-29, N=10 on repaired files)

Result: 10/10 NEEDS-PATCH. Causes split: 3 real glosses + 7 slice-truncation reviewer errors (artifact briefing sliced resRows to 4000 chars, cutting KAG/WISH-D rows mid-list; reviewers judged the slice, not the file).

- F1/F9 (FULL-v11 lacks explicit premise/battery paths): ACCEPTED — row now names premise-v1.1 + proposal-v1.1 + v11-battery/ (16) + both fresh-eyes docs explicitly.
- F3 (WISH-D v1.1 spec vs v1.2 verdict): ACCEPTED — row now carries S1-frozen gloss (T25b; v1.2 = GAIN+gate only, no S1 change).
- F8 (MOUTH-PORT no battery/ledger): REJECTED by design — drafts NOT licensed, no battery ordered yet; README row 16 + proposal firewall already state this. No ledger can exist; expecting one is the error.
- F2/F4/F5/F6/F10 (KAG row truncated/missing k3/eval/closeout): REJECTED with file evidence — full KAG row is 460 chars and contains k3-ruling + eval-stats-k2b.csv + kag closeout + 5 kernelIds; truncation was in the 4000-char brief slice, verified in-file.
- F7 (WISH-D logs missing): REJECTED with file evidence — both `wishd-v2-log-head.txt` + `wishd-v2-log-verdict-lines.txt` (40 lines) filed and named in row + closeout receipts; absent only from the sliced brief.

Battery score: 3 glosses adopted (FULL paths, WISH-D S1 gloss, both already applied above), 7 stale/slice rejects. Science untouched. Next: re-close on patched rows (confirm round) before push.
