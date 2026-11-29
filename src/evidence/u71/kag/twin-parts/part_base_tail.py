# base tail (appended to base_build.py after ADMIT print): fidelity + filed inputs.
# %%FILED_FULL%% and %%FILED_ROWS%% are filled by the assembler from filed
# mouth-t-result-v3.json (never hand-copied).
FILED_FULL = %%FILED_FULL%%
FILED_ROWS = %%FILED_ROWS%%
base_ok = bool(truth_ok and res['separation']['pass'] and res['admission']['n_admitted'] == 72 and const_full == FILED_FULL and const_rows == FILED_ROWS)
print('BASE fidelity=%s commit=%s admit=%d' % (base_ok, const_full[:16], res['admission']['n_admitted']), flush=True)
if not base_ok:
    print('HALT-BASE drift', flush=True)
    raise SystemExit(93)
mouth_rows = [np.array(r, dtype=np.float64).tolist() for r in mouth8]
open('truth_mouth8.json', 'w').write(json.dumps(mouth_rows))
heq = {str(c): held_q[c].tolist() for c in range(NCLS)}
open('base_inputs.json', 'w').write(json.dumps({'W6': W.tolist(), 'SPARE': SPARE, 'heQ': heq, 'clean_labels': clean_labels, 'commit': {'full': const_full, 'rows': const_rows}}))
print('BASE-OK wrote truth + inputs', flush=True)
