# U71-2M-KAG K2 GPU slice kernel (KAG v1.0 K2 phase; T15b-filed exact bytes, 2026-11-28)
# Repo: thousandbrainsproject/tbp.monty @ a82d8a087240d03723a64c981187ec5cee6d556e
# K1-PASS (K1c: 91 passed). K2: smallest sensorimotor loop per repo docs —
# `python run.py experiment=randrot_10distinctobj_surf_agent` (docs: ~1.5 min M3 / ~5 min 16 cores).
# Needs: mujoco + YCB objects (S3 tgz) + pretrained_ycb_v15 (S3 tgz). GPU T4, cap <=2 GPU-hours.
# PASS = run completes + metrics artifact returned. Habitat N/A (mujoco env);
# YCB/pretrained-download fail -> HALT with log (prereg rule), K3 still gets its ruling input.
import subprocess, os, datetime, re, glob

WORK = "/kaggle/working"
REPO = os.path.join(WORK, "tbp.monty")
SHA = "a82d8a087240d03723a64c981187ec5cee6d556e"
DATA = os.path.join(WORK, "tbp-data")
MODELS = os.path.join(WORK, "tbp-models")
LOGS = os.path.join(WORK, "tbp-logs")
YCB_URL = "https://tbp-data-public-5e789bd48e75350c.s3.us-east-2.amazonaws.com/tbp.monty/ycb_objects_1.0.tgz"
PT_URL = "https://tbp-pretrained-models-public-c9c24aef2e49b897.s3.us-east-2.amazonaws.com/tbp.monty/pretrained_ycb_v15.tgz"
RUNTIME_DEPS = ("hydra-core omegaconf pydantic pandas pillow matplotlib numpy "
    "numpy-quaternion scikit-image scikit-learn scipy sympy tqdm typing-extensions "
    "importlib_resources mujoco pytest pytest-xdist hypothesis parameterized")

def sh(cmd, cwd=None, tail=15, timeout=3000):
    p = subprocess.run(cmd, shell=True, cwd=cwd, capture_output=True, text=True, timeout=timeout)
    out = (p.stdout or "") + (p.stderr or "")
    lines = out.strip().splitlines()
    print("$ " + cmd[:140] + " -> exit " + str(p.returncode), flush=True)
    for ln in lines[-tail:]:
        print("  | " + ln[:250], flush=True)
    return p.returncode, out

print("K2-START " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
sh("nvidia-smi --query-gpu=name --format=csv,noheader; df -h /kaggle/working | tail -2", cwd=WORK, tail=5)
rc, _ = sh("git clone --no-checkout https://github.com/thousandbrainsproject/tbp.monty.git " + REPO, cwd=WORK)
if rc != 0:
    print("K2-GATE CLONE=fail", flush=True)
    raise SystemExit(10)
rc, _ = sh("git fetch --depth 1 origin " + SHA + " && git checkout " + SHA + " && git rev-parse HEAD", cwd=REPO)
if rc != 0:
    print("K2-GATE CHECKOUT=fail", flush=True)
    raise SystemExit(11)

sh("timeout 1200 pip install --quiet " + RUNTIME_DEPS + " ; echo RDEPS_EXIT=$?", cwd=REPO, tail=5)
sh("timeout 1200 pip install --quiet torch-scatter torch-sparse -f https://data.pyg.org/whl/torch-2.11.0+cpu.html ; echo PYG_EXIT=$?", cwd=REPO, tail=4)
sh("timeout 600 pip install --quiet --ignore-requires-python --no-deps -e . ; echo NODEPS_EXIT=$?", cwd=REPO, tail=3)

os.makedirs(DATA + "/mujoco/objects/ycb", exist_ok=True)
os.makedirs(MODELS, exist_ok=True)
os.makedirs(LOGS, exist_ok=True)
rc, _ = sh("curl -sL " + YCB_URL + " | tar -xzf - -C " + DATA + "/mujoco/objects/ycb ; echo YCB_EXIT=$?", cwd=WORK, tail=4, timeout=3000)
print("K2-GATE YCB=" + ("ok" if rc == 0 else "fail"), flush=True)
if rc != 0:
    raise SystemExit(20)
rc, _ = sh("curl -sL " + PT_URL + " | tar -xzf - -C " + MODELS + " ; echo PT_EXIT=$?", cwd=WORK, tail=4, timeout=3000)
print("K2-GATE PRETRAINED=" + ("ok" if rc == 0 else "fail"), flush=True)
if rc != 0:
    raise SystemExit(21)
sh("ls " + DATA + "/mujoco/objects/ycb | head -5; ls " + MODELS + " | head -5; du -sh " + DATA + " " + MODELS, cwd=WORK, tail=10)

env = dict(os.environ, MONTY_DATA=DATA, MONTY_MODELS=MODELS, MONTY_LOGS=LOGS,
           WANDB_MODE="disabled", MUJOCO_GL="egl")
print("K2-RUN experiment=randrot_10distinctobj_surf_agent num_parallel=4", flush=True)
p = subprocess.run("python run.py experiment=randrot_10distinctobj_surf_agent num_parallel=4 > " + WORK + "/k2-run.txt 2>&1; echo RUN_EXIT=$?",
                   shell=True, cwd=REPO, capture_output=True, text=True, timeout=6000, env=env)
print("K2-RUN outer exit " + str(p.returncode), flush=True)
rc, out = sh("tail -30 " + WORK + "/k2-run.txt", cwd=WORK, tail=32)
m = re.search(r"RUN_EXIT=(\d+)", out)
run_exit = int(m.group(1)) if m else 99
print("K2-GATE RUN_EXIT=" + str(run_exit), flush=True)

csvs = glob.glob(LOGS + "/projects/monty_runs/randrot_10distinctobj_surf_agent/**/*.csv", recursive=True)
print("K2-GATE CSV_COUNT=" + str(len(csvs)), flush=True)
for c in csvs[:10]:
    print("K2-CSV " + c.replace(LOGS, "$MONTY_LOGS"), flush=True)
if run_exit == 0 and csvs:
    rc2, out2 = sh("python -c \"" +
        "from tbp.monty.frameworks.utils.logging_utils import load_stats, print_overall_stats; " +
        "_, eval_stats, _, _ = load_stats('" + LOGS + "/projects/monty_runs/randrot_10distinctobj_surf_agent', load_train=False, load_eval=True, load_models=False, load_detailed=False); " +
        "print_overall_stats(eval_stats)\" 2>&1 | tail -25", cwd=REPO, tail=28, timeout=600)
    ok = (run_exit == 0 and len(csvs) > 0)
    print("K2-GATE " + ("PASS" if ok else "HALT"), flush=True)
else:
    print("K2-GATE HALT", flush=True)
print("K2-END " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
