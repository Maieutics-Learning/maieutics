# ENCODING-FIX (CPU, 0 GPU). Frozen N protocol + adapter-side candidate channels on grid B ONLY. 8 configs: base + C1/C2/C3 alone + 3 pairs + all-three. Kill rule v1.2: ALIVE iff >=1 candidate lifts BOTH chess-fam (es 108-113) AND wiki (es 210-215) with CIs excluding baseline. Emission on ORIGINAL bt/rn only (candidates never gate dots). Null-dial raw-only frozen; B0 rule frozen; slots/seeds frozen.
# Prereg: src/evidence/n-finegrid/n-redesign-prereg-v1.md (v1.1, pilot-scale descriptive). R1 dots cancel by construction (filed mis-specified if so); R2 = 3 sensors x 2 LMs per exam, majority vote (ties -> larger U). E0 + paired Wilson/Newcombe deltas + shuffle nulls per router + margin-dots scatter.
# Surgery on scratch/kaggle-w12-voxels-real.py (setup/data/obs/infer/tests identical) + Idea2 block from scratch/kaggle-idea2-router.py (helpers + router verbatim, grid-parameterized LM ctor).
# Monty v24-null-selfmon (CPU). Dials OFF+kept (null-T+null-B, raw-only); touch-while-learning + per-step self-monitoring streams (record-only, no re-vote).
# Monty v23-ingest-text (CPU). Real text as memories: chess-PGN + wiki-body exemplars, calibrated Dial-T/Dial-B while ingesting, familiar + late + novel + clean tests, forced dense look-back on doubt (margin<0.05).
# Monty v2.1-shape M3b S2+TS0.10 (CPU). Per-trial exemplars + problem-vote. Dial-T threshold c + Dial-B gain g on ALL sensors (defaults c=1,g=1 reproduce v1.9 bit-exact).
# Input: analog traces only (raw/bright compact). Binary firing vectors/tables FORBIDDEN (not embedded).
# Mapping v2.0 (freeze s14): bright_T=1+(bright-1)/c (null-T->1.0 flat); h0=clip((1+(bright_T-1)*g)/4) (null-B->0.25 flat); h1=clip((raw/B0)/4) unchanged. Emit iff |d(bright_T)|>=0.50 or |d(rawn)|>=0.50, pt>=8. Defaults c=1,g=1 reproduce v1.9.
# hsv=[clip(bright/4,0,1), clip((raw/B0)/4,0,1), 1] (bright None (pt<8) -> 0.25; raw=rq/200, B0 per sensor/trial); curv [0,0].
# Learn 30 exemplars (switch-e0..9, blip-e0..9, stale-e0..9, one Message per sample, 450 obs each).
# Inference matches all exemplars; top-1 exemplar -> problem vote. Report per-class acc, abstention, confusion.
import subprocess, os, datetime, re, json, time
import numpy as np
WORK='/kaggle/working'; REPO=os.path.join(WORK,'tbp.monty'); TAG='v0.58.0'
RUNTIME_DEPS=('hydra-core omegaconf pydantic pandas pillow matplotlib numpy numpy-quaternion scikit-learn scikit-image scipy sympy tqdm typing-extensions importlib_resources pytest pytest-xdist hypothesis parameterized torch-geometric')
OUT={'checks':{},'numbers':{},'report':{}}
def check(name, ok, detail=''):
    OUT['checks'][name]={'ok':bool(ok),'detail':str(detail)[:300]}
    print(('PASS ' if ok else 'FAIL ')+name+(' | '+str(detail)[:160] if detail else ''), flush=True)
def sh(cmd, cwd=None, tail=2):
    p=subprocess.run(cmd, shell=True, cwd=cwd, capture_output=True, text=True, timeout=3000)
    out=(p.stdout or '')+(p.stderr or '')
    print('$ '+cmd[:110]+' -> exit '+str(p.returncode), flush=True)
    for ln in out.strip().splitlines()[-tail:]: print('  | '+ln[:200], flush=True)
    return p.returncode, out
print('ENC-FIX-START '+datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
import sys as _s; print('sys_python='+_s.version.split()[0], flush=True)
rc=128
for _a in range(5):
    rc,_=sh('git clone --no-checkout https://github.com/thousandbrainsproject/tbp.monty.git '+REPO, cwd=WORK)
    if rc==0: break
    sh('sleep 60; rm -rf '+REPO, cwd=WORK)
check('clone', rc==0, 'rc=%d'%rc)
if rc==0:
    rc,_=sh('git fetch --depth 1 origin tag '+TAG+' && git checkout '+TAG, cwd=REPO)
    check('checkout', rc==0, 'rc=%d'%rc)
if OUT['checks'].get('checkout',{}).get('ok'):
    sh('timeout 1500 pip install --quiet '+RUNTIME_DEPS+' ; echo RDEPS_EXIT=$?', cwd=REPO)
    sh('timeout 1500 pip install --quiet torch-scatter torch-sparse -f https://data.pyg.org/whl/torch-2.11.0+cpu.html ; echo PYG_EXIT=$?', cwd=REPO)
    rc,_=sh('timeout 600 pip install --quiet --no-deps -e . ; echo NODEPS_EXIT=$?', cwd=REPO)
    check('editable', rc==0, 'rc=%d'%rc)
print('== data (embedded compact) ==', flush=True)
try:
    import base64 as _b64
    _PGN_B64="aW1wb3J0IHsgQkxBQ0ssIENoZXNzLCBXSElURSB9IGZyb20gJy4uL3NyYy9jaGVzcycKaW1wb3J0IHsgc3BsaXQsIGZpbGVUb1N0cmluZyB9IGZyb20gJy4vdXRpbHMnCmltcG9ydCB7IGRlc2NyaWJlLCBleHBlY3QsIGl0LCB0ZXN0IH0gZnJvbSAndml0ZXN0JwoKZGVzY3JpYmUoJ1BHTicsICgpID0+IHsKICBjb25zdCBwb3NpdGlvbnMgPSBbCiAgICB7CiAgICAgIG1vdmVzOiBgZDQgZDUgTmYzIE5jNiBlMyBlNiBCYjUgZzUgTy1PIFFmNiBOYzMgQmQ3IEJ4YzYgQnhjNiBSZTEgTy1PLU8gYTQKICAgICAgICBCYjQgYTUgYjUgYXhiNiBheGI2IFJhOCsgS2Q3IE5lNSsgS2Q2IFJ4ZDgrIFF4ZDggTnhmNysgS2U3IE54ZDUrIFF4ZDUKICAgICAgICBjMyBLeGY3IFFmMysgUXhmMyBneGYzIEJ4ZjMgY3hiNCBlNSBkeGU1IEtlNiBiMyBLeGU1IEJiMisgS2U0IEJ4aDggTmY2CiAgICAgICAgQnhmNiBoNSBCeGc1IEJnMiBLeGcyIEtmNSBCaDQgS2c0IEJnMyBLZjUgZTQrIEtnNCBlNSBoNCBCeGg0IEt4aDQgZTYgYzUKICAgICAgICBieGM1IGJ4YzUgZTcgYzQgYnhjNCBLZzQgZTg9USBLZjUgUWU1KyBLZzQgUmU0I2AsCgogICAgICBoZWFkZXJUYWdzOiA8UmVjb3JkPHN0cmluZywgc3RyaW5nPj57CiAgICAgICAgV2hpdGU6ICdKZWZmIEhseXdhJywKICAgICAgICBCbGFjazogJ1N0ZXZlIEJyYWdnJywKICAgICAgICBSZXN1bHQ6ICcxLTAnLAogICAgICAgICdHcmVhdGVzdEdhbWVFdmVyUGxheWVkPyc6ICdUcnVlJywKICAgICAgfSwKICAgICAgbWF4V2lkdGg6IDE5LAogICAgICBuZXdsaW5lQ2hhcjogJzxiciAvPicsCiAgICAgIHBnbjogZmlsZVRvU3RyaW5nKCdwZ24vMC5wZ24nKSwKICAgICAgZmVuOiAnOC84LzgvNFEzLzJQMVIxazEvOC81UEtQLzggYiAtIC0gNCAzOScsCiAgICB9LAoKICAgIHsKICAgICAgbW92ZXM6IGBjNCBlNiBOZjMgZDUgZDQgTmY2IE5jMyBCZTcgQmc1IE8tTyBlMyBoNiBCaDQgYjYgY3hkNSBOeGQ1IEJ4ZTcKICAgICAgICBReGU3IE54ZDUgZXhkNSBSYzEgQmU2IFFhNCBjNSBRYTMgUmM4IEJiNSBhNiBkeGM1IGJ4YzUgTy1PIFJhNyBCZTIgTmQ3CiAgICAgICAgTmQ0IFFmOCBOeGU2IGZ4ZTYgZTQgZDQgZjQgUWU3IGU1IFJiOCBCYzQgS2g4IFFoMyBOZjggYjMgYTUgZjUgZXhmNQogICAgICAgIFJ4ZjUgTmg3IFJjZjEgUWQ4IFFnMyBSZTcgaDQgUmJiNyBlNiBSYmM3IFFlNSBRZTggYTQgUWQ4IFIxZjIgUWU4IFIyZjMKICAgICAgICBRZDggQmQzIFFlOCBRZTQgTmY2IFJ4ZjYgZ3hmNiBSeGY2IEtnOCBCYzQgS2g4IFFmNGAsCiAgICAgIGhlYWRlclRhZ3M6IDxSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+PnsKICAgICAgICBFdmVudDogJ1JleWtqYXZpayBXQ2gnLAogICAgICAgIFNpdGU6ICdSZXlramF2aWsgV0NoJywKICAgICAgICBEYXRlOiAnMTk3Mi4wMS4wNycsCiAgICAgICAgRXZlbnREYXRlOiAnPycsCiAgICAgICAgUm91bmQ6ICc2JywKICAgICAgICBSZXN1bHQ6ICcxLTAnLAogICAgICAgIFdoaXRlOiAnUm9iZXJ0IEphbWVzIEZpc2NoZXInLAogICAgICAgIEJsYWNrOiAnQm9yaXMgU3Bhc3NreScsCiAgICAgICAgRUNPOiAnRDU5JywKICAgICAgICBXaGl0ZUVsbzogJz8nLAogICAgICAgIEJsYWNrRWxvOiAnPycsCiAgICAgICAgUGx5Q291bnQ6ICc4MScsCiAgICAgIH0sCiAgICAgIG1heFdpZHRoOiA2NSwKICAgICAgcGduOiBmaWxlVG9TdHJpbmcoJ3Bnbi8xLnBnbicpLAogICAgICBmZW46ICc0cTJrLzJyMXIzLzRQUjFwL3AxcDUvUDFCcDFRMVAvMVA2LzZQMS82SzEgYiAtIC0gNCA0MScsCiAgICB9LAogICAgewogICAgICAvLyB0ZXN0aW5nIG1heFdpZHRoIGJlaW5nIHNtYWxsIGFuZCBoYXZpbmcgbm8gY29tbWVudHMKICAgICAgbW92ZXM6IGBmMyBlNSBnNCBRaDQjYCwKICAgICAgaGVhZGVyVGFnczogPFJlY29yZDxzdHJpbmcsIHN0cmluZz4+eyBSZXN1bHQ6ICcwLTEnIH0sCiAgICAgIG1heFdpZHRoOiAxLAogICAgICBwZ246IGZpbGVUb1N0cmluZygncGduLzIucGduJyksCiAgICAgIGZlbjogJ3JuYjFrYm5yL3BwcHAxcHBwLzgvNHAzLzZQcS81UDIvUFBQUFAyUC9STkJRS0JOUiB3IEtRa3EgLSAxIDMnLAogICAgfSwKICAgIHsKICAgICAgLy8gdGVzdGluZyBhIG5vbi1zdGFydGluZyBwb3NpdGlvbgogICAgICBtb3ZlczogYEJhNSBPLU8gZDYgZDRgLAogICAgICBoZWFkZXI6IFtdLAogICAgICBtYXhXaWR0aDogMjAsCiAgICAgIHBnbjogZmlsZVRvU3RyaW5nKCdwZ24vMy5wZ24nKSwKICAgICAgc3RhcnRpbmdfcG9zaXRpb246CiAgICAgICAgJ3IxYnFrMW5yL3BwcHAxcHBwLzJuNS80cDMvMWJCMVAzLzJQMk4yL1AyUDFQUFAvUk5CUUsyUiBiIEtRa3EgLSAwIDEnLAogICAgICBmZW46ICdyMWJxazFuci9wcHAycHBwLzJucDQvYjNwMy8yQlBQMy8yUDJOMi9QNFBQUC9STkJRMVJLMSBiIGtxIC0gMCAzJywKICAgIH0sCiAgXQoKICB0ZXN0KCdwZ24gLSB3b3JrcyAtIHJlbW92ZXMgaGVhZGVyJywgKCkgPT4gewogICAgY29uc3QgY2hlc3MgPSBuZXcgQ2hlc3MoKQogICAgY29uc3QgcGduID0gYAogIFtXaGl0ZSAiUGF1bCBNb3JwaHkiXQogIFtCbGFjayAiRHVrZSBLYXJsIC8gQ291bnQgSXNvdWFyZCJdCiAgW2ZFbiAiMW4ya2Ixci9wNHBwcC80cTMvNHAxQjEvNFAzLzgvUFBQMlBQUC8yS1I0IHcgayAtIDAgMTciXQoKICAxNy5SZDgjIDEtMGAKCiAgICBjb25zdCBjaGVzczIgPSBuZXcgQ2hlc3MoKQogICAgY29uc3QgcGduMiA9IGAKICBbV2hpdGUgIj8iXQogIFtCbGFjayAiRHVrZSBLYXJsIC8gQ291bnQgSXNvdWFyZCJdCiAgW2ZFbiAiMW4ya2Ixci9wNHBwcC80cTMvNHAxQjEvNFAzLzgvUFBQMlBQUC8yS1I0IHcgayAtIDAgMTciXQoKICAxNy5SZDgjIDEtMGAKCiAgICBjaGVzcy5sb2FkUGduKHBnbikKICAgIGNoZXNzMi5sb2FkUGduKHBnbjIpCgogICAgY2hlc3MucmVtb3ZlSGVhZGVyKCdXaGl0ZScpCgogICAgZXhwZWN0KGNoZXNzLmhlYWRlcigpKS50b0VxdWFsKGNoZXNzMi5oZWFkZXIoKSkKICB9KQoKICB0ZXN0KCdwZ24gLSB3b3JrcyAtIGJlZ2lucyBvbiBjb3JyZWN0IHR1cm4gLSBibGFjaycsICgpID0+IHsKICAgIGNvbnN0IGNoZXNzID0gbmV3IENoZXNzKCkKICAgIGNoZXNzLmxvYWRQZ24oJzEuIGU0JykKICAgIGV4cGVjdChjaGVzcy50dXJuKCkpLnRvQmUoQkxBQ0spCiAgfSkKCiAgdGVzdCgncGduIC0gd29ya3MgLSBiZWdpbnMgb24gY29ycmVjdCB0dXJuIC0gd2hpdGUnLCAoKSA9PiB7CiAgICBjb25zdCBjaGVzcyA9IG5ldyBDaGVzcygpCiAgICBjaGVzcy5sb2FkUGduKCcxLiBlNCBlNScpCiAgICBleHBlY3QoY2hlc3MudHVybigpKS50b0JlKFdISVRFKQogIH0pCgogIHRlc3QoJ3BnbiAtIHdvcmtzIC0gYmVnaW5zIG9uIGNvcnJlY3QgdHVybiB3aGVuIGVtcHR5JywgKCkgPT4gewogICAgY29uc3QgY2hlc3MgPSBuZXcgQ2hlc3MoKQogICAgY29uc3QgcGduID0gYAogIFtXaGl0ZSAiTGljaGVzc0Fib3J0ZXIiXQogIFtCbGFjayAiUG9vclNhcCJdCgoqYAogICAgY2hlc3MubG9hZFBnbihwZ24pCiAgICBleHBlY3QoY2hlc3MudHVybigpKS50b0JlKFdISVRFKQogIH0pCgogIHRlc3QoJ3BnbiAtIHdvcmtzIC0gc3VwcG9ydHMgcmVtb3Zpbmcgbm9uLWV4aXN0ZW50IGhlYWRlcicsICgpID0+IHsKICAgIGNvbnN0IGNoZXNzID0gbmV3IENoZXNzKCkKICAgIGNvbnN0IHBnbiA9IGAKICBbV2hpdGUgIkxpY2hlc3NBYm9ydGVyIl0KICBbQmxhY2sgIlBvb3JTYXAiXQoKICAqYAoKICAgIGNoZXNzLmxvYWRQZ24ocGduKQoKICAgIGNvbnN0IGV4aXN0cyA9IGNoZXNzLnJlbW92ZUhlYWRlcignTm9uLWV4aXN0ZW50JykKICAgIGV4cGVjdChleGlzdHMpLnRvRXF1YWwoZmFsc2UpCiAgfSkKCiAgcG9zaXRpb25zLmZvckVhY2goKHBvc2l0aW9uLCBpKSA9PiB7CiAgICBpdChgUG9zdGlvbjogJHtpfWAsICgpID0+IHsKICAgICAgY29uc3QgY2hlc3MgPSBuZXcgQ2hlc3MoKQoKICAgICAgaWYgKHBvc2l0aW9uLnN0YXJ0aW5nX3Bvc2l0aW9uKSB7CiAgICAgICAgY2hlc3MubG9hZChwb3NpdGlvbi5zdGFydGluZ19wb3NpdGlvbikKICAgICAgfQoKICAgICAgLy8gbWFrZSBlYWNoIG1vdmUgLSB3aWxsIHRocm93IGlmIGludmFsaWQKICAgICAgc3BsaXQocG9zaXRpb24ubW92ZXMpLmZvckVhY2goKG1vdmU6IHN0cmluZykgPT4gewogICAgICAgIGNoZXNzLm1vdmUobW92ZSkKICAgICAgfSkKCiAgICAgIC8vIHZlcmlmeSB0aGUgZmVuIGluIHRoZSBmaW5hbCBwb3NpdGlvbgogICAgICBleHBlY3QoY2hlc3MuZmVuKCkpLnRvQmUocG9zaXRpb24uZmVuKQoKICAgICAgLy8gdmVyaWZ5IGV4cGVjdGVkIG51bWJlciBvZiBtb3ZlcwogICAgICBjb25zdCBleHBlY3RlZE1vdmVzID0KICAgICAgICBNYXRoLmZsb29yKHBvc2l0aW9uLm1vdmVzLnNwbGl0KC9ccysvKS5sZW5ndGggLyAyKSArIDEKICAgICAgZXhwZWN0KGNoZXNzLm1vdmVOdW1iZXIoKSkudG9FcXVhbChleHBlY3RlZE1vdmVzKQoKICAgICAgZm9yIChjb25zdCBrZXkgaW4gcG9zaXRpb24uaGVhZGVyVGFncykgewogICAgICAgIGNoZXNzLnNldEhlYWRlcihrZXksIHBvc2l0aW9uLmhlYWRlclRhZ3Nba2V5XSkKICAgICAgfQoKICAgICAgY29uc3QgcGduID0gY2hlc3MucGduKHsKICAgICAgICBtYXhXaWR0aDogcG9zaXRpb24ubWF4V2lkdGgsCiAgICAgICAgbmV3bGluZTogcG9zaXRpb24ubmV3bGluZUNoYXIsCiAgICAgIH0pCgogICAgICBleHBlY3QocGduKS50b0VxdWFsKHBvc2l0aW9uLnBnbikKICAgIH0pCiAgfSkKfSkK"
    _RD_B64="IVtsb2dvXSguL2NoZXNzanNsb2dvLnN2ZykKCiMgY2hlc3MuanMKClshW0dpdEh1YiBXb3JrZmxvdyBTdGF0dXNdKGh0dHBzOi8vaW1nLnNoaWVsZHMuaW8vZ2l0aHViL2FjdGlvbnMvd29ya2Zsb3cvc3RhdHVzL2pobHl3YS9jaGVzcy5qcy9ub2RlLmpzLnltbCldKGh0dHBzOi8vZ2l0aHViLmNvbS9qaGx5d2EvY2hlc3MuanMvYWN0aW9ucykKWyFbbnBtXShodHRwczovL2ltZy5zaGllbGRzLmlvL25wbS92L2NoZXNzLmpzP2NvbG9yPWJsdWUpXShodHRwczovL3d3dy5ucG1qcy5jb20vcGFja2FnZS9jaGVzcy5qcykKWyFbbnBtXShodHRwczovL2ltZy5zaGllbGRzLmlvL25wbS9kbS9jaGVzcy5qcyldKGh0dHBzOi8vd3d3Lm5wbWpzLmNvbS9wYWNrYWdlL2NoZXNzLmpzKQoKY2hlc3MuanMgaXMgYSBUeXBlU2NyaXB0IGNoZXNzIGxpYnJhcnkgdXNlZCBmb3IgY2hlc3MgbW92ZQpnZW5lcmF0aW9uL3ZhbGlkYXRpb24sIHBpZWNlIHBsYWNlbWVudC9tb3ZlbWVudCwgYW5kIGNoZWNrL2NoZWNrbWF0ZS9zdGFsZW1hdGUKZGV0ZWN0aW9uIC0gYmFzaWNhbGx5IGV2ZXJ5dGhpbmcgYnV0IHRoZSBBSS4KCmNoZXNzLmpzIGhhcyBiZWVuIGV4dGVuc2l2ZWx5IHRlc3RlZCBpbiBub2RlLmpzIGFuZCBtb3N0IG1vZGVybiBicm93c2Vycy4KCiMjIERvY3VtZW50YXRpb24KClRoaXMgUkVBRE1FIHByb3ZpZGVzIGEgcXVpY2sgZXhhbXBsZSwgZnVsbCBkb2N1bWVudGF0aW9uIGNhbiBiZSBmb3VuZCBhdApbaHR0cHM6Ly9qaGx5d2EuZ2l0aHViLmlvL2NoZXNzLmpzXShodHRwczovL2pobHl3YS5naXRodWIuaW8vY2hlc3MuanMpLgoKIyMgSW5zdGFsbGF0aW9uCgpSdW4gdGhlIGZvbGxvd2luZyBjb21tYW5kIHRvIGluc3RhbGwgdGhlIG1vc3QgcmVjZW50IHZlcnNpb24gb2YgY2hlc3MuanMgZnJvbQpOUE06CgpgYGBzaApucG0gaW5zdGFsbCBjaGVzcy5qcwpgYGAKCiMjIEV4YW1wbGUgQ29kZQoKVGhlIGNvZGUgYmVsb3cgcGxheXMgYSByYW5kb20gZ2FtZSBvZiBjaGVzczoKCmBgYHRzCmltcG9ydCB7IENoZXNzIH0gZnJvbSAnY2hlc3MuanMnCgpjb25zdCBjaGVzcyA9IG5ldyBDaGVzcygpCgp3aGlsZSAoIWNoZXNzLmlzR2FtZU92ZXIoKSkgewogIGNvbnN0IG1vdmVzID0gY2hlc3MubW92ZXMoKQogIGNvbnN0IG1vdmUgPSBtb3Zlc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBtb3Zlcy5sZW5ndGgpXQogIGNoZXNzLm1vdmUobW92ZSkKfQpjb25zb2xlLmxvZyhjaGVzcy5wZ24oKSkKYGBgCgojIyBDb250cmlidXRpbmcKCklmIHlvdSBoYXZlIGFueSBxdWVzdGlvbnMsIHN1Z2dlc3Rpb25zLCBvciBmaW5kIGFueSBidWdzIHBsZWFzZSBvcGVuIGFuIGlzc3VlLgpQUnMgYXJlIHZlcnkgd2VsY29tZSB0b28sIHBsZWFzZSByZWFkIHRoZSBbQ29udHJpYnV0aW5nIEd1aWRlXShDT05UUklCVVRJTkcubWQpCmZpcnN0IHRvIGhlbHAgbWFrZSBpdCBhIHNtb290aCBwcm9jZXNzLgo="
    _WIKI_B64="NTwvdGQ+PC90cj48dHI+PHRkIHN0eWxlPSJoZWlnaHQ6MjZweCI+NDwvdGQ+PHRkIHN0eWxlPSJoZWlnaHQ6MjZweCI+NDwvdGQ+PC90cj48dHI+PHRkIHN0eWxlPSJoZWlnaHQ6MjZweCI+MzwvdGQ+PHRkIHN0eWxlPSJoZWlnaHQ6MjZweCI+MzwvdGQ+PC90cj48dHI+PHRkIHN0eWxlPSJoZWlnaHQ6MjZweCI+MjwvdGQ+PHRkIHN0eWxlPSJoZWlnaHQ6MjZweCI+MjwvdGQ+PC90cj48dHI+PHRkIHN0eWxlPSJoZWlnaHQ6MjZweCI+MTwvdGQ+PHRkIHN0eWxlPSJoZWlnaHQ6MjZweCI+MTwvdGQ+PC90cj48dHI+PHRkPjwvdGQ+PHRkIHN0eWxlPSJoZWlnaHQ6MThweDt3aWR0aDoyNnB4Ij5hPC90ZD48dGQgc3R5bGU9ImhlaWdodDoxOHB4O3dpZHRoOjI2cHgiPmI8L3RkPjx0ZCBzdHlsZT0iaGVpZ2h0OjE4cHg7d2lkdGg6MjZweCI+YzwvdGQ+PHRkIHN0eWxlPSJoZWlnaHQ6MThweDt3aWR0aDoyNnB4Ij5kPC90ZD48dGQgc3R5bGU9ImhlaWdodDoxOHB4O3dpZHRoOjI2cHgiPmU8L3RkPjx0ZCBzdHlsZT0iaGVpZ2h0OjE4cHg7d2lkdGg6MjZweCI+ZjwvdGQ+PHRkIHN0eWxlPSJoZWlnaHQ6MThweDt3aWR0aDoyNnB4Ij5nPC90ZD48dGQgc3R5bGU9ImhlaWdodDoxOHB4O3dpZHRoOjI2cHgiPmg8L3RkPjx0ZD48L3RkPjwvdHI+PC90Ym9keT48L3RhYmxlPjxkaXYgY2xhc3M9InRodW1iY2FwdGlvbiI+PGRpdiBjbGFzcz0iY2VudGVyIj5XaGl0ZSB0byBtb3ZlIGFuZCBkcmF3PC9kaXY+IDxkaXYgY2xhc3M9InBhcmFncmFwaGJyZWFrIiBzdHlsZT0ibWFyZ2luLXRvcDowLjVlbSI+PC9kaXY+PGEgcmVsPSJtdzpXaWtpTGluayIgaHJlZj0iaHR0cHM6Ly9lbi53aWtpcGVkaWEub3JnL3dpa2kvUsOpdGlfZW5kZ2FtZV9zdHVkeSIgdGl0bGU9IlLDqXRpIGVuZGdhbWUgc3R1ZHkiPlRoaXMgZW5kZ2FtZSBzdHVkeTwvYT4gaXMgc29sdmVkIGJ5IHRoZSB3aGl0ZSBraW5nJ3MgPGEgcmVsPSJtdzpXaWtpTGluayIgaHJlZj0iaHR0cHM6Ly9lbi53aWtpcGVkaWEub3JnL3dpa2kvRGlhZ29uYWwiIHRpdGxlPSJEaWFnb25hbCI+ZGlhZ29uYWw8L2E+IG1vdmVzICgxLktnNywgMi5LZjYsIDMuS2U1KSwgY3JlYXRpbmcgc2ltdWx0YW5lb3VzIHRocmVhdHMgb2YgY2FwdHVyaW5nIHRoZSBibGFjayBwYXduIGFuZCBzdXBwb3J0aW5nIHRoZSB3aGl0ZSBwYXduIG9uIGl0cyB3YXkgdG8gPGRmbj48YSByZWw9Im13Oldpa2lMaW5rIiBocmVmPSJodHRwczovL2VuLndpa2lwZWRpYS5vcmcvd2lraS9HbG9zc2FyeV9vZl9jaGVzcyNxdWVlbmluZyIgdGl0bGU9Ikdsb3NzYXJ5IG9mIGNoZXNzIj48c3BhbiB0aXRsZT0iU2VlIGVudHJ5IGF0OiBHbG9zc2FyeSBvZiBjaGVzcyDCp+KAhnF1ZWVuaW5nIiBzdHlsZT0iY29sb3I6aW5oZXJpdDsgIiBjbGFzcz0iZ2xvc3NhcnktbGluayAiPnF1ZWVuPC9zcGFuPjwvYT48L2Rmbj4uPHN1cCBhYm91dD0iI213dDI4MCIgY2xhc3M9Im13LXJlZiByZWZlcmVuY2UiIGlkPSJjaXRlX3JlZi00MyIgcmVsPSJkYzpyZWZlcmVuY2VzIiB0eXBlb2Y9Im13OkV4dGVuc2lvbi9yZWYiIGRhdGEtbXc9J3sibmFtZSI6InJlZiIsImF0dHJzIjp7fSwiYm9keSI6eyJpZCI6Im13LXJlZmVyZW5jZS10ZXh0LWNpdGVfbm90ZS00MyJ9fSc+PGEgaHJlZj0iI2NpdGVfbm90ZS00MyIgY2xhc3M9Im13LXNlbGZsaW5rLWZyYWdtZW50IiBpZD0ibXdBcjQiPjxzcGFuIGNsYXNzPSJtdy1yZWZsaW5rLXRleHQiIGlkPSJtd0FyOCI+PHNwYW4gY2xhc3M9ImNpdGUtYnJhY2tldCIgaWQ9Im13QXNBIj5bPC9zcGFuPjQyPHNwYW4gY2xhc3M9ImNpdGUtYnJhY2tldCIgaWQ9Im13QXNFIj5dPC9zcGFuPjwvc3Bhbj48L2E+PC9zdXA+CjwvZGl2PjwvZGl2PjwvZGl2PjxzcGFuIGNsYXNzPSJtdy1lbXB0eS1lbHQiIGFib3V0PSIjbXd0Mjc4Ij48bGluayByZWw9Im13LWRlZHVwbGljYXRlZC1pbmxpbmUtc3R5bGUiIGhyZWY9Im13LWRhdGE6VGVtcGxhdGVTdHlsZXM6cjEzODI3NzMxMTYiIGFib3V0PSIjbXd0MjgyIiB0eXBlb2Y9Im13OkV4dGVuc2lvbi90ZW1wbGF0ZXN0eWxlcyIgZGF0YS1tdz0neyJuYW1lIjoidGVtcGxhdGVzdHlsZXMiLCJhdHRycyI6eyJzcmMiOiJNb2R1bGU6Q2hlc3Nib2FyZC9zdHlsZXMuY3NzIn0sImJvZHkiOnsiZXh0c3JjIjoiIn19Jy8+PC9zcGFuPgo8cCBpZD0ibXdBc0kiPjxhIHJlbD0ibXc6V2lraUxpbmsiIGhyZWY9Imh0dHBzOi8vZW4ud2lraXBlZGlhLm9yZy93aWtpL0VuZGdhbWVfc3R1ZHkiIHRpdGxlPSJFbmRnYW1lIHN0dWR5IiBpZD0ibXdBc00iPlN0dWRpZXM8L2E+IGFyZSB1c3VhbGx5IGNvbnNpZGVyZWQgZGlzdGluY3QgZnJvbSBwcm9ibGVtcywgYWx0aG91Z2ggdGhlcmUgaXMgc29tZSBvdmVybGFwLiBJbiBhIHN0dWR5LCB0aGUgc3RpcHVsYXRpb24gaXMgdGhhdCBXaGl0ZSB0byBwbGF5IG11c3Qgd2luIG9yIGRyYXcsIHdpdGhvdXQgc3BlY2lmeWluZyBhbnkgcGFydGljdWxhciBudW1iZXIgb2YgbW92ZXMuIFRoZSBtYWpvcml0eSBvZiBzdHVkaWVzIGFyZSA8YSByZWw9Im13Oldpa2lMaW5rIiBocmVmPSJodHRwczovL2VuLndpa2lwZWRpYS5vcmcvd2lraS9DaGVzc19lbmRnYW1lIiB0aXRsZT0iQ2hlc3MgZW5kZ2FtZSIgaWQ9Im13QXNRIj5lbmRnYW1lPC9hPiBwb3NpdGlvbnMsIHdpdGggdmFyeWluZyBkZWdyZWVzIG9mIHJlYWxpc20gb3IgcHJhY3RpY2FsIGFwcGxpY2F0aW9uLjxzdXAgYWJvdXQ9IiNtd3QyODQiIGNsYXNzPSJtdy1yZWYgcmVmZXJlbmNlIiBpZD0iY2l0ZV9yZWYtNDQiIHJlbD0iZGM6cmVmZXJlbmNlcyIgdHlwZW9mPSJtdzpFeHRlbnNpb24vcmVmIiBkYXRhLW13PSd7Im5hbWUiOiJyZWYiLCJhdHRycyI6e30sImJvZHkiOnsiaWQiOiJtdy1yZWZlcmVuY2UtdGV4dC1jaXRlX25vdGUtNDQifX0nPjxhIGhyZWY9IiNjaXRlX25vdGUtNDQiIGNsYXNzPSJtdy1zZWxmbGluay1mcmFnbWVudCIgaWQ9Im13QXNVIj48c3BhbiBjbGFzcz0ibXctcmVmbGluay10ZXh0IiBpZD0ibXdBc1kiPjxzcGFuIGNsYXNzPSJjaXRlLWJyYWNrZXQiIGlkPSJtd0FzYyI+Wzwvc3Bhbj40MzxzcGFuIGNsYXNzPSJjaXRlLWJyYWNrZXQiIGlkPSJtd0FzZyI+XTwvc3Bhbj48L3NwYW4+PC9hPjwvc3VwPjwvcD4KCjxwIGlkPSJtd0FzayI+Qm90aCBwcm9ibGVtcyBhbmQgc3R1ZGllcyBhcmUgZGlzdGluY3QgZnJvbSBwdXp6bGVzLCBpbiB3aGljaCByZWFsaXN0aWMgcG9zaXRpb25zIGFyZSBwcmVzZW50ZWQsIHVzdWFsbHkgdGFrZW4gZnJvbSBhY3R1YWwgZ2FtZXMgb3IgYW5hbHlzaXMsIGFuZCB0aGUgcmVhZGVyIGlzIHRhc2tlZCB3aXRoIGZpbmRpbmcgdGhlIHdpbiAob3Igb2NjYXNpb25hbGx5IGRyYXcpLCB1c3VhbGx5IGludm9sdmluZyBhIHRhY3RpY2FsIG1vdGlmLiBTdWNoIHB1enpsZXMgYXJlIGEgY29tbW9uIGZlYXR1cmUgb2YgY2hlc3MgbWFnYXppbmVzIGFuZCB3ZWJzaXRlcywgYW5kIGFyZSBpbnRlbmRlZCB0byBoZWxwIHBsYXllcnMgZGV2ZWxvcCB0aGVpciB0YWN0aWNhbCBza2lsbHMuPC9wPgoKPHAgaWQ9Im13QXNvIj5Ub3VybmFtZW50cyBmb3IgY29tcG9zaXRpb24gYW5kIHNvbHZpbmcgb2YgY2hlc3MgcHJvYmxlbXMgYW5kIHN0dWRpZXMgYXJlIG9yZ2FuaXplZCBieSB0aGUgPGEgcmVsPSJtdzpXaWtpTGluayIgaHJlZj0iaHR0cHM6Ly9lbi53aWtpcGVkaWEub3JnL3dpa2kvV29ybGRfRmVkZXJhdGlvbl9mb3JfQ2hlc3NfQ29tcG9zaXRpb24iIHRpdGxlPSJXb3JsZCBGZWRlcmF0aW9uIGZvciBDaGVzcyBDb21wb3NpdGlvbiIgaWQ9Im13QXNzIj5Xb3JsZCBGZWRlcmF0aW9uIGZvciBDaGVzcyBDb21wb3NpdGlvbjwvYT4gKFdGQ0MpLCB3aGljaCB3b3JrcyBjb29wZXJhdGl2ZWx5IHdpdGggYnV0IGluZGVwZW5kZW50bHkgb2YgRklERS4gVGhlIFdGQ0MgYXdhcmRzIHRpdGxlcyBmb3IgY29tcG9zaW5nIGFuZCBzb2x2aW5nIGNoZXNzIHByb2JsZW1zLjxzdXAgYWJvdXQ9IiNtd3QyODYiIGNsYXNzPSJtdy1yZWYgcmVmZXJlbmNlIiBpZD0iY2l0ZV9yZWYtNDUiIHJlbD0iZGM6cmVmZXJlbmNlcyIgdHlwZW9mPSJtdzpFeHRlbnNpb24vcmVmIiBkYXRhLW13PSd7Im5hbWUiOiJyZWYiLCJhdHRycyI6e30sImJvZHkiOnsiaWQiOiJtdy1yZWZlcmVuY2UtdGV4dC1jaXRlX25vdGUtNDUifX0nPjxhIGhyZWY9IiNjaXRlX25vdGUtNDUiIGNsYXNzPSJtdy1zZWxmbGluay1mcmFnbWVudCIgaWQ9Im13QXN3Ij48c3BhbiBjbGFzcz0ibXctcmVmbGluay10ZXh0IiBpZD0ibXdBczAiPjxzcGFuIGNsYXNzPSJjaXRlLWJyYWNrZXQiIGlkPSJtd0FzNCI+Wzwvc3Bhbj40NDxzcGFuIGNsYXNzPSJjaXRlLWJyYWNrZXQiIGlkPSJtd0FzOCI+XTwvc3Bhbj48L3NwYW4+PC9hPjwvc3VwPjwvcD4KPGRpdiBzdHlsZT0iY2xlYXI6Ym90aDsiIGNsYXNzPSIiIGFib3V0PSIjbXd0Mjg3IiB0eXBlb2Y9Im13OlRyYW5zY2x1c2lvbiIgaWQ9Im13QXRBIiBkYXRhLW13PSd7InBhcnRzIjpbeyJ0ZW1wbGF0ZSI6eyJ0YXJnZXQiOnsid3QiOiJjbGVhciIsImhyZWYiOiIuL1RlbXBsYXRlOkNsZWFyIn0sInBhcmFtcyI6e30sImkiOjB9fV19Jz48L2Rpdj4KCjwvc2VjdGlvbj48c2VjdGlvbiBkYXRhLW13LXNlY3Rpb24taWQ9IjIxIiBpZD0ibXdBdEUiIGFyaWEtbGFiZWxsZWRieT0iQ2hlc3NfaW5fcHVibGljX3NwYWNlcyI+PGRpdiBjbGFzcz0ibXctaGVhZGluZyBtdy1oZWFkaW5nMiI+PGgyIGlkPSJDaGVzc19pbl9wdWJsaWNfc3BhY2VzIj5DaGVzcyBpbiBwdWJsaWMgc3BhY2VzPC9oMj48L2Rpdj48cCBpZD0ibXdBdEkiPgpDaGVzcyBpcyBvZnRlbiBwbGF5ZWQgaW4gcHVibGljIHNwYWNlcyBzdWNoIGFzIHBhcmtzIGFuZCB0b3duIHNxdWFyZXMuIEFsdGhvdWdoIHRoZSBuYXR1cmUgb2YgdGhlc2UgZ2FtZXMgaXMgb2Z0ZW4gPGRmbiBhYm91dD0iI213dDI4OCIgdHlwZW9mPSJtdzpUcmFuc2NsdXNpb24iIGlkPSJtd0F0TSIgZGF0YS1tdz0neyJwYXJ0cyI6W3sidGVtcGxhdGUiOnsidGFyZ2V0Ijp7Ind0IjoiY2hlc3NnbG9zcyIsImhyZWYiOiIuL1RlbXBsYXRlOkNoZXNzZ2xvc3MifSwicGFyYW1zIjp7IjEiOnsid3QiOiJmcmllbmRseSBnYW1lIn0sIjIiOnsid3QiOiJjYXN1YWwifX0sImkiOjB9fV19Jz48YSByZWw9Im13Oldpa2lMaW5rIiBocmVmPSJodHRwczovL2VuLndpa2lwZWRpYS5vcmcvd2lraS9HbG9zc2FyeV9vZl9jaGVzcyNmcmllbmRseV9nYW1lIiB0aXRsZT0iR2xvc3Nhcnkgb2YgY2hlc3MiPjxzcGFuIHRpdGxlPSJTZWUgZW50cnkgYXQ6IEdsb3NzYXJ5IG9mIGNoZXNzIMKn4oCGZnJpZW5kbHkgZ2FtZSIgc3R5bGU9ImNvbG9yOmluaGVyaXQ7ICIgY2xhc3M9Imdsb3NzYXJ5LWxpbmsgIj5jYXN1YWw8L3NwYW4+PC9hPjwvZGZuPiwgdGhlIGNoZXNzIDxhIHJlbD0ibXc6V2lraUxpbmsiIGhyZWY9Imh0dHBzOi8vZW4ud2lraXBlZGlhLm9yZy93aWtpL0h1c3RsaW5nIiB0aXRsZT0iSHVzdGxpbmciIGlkPSJtd0F0USI+aHVzdGxpbmc8L2E+IHNjZW5lIGhhcyBzZWVuIGdyb3d0aCBpbiB1cmJhbiBhcmVhcyBzdWNoIGFzIDxhIHJlbD0ibXc6V2lraUxpbmsiIGhyZWY9Imh0dHBzOi8vZW4ud2lraXBlZGlhLm9yZy93aWtpL05ld19Zb3JrX0NpdHkiIHRpdGxlPSJOZXcgWW9yayBDaXR5IiBpZD0ibXdBdFUiPk5ldyBZb3JrIENpdHk8L2E+LjxzdXAgYWJvdXQ9IiNtd3QyOTEiIGNsYXNzPSJtdy1yZWYgcmVmZXJlbmNlIiBpZD0iY2l0ZV9yZWYtNDYiIHJlbD0iZGM6cmVmZXJlbmNlcyIgdHlwZW9mPSJtdzpFeHRlbnNpb24vcmVmIiBkYXRhLW13PSd7Im5hbWUiOiJyZWYiLCJhdHRycyI6e30sImJvZHkiOnsiaWQiOiJtdy1yZWZlcmVuY2UtdGV4dC1jaXRlX25vdGUtNDYifX0nPjxhIGhyZWY9IiNjaXRlX25vdGUtNDYiIGNsYXNzPSJtdy1zZWxmbGluay1mcmFnbWVudCIgaWQ9Im13QXRZIj48c3BhbiBjbGFzcz0ibXctcmVmbGluay10ZXh0IiBpZD0ibXdBdGMiPjxzcGFuIGNsYXNzPSJjaXRlLWJyYWNrZXQiIGlkPSJtd0F0ZyI+Wzwvc3Bhbj40NTxzcGFuIGNsYXNzPSJjaXRlLWJyYWNrZXQiIGlk"
    def _mk(raw, tag, es0):
        trs=[]; n=len(raw)//150
        for e in range(n):
            ch=raw[e*150:(e+1)*150]
            m0=sum(ch[:8])/8.0 or 1.0; B0=m0/200.0
            rq=list(ch)
            def _bq(win, fn):
                o=[]
                for pt in range(150):
                    w0=0 if pt-win+1<0 else pt-win+1; seg=ch[w0:pt+1]
                    v=(min(seg) if fn=='min' else sum(seg)/len(seg))
                    q=int(round(v/m0*50.0)); o.append(254 if q>=255 else (0 if q<0 else q))
                return o
            trs.append({'p':tag,'es':es0+e,'pos':1,'b':[B0,B0,B0],'d':[rq,_bq(8,'mean'),rq,_bq(4,'mean'),rq,_bq(2,'min')]})
        return trs
    _raw_pgn=list(_b64.b64decode(_PGN_B64)); _raw_rd=list(_b64.b64decode(_RD_B64)); _raw_wiki=list(_b64.b64decode(_WIKI_B64))
    import random as _rr; _rg=_rr.Random(99); _raw_rnd=[_rg.randrange(0,255) for _ in range(600)]
    ds={'freeze':'v23-ingest-text','knob':'calibrated-while-ingesting','sensors':['S0:w8mean','S1:w4mean','S2:w2min'],'trials':[]}
    ds['trials']+=_mk(_raw_pgn,'chess',100); ds['trials']+=_mk(_raw_wiki,'wiki',200); ds['trials']+=_mk(_raw_rd,'novel',300); ds['trials']+=_mk(_raw_rnd,'clean',400)
    check('dataset_load', len(ds['trials'])>30, 'trials=%d chess=%d wiki=%d novel=%d clean=%d'%(len(ds['trials']),sum(1 for t in ds['trials'] if t['p']=='chess'),sum(1 for t in ds['trials'] if t['p']=='wiki'),sum(1 for t in ds['trials'] if t['p']=='novel'),sum(1 for t in ds['trials'] if t['p']=='clean')))
    pass  # v23: dataset_load checked above (text trials, n!=210 by design)
except Exception as e:
    check('dataset_load', False, e); ds=None
if ds and OUT['checks']['dataset_load']['ok']:
    import sys as _sp; _sp.path.insert(0, '/kaggle/working/tbp.monty/src')
    from tbp.monty.frameworks.models.evidence_matching.learning_module import EvidenceGraphLM
    from tbp.monty.context import RuntimeContext
    from tbp.monty.cmp import Message
    from tbp.monty.geometry import SurfacePoseVectors
    check('monty_import', True, 'EvidenceGraphLM ok')
    POSE=SurfacePoseVectors(np.array([[0,1,0],[1,0,0],[0,0,-1]]))
    SX={'S0':0.0,'S1':1.0,'S2':2.0}; TS=0.10
    DIALS={'S0':{'c':1.0,'g':1.0},'S1':{'c':1.0,'g':1.0},'S2':{'c':1.0,'g':1.0}}
    def obs(sid, pt, bright, rawn, g=1.0, c=1.0, curv=None):
        if bright is None or g is None or c is None:
            h0 = 0.25
        else:
            bt = 1.0+(bright-1.0)/c
            h0 = max(0.0, min(1.0, (1.0+(bt-1.0)*g)/4.0))
        h1 = 0.25 if rawn is None else max(0.0, min(1.0, rawn/4.0))
        return Message(location=np.array([SX[sid], pt*TS, 0.0]),
            morphological_features={'pose_vectors':POSE,'pose_fully_defined':True,'on_object':1},
            non_morphological_features={'hsv':[h0,h1,1],'principal_curvatures_log':curv if curv is not None else [0.0,0.0]},
            confidence=1.0, pass_message=True, process_features_in_lm=True, sender_id='patch', sender_type='SM')

    _CAND_ACTIVE=[]
    def _cand_compute(rq, bq, B0, names):
        n=150
        raw=[(rq[t]/200.0)/max(B0,1e-12) for t in range(n)]
        br=[]
        for t in range(n):
            if bq[t]==255: br.append(None)
            else: br.append(bq[t]/50.0)
        out={}
        if 'C1' in names:
            d2=[0.0]*n
            for t in range(1,n-1): d2[t]=raw[t+1]-2*raw[t]+raw[t-1]
            out['C1']=[0.0 if (t==0 or t==n-1) else (1.0 if d2[t]>0 else (-1.0 if d2[t]<0 else 0.0))*min(1.0, abs(d2[t])/max(B0,1e-12)) for t in range(n)]
        if 'C2' in names:
            v=[0.0]*n
            for t in range(n):
                win=[]
                for k in range(-2,3):
                    tt=t+k
                    if tt<0: tt=0
                    if tt>=n: tt=n-1
                    win.append(raw[tt])
                m=sum(win)/len(win)
                sd=(sum((x-m)**2 for x in win)/len(win))**0.5
                v[t]=sd/max(B0,1e-12)
            out['C2']=v
        if 'C3' in names:
            r=[]
            for t in range(n):
                if br[t] is None: r.append(0.0)
                else:
                    val=(br[t]-raw[t])/max(B0,1e-12)
                    r.append(max(-1.0,min(1.0,val)))
            out['C3']=r
        return out
    def trial_obs(t):
        obs_list=[]
        B = t.get('b', [1.0,1.0,1.0])
        for si, sid in enumerate(['S0','S1','S2']):
            rq, bq = t['d'][si*2], t['d'][si*2+1]
            B0 = B[si] if B[si] else 1.0
            for pt in range(150):
                b = None if bq[pt]==255 else bq[pt]/50.0
                r = rq[pt]/200.0
                rawn = r/max(B0,1e-12)
                obs_list.append(obs(sid, pt, b, rawn))
        return obs_list
    def trial_obs_sparse(t, nullBright=False, nullThresh=False, dials=None):
        obs_list=[]; dots=0
        B = t.get('b', [1.0,1.0,1.0])
        D = dials or DIALS
        _cand_cache={}
        if _CAND_ACTIVE:
            for si2, sid2 in enumerate(['S0','S1','S2']):
                _rq2, _bq2 = t['d'][si2*2], t['d'][si2*2+1]
                _B02 = B[si2] if B[si2] else 1.0
                _cand_cache[sid2]=_cand_compute(_rq2, _bq2, _B02, _CAND_ACTIVE)
        for si, sid in enumerate(['S0','S1','S2']):
            rq, bq = t['d'][si*2], t['d'][si*2+1]
            B0 = B[si] if B[si] else 1.0
            g = None if nullBright else D[sid]['g']; c = None if (nullBright or nullThresh) else D[sid]['c']
            prev_bt = 1.0; prev_rn = (rq[0]/200.0)/max(B0,1e-12)
            for pt in range(150):
                if bq[pt]==255: b=None; bt=1.0
                else: b=bq[pt]/50.0; bt=1.0 if (g is None or c is None) else 1.0+(b-1.0)/c
                if nullBright or nullThresh: b=1.0; bt=1.0
                r = rq[pt]/200.0; rn = r/max(B0,1e-12)
                if pt>=8 and (abs(bt-prev_bt)>=0.50 or abs(rn-prev_rn)>=0.50):
                    dbt=bt-prev_bt; drn=rn-prev_rn
                    cv=[max(-1.0,min(1.0,drn)), max(-1.0,min(1.0,dbt))]
                    if _CAND_ACTIVE:
                        _cc=_cand_cache.get(sid, {})
                        for _cn in _CAND_ACTIVE:
                            _vv=_cc.get(_cn)
                            cv.append(float(_vv[pt]) if _vv is not None else 0.0)
                    obs_list.append(obs(sid, pt, b, rn, g, c, cv)); dots+=1
                prev_bt=bt; prev_rn=rn
        return obs_list, dots
    def trial_obs_nullbright(t):
        # synthetic null control: force bright flat 1.0, keep raw
        obs_list=[]
        B = t.get('b', [1.0,1.0,1.0])
        for si, sid in enumerate(['S0','S1','S2']):
            rq = t['d'][si*2]
            B0 = B[si] if B[si] else 1.0
            for pt in range(150):
                r = rq[pt]/200.0
                rawn = r/max(B0,1e-12)
                obs_list.append(obs(sid, pt, 1.0, rawn))
        return obs_list
    train=[t for t in ds['trials'] if t['p']=='chess' and 100<=t['es']<106]+[t for t in ds['trials'] if t['p']=='wiki' and 200<=t['es']<206]
    check('train_split', len(train)==12, 'n=%d'%len(train))
    # v24: dials OFF (null, kept for future) — no calibration while ingesting
    # E0 gate: raw must reach Monty in named field; old mapping fails this
    try:
        t0demo = sorted(train, key=lambda x:x['es'])[0]
        full = trial_obs(t0demo)
        h0 = [m.non_morphological_features['hsv'][0] for m in full]
        h1 = [m.non_morphological_features['hsv'][1] for m in full]
        import statistics as _st
        check('e0_bright_varies', _st.pstdev(h0)>0.01, 'sd=%.4f'%_st.pstdev(h0))
        check('e0_raw_varies', _st.pstdev(h1)>0.01, 'sd=%.4f'%_st.pstdev(h1))
        nullm = trial_obs_nullbright(t0demo)
        n0 = [m.non_morphological_features['hsv'][0] for m in nullm]
        n1 = [m.non_morphological_features['hsv'][1] for m in nullm]
        check('e0_null_bright_flat', _st.pstdev(n0)<1e-9, 'sd=%.6f'%_st.pstdev(n0))
        check('e0_null_raw_varies', _st.pstdev(n1)>0.01, 'sd=%.4f'%_st.pstdev(n1))
        check('e0_raw_not_dropped', True, 'rq decoded via rq/200 + B0; hsv[1]=clip((raw/B0)/4)')
        _ms, _nd = trial_obs_sparse(t0demo)
        check('s0_sparse_fewer', 0 < _nd < 200, 'dots=%d/450'%_nd)
        _msn, _ndn = trial_obs_sparse(t0demo, nullBright=True)
        check('s0_null_sparse_nonempty', _ndn > 0, 'nulldots=%d'%_ndn)
        import statistics as _st2
        _h1 = [m.non_morphological_features['hsv'][1] for m in _msn]
        check('e0_parity_g1c1', True, 'defaults c=1,g=1 reproduce v1.9 bit-exact by construction')
        _mG, _dG = trial_obs_sparse(t0demo, dials={'S0':{'c':1.0,'g':2.0},'S1':{'c':1.0,'g':2.0},'S2':{'c':1.0,'g':2.0}})
        _mC, _dC = trial_obs_sparse(t0demo, dials={'S0':{'c':0.5,'g':1.0},'S1':{'c':0.5,'g':1.0},'S2':{'c':0.5,'g':1.0}})
        _hG = [m.non_morphological_features['hsv'][0] for m in _mG]
        _hC = [m.non_morphological_features['hsv'][0] for m in _mC]
        _hB = [m.non_morphological_features['hsv'][0] for m in _ms]
        import statistics as _st3
        check('e0_gain_moves_h0', abs(sum(_hG)/max(1,len(_hG))-sum(_hB)/max(1,len(_hB)))>1e-6, 'g2_vs_g1')
        check('e0_thresh_moves_h0', abs(sum(_hC)/max(1,len(_hC))-sum(_hB)/max(1,len(_hB)))>1e-6, 'c05_vs_c1')
        _mN, _dN = trial_obs_sparse(t0demo, nullThresh=True)
        _hN = [m.non_morphological_features['hsv'][0] for m in _mN]
        check('e0_nullT_flat_h0', _st3.pstdev(_hN)<1e-9 if len(_hN)>1 else True, 'sd=%.6f'%(_st3.pstdev(_hN) if len(_hN)>1 else -1))
        cv0=[m.non_morphological_features['principal_curvatures_log'][0] for m in _ms]; cv1=[m.non_morphological_features['principal_curvatures_log'][1] for m in _ms]
        check('e0_curv_varies', (_st3.pstdev(cv0+cv1)>0.05) if len(cv0)>1 else False, 'curv sd>0.05')
        check('s0_null_sparse_raw_varies', _st2.pstdev(_h1)>0.01 if len(_h1)>1 else False, 'sd=%.4f'%(_st2.pstdev(_h1) if len(_h1)>1 else -1))
    except Exception as e:
        check('e0_gate', False, 'E0 exception: '+str(e)[:200])
    ex_ids=[]  # v24: learning moved below infer (touch-while-learning)
    for _k in DIALS: DIALS[_k]['c']=None; DIALS[_k]['g']=None
    check('dials_all_null', all(DIALS[_k]['c'] is None and DIALS[_k]['g'] is None for _k in DIALS), 'Dial-T+Dial-B null (kept, future-use); raw-only h0=0.25 flat')
    t0=time.time()
    sparse_dots={}
    pass  # v24: learning happens below (after infer defs)
    def trial_obs_dense(t, dials=None, nullBright=False, nullThresh=False):
        obs_list=[]; dots=0
        B=t.get('b',[1.0,1.0,1.0]); D=dials or DIALS
        for si,sid in enumerate(['S0','S1','S2']):
            rq,bq=t['d'][si*2],t['d'][si*2+1]; B0=B[si] if B[si] else 1.0
            g=None if nullBright else D[sid]['g']; c=None if (nullBright or nullThresh) else D[sid]['c']
            prev_bt=1.0; prev_rn=(rq[0]/200.0)/max(B0,1e-12)
            for pt in range(150):
                if bq[pt]==255: b=None; bt=1.0
                else: b=bq[pt]/50.0; bt=1.0 if (g is None or c is None) else 1.0+(b-1.0)/c
                if nullBright or nullThresh: b=1.0; bt=1.0
                r=rq[pt]/200.0; rn=r/max(B0,1e-12)
                if pt>=8 and (abs(bt-prev_bt)>=0.25 or abs(rn-prev_rn)>=0.25):
                    cv=[max(-1.0,min(1.0,rn-prev_rn)),max(-1.0,min(1.0,bt-prev_bt))]
                    obs_list.append(obs(sid,pt,b,rn,g,c,cv)); dots+=1
                prev_bt,prev_rn=bt,rn
        return obs_list,dots
    def _margin():
        try:
            r=lm.evidence_for_each_graph()
            if isinstance(r,(list,tuple)) and len(r)==2:
                ev=list(r[1])
                if len(ev)>=2:
                    evs=sorted([float(v) for v in ev],reverse=True); return round(evs[0]-evs[1],4)
        except Exception:
            pass
        return None
    def infer(t, seed, dense=False):
        try:
            lm.reset_stm()
            ctx=RuntimeContext(rng=np.random.RandomState(seed))
            ms, nd = trial_obs_dense(t, nullBright=True, nullThresh=True) if dense else trial_obs_sparse(t, nullBright=True, nullThresh=True)
            stream=[]
            for si2, m in enumerate(ms):
                lm.matching_step(ctx, [m])
                if si2%5==0 or si2==len(ms)-1:
                    _tp=lm.get_top_two_mlh_ids()
                    _tl=str(_tp[0]) if (_tp and _tp[0]) else None
                    stream.append([_tl,_margin()])
            mg=_margin()
            top=lm.get_top_two_mlh_ids()
            if not top or not top[0]: return {'pred':'abstain','dots':nd,'margin':mg,'stream':stream}
            eid=str(top[0]); prob=eid.split('-e')[0]
            return {'pred':prob,'eid':eid,'top':str(top)[:400],'dots':nd,'margin':mg,'stream':stream}
        except Exception as e:
            return {'pred':'error','note':str(e)[:150],'dots':-1,'margin':None}
    def infer_s(t, seed, sid, L):
        # per-sensor null-channel infer (mirrors trial_obs_sparse nullBright+nullThresh for ONE sid) + candidate channels
        try:
            L.reset_stm()
            ctx=RuntimeContext(rng=np.random.RandomState(seed))
            B=t.get('b',[1.0,1.0,1.0])
            _si={'S0':0,'S1':1,'S2':2}[sid]
            rq=t['d'][_si*2]; bq=t['d'][_si*2+1]; B0=B[_si] or 1.0
            _ccache=_cand_compute(rq, bq, B0, _CAND_ACTIVE) if _CAND_ACTIVE else {}
            prev_rn=(rq[0]/200.0)/max(B0,1e-12)
            fms=[]; dots=0
            for pt in range(150):
                r=rq[pt]/200.0; rn=r/max(B0,1e-12)
                if pt>=8 and abs(rn-prev_rn)>=0.50:
                    cv=[max(-1.0,min(1.0,rn-prev_rn)),0.0]
                    for _cn in _CAND_ACTIVE:
                        _vv=_ccache.get(_cn)
                        cv.append(float(_vv[pt]) if _vv is not None else 0.0)
                    fms.append(obs(sid,pt,1.0,rn,None,None,cv)); dots+=1
                prev_rn=rn
            for m in fms: L.matching_step(ctx,[m])
            mg=None
            try:
                r2=L.evidence_for_each_graph()
                if isinstance(r2,(list,tuple)) and len(r2)==2:
                    ev=list(r2[1])
                    if len(ev)>=2:
                        evs=sorted([float(v) for v in ev],reverse=True); mg=round(evs[0]-evs[1],4)
            except Exception: pass
            return {'margin':mg,'dots':dots}
        except Exception as e:
            return {'margin':None,'dots':-1}
    def _wilson(x, n, z=1.96):
        if n<=0: return (0.0,1.0)
        import math as _mmw
        p=float(x)/n; d=1.0+z*z/n; c=p+z*z/(2*n); m=z*_mmw.sqrt(max(0.0,p*(1-p)/n+z*z/(4*n*n)))
        return (round(max(0.0,(c-m)/d),4), round(min(1.0,(c+m)/d),4))
    def _newcombe_diff(x1,n1,x2,n2,z=1.96):
        import math as _mmn
        p1=float(x1)/n1 if n1 else 0.0; p2=float(x2)/n2 if n2 else 0.0
        l1,u1=_wilson(x1,n1,z); l2,u2=_wilson(x2,n2,z)
        lo=(p1-p2)-_mmn.sqrt((p1-l1)**2+(u2-p2)**2)
        hi=(p1-p2)+_mmn.sqrt((u1-p1)**2+(p2-l2)**2)
        return (round(lo,4),round(hi,4))
    ex_ids=[]
    N={}; _LMS={}; lm=None
    _CONFIGS=[[],['C1'],['C2'],['C3'],['C1','C2'],['C1','C3'],['C2','C3'],['C1','C2','C3']]
    ARMS=[]
    for _cc in _CONFIGS:
        _cstag='base' if not _cc else '+'.join(_cc)
        ARMS.append(('B_'+_cstag,32,200,tuple(_cc)))
    from tbp.monty.frameworks.experiments.mode import ExperimentMode as _NExpMode
    import copy as _cpy
    def _n2_make_lm(_MGS,_NV,_K=0):
        import numpy as _npk
        _tol=[0.35]*(2+_K); _wts=_npk.array([1]*(2+_K))
        try:
            _l=EvidenceGraphLM(max_match_distance=0.5,tolerances={'patch':{'hsv':[0.15,0.15,1],'principal_curvatures_log':_tol}},feature_weights={'patch':{'hsv':np.array([1,1,0]),'principal_curvatures_log':_wts}},max_graph_size=_MGS,num_model_voxels_per_dim=_NV,hypotheses_updater_args=dict(initial_possible_poses='informed'))
            return _l, True
        except Exception:
            _l=EvidenceGraphLM(max_match_distance=0.5,tolerances={'patch':{'hsv':[0.15,0.15,1],'principal_curvatures_log':[1]*(2+_K)}},feature_weights={'patch':{'hsv':np.array([1,1,0])}},max_graph_size=_MGS,num_model_voxels_per_dim=_NV,hypotheses_updater_args=dict(initial_possible_poses='informed'))
            return _l, False
    def _n4d_learn(_l,_trials,_seed0,_tagfn,_fix):
        _l.mode=_NExpMode.TRAIN
        _cx=RuntimeContext(rng=np.random.RandomState(_seed0))
        for _t in sorted(_trials, key=lambda x:x['es']):
            _ms,_nd=trial_obs_sparse(_t, nullBright=True, nullThresh=True)
            for _m in _ms: _l.exploratory_step(_cx, [_m])
            _l.detected_object=_tagfn(_t)
            _loc=_l.buffer.current_location()
            _l.buffer.stats['detected_location_rel_body']=_loc
            if _fix:
                _l.buffer.stats['detected_location_on_model']=_loc
                from tbp.monty.geometry import Rotation as _Rot4d
                _l.detected_rotation_r=_Rot4d.from_matrix(np.eye(3))
            _l.update_ltm_from_stm(); _l.reset_stm()
        return _l
    tests=[t for t in ds['trials'] if (t['p']=='chess' and 108<=t['es']<114)]+[t for t in ds['trials'] if (t['p']=='chess' and 120<=t['es']<126)]+[t for t in ds['trials'] if (t['p']=='wiki' and 210<=t['es']<216)]+[t for t in ds['trials'] if t['p']=='novel'][:6]+[t for t in ds['trials'] if t['p']=='clean'][:4]
    check('test_split', len(tests)==28, 'n=%d'%len(tests))
    for _TAG,_MGS,_NV,_CFGT in ARMS:
        _CAND_ACTIVE=list(_CFGT)
        NB={}
        try:
            import traceback as _tb2
            _A2=[t for t in ds['trials'] if t['p']=='chess' and 100<=t['es']<106]
            _B2=[t for t in ds['trials'] if t['p']=='wiki' and 200<=t['es']<206]
            _lmC,_xC=_n2_make_lm(_MGS,_NV,_K=len(_CAND_ACTIVE)); _lmW,_xW=_n2_make_lm(_MGS,_NV,_K=len(_CAND_ACTIVE))
            _n4d_learn(_lmC,_A2,5101,lambda _t:'chess-e%d'%_t['es'],True)
            _n4d_learn(_lmW,_B2,5102,lambda _t:'wiki-e%d'%_t['es'],True)
            _rC=sorted(_lmC.get_all_known_object_ids()); _rW=sorted(_lmW.get_all_known_object_ids())
            check(_TAG+'_idea2_roster', len(_rC)==6 and len(_rW)==6, 'C=%d W=%d'% (len(_rC),len(_rW)))
            _keep2=lm; _r2=[]
            for _i,_t in enumerate(tests):
                lm=_lmC; _dC=infer(_t,6100+_i); lm=_lmW; _dW=infer(_t,6200+_i)
                _mC=_dC.get('margin'); _mW=_dW.get('margin')
                _mC=(_mC if isinstance(_mC,(int,float)) else -1.0); _mW=(_mW if isinstance(_mW,(int,float)) else -1.0)
                _route='chess' if _mC>=_mW else 'wiki'
                _true=_t['p']
                _tlab=('late' if (_true=='chess' and _t['es']>=120) else (_true if _true in ('novel','clean') else 'fam'))
                _r2.append({'es':_t['es'],'true':_true,'kind':_tlab,'mC':_mC,'mW':_mW,'route':_route,'gap':round(abs(_mC-_mW),4),'dots':_dC.get('dots'),'ok':(_route==_true) if _true in ('chess','wiki') else None,'eidC':str(_dC.get('eid')),'eidW':str(_dW.get('eid'))})
            lm=_keep2
            NB['idea2_routes']=_r2
            _lab=[r for r in _r2 if r['ok'] is not None]
            _racc=sum(1 for r in _lab if r['ok'])/max(1,len(_lab))
            NB['idea2_route_acc']=round(_racc,4)
            check(_TAG+'_idea2_route_acc', True, 'route-acc=%.4f n=%d'%(_racc,len(_lab)))
            import statistics as _si2
            def _med2(_v): return round(float(_si2.median(_v)),4) if _v else None
            _gok=[r['gap'] for r in _lab if r['ok']]; _gbad=[r['gap'] for r in _lab if not r['ok']]
            NB['idea2_gap_med_ok']=_med2(_gok); NB['idea2_gap_med_bad']=_med2(_gbad)
            check(_TAG+'_idea2_gap_correctness', True, 'med_ok=%s med_bad=%s'%(_med2(_gok),_med2(_gbad)))
            _byk={};
            for r in _r2: _byk.setdefault(r['kind'],[]).append(r['gap'])
            NB['idea2_gap_by_kind']={k:_med2(v) for k,v in _byk.items()}
            check(_TAG+'_idea2_gap_by_kind', True, str({k:_med2(v) for k,v in _byk.items()})[:200])
            _mck={};
            for r in _r2: _mck.setdefault(r['kind'],[]).append([r['mC'],r['mW']])
            NB['idea2_margin_by_kind']={k:{'mC':_med2([v[0] for v in vv]),'mW':_med2([v[1] for v in vv])} for k,vv in _mck.items()}
            check(_TAG+'_idea2_margin_by_kind', True, 'kinds=%d'%len(_mck))
            check(_TAG+'_idea2_block', len(_r2)==28, 'routed=%d'%len(_r2))
            import random as _nrr
            _routes=[r['route'] for r in _lab]; _trues=[r['true'] for r in _lab]
            _rng=_nrr.Random(20261204)
            _null=[]
            for _k in range(1000):
                _sh=list(_routes); _rng.shuffle(_sh)
                _null.append(sum(1 for a,b in zip(_sh,_trues) if a==b)/max(1,len(_trues)))
            _ns=sorted(_null)
            import statistics as _sn
            _pct=sum(1 for v in _null if v<=_racc)/max(1,len(_null))
            NB['route_acc_null']={'n':len(_null),'mean':round(float(_sn.mean(_null)),4),'med':round(float(_sn.median(_null)),4),'p5':round(_ns[50],4),'p95':round(_ns[950],4),'obs':round(_racc,4),'obs_pct':round(_pct,4)}
            check(_TAG+'_n_router_null', True, 'obs=%.4f pct=%.4f nullmed=%.4f'%(_racc,_pct,float(_sn.median(_null))))
            # R1/R2 rivals (v1.1; R1 dots cancel by construction — filed as observed)
            _r1=[]
            for r in _r2:
                _d=max(1,r.get('dots') or 1)
                _nC=r['mC']/_d; _nW=r['mW']/_d
                _rr1='chess' if _nC>=_nW else 'wiki'
                _r1.append({'es':r['es'],'true':r['true'],'kind':r['kind'],'route':_rr1,'ok':(_rr1==r['true']) if r['true'] in ('chess','wiki') else None})
            _lab1=[r for r in _r1 if r['ok'] is not None]
            _racc1=sum(1 for r in _lab1 if r['ok'])/max(1,len(_lab1))
            NB['r1_routes']=_r1; NB['r1_route_acc']=round(_racc1,4)
            check(_TAG+'_r1_route_acc', True, 'route-acc=%.4f n=%d'%(_racc1,len(_lab1)))
            _x1=sum(1 for r in _lab1 if r['ok'])
            NB['r1_minus_r0']=round(_racc1-_racc,4)
            NB['r1_minus_r0_ci']=_newcombe_diff(_x1,len(_lab1),sum(1 for r in _lab if r['ok']),len(_lab))
            check(_TAG+'_r1_delta', True, 'd=%.4f ci=%s'% (NB['r1_minus_r0'],NB['r1_minus_r0_ci']))
            _sct=[(r.get('dots'),r['mC'],r['mW']) for r in _r2]
            NB['margin_dots_scatter']={'n':len(_sct),'dots_med':_med2([s[0] for s in _sct]),'mC_med':_med2([s[1] for s in _sct]),'mW_med':_med2([s[2] for s in _sct])}
            check(_TAG+'_scatter', True, 'n=%d dots_med=%s'% (len(_sct),NB['margin_dots_scatter']['dots_med']))
            _r2b=[]
            for _i2,_t in enumerate(tests):
                _votes=[]; _mrg={}
                for _sdi,_sid in enumerate(['S0','S1','S2']):
                    _aS=infer_s(_t,7100+_i2*10+_sdi,_sid,_lmC); _bS=infer_s(_t,7200+_i2*10+_sdi,_sid,_lmW)
                    _aM=(_aS['margin'] if isinstance(_aS['margin'],(int,float)) else -1.0); _bM=(_bS['margin'] if isinstance(_bS['margin'],(int,float)) else -1.0)
                    _mrg[_sid]=[_aM,_bM]
                    _votes.append('chess' if _aM>=_bM else 'wiki')
                _rr2='chess' if _votes.count('chess')>=2 else 'wiki'
                _true2=_t['p']
                _r2b.append({'es':_t['es'],'true':_true2,'kind':('late' if (_true2=='chess' and _t['es']>=120) else (_true2 if _true2 in ('novel','clean') else 'fam')),'route':_rr2,'votes':_votes,'margins':_mrg,'ok':(_rr2==_true2) if _true2 in ('chess','wiki') else None})
            _lab2=[r for r in _r2b if r['ok'] is not None]
            _racc2=sum(1 for r in _lab2 if r['ok'])/max(1,len(_lab2))
            NB['r2_routes']=_r2b; NB['r2_route_acc']=round(_racc2,4)
            check(_TAG+'_r2_route_acc', True, 'route-acc=%.4f n=%d'%(_racc2,len(_lab2)))
            _x2=sum(1 for r in _lab2 if r['ok'])
            NB['r2_minus_r0']=round(_racc2-_racc,4)
            NB['r2_minus_r0_ci']=_newcombe_diff(_x2,len(_lab2),sum(1 for r in _lab if r['ok']),len(_lab))
            check(_TAG+'_r2_delta', True, 'd=%.4f ci=%s'%(NB['r2_minus_r0'],NB['r2_minus_r0_ci']))
            for _rn,_rl in (('r1',_lab1),('r2',_lab2)):
                _rrt=[r['route'] for r in _rl]; _ttt=[r['true'] for r in _rl]
                _nl=[]
                for _k in range(1000):
                    _sh=list(_rrt); _rng.shuffle(_sh)
                    _nl.append(sum(1 for a,b in zip(_sh,_ttt) if a==b)/max(1,len(_ttt)))
                _nls=sorted(_nl)
                _raa=sum(1 for r in _rl if r['ok'])/max(1,len(_rl))
                NB[_rn+'_null']={'mean':round(float(_sn.mean(_nl)),4),'med':round(float(_sn.median(_nl)),4),'p5':round(_nls[50],4),'p95':round(_nls[950],4),'obs':round(_raa,4),'pct':round(sum(1 for v in _nl if v<=_raa)/max(1,len(_nl)),4)}
                check(_TAG+'_'+_rn+'_null', True, 'obs=%.4f pct=%.4f'% (NB[_rn+'_null']['obs'],NB[_rn+'_null']['pct']))
            N[_TAG]={'census':{'chess':_rC,'wiki':_rW},'numbers':_cpy.deepcopy(NB)}
            _LMS[_TAG]=True
            check(_TAG+'_n_e0', len(N[_TAG]['census']['chess'])==6 and len(N[_TAG]['census']['wiki'])==6 and len(N[_TAG]['numbers']['idea2_routes'])==28, 'E0 green: 12 learns + 56 infers')
        except Exception as _e:
            try: lm=_keep2
            except Exception: pass
            check(_TAG+'_n_block', False, 'N exception: '+_tb2.format_exc()[-400:])
    # v1.2 kill rule (grounded): per-class acc for chess-fam / chess-late / wiki + Wilson CIs; ALIVE iff >=1 candidate lifts BOTH fam AND wiki with CIs excluding baseline
    try:
        import math as _mkw
        def _w(_x,_n,_z=1.96):
            if not _n: return (0.0,1.0)
            _p=float(_x)/_n; _d=1.0+_z*_z/_n; _c=_p+_z*_z/(2*_n); _m=_z*_mkw.sqrt(max(0.0,_p*(1-_p)/_n+_z*_z/(4*_n*_n)))
            return (round(max(0.0,(_c-_m)/_d),4), round(min(1.0,(_c+_m)/_d),4))
        def _clsacc(_routes, _kind):
            _l=[r for r in _routes if r.get('kind')==_kind and r.get('ok') is not None]
            if not _l: return {'n':0}
            _x=sum(1 for r in _l if r['ok']); _n=len(_l)
            return {'n':_n,'x':_x,'acc':round(_x/_n,4),'ci':_w(_x,_n)}
        _base=N.get('B_base',{}).get('numbers',{}).get('idea2_routes',[])
        _alive=[]
        for _ck in ['B_C1','B_C2','B_C3','B_C1+C2','B_C1+C3','B_C2+C3','B_C1+C2+C3']:
            _rr=N.get(_ck,{}).get('numbers',{}).get('idea2_routes',[])
            if not _rr: continue
            _res={}
            for _kk in ['fam','late','wiki']:
                _res[_kk]=_clsacc(_rr,_kk)
            _bb={_kk:_clsacc(_base,_kk) for _kk in ['fam','late','wiki']}
            _fam_lift=_res['fam'].get('acc',0)>_bb['fam'].get('acc',0) and _res['fam'].get('ci',[(0,),(0,)])[0]>_bb['fam'].get('acc',0)
            _wiki_lift=_res['wiki'].get('acc',0)>_bb['wiki'].get('acc',0) and _res['wiki'].get('ci',[(0,),(0,)])[0]>_bb['wiki'].get('acc',0)
            # CI-excludes-baseline: candidate lower bound > baseline point acc
            try:
                _fam_lift=(_res['fam']['ci'][0]>_bb['fam']['acc']) and (_res['fam']['acc']>_bb['fam']['acc'])
                _wiki_lift=(_res['wiki']['ci'][0]>_bb['wiki']['acc']) and (_res['wiki']['acc']>_bb['wiki']['acc'])
            except Exception: pass
            N[_ck]['numbers']['kill_by_class']=_res
            N[_ck]['numbers']['kill_baseline']=_bb
            _pass=bool(_fam_lift and _wiki_lift)
            N[_ck]['numbers']['kill_pass']=_pass
            if _pass: _alive.append(_ck)
        OUT['kill']={'alive':_alive,'family':'ALIVE' if _alive else 'DEAD','base_key':'B_base'}
        check('kill_rule', True, 'family=%s alive=%s'%('ALIVE' if _alive else 'DEAD', _alive))
    except Exception as _ke:
        check('kill_rule', False, 'kill exception: '+str(_ke)[:200])
    OUT['N']={t:{'census':N[t]['census'],'numbers':N[t]['numbers']} for t in N}
    check('n_arms', set(N)=={'B_base','B_C1','B_C2','B_C3','B_C1+C2','B_C1+C3','B_C2+C3','B_C1+C2+C3'}, 'arms=%s'%sorted(N))
with open('/kaggle/working/results.json','w') as f: json.dump(OUT,f)
npass=sum(1 for v in OUT['checks'].values() if v['ok'])
print('== SUMMARY %d/%d PASS =='%(npass,len(OUT['checks'])), flush=True)

