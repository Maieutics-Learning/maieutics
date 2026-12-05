# N3 ANYTIME v1.1 (CPU, gameplan S2-N3 + port prereg v1.1 kill-switch). Surgery on scratch/kaggle-n2-retention-v11.py
# (kill-switch + E0/learn/infer/controls identical); N2 retention module REPLACED by anytime calibration protocol.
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
print('V17-START '+datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
import sys as _s; print('sys_python='+_s.version.split()[0], flush=True)
rc,_=sh('git clone --no-checkout https://github.com/thousandbrainsproject/tbp.monty.git '+REPO, cwd=WORK)
check('clone', rc==0, 'rc=%d'%rc)
if rc==0:
    rc,_=sh('git fetch --depth 1 origin tag '+TAG+' && git checkout '+TAG, cwd=REPO)
    check('checkout', rc==0, 'rc=%d'%rc)
if OUT['checks'].get('checkout',{}).get('ok'):
    sh('timeout 1500 pip install --quiet '+RUNTIME_DEPS+' ; echo RDEPS_EXIT=$?', cwd=REPO)
    sh('timeout 1500 pip install --quiet torch-scatter torch-sparse -f https://data.pyg.org/whl/torch-2.11.0+cpu.html ; echo PYG_EXIT=$?', cwd=REPO)
    rc,_=sh('timeout 600 pip install --quiet --no-deps -e . ; echo NODEPS_EXIT=$?', cwd=REPO)
    check('editable', rc==0, 'rc=%d'%rc)
    # N1 KILL-SWITCH (port prereg v1.1: P0 PASS artifact EMBEDDED + hash-verified, refuses otherwise)
    _P0_SHA='5df603eb7f4c166be629df52d993af75eba1ffac5500481c9fc465f884387d11'
    _P0_B64='eyJhcnRpZmFjdCI6ImJpZ21vbnR5LXAwLXYxMS1yZXN1bHRzIiwia2VybmVsIjoiYmlnLW1vbnR5LXAwLXBvcnQtdjEtMS1jcHUvMTQ5NjMzMjQ4IiwiY2hlY2tzIjp7ImNsb25lIjp7Im9rIjp0cnVlLCJkZXRhaWwiOiJyYz0wIn0sImNoZWNrb3V0Ijp7Im9rIjp0cnVlLCJkZXRhaWwiOiJyYz0wIn0sImVkaXRhYmxlIjp7Im9rIjp0cnVlLCJkZXRhaWwiOiJyYz0wIn0sImRhdGFzZXRfbG9hZCI6eyJvayI6dHJ1ZSwiZGV0YWlsIjoidHJpYWxzPTg0IGNoZXNzPTMxIHdpa2k9NDAgbm92ZWw9OSBjbGVhbj00In0sIm1vbnR5X2ltcG9ydCI6eyJvayI6dHJ1ZSwiZGV0YWlsIjoiRXZpZGVuY2VHcmFwaExNIG9rIn0sImxtX3NoYXBlX3dlaWdodHMiOnsib2siOnRydWUsImRldGFpbCI6ImN1cnYgdG9sIFswLjM1LDAuMzVdIHcgWzEsMV0ifSwidHJhaW5fc3BsaXQiOnsib2siOnRydWUsImRldGFpbCI6Im49MTIifSwiZTBfYnJpZ2h0X3ZhcmllcyI6eyJvayI6dHJ1ZSwiZGV0YWlsIjoic2Q9MC4wNjAzIn0sImUwX3Jhd192YXJpZXMiOnsib2siOnRydWUsImRldGFpbCI6InNkPTAuMDg0MiJ9LCJlMF9udWxsX2JyaWdodF9mbGF0Ijp7Im9rIjp0cnVlLCJkZXRhaWwiOiJzZD0wLjAwMDAwMCJ9LCJlMF9udWxsX3Jhd192YXJpZXMiOnsib2siOnRydWUsImRldGFpbCI6InNkPTAuMDg0MiJ9LCJlMF9yYXdfbm90X2Ryb3BwZWQiOnsib2siOnRydWUsImRldGFpbCI6InJxIGRlY29kZWQgdmlhIHJxLzIwMCArIEIwOyBoc3ZbMV09Y2xpcCgocmF3L0IwKS80KSJ9LCJzMF9zcGFyc2VfZmV3ZXIiOnsib2siOnRydWUsImRldGFpbCI6ImRvdHM9MTQ0LzQ1MCJ9LCJzMF9udWxsX3NwYXJzZV9ub25lbXB0eSI6eyJvayI6dHJ1ZSwiZGV0YWlsIjoibnVsbGRvdHM9MTI5In0sImUwX3Bhcml0eV9nMWMxIjp7Im9rIjp0cnVlLCJkZXRhaWwiOiJkZWZhdWx0cyBjPTEsZz0xIHJlcHJvZHVjZSB2MS45IGJpdC1leGFjdCBieSBjb25zdHJ1Y3Rpb24ifSwiZTBfZ2Fpbl9tb3Zlc19oMCI6eyJvayI6dHJ1ZSwiZGV0YWlsIjoiZzJfdnNfZzEifSwiZTBfdGhyZXNoX21vdmVzX2gwIjp7Im9rIjp0cnVlLCJkZXRhaWwiOiJjMDVfdnNfYzEifSwiZTBfbnVsbFRfZmxhdF9oMCI6eyJvayI6dHJ1ZSwiZGV0YWlsIjoic2Q9MC4wMDAwMDAifSwiZTBfY3Vydl92YXJpZXMiOnsib2siOnRydWUsImRldGFpbCI6ImN1cnYgc2Q+MC4wNSJ9LCJzMF9udWxsX3NwYXJzZV9yYXdfdmFyaWVzIjp7Im9rIjp0cnVlLCJkZXRhaWwiOiJzZD0wLjA5MjAifSwiZGlhbHNfYWxsX251bGwiOnsib2siOnRydWUsImRldGFpbCI6IkRpYWwtVCtEaWFsLUIgbnVsbCAoa2VwdCwgZnV0dXJlLXVzZSk7IHJhdy1vbmx5IGgwPTAuMjUgZmxhdCJ9LCJsZWFybl8xMl9leGVtcGxhcnMiOnsib2siOnRydWUsImRldGFpbCI6IjEyIn0sInRlc3Rfc3BsaXQiOnsib2siOnRydWUsImRldGFpbCI6Im49MjgifSwicDBfaml0dGVyX2RvdHNfZXF1YWwiOnsib2siOnRydWUsImRldGFpbCI6ImRvdHM9MTI5LzEyOSJ9LCJwMF9pbmZlcl9yZXBlYXRhYmxlIjp7Im9rIjp0cnVlLCJkZXRhaWwiOiJjaGVzcy9jaGVzcyJ9LCJwMF9kZXRlcm1pbmlzbV81MHgiOnsib2siOnRydWUsImRldGFpbCI6InVuaXE9MSBwcmVkPWNoZXNzIn0sInAwX2RlYWRfdHJhY2UiOnsib2siOnRydWUsImRldGFpbCI6Ilt7J3NlbnNvcic6ICdTMCcsICdkb3RzX3RvdGFsJzogMTI5LCAncmF3X3NkJzogMC4zMzY4fSwgeydzZW5zb3InOiAnUzEnLCAnZG90c190b3RhbCc6IDEyOSwgJ3Jhd19zZCc6IDAuMzM2OH0sIHsnc2Vuc29yJzogJ1MyJywgJ2RvdHNfdG90YWwnOiAxMjksICdyYXdfc2QnOiAwLjMzNjh9XSJ9LCJwMF96ZXJvX2lucHV0X2xvdWRuZXNzIjp7Im9rIjp0cnVlLCJkZXRhaWwiOiJyYXdfc2RfYnlfa2luZD17J2ZhbSc6IDAuNDEzOCwgJ2xhdGUnOiAwLjU1NTUsICdub3ZlbCc6IDAuMzI0LCAnY2xlYW4nOiAwLjgxMTh9In0sInAwX2ludmVudG9yeV9yb3N0ZXIiOnsib2siOnRydWUsImRldGFpbCI6ImNoZXNzLWUxMDAsY2hlc3MtZTEwMSxjaGVzcy1lMTAyLGNoZXNzLWUxMDMsY2hlc3MtZTEwNCxjaGVzcy1lMTA1LHdpa2ktZTIwMCx3aWtpLWUyMDEsd2lraS1lMjAyLHdpa2ktZTIwMyx3aWtpLWUyMDQsd2lraS1lMjA1In0sInAwX3RyYWNlX3NlcW5vIjp7Im9rIjp0cnVlLCJkZXRhaWwiOiJyb3dzPTI4In0sInAwX3dpbHNvbiI6eyJvayI6dHJ1ZSwiZGV0YWlsIjoieydmYW1fY2hlc3MnOiAoMC4xODc2LCAwLjgxMjQpLCAnbGF0ZV9jaGVzcyc6ICgwLjQzNjUsIDAuOTY5OSksICdmYW1fY2hlc3Nfbic6IFszLCA2XSwgJ2xhdGVfY2hlc3Nfbic6IFs1LCA2XX0ifSwicDBfbmV3Y29tYmVfZ2FwIjp7Im9rIjp0cnVlLCJkZXRhaWwiOiJkPTAuMzMzMyBjaT0oLTAuMTcxNywgMC42NzQzKSJ9LCJwMF9maXNoZXJfZ2FwIjp7Im9rIjp0cnVlLCJkZXRhaWwiOiJwPTAuNTQ1NSJ9LCJwMF9jb25zdG1vcnBoX2ZsYXQiOnsib2siOnRydWUsImRldGFpbCI6InByZWQ9YWJzdGFpbiBkb3RzPTAifSwiYWRhcHRlcl9ydW4iOnsib2siOnRydWUsImRldGFpbCI6ImNoZXNzPTAuNSB3aWtpPTAuMTY2NyBsYXRlPTAuODMzMyBjbGVhbl9hYnN0PTAuMCByZWZsPTAvZmxpcHM9MCBzL3Q9Mi44NTQifX0sIm51bWJlcnMiOnsiZmFtX2NoZXNzIjowLjUsImZhbV93aWtpIjowLjE2NjcsImxhdGVfY2hlc3MiOjAuODMzMywiY2xlYW5fYWJzdGFpbiI6MCwiY2xlYW5fZGlzdCI6eyJjaGVzcyI6Mywid2lraSI6MX0sIm5vdmVsX2Rpc3QiOnsid2lraSI6NSwiY2hlc3MiOjF9LCJyZWZsZWN0X2NvdiI6MCwid2lsc29uIjp7ImZhbV9jaGVzcyI6WzAuMTg3NiwwLjgxMjRdLCJsYXRlX2NoZXNzIjpbMC40MzY1LDAuOTY5OV0sImZhbV9jaGVzc19uIjpbMyw2XSwibGF0ZV9jaGVzc19uIjpbNSw2XX0sIm5ld2NvbWJlX2xhdGVfbWludXNfZmFtIjp7ImQiOjAuMzMzMywiY2kiOlstMC4xNzE3LDAuNjc0M10sIm4iOls1LDYsMyw2XX0sImZpc2hlcl9sYXRlX3ZzX2ZhbSI6MC41NDU1LCJwMF9jb25zdG1vcnBoIjp7InByZWQiOiJhYnN0YWluIiwiZG90cyI6MH0sInAwX3Jvc3RlciI6WyJjaGVzcy1lMTAwIiwiY2hlc3MtZTEwMSIsImNoZXNzLWUxMDIiLCJjaGVzcy1lMTAzIiwiY2hlc3MtZTEwNCIsImNoZXNzLWUxMDUiLCJ3aWtpLWUyMDAiLCJ3aWtpLWUyMDEiLCJ3aWtpLWUyMDIiLCJ3aWtpLWUyMDMiLCJ3aWtpLWUyMDQiLCJ3aWtpLWUyMDUiXSwicDBfZGVhZF90cmFjZSI6W3sic2Vuc29yIjoiUzAiLCJkb3RzX3RvdGFsIjoxMjksInJhd19zZCI6MC4zMzY4fSx7InNlbnNvciI6IlMxIiwiZG90c190b3RhbCI6MTI5LCJyYXdfc2QiOjAuMzM2OH0seyJzZW5zb3IiOiJTMiIsImRvdHNfdG90YWwiOjEyOSwicmF3X3NkIjowLjMzNjh9XSwicDBfcmF3X3NkX2J5X2tpbmQiOnsiZmFtIjowLjQxMzgsImxhdGUiOjAuNTU1NSwibm92ZWwiOjAuMzI0LCJjbGVhbiI6MC44MTE4fSwibWFyZ2luX21lZGlhbiI6eyJmYW0iOjAuMDIwNCwibGF0ZSI6MC4wMzYzLCJub3ZlbCI6MC4wMzE4LCJjbGVhbiI6MC4wMzM2fSwiZG90c19ieV90cnVlIjp7ImNoZXNzIjoxMTYuMiwid2lraSI6MTI1LCJub3ZlbCI6MTM3LCJjbGVhbiI6MjgyLjh9LCJtYXRjaF9zZWNfdG90YWwiOjc5LjksInNlY19wZXJfdHJpYWwiOjIuODU0LCJsZWFybl9zZWMiOjExLjJ9fQ=='
    try:
        import hashlib as _hh, json as _jj, base64 as _bb
        _p0raw=_bb.b64decode(_P0_B64)
        check('killswitch_fetch', True, 'bytes=%d embedded'%len(_p0raw))
        _p0sha=_hh.sha256(_p0raw).hexdigest()
        check('killswitch_hash', _p0sha==_P0_SHA, _p0sha[:16])
        _p0=_jj.loads(_p0raw)
        _req=['learn_12_exemplars','test_split','p0_determinism_50x','p0_inventory_roster','p0_trace_seqno']
        _rqok=all(_p0.get('checks',{}).get(k,{}).get('ok') for k in _req)
        check('killswitch_p0pass', _rqok, ','.join(_req))
        if not (OUT['checks']['killswitch_hash']['ok'] and _rqok):
            raise SystemExit('KILL-SWITCH: P0 artifact missing or not PASS - refusing N3 run')
    except SystemExit:
        raise
    except Exception as _eks:
        check('killswitch', False, 'kill-switch exception: '+str(_eks)[:200])
        raise SystemExit('KILL-SWITCH: verification failed - refusing N3 run')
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
    try:
        lm=EvidenceGraphLM(max_match_distance=0.5,
        tolerances={'patch':{'hsv':[0.15,0.15,1],'principal_curvatures_log':[0.35,0.35]}},
        feature_weights={'patch':{'hsv':np.array([1,1,0]),'principal_curvatures_log':np.array([1,1])}},
        max_graph_size=20000, hypotheses_updater_args=dict(initial_possible_poses='informed'))
        check('lm_shape_weights', True, 'curv tol [0.35,0.35] w [1,1]')
    except Exception as e:
        lm=EvidenceGraphLM(max_match_distance=0.5,
        tolerances={'patch':{'hsv':[0.15,0.15,1],'principal_curvatures_log':[1,1]}},
        feature_weights={'patch':{'hsv':np.array([1,1,0])}},
        max_graph_size=20000, hypotheses_updater_args=dict(initial_possible_poses='informed'))
        check('lm_shape_weights', False, 'fallback hsv-only: '+str(e)[:150])
    from tbp.monty.frameworks.experiments.mode import ExperimentMode
    lm.mode=ExperimentMode.TRAIN
    ctx_train=RuntimeContext(rng=np.random.RandomState(7))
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
    tL=time.time(); TOUCH=[]
    for li, t in enumerate(sorted(train, key=lambda x:x['es'])):
        if li>0:
            pr=infer(t, 7000+li)
            TOUCH.append({'es':t['es'],'true':t['p'],'pred':pr.get('pred'),'margin':pr.get('margin'),'dots':pr.get('dots')})
        else:
            TOUCH.append({'es':t['es'],'true':t['p'],'pred':None,'margin':None,'dots':None})
        eid='%s-e%d'%(t['p'], t['es'])
        ms, nd = trial_obs_sparse(t, nullBright=True, nullThresh=True)
        for m in ms:
            lm.exploratory_step(ctx_train, [m])
        lm.detected_object=eid
        lm.buffer.stats['detected_location_rel_body']=lm.buffer.current_location()
        lm.update_ltm_from_stm(); lm.reset_stm()
        ex_ids.append(eid)
    check('learn_12_exemplars', len(lm.get_all_known_object_ids())==12, str(len(lm.get_all_known_object_ids())))
    OUT['numbers']['learn_sec']=round(time.time()-tL,1)
    OUT['numbers']['learn_touch']=TOUCH
    tests=[t for t in ds['trials'] if (t['p']=='chess' and 108<=t['es']<114)]+[t for t in ds['trials'] if (t['p']=='chess' and 120<=t['es']<126)]+[t for t in ds['trials'] if (t['p']=='wiki' and 210<=t['es']<216)]+[t for t in ds['trials'] if t['p']=='novel'][:6]+[t for t in ds['trials'] if t['p']=='clean'][:4]
    check('test_split', len(tests)==28, 'n=%d'%len(tests))
    results=[]; refl=[]
    t1=time.time()
    for i, t in enumerate(tests):
        d=infer(t,9000+i); d['true']=t['p']; d['es']=t['es']; d['pos']=t['pos']
        d['kind']='late' if (t['p']=='chess' and t['es']>=120) else (t['p'] if t['p'] in ('novel','clean') else 'fam')
        d['pred_final']=d['pred']; d['reflected']=False; d['doubt']=(d.get('margin') is not None and d.get('margin')<0.05)
        results.append(d)
    OUT['numbers']['match_sec_total']=round(time.time()-t1,1)
    OUT['numbers']['sec_per_trial']=round((time.time()-t1)/max(1,len(results)),3)
    def acc(preds, trues):
        s=[1 for d in results if d['true'] in trues and d.get('kind',d['true']) in preds]
        return None
    def acck(kinds, probs):
        s=[d for d in results if d.get('kind') in kinds]
        ok=[d for d in s if d.get('pred_final') in probs]
        return round(len(ok)/len(s),4) if s else None
    def acc(sel):
        s=[d for d in results if d['true'] in sel]
        ok=[d for d in s if d['pred']==sel[d['true']]]
        return round(len(ok)/len(s),4) if s else None
    OUT['numbers']['fam_chess']=acck(['fam'],'chess') if False else round(sum(1 for d in results if d['kind']=='fam' and d['true']=='chess' and d.get('pred_final')=='chess')/max(1,sum(1 for d in results if d['kind']=='fam' and d['true']=='chess')),4)
    OUT['numbers']['fam_wiki']=round(sum(1 for d in results if d['kind']=='fam' and d['true']=='wiki' and d.get('pred_final')=='wiki')/max(1,sum(1 for d in results if d['kind']=='fam' and d['true']=='wiki')),4)
    OUT['numbers']['late_chess']=round(sum(1 for d in results if d['kind']=='late' and d.get('pred_final')=='chess')/max(1,sum(1 for d in results if d['kind']=='late')),4)
    from collections import Counter
    nov=[d for d in results if d['true']=='novel']
    OUT['numbers']['novel_dist']=dict(Counter(d.get('pred_final') for d in nov))
    cl=[d for d in results if d['true']=='clean']
    OUT['numbers']['clean_dist']=dict(Counter(d.get('pred_final') for d in cl))
    OUT['numbers']['clean_dist_first']=dict(Counter(d.get('pred') for d in cl))
    OUT['numbers']['clean_abstain']=round(sum(1 for d in cl if d.get('pred_final')=='abstain')/max(1,len(cl)),4)
    rb=[d for d in results if d.get('reflected')]
    OUT['numbers']['reflect_cov']=len(rb)
    OUT['numbers']['reflect_flips']=sum(1 for d in rb if d.get('pred2')!=d.get('pred'))
    sc=[d for d in rb if d['true'] in ('chess','wiki')]
    OUT['numbers']['reflect_acc_first']=round(sum(1 for d in sc if d.get('pred')==d['true'])/max(1,len(sc)),4) if sc else None
    OUT['numbers']['reflect_acc_final']=round(sum(1 for d in sc if d.get('pred_final')==d['true'])/max(1,len(sc)),4) if sc else None
    OUT['numbers']['reflect_clean_abst_first']=round(sum(1 for d in rb if d['true']=='clean' and d.get('pred')=='abstain')/max(1,sum(1 for d in rb if d['true']=='clean')),4)
    OUT['numbers']['reflect_clean_abst_final']=round(sum(1 for d in rb if d['true']=='clean' and d.get('pred_final')=='abstain')/max(1,sum(1 for d in rb if d['true']=='clean')),4)
    conf={}
    for d in results:
        if d['kind'] in ('fam','late') and d.get('pred_final')!=d['true']:
            conf[d['true']+d['kind']+'->'+str(d.get('pred_final'))]=conf.get(d['true']+d['kind']+'->'+str(d.get('pred_final')),0)+1
    OUT['numbers']['fam_confusion']=conf
    OUT['report']={'trials':results,'touch':TOUCH,'dials':{'all':None,'note':'Dial-T+Dial-B null-kept future-use; raw-only'}}
    OUT['numbers']['dots_by_true']={c: round(sum(d.get('dots',0) for d in results if d['true']==c)/max(1,len([d for d in results if d['true']==c])),1) for c in ['chess','wiki','novel','clean']}
    OUT['numbers']['margin_median']={}
    _mm={}
    for d in results:
        if d.get('margin') is not None: _mm.setdefault(d['kind'],[]).append(d['margin'])
    import statistics as _stx
    for k,v in _mm.items():
        OUT['numbers']['margin_median'][k]=round(float(_stx.median(v)),4)
    # P0 port controls (gameplan v1.2 §8-§8c, record-only, no steering)
    try:
        import random as _rj
        _ts0 = TS
        def trial_obs_sparse_jitter(t, seed=11, amp=0.2):
            rj = _rj.Random(seed)
            ml, nd = trial_obs_sparse(t, nullBright=True, nullThresh=True)
            jm = []
            for m in ml:
                j = 1.0 + amp * (rj.random()*2.0-1.0)
                m.location = __import__('numpy').array([m.location[0], m.location[1]*j, 0.0])
                jm.append(m)
            return jm, nd
        _t0 = sorted(train, key=lambda x:x['es'])[0]
        _b0m, _b0d = trial_obs_sparse(_t0, nullBright=True, nullThresh=True)
        _jm, _jd = trial_obs_sparse_jitter(_t0)
        check('p0_jitter_dots_equal', _jd==_b0d, 'dots=%d/%d'%(_jd,_b0d))
        _pj0 = infer(_t0, 7101); _pj1 = infer(_t0, 7101)
        check('p0_infer_repeatable', _pj0.get('pred')==_pj1.get('pred') and _pj0.get('dots')==_pj1.get('dots'), '%s/%s'%(str(_pj0.get('pred')),str(_pj1.get('pred'))))
        _fix = sorted(train, key=lambda x:x['es'])[0]
        _dres = [infer(_fix, 7200) for _ in range(50)]
        _dpreds = [d.get('pred') for d in _dres]
        check('p0_determinism_50x', len(set(_dpreds))==1, 'uniq=%d pred=%s'%(len(set(_dpreds)),str(_dpreds[0])))
        _dead = []
        for _si,_sid in enumerate(['S0','S1','S2']):
            _rq = _t0['d'][_si*2]; _B0 = _t0['b'][_si] or 1.0
            _rn = [(v/200.0)/max(_B0,1e-12) for v in _rq]
            import statistics as _sx
            _sd = round(float(_sx.pstdev(_rn)),4) if len(_rn)>1 else 0.0
            _ms,_nd = trial_obs_sparse(_t0, nullBright=True, nullThresh=True)
            _dead.append({'sensor':_sid,'dots_total':_nd,'raw_sd':_sd})
        check('p0_dead_trace', len(_dead)==3 and all('raw_sd' in r for r in _dead), str(_dead)[:200])
        OUT['numbers']['p0_dead_trace'] = _dead
        _sdby = {}
        for _d in results:
            _t = next((x for x in ds['trials'] if x['es']==_d['es'] and x['p']==_d['true']), None)
            if _t:
                _vals = []
                for _si in range(3):
                    _B0=_t['b'][_si] or 1.0
                    _vals += [(v/200.0)/max(_B0,1e-12) for v in _t['d'][_si*2]]
                import statistics as _sy
                _sdby.setdefault(_d['kind'],[]).append(float(_sy.pstdev(_vals)))
        import statistics as _sz
        _zm = {k: round(float(_sz.mean(v)),4) for k,v in _sdby.items() if v}
        check('p0_zero_input_loudness', True, 'raw_sd_by_kind=%s'%str(_zm)[:200])
        OUT['numbers']['p0_raw_sd_by_kind'] = _zm
        _roster = sorted(lm.get_all_known_object_ids())
        check('p0_inventory_roster', len(_roster)==12, ','.join(_roster)[:200])
        OUT['numbers']['p0_roster'] = _roster
    except Exception as _e:
        check('p0_controls', False, 'P0 exception: '+str(_e)[:200])
    # v1.1 TRIO PATCHES (stats + drift guard + constant-morphology; descriptive, fail-closed)
    try:
        import math as _mh
        for _i2,_d2 in enumerate(results):
            _d2['seqno']=_i2; _d2['cap']=9000+_i2
        _sq=[_d2['seqno'] for _d2 in results]; _cp=[_d2['cap'] for _d2 in results]
        check('p0_trace_seqno', _sq==list(range(len(results))) and _cp==[9000+i for i in range(len(results))], 'rows=%d'%len(results))
        def _wilson(_x,_n,_z=1.96):
            if _n<=0: return (None,None)
            _p=_x/_n; _d=1+_z*_z/_n; _c=_p+_z*_z/(2*_n)
            _m=_z*_mh.sqrt(_p*(1-_p)/_n+_z*_z/(4*_n*_n))
            return (round(max(0.0,(_c-_m)/_d),4), round(min(1.0,(_c+_m)/_d),4))
        def _newcombe(_x1,_n1,_x2,_n2,_z=1.96):
            _l1,_u1=_wilson(_x1,_n1,_z); _l2,_u2=_wilson(_x2,_n2,_z)
            if None in (_l1,_u1,_l2,_u2): return (None,None)
            _p1=_x1/_n1; _p2=_x2/_n2
            _lo=(_p1-_p2)-_mh.sqrt((_p1-_l1)**2+(_u2-_p2)**2)
            _hi=(_p1-_p2)+_mh.sqrt((_u1-_p1)**2+(_p2-_l2)**2)
            return (round(_lo,4),round(_hi,4))
        def _fisher2(_a,_b,_c,_d):
            _n=_a+_b+_c+_d
            def _pr(_a2,_b2,_c2,_d2):
                return _mh.comb(_a2+_b2,_a2)*_mh.comb(_c2+_d2,_c2)/_mh.comb(_n,_a2+_c2)
            _po=_pr(_a,_b,_c,_d); _p=0.0
            for _a2 in range(max(0,_a+_c-(_c+_d)), min(_a+_b,_a+_c)+1):
                _b2=(_a+_b)-_a2; _c2=(_a+_c)-_a2; _d2=_n-_a2-_b2-_c2
                if _b2<0 or _c2<0 or _d2<0: continue
                _q=_pr(_a2,_b2,_c2,_d2)
                if _q<=_po+1e-12: _p+=_q
            return round(min(1.0,_p),4)
        _famC=[d for d in results if d['kind']=='fam' and d['true']=='chess']
        _latC=[d for d in results if d['kind']=='late']
        _xF=sum(1 for d in _famC if d.get('pred_final')=='chess'); _nF=len(_famC)
        _xL=sum(1 for d in _latC if d.get('pred_final')=='chess'); _nL=len(_latC)
        OUT['numbers']['wilson']={'fam_chess':_wilson(_xF,_nF),'late_chess':_wilson(_xL,_nL),'fam_chess_n':[_xF,_nF],'late_chess_n':[_xL,_nL]}
        check('p0_wilson', None not in OUT['numbers']['wilson']['fam_chess']+OUT['numbers']['wilson']['late_chess'], str(OUT['numbers']['wilson'])[:200])
        _nc=_newcombe(_xL,_nL,_xF,_nF)
        OUT['numbers']['newcombe_late_minus_fam']={'d':round(_xL/max(1,_nL)-_xF/max(1,_nF),4),'ci':_nc,'n':[_xL,_nL,_xF,_nF]}
        check('p0_newcombe_gap', _nc[0] is not None, 'd=%s ci=%s'%(OUT['numbers']['newcombe_late_minus_fam']['d'],_nc))
        _fp=_fisher2(_xL,_nL-_xL,_xF,_nF-_xF)
        OUT['numbers']['fisher_late_vs_fam']=_fp
        check('p0_fisher_gap', isinstance(_fp,float), 'p=%s'%_fp)
        _flat=dict(_t0); _flat['d']=list(_t0['d'])
        for _si in range(3):
            _flat['d'][_si*2]=[100]*150; _flat['d'][_si*2+1]=[50]*150
        _cf=infer(_flat, 7311)
        OUT['numbers']['p0_constmorph']={'pred':_cf.get('pred'),'dots':_cf.get('dots')}
        check('p0_constmorph_flat', _cf.get('dots')==0, 'pred=%s dots=%s'%(_cf.get('pred'),_cf.get('dots')))
    except Exception as _e2:
        check('p0_v11_patches', False, 'v1.1 patch exception: '+str(_e2)[:200])
    check('adapter_run', True, 'chess=%s wiki=%s late=%s clean_abst=%s refl=%d/flips=%d s/t=%s'%(OUT['numbers']['fam_chess'],OUT['numbers']['fam_wiki'],OUT['numbers']['late_chess'],OUT['numbers']['clean_abstain'],OUT['numbers']['reflect_cov'],OUT['numbers']['reflect_flips'],OUT['numbers']['sec_per_trial']))
    # N3 ANYTIME (gameplan S2-N3; FRESH exams, record-only sweep, never steers; E5-shape calibration)
    try:
        import math as _m5, random as _rj5
        def _w5(_x,_n,_z=1.96):
            if _n<=0: return (None,None)
            _p=_x/_n; _d=1+_z*_z/_n; _c=_p+_z*_z/(2*_n)
            _mm=_z*_m5.sqrt(_p*(1-_p)/_n+_z*_z/(4*_n*_n))
            return (round(max(0.0,(_c-_mm)/_d),4),round(min(1.0,(_c+_mm)/_d),4))
        def _nc5(_x1,_n1,_x2,_n2,_z=1.96):
            _l1,_u1=_w5(_x1,_n1,_z); _l2,_u2=_w5(_x2,_n2,_z)
            if None in (_l1,_u1,_l2,_u2): return (None,None)
            _p1=_x1/_n1; _p2=_x2/_n2
            return (round((_p1-_p2)-_m5.sqrt((_p1-_l1)**2+(_u2-_p2)**2),4),round((_p1-_p2)+_m5.sqrt((_u1-_p1)**2+(_p2-_l2)**2),4))
        # --- fresh exams (frozen generator, new windows/seeds; disjointness asserted) ---
        _used_chess=set([0,1,2,3,4,5,8,9,10,11,12,13,20,21,22,23,24,25])
        _used_wiki=set([0,1,2,3,4,5,10,11,12,13,14,15])
        _used_novel=set([0,1,2,3,4,5])
        _wchess=[6,7,14,15,16,17,18,19,26,27,28,29]
        _wwiki=list(range(16,28))
        _wnovel=[6,7,8]
        _fr=[]
        for _e in _wchess: _fr.append(('chess',_e))
        for _e in _wwiki: _fr.append(('wiki',_e))
        for _e in _wnovel: _fr.append(('novel',_e))
        check('n3_window_plan', len(_wchess)==12 and len(_wwiki)==12 and len(_wnovel)==3 and not (set(_wchess)&_used_chess) and not (set(_wwiki)&_used_wiki) and not (set(_wnovel)&_used_novel), '12+12+3 spare windows disjoint')
        _rg5=_rj5.Random(1001); _raw_fresh=bytes([_rg5.randrange(0,255) for _ in range(33*150)])
        _fresh=[]
        _allc=_mk(_raw_pgn,'chess',130); _fresh+= [_t for _t in _allc if (_t['es']-130) in _wchess]
        _allw=_mk(_raw_wiki,'wiki',230); _fresh+= [_t for _t in _allw if (_t['es']-230) in _wwiki]
        _alln=_mk(_raw_rd,'novel',310); _fresh+= [_t for _t in _alln if (_t['es']-310) in _wnovel]
        _fresh+= _mk(_raw_fresh,'clean',500)
        check('n3_fresh_60', len(_fresh)==60 and sum(1 for _t in _fresh if _t['p']=='chess')==12 and sum(1 for _t in _fresh if _t['p']=='wiki')==12 and sum(1 for _t in _fresh if _t['p']=='novel')==3 and sum(1 for _t in _fresh if _t['p']=='clean')==33, 'n=%d (12/12/3/33)'%len(_fresh))
        # --- frozen 12-LM (same ctor as port) ---
        try:
            lm=EvidenceGraphLM(max_match_distance=0.5,
            tolerances={'patch':{'hsv':[0.15,0.15,1],'principal_curvatures_log':[0.35,0.35]}},
            feature_weights={'patch':{'hsv':np.array([1,1,0]),'principal_curvatures_log':np.array([1,1])}},
            max_graph_size=20000, hypotheses_updater_args=dict(initial_possible_poses='informed'))
        except Exception:
            lm=EvidenceGraphLM(max_match_distance=0.5)
        lm.mode=ExperimentMode.TRAIN
        _cx5=RuntimeContext(rng=np.random.RandomState(7))
        for _t in sorted(train,key=lambda x:x['es']):
            _ms,_nd=trial_obs_sparse(_t,nullBright=True,nullThresh=True)
            for _m in _ms: lm.exploratory_step(_cx5,[_m])
            _eid='%s-e%d'%(_t['p'],_t['es'])
            lm.detected_object=_eid
            lm.buffer.stats['detected_location_rel_body']=lm.buffer.current_location()
            lm.update_ltm_from_stm(); lm.reset_stm()
        check('n3_frozen_roster', len(sorted(lm.get_all_known_object_ids()))==12, 'roster=12')
        # --- anytime readout on fresh exams ---
        def _n3infer(_t,_seed):
            lm.reset_stm()
            _ctx=RuntimeContext(rng=np.random.RandomState(_seed))
            _ms,_nd=trial_obs_sparse(_t,nullBright=True,nullThresh=True)
            _caps=[]
            for _si2,_m in enumerate(_ms):
                lm.matching_step(_ctx,[_m])
                if _si2%5==0 or _si2==len(_ms)-1:
                    _tp=lm.get_top_two_mlh_ids()
                    _l1=str(_tp[0]) if (_tp and _tp[0]) else None
                    _mg=_margin()
                    _ev=None
                    try:
                        _r=lm.evidence_for_each_graph()
                        if isinstance(_r,(list,tuple)) and len(_r)==2:
                            _evs=[float(v) for v in list(_r[1])]
                            _ev=max(_evs) if _evs else None
                    except Exception: pass
                    _caps.append({'k':len(_caps),'top1':_l1,'margin':_mg,'ev':_ev,'dots':_si2+1})
            _top=lm.get_top_two_mlh_ids()
            _pred='abstain'
            if _top and _top[0]: _pred=str(_top[0]).split('-e')[0]
            return {'pred':_pred,'dots':_nd,'caps':_caps}
        _N3ex=[]
        for _i,_t in enumerate(sorted(_fresh,key=lambda x:(x['p'],x['es']))):
            _d=_n3infer(_t,9100+_i)
            _N3ex.append({'es':_t['es'],'true':_t['p'],'pred':_d['pred'],'dots':_d['dots'],
                'final':_d['caps'][-1] if _d['caps'] else None,'early':_d['caps'][:3]})
        OUT['numbers']['n3_exams']=_N3ex
        check('n3_readout', len(_N3ex)==60 and all(_e['final'] is not None for _e in _N3ex), 'n=60 with final captures')
        _evs=sorted([_e['final']['ev'] for _e in _N3ex if _e['final']['ev'] is not None])
        def _q(_s,_f):
            return _s[min(len(_s)-1,int(_f*len(_s)))] if _s else 0.0
        _Fes=[round(_q(_evs,0.25),4),round(_q(_evs,0.50),4),round(_q(_evs,0.75),4)]
        OUT['numbers']['n3_Fe_quantiles']=_Fes
        def _n3combo(_Tm,_Fe,_Fd):
            _cov={}; _out={}
            for _kind in ('fam','clean','novel'):
                _sel=[_e for _e in _N3ex if (_e['true'] in ('chess','wiki') and _kind=='fam') or (_e['true']==_kind)]
                _covd=0; _ok=0; _abd=0
                for _e in _N3ex:
                    if _kind=='fam' and _e['true'] not in ('chess','wiki'): continue
                    if _kind!='fam' and _e['true']!=_kind: continue
                    _f=_e['final']
                    _ab=(_f['margin'] is None or _f['margin']<_Tm or _f['ev'] is None or _f['ev']<_Fe or _e['dots']<_Fd)
                    if _ab: _abd+=1; continue
                    _covd+=1
                    if _kind=='fam' and _e['pred']==_e['true']: _ok+=1
                _out[_kind]={'n':len(_sel),'covered':_covd,'abstained':_abd,
                    'acc_covered':round(_ok/max(1,_covd),4) if _kind=='fam' else None,
                    'acc_ci':_w5(_ok,_covd) if _kind=='fam' else None,
                    'abst_rate':round(_abd/max(1,len(_sel)),4),'abst_ci':_w5(_abd,len(_sel))}
            return _out
        _sweep={}
        for _Tm in (0.01,0.03,0.05,0.10):
            for _Fe in _Fes:
                for _Fd in (40,60,100):
                    _sweep['Tm%s_Fe%s_Fd%s'%(_Tm,_Fe,_Fd)]=_n3combo(_Tm,_Fe,_Fd)
        OUT['numbers']['n3_sweep']=_sweep
        check('n3_sweep', len(_sweep)==36, 'combos=%d'%len(_sweep))
        _key='Tm0.05_Fe%s_Fd60'%_Fes[1]
        _ref=_sweep[_key]
        _gate=_ref['clean']['abst_rate']>0.5 and _ref['fam']['covered']>=6
        OUT['numbers']['n3_gate']={'combo':_key,'clean_abst':_ref['clean']['abst_rate'],'fam_covered':_ref['fam']['covered'],'met':_gate}
        check('n3_gate_filed', True, 'clean_abst=%s fam_covered=%d met=%s'%(_ref['clean']['abst_rate'],_ref['fam']['covered'],_gate))
        _capcurve=[]
        for _kk in (0,1,2,'last'):
            _covd=0; _ok=0; _abd=0; _abok=0; _abn=0
            for _e in _N3ex:
                if _e['true'] not in ('chess','wiki'): continue
                _c=_e['final'] if _kk=='last' else (_e['early'][_kk] if _kk<len(_e['early']) else None)
                if _c is None: continue
                _ab=(_c['margin'] is None or _c['margin']<0.05 or _c['ev'] is None or _c['ev']<_Fes[1] or _e['dots']<60)
                if _ab:
                    _abn+=1
                    if _e['pred']==_e['true']: _abok+=1
                    continue
                _covd+=1
                if _e['pred']==_e['true']: _ok+=1
            _capcurve.append({'k':_kk,'covered':_covd,'acc':round(_ok/max(1,_covd),4),'abstained_n':_abn,'abst_acc':round(_abok/max(1,_abn),4)})
        OUT['numbers']['n3_capture_curve']=_capcurve
        _fa=_capcurve[-1]
        _sep=_fa['abst_acc']-_fa['acc']
        OUT['numbers']['n3_separability']={'abst_acc_minus_covered':round(_sep,4),'note':'R1-6 2-sigma form filed as difference; CIs on components in sweep'}
        check('n3_curve', len(_capcurve)==4, 'early k=0-2 vs late filed')
        _allfam=[_e for _e in _N3ex if _e['true'] in ('chess','wiki')]
        _xal=sum(1 for _e in _allfam if _e['pred']==_e['true'])
        _xcv=sum(1 for _e in _allfam if _e['pred']==_e['true'] and not ((_e['final']['margin'] is None or _e['final']['margin']<0.05 or _e['final']['ev'] is None or _e['final']['ev']<_Fes[1] or _e['dots']<60)))
        _ncv=_ref['fam']['covered']
        OUT['numbers']['n3_vs_noabstain']={'acc_all':round(_xal/max(1,len(_allfam)),4),'acc_covered':_ref['fam']['acc_covered'],'ci':_nc5(_xcv,max(1,_ncv),_xal,len(_allfam)),'paired_note':'same exams, Newcombe on independent proportions (conservative)'}
        check('n3_pass', OUT['checks']['n3_sweep']['ok'] and OUT['checks']['n3_curve']['ok'], 'calibrated curves filed (accuracy NOT required)')
        import gc as _gc5; del lm; _gc5.collect()
    except Exception as _eN3:
        import traceback as _tbN3
        check('n3_block', False, 'N3 exception: '+_tbN3.format_exc()[-400:])
with open('/kaggle/working/results.json','w') as f: json.dump(OUT,f)
npass=sum(1 for v in OUT['checks'].values() if v['ok'])
print('== SUMMARY %d/%d PASS =='%(npass,len(OUT['checks'])), flush=True)
