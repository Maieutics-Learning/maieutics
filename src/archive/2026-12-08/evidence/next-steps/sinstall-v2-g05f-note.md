# S-install v2 g05f — ALT-ACCOUNT INFRA-FAIL (no science verdict)
- Kernel big-monty-sinstall-v2-g05f-cpu (150532490, v1, owner danielzikuanli/slot kaggle2, fresh slug, gate-0.05 source 133097B verified, timeoutSeconds=14400, CPU, enableInternet true).
- Terminal ERROR within ~5 min. Log: XFV11-START, sys_python=3.13.18, git clone tbp.monty -> exit 128 "Could not resolve host: github.com", FAIL clone, dataset_load PASS (embedded compact), then ModuleNotFoundError: No module named 'tbp'. files=0. No results.json -> no verdict/probe/review possible.
- Cause: kernel had no internet egress despite enableInternet=true (DNS unresolvable). Account-level, not source.
- Pool: 16 submissions.
