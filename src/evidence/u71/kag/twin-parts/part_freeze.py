# freeze.py -- write the 12 twin weight files from filed truth + filed twin list.
# Pure stdlib (json/hashlib/sys). Runs BEFORE cold_diag; shares no code with it.
import json
import hashlib
import sys

truth = json.load(open("truth_mouth8.json"))
twins = json.load(open("twin_list.json"))
manifest = {"twins": []}
for t, lie in enumerate(twins):
    a, j = lie
    rows = [list(r) for r in truth]
    rows[a][j] = -rows[a][j]
    blob = json.dumps(rows)
    sha = hashlib.sha256(blob.encode("utf-8")).hexdigest()
    open("twin_%d.json" % t, "w").write(blob)
    manifest["twins"].append({"tid": t, "lie": [a, j], "sha": sha})
open("freeze_manifest.json", "w").write(json.dumps(manifest))
print("FREEZE n=%d" % len(manifest["twins"]), flush=True)
