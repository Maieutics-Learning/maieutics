# Upstream pin
Repo: https://github.com/thousandbrainsproject/tbp.monty
Tag: v0.58.0 (commit 11cc035d used by W11 chain; P0 chain used v0.58 branch head at 2026-12-01)
Recipe (K1c precedent, every kernel since): git clone --depth 1 --branch v0.58.0 <url>; pip install torch-scatter torch-sparse via https://data.pyg.org/whl/torch-2.11.0+cpu.html; pip install -e . --no-deps (editable; needs sys.path.insert(src) same-process); deps from pyproject minus torch/torch-scatter/torch-sparse/habitat-sim/habitat.
Runtime: Kaggle CPU image python 3.13.18 (pip tbp.monty==0.58.0 needs >=3.13, native fit). GPU: T4, 0s billed for CPU runs.
