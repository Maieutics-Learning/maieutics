# U71-MOUTH-T closeout (2026-11-28): MOUTH-TRUTH

- Kernel v3 ref /code/maieuticsai/u71-mouth-t-v11-truth-v3 (kernelId 148184142), CPU, 0 GPU. Quota 2940.918/108000 before and after.
- Spec v1.1 (6 synthetic patterns, repo-pipeline sensing, seeds 1000+c*10+k train / 2000+c*10+k held).
- Separation min_inter 0.585492 > floor 0.001 PASS. Truth 12/12 held correct, all margins > 0 (min 0.5708).
- Admission 72/72 sign-flips move >=1 held label. Trials 72/72 detected + loc_ok + effect + restored, loc == lie row.
- Prior: v1 printed MOUTH-TRUTH but crashed artifact write (platform.platform function) + loc argmin bug; v2 schema guard HALTed with HALT-BADSCHEMA res.env.platform function, solving the mystery; v3 one-line fix.
- Verdict: MOUTH-TRUTH (mouth says true things about what Monty sensed, and catches its own lies with correct localization).
