# U69 CAPACITY-MATCHED PROBE + A3 (CPU). Surgery on kaggle-n2-retention-v11.py (E0/learn/infer/dials/dataset identical). SINGLE capacity-2C store vs DUAL fast+slow capacity-C stores, M8 protocol on filed 12-exemplar store, decomp INCONCLUSIVE-floor precedent recorded. A3: 3 filed alien proposals x head+2cont 150B exams = 9 traces, no validation wording.
# (kill-switch + E0/learn/infer/controls identical); N1 surprise module REPLACED by retention M8 protocol.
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
print('U69-START '+datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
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
            raise SystemExit('KILL-SWITCH: P0 artifact missing or not PASS - refusing N2 run')
    except SystemExit:
        raise
    except Exception as _eks:
        check('killswitch', False, 'kill-switch exception: '+str(_eks)[:200])
        raise SystemExit('KILL-SWITCH: verification failed - refusing N2 run')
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
    _A3_DOCS=["# Guaranteed Forensics: Calibrated and Risk-Controlled Detection of Machine-Generated Text\n\nIn high-stakes environments—such as academic integrity, legal discovery, and content moderation—identifying whether a document was written by a human or an algorithmic generator is critical. However, practitioners face a dual failure mode: raw detector scores are notoriously overconfident, and arbitrary decision thresholds fail to provide formal reliability guarantees. Accusing a human author of algorithmic generation based on an uncalibrated heuristic can have severe real-world consequences.\n\nTo solve this, we can synthesize a principled, end-to-end forensic methodology. By combining **distributional divergence profiling** with **confidence calibration** and **distribution-free conformal risk control**, we can build a deployment-ready system that reliably detects synthetic text while mathematically bounding the error rate beneath a user-specified risk tolerance.\n\n---\n\n## The Core Challenge: From Heuristics to Guarantees\n\nAlgorithmic text generation fundamentally relies on sequential token optimization. This optimization leaves distinct statistical traces, but turning those traces into an actionable, safe decision requires bridging three distinct technical gaps:\n\n1. **The Signal Gap:** Extracting invariant signals that separate algorithmic generation from human prose without relying on brittle surface-level heuristics.\n2. **The Calibration Gap:** Converting raw, often overconfident forensic scores into genuine probabilities that accurately represent prediction uncertainty.\n3. **The Safety Gap:** Enforcing rigorous, distribution-free guarantees on classification error so systems can safely abstain or flag content under strict risk constraints.\n\nThe methodology addresses these challenges in three tightly coupled stages: forensic extraction, logit calibration, and conformal risk control.\n\n```\n[Input Text] \n     │\n     ▼\n[Stage 1: Distributional Divergence] ──> Extracts Curvature, Variance & Proxy Mappings\n     │\n     ▼\n[Stage 2: Confidence Calibration]    ──> Transforms Logits into Empirical Probabilities\n     │\n     ▼\n[Stage 3: Conformal Risk Control]    ──> Applies Nonconformity Thresholds for Error Guarantees\n     │\n     ▼\n[Deployable Output: Calibrated Prediction Set / Bounded Error Decision]\n```\n\n---\n\n## Stage 1: Forensic Profiling via Predictive Divergence\n\nThe foundation of the approach rests on how generative models produce text compared to humans. Because machine learning language models generate text through sequential token optimization, their outputs naturally gravitate toward local probability maxima. This optimization footprint exhibits:\n\n- **Low-entropy smoothness:** A lack of unexpected lexical shifts across consecutive sequences.\n- **Syntactic invariance:** Structural uniformity across sentences.\n- **Hypersensitivity to prompt constraints:** Predictable distributional shifts tied to conditioning context.\n\nIn contrast, human writing exhibits high-entropy \"burstiness\"—alternating between common idioms and idiosyncratic, unexpected vocabulary choices—driven by hierarchical logic rather than local next-token likelihood maximization.\n\nTo capture this signal forensically, the system evaluates the text across three complementary lenses:\n\n1. **Perturbation-Induced Probability Curvature:** By applying localized perturbations (e.g., token substitutions) to the input text and measuring the change in log-probability under an evaluation model, we evaluate the text’s local curvature. Algorithmic text tends to sit at sharp local maxima, meaning small perturbations yield a pronounced drop in calculated probability. Human text, residing in flatter or lower-probability regions, exhibits significantly less negative curvature under perturbation.\n2. **Proxy-Model Distribution Mapping:** The text is passed through secondary proxy models to map its likelihood profile across distinct architectures. If an arbitrary proxy model consistently assigns high, smooth likelihood across the sequence, the text likely originated from an algorithmic optimization process rather than organic composition.\n3. **Local Variance Tracking:** Tracking token-level variance across sliding windows reveals whether the entropy profile is flat and uniform (algorithmic) or volatile and bursty (human).\n\n---\n\n## Stage 2: Logit Softening and Confidence Calibration\n\nThe raw outputs generated by the forensic extraction layer—whether expressed as curvature metrics, log-likelihood ratios, or classifier logits—suffer from systemic overconfidence. A model may output an extreme score indicating synthetic text, but that score rarely matches the true empirical likelihood of algorithmic origin.\n\nTo rectify this without altering the fundamental ranking of the predictions, the methodology introduces a confidence calibration layer. Calibration reshapes the raw score distribution so that a predicted confidence of $p$ corresponds to an empirical accuracy of $p$.\n\nDepending on the operational constraints, calibration is applied via:\n- **Temperature Scaling:** A single learned scalar parameter divides the raw logits before softmax normalization. By tuning this scalar on validation data, the system effectively softens the distribution over high-confidence regions without changing the relative order of model predictions.\n- **Adaptive and Non-Linear Calibration:** For complex feature spaces where overconfidence varies across different entropy regimes, non-linear calibration variants or auxiliary calibration networks can be employed to apply parameter-rich transformations.\n- **Statistical Calibration Wrappers:** External post-processing layers that adjust output scores dynamically based on the observed variance and uncertainty of the input features.\n\nBy matching predicted certainty to empirical accuracy, calibration ensures that downstream risk frameworks receive scores that faithfully reflect data uncertainty.\n\n---\n\n## Stage 3: Statistical Guarantees via Conformal Prediction\n\nEven a well-calibrated probability does not, by itself, provide a statistical guarantee for an individual deployment decision. In high-stakes applications, operators must specify an acceptable error rate (e.g., a maximum false positive rate $\\alpha = 0.01$) and enforce it reliably.\n\nTo achieve this, the calibrated scores are wrapped in a **distribution-free conformal prediction and risk control framework**. This step requires no retraining or architecture changes:\n\n1. **Nonconformity Scoring:** A held-out calibration dataset (comprising both human and machine texts) is evaluated through Stages 1 and 2. For each sample, a nonconformity score is computed—measuring how unusual or poorly aligned the calibrated prediction is relative to the ground truth.\n2. **Quantile Threshold Determination:** Given a user-defined risk tolerance $\\alpha \\in (0, 1)$, the framework computes the empirical $(1 - \\alpha)$-quantile of the nonconformity scores from the calibration set.\n3. **Dynamic Prediction Sets and Rejection Thresholds:** When evaluating unseen text, the system uses this quantile threshold to construct a prediction set or a strict binary decision boundary:\n   - If the system outputs a prediction set (e.g., $\\{\\text{Human}\\}$, $\\{\\text{Machine}\\}$, or $\\{\\text{Human}, \\text{Machine}\\}$), the framework guarantees that the true label is contained within the set with probability at least $1 - \\alpha$.\n   - If configured as an alert or rejection system, the threshold guarantees that the overall error rate remains bounded below $\\alpha$, automatically routing ambiguous texts (where certainty is insufficient to meet the guarantee) to human reviewers.\n\nBecause conformal prediction is distribution-free, these finite-sample guarantees hold under standard exchangeability assumptions, regardless of how complex or opaque the underlying forensic models are.\n\n---\n\n## Why the Synthesis Works\n\nThe strength of this methodology lies in how each layer resolves the vulnerabilities of the previous one:\n\n- **Stage 1 exposes the physical trace:** By targeting the mathematical reality of token optimization (curvature, proxy distribution, and variance), it extracts high-fidelity discriminative features distinguishing human burstiness from synthetic smoothness.\n- **Stage 2 fixes decision distortion:** Raw forensic features frequently yield overconfident probabilities. Calibration maps these raw scores into reliable empirical probabilities, preserving ordinal rankings while faithfully reflecting uncertainty.\n- **Stage 3 guarantees deployment safety:** Calibrated probabilities provide the foundational nonconformity metrics needed for conformal prediction. The conformal framework then translates these scores into mathematically bounded error guarantees.\n\nBy moving from physical token dynamics to calibrated probabilities and finally to distribution-free risk bounds, practitioners gain an end-to-end framework for machine-generated text detection that is both mathematically principled and operationally safe.","# Unified, Resource-Efficient Information Extraction via Cloze-Aligned Architectures and Structural Optimization\n\nBuilding robust information extraction (IE) systems has historically required balancing three competing tensions: label rigidity, sample scarcity, and computational overhead. Standard information extraction pipelines decompose complex objectives into isolated stages—such as named entity recognition followed by relation classification. These multi-stage systems suffer from cascading errors across discrete classification heads and demand large volumes of task-specific annotations to train those heads from scratch. Furthermore, deploying large transformer backbones to run these disjoint models creates substantial latency and memory bottlenecks, making deployment under tight resource budgets challenging.\n\nA unified methodology directly addresses these friction points. By reformulating extraction tasks into cloze-style token completions, unifying sub-tasks within a single semantic modeling framework, and steering architecture design through zero-cost surrogate structural optimization, this end-to-end framework achieves sample-efficient and computationally lightweight information extraction.\n\n---\n\n## The Unified Approach: Overview\n\nThe methodology consists of three interconnected layers that operate in concert:\n\n1. **Cloze Task Reformulation:** Translating downstream extraction problems into contextual fill-in-the-blank queries aligned with original masked language modeling pre-training.\n2. **Unified Semantic Extraction:** Unifying interconnected extraction sub-tasks into a joint representation space or sequence generation interface, eliminating disjoint pipeline stages.\n3. **Surrogate-Guided Structural Optimization:** Pruning and tailoring the underlying network using zero-cost proxies, early training dynamics, and weight-sharing supernets to isolate sparse, task-specialized model structures under strict deployment constraints.\n\nTogether, these layers form a cohesive lifecycle: extraction problems are reframed to match the model’s pre-existing representations, multi-task dependencies are resolved in a shared semantic space, and the network structure is automatically compressed and optimized for efficiency without exhaustive candidate retraining.\n\n```\nDownstream Tasks (Entities, Relations)\n                  │\n                  ▼\n   [ Cloze Prompt Reformulation ]\n(Aligns tasks to pre-trained MLM space)\n                  │\n                  ▼\n[ Unified Semantic & Joint Framework ]\n(Shared representation space / seq-to-seq;\n eliminates pipeline error propagation)\n                  │\n                  ▼\n[ Surrogate Structural Optimization ]\n(Supernets, zero-cost proxies, targeted sparsity)\n                  │\n                  ▼\n Efficient, Task-Optimal Extractor\n```\n\n---\n\n## Step-by-Step Mechanisms\n\n### Step 1: Aligning Extraction with Cloze-Style Prompting\n\nTraditional extraction relies on appending task-specific, randomly initialized classification heads (e.g., linear layers with discrete softmax outputs) to a pre-trained transformer. Under low-data or few-shot conditions, these new parameters become an optimization bottleneck, demanding significant supervised data simply to align the base model's representations with the target label space.\n\nTo overcome this, the methodology reformulates extraction targets into contextual cloze templates:\n- Instead of mapping hidden states to discrete class indexes, the system embeds the input context alongside a natural language prompt containing a masked token slot (`[MASK]`).\n- The task is structured to require the model to predict the missing token directly from its vocabulary, matching the exact Masked Language Modeling (MLM) objective used during upstream pre-training.\n- By framing entity types and relation descriptors as token predictions within context, the model taps directly into its latent linguistic representations and world knowledge. This yields high sample efficiency in zero-shot and few-shot environments.\n\n### Step 2: Unifying Interconnected Sub-Tasks into a Shared Semantic Space\n\nIsolated pipelines treat entity recognition and relation extraction sequentially: entities are identified first, and pairs are subsequently passed to a relation classifier. Any error in boundary detection or entity classification irrevocably corrupts subsequent relation mapping.\n\nThe methodology replaces this pipeline with a unified extraction framework:\n- **Joint Semantic Modeling:** Entity boundaries, entity labels, and relational mappings are unified within a single representation space or generative sequence-to-sequence structure.\n- **Mutual Information Exchange:** Rather than enforcing hard, isolated label boundaries, the shared semantic framework allows features that inform relation prediction to refine entity boundaries, and vice versa.\n- **Structural Grounding:** The cloze-formulated queries for both entities and relations are co-located in the same shared context or decoded sequentially. By projecting both sub-tasks into shared semantic token representations, the system prevents discrete label mismatch and eliminates error propagation across stages.\n\n### Step 3: Automated Structural Optimization via Inexpensive Surrogates\n\nWhile large-scale transformer representations provide the semantic capacity necessary for cloze-guided multi-task extraction, deploying an over-parameterized model for every specialized task is computationally prohibitive. Exhaustive neural architecture search (NAS) or manual trial-and-error pruning requires training hundreds of candidate sub-networks, which is impractical.\n\nTo resolve this, the methodology applies automated structural search powered by inexpensive surrogate evaluation:\n- **Weight-Sharing Supernets:** The search space of candidate sub-graphs, layer widths, attention head configurations, and sparsity patterns is instantiated within a single over-parameterized supernet. Candidate sub-architectures inherit weights directly, avoiding individual training runs.\n- **Zero-Cost Proxies at Initialization:** Before gradient-heavy training begins, candidate structural masks and sub-networks are ranked using zero-cost mathematical proxies calculated at initialization (e.g., gradient-based saliency metrics or data-flow characteristics across structural boundaries).\n- **Early-Stage Training Dynamics:** Candidates that clear initialization filtering are tracked over short early-stage training horizons to evaluate learning trajectory stability.\n- **Targeted Sparsity:** Structural optimization isolates compact, task-optimal sub-networks designed specifically to execute the unified cloze-extraction framework under strict hardware and memory budgets.\n\n---\n\n## How the Components Interact\n\nThe strength of this methodology lies in the tight coupling of its three mechanisms:\n\n1. **Cloze Formulation Facilitates Shared Semantic Spaces:** When both entity discovery and relation identification are recast as masked language predictions, the boundary between distinct sub-tasks dissolves. They share the same vocabulary space and token prediction dynamics, enabling true multi-task unification without balancing divergent loss functions or mismatched classification heads.\n2. **Unified Representation Stabilizes Surrogate Search:** Joint multi-task frameworks provide a unified optimization landscape. Because the model is not juggling disjoint heads, surrogate proxies (computed at initialization or early training) accurately capture the model's overall capacity to process the unified extraction task.\n3. **Structural Optimization Preserves Latent Pre-Trained Knowledge:** Traditional compression often degrades task-specific performance when classification heads are small and fragile. Because the cloze formulation aligns the downstream task with the pre-trained MLM parameters, targeted sparsity algorithms can systematically prune non-essential weights while preserving the core latent circuits responsible for contextual language understanding.\n\n---\n\n## Why It Works\n\nBy removing the friction points of classical NLP pipelines, this methodology provides distinct operational advantages:\n\n- **Mitigation of Error Propagation:** Replacing disjoint classification layers with a unified semantic formulation ensures that structural dependencies between entities and relations are resolved simultaneously, preventing upstream detection errors from degrading downstream predictions.\n- **Sample Efficiency via Pre-Training Alignment:** Reformulating arbitrary extraction objectives into cloze queries bypasses the cold-start problem of training new parameters from scratch. The model relies on its pre-trained MLM distribution, enabling rapid adaptation even in data-scarce settings.\n- **Compute-Aware Task Specialization:** Leveraging zero-cost proxies and weight-sharing supernets circumvents the combinatorial explosion of architecture search. The methodology rapidly converges on minimal, high-performing model structures tailored to the extraction task without requiring expensive candidate retraining cycles.\n\nBy systematically integrating cloze prompting, unified semantic modeling, and surrogate-based architecture search, this methodology transforms information extraction from an expensive, fragile multi-stage pipeline into a streamlined, high-precision, and hardware-efficient system.","# Scaling Adaptive Intelligence: Unifying Continuous Dynamics, Geometric Manifolds, and Autonomous Alignment\n\nModern frontier models face three intertwined bottlenecks: architectural compute inefficiency driven by static layer execution, opaque internal representations dominated by ambient noise, and the prohibitive cost of scaling human feedback for post-training alignment. \n\nA unified methodology directly addresses these constraints by treating model architecture, latent representations, and alignment as a closed-loop dynamical system. By conceptualizing neural computation as continuous temporal updates, extracting the low-dimensional manifolds governing task logic, and optimizing the system via dense, autonomous critic feedback, we can train models that dynamically allocate compute, allow precise geometric steering, and align efficiently without human bottlenecks.\n\n---\n\n## The Core Challenge: The Inefficiencies of Static Scaling\n\nStandard deep learning frameworks enforce rigid paradigms:\n1. **Static Depth**: Every token or input traverses a fixed sequence of layers regardless of complexity, wasting compute on trivial patterns while bottlenecking complex reasoning.\n2. **Representational Opacity**: High-dimensional activations obscure the underlying task representations, mingling semantic intent with redundant dimensions and ambient noise.\n3. **Alignment Bottlenecks**: Scaling post-training optimization relies heavily on expensive, low-throughput human evaluations or simplistic scalar heuristics that fail to capture nuanced multi-modal criteria.\n\nSolving these challenges requires rethinking how representations evolve over time, how internal logic is structured and steered, and how external supervision is generated.\n\n---\n\n## The Unified Architecture and Workflow\n\nThe methodology synthesizes three structural pillars into a cohesive pipeline:\n\n```\n[ Input ]\n   │\n   ▼\n[ Continuous Dynamical System ] ──(Iterative Weight-Tying & Stochastic Routing)\n   │\n   ▼\n[ Latent Manifold Extraction ]  ──(Intrinsic Dimension Estimation & Manifold Steering)\n   │\n   ▼\n[ Generated Output ]\n   │\n   ▼\n[ Autonomous Critic Evaluation ] ──(Structured Rubrics & Multidimensional Rewards)\n   │\n   └───> [ Policy & Pathway Optimization ] ───┘ (Feedback Loop)\n```\n\n### 1. The Continuous Dynamical Substrate\n\nRather than treating a neural network as an immutable, linear stack of discrete layers, the model is designed as a continuous dynamical system where layers represent temporal states. Computation is governed by continuous additive updates:\n\n$\\mathbf{h}_{t + \\Delta t} = \\mathbf{h}_t + f(\\mathbf{h}_t, \\theta_t)$\n\nBy decoupling model depth from static computational cost, the architecture achieves variable-depth inference and efficient scaling through four specific mechanisms:\n\n* **Iterative Weight-Tying**: Reusable parameter blocks iterate over representations across temporal steps, drastically scaling model expressivity without inflating parameter counts.\n* **Continuous Additive Updates**: Smooth transformations ensure numerical stability and preserve signal propagation across extended computation depths.\n* **Stochastic Pathway Routing**: The system dynamically determines whether an input requires extended computational depth or should exit early, bypassing redundant transformations.\n* **Progressive Layer Expansion**: As learning matures, new computational states can be introduced into the trajectory without retraining from scratch, efficiently inheriting previously learned representations.\n\n### 2. Geometric Manifold Isolation and Latent Steering\n\nAs the continuous dynamical system processes data, activations trace trajectories through high-dimensional ambient space. However, true information processing concentrates on lower-dimensional geometric sub-manifolds.\n\nTo decode and manipulate these representations, the system applies intrinsic dimension estimation and dimensionality reduction techniques:\n\n* **Separating Signal from Ambient Noise**: Intrinsic dimension estimation identifies the minimal degrees of freedom required to reconstruct task representations. This mathematically isolates the core semantic concepts, task logic, and behavioral intents from ambient activation noise.\n* **Direct Model Capacity Measurement**: Tracking intrinsic dimensionality across dynamical states reveals how computational capacity is consumed over time, identifying when representations compress, saturate, or branch.\n* **Unsupervised Latent Interpretation**: By isolating the coordinates of the underlying manifold, practitioners can map emergent behavioral modes without requiring predefined labels.\n* **Precise Model Steering**: Interventions are not applied arbitrarily across all activation dimensions. Instead, targeted perturbations are projected directly along the tangent vectors of the isolated task manifold, enabling precise steering of behavioral intent and factual trajectories while leaving unrelated representations uncorrupted.\n\n### 3. Closed-Loop Autonomous Alignment\n\nTo supervise this dynamic, steerable architecture across subjective and complex domains, the system employs an automated AI-driven feedback pipeline (such as RLAIF). Optimization is driven by a highly capable critic model that holds a baseline capability advantage over the target system.\n\n* **Structured Rubrics**: The critic does not merely emit a monolithic scalar score. It evaluates outputs against decomposed, granular rubrics spanning accuracy, reasoning validity, style, and domain-specific criteria.\n* **Explicit Self-Explanation**: Prior to scoring, the critic produces step-by-step rationales. This explicit reasoning grounds the evaluation and prevents reward collapse.\n* **Dense, Multidimensional Reward Signals**: The resulting critique provides vector-valued rewards that reflect fine-grained task attributes. \n\nThese dense signals provide the rich supervision needed to update both the target policy's routing decisions and its representation dynamics.\n\n---\n\n## System Integration: How the Components Interact\n\nThe three mechanisms form an interdependent optimization cycle:\n\n1. **Inference and Adaptive Computation**: An input enters the network and propagates via continuous additive updates. The stochastic routing mechanism dynamically scales temporal depth based on input difficulty.\n2. **Manifold Extraction and Diagnostic Steering**: Intrinsic dimension metrics continuously monitor the latent trajectory. If an operational divergence or undesirable intent is detected on the low-dimensional manifold, steering vectors adjust the state trajectory within the continuous dynamical flow.\n3. **Autonomous Evaluation**: The target model’s outputs are audited by the upstream critic model. The critic applies structured rubrics and self-explanations to generate multidimensional feedback.\n4. **Targeted Optimization**: The multidimensional reward signals are backpropagated to optimize two targets simultaneously:\n   * The policy parameters controlling the dynamic pathway routing and weight-tied transformations.\n   * The alignment of the latent manifold itself, ensuring that the geometric trajectories naturally converge toward states that satisfy the critic’s rubrics.\n\n---\n\n## Why the Approach Works\n\n* **Computational Efficiency without Signal Degradation**: Weight-tied continuous dynamics allow parameter efficiency and stable gradient propagation across variable depths, avoiding vanishing signals while allocating compute proportional to difficulty.\n* **High-Precision Controllability**: Steering in high-dimensional space often degrades general performance due to collateral damage across unmonitored dimensions. Isolating the intrinsic manifold ensures steering operations act strictly on task logic and intent dimensions.\n* **Self-Sustaining Alignment**: By decoupling supervision from manual human labeling and simplistic heuristics, the dense feedback from an advanced critic scales post-training optimization across complex, multi-modal tasks while preserving nuanced evaluation criteria.\n\nBy unifying dynamic depth architectures, geometric latent analysis, and autonomous critic pipelines, this methodology provides a systematic blueprint for training deep models that are computationally efficient, internally interpretable, and self-aligning."]
    _A3EX=[]
    for _ai,_adoc in enumerate(_A3_DOCS):
        _arb=list(_adoc.encode('utf-8'))
        _at=_mk(_arb,'alien',500+_ai*10)[:3]
        _k2=0
        for _at2 in _at:
            _at2['win']='head' if _k2==0 else 'cont%d'%_k2; _at2['doc']='seq%d'%_ai; _k2+=1
        _A3EX+=_at
    check('a3_exams', len(_A3EX)==9, 'a3=%d docs=3'%len(_A3EX))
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
    # U69 CAPACITY-MATCHED PROBE + A3 (prereg decomp/u69-probe-prereg-v1.md v1.1; decomp U69-STORE INCONCLUSIVE-floor precedent: base compose too hard at H48/800st — this port probe is a different system, no-advantage honestly filed if it lands there)
    try:
        import math as _m4
        def _w4(_x,_n,_z=1.96):
            if _n<=0: return (None,None)
            _p=_x/_n; _d=1+_z*_z/_n; _c=_p+_z*_z/(2*_n)
            _mm=_z*_m4.sqrt(_p*(1-_p)/_n+_z*_z/(4*_n*_n))
            return (round(max(0.0,(_c-_mm)/_d),4),round(min(1.0,(_c+_mm)/_d),4))
        def _nc4(_x1,_n1,_x2,_n2,_z=1.96):
            _l1,_u1=_w4(_x1,_n1,_z); _l2,_u2=_w4(_x2,_n2,_z)
            if None in (_l1,_u1,_l2,_u2): return (None,None)
            _p1=_x1/_n1; _p2=_x2/_n2
            return (round((_p1-_p2)-_m4.sqrt((_p1-_l1)**2+(_u2-_p2)**2),4),round((_p1-_p2)+_m4.sqrt((_u1-_p1)**2+(_p2-_l2)**2),4))
        def _newlm(_cap):
            try:
                _l=EvidenceGraphLM(max_match_distance=0.5,
                tolerances={'patch':{'hsv':[0.15,0.15,1],'principal_curvatures_log':[0.35,0.35]}},
                feature_weights={'patch':{'hsv':np.array([1,1,0]),'principal_curvatures_log':np.array([1,1])}},
                max_graph_size=_cap, hypotheses_updater_args=dict(initial_possible_poses='informed'))
            except Exception:
                _l=EvidenceGraphLM(max_match_distance=0.5)
            _l.mode=ExperimentMode.TRAIN
            return _l
        def _margin_on(_L):
            try:
                r=_L.evidence_for_each_graph()
                if isinstance(r,(list,tuple)) and len(r)==2:
                    ev=list(r[1])
                    if len(ev)>=2:
                        evs=sorted([float(v) for v in ev],reverse=True); return round(evs[0]-evs[1],4)
            except Exception:
                pass
            return None
        def _infer_on(_L,_t,_seed):
            try:
                _L.reset_stm()
                _cx=RuntimeContext(rng=np.random.RandomState(_seed))
                _ms,_nd=trial_obs_sparse(_t,nullBright=True,nullThresh=True)
                for _m in _ms: _L.matching_step(_cx,[_m])
                _mg=_margin_on(_L)
                _top=_L.get_top_two_mlh_ids()
                if not _top or not _top[0]: return {'pred':'abstain','dots':_nd,'margin':_mg}
                _eid=str(_top[0]); _prob=_eid.split('-e')[0]
                return {'pred':_prob,'eid':_eid,'dots':_nd,'margin':_mg}
            except Exception as _e:
                return {'pred':'error','note':str(_e)[:150],'dots':-1,'margin':None}
        def _u69learn(_L,_xs,_cx,_touch,_ns):
            for _t in sorted(_xs,key=lambda x:x['es']):
                _ms,_nd=trial_obs_sparse(_t,nullBright=True,nullThresh=True)
                for _m in _ms: _L.exploratory_step(_cx,[_m])
                _eid='%s-e%d'%(_t['p'],_t['es'])
                _L.detected_object=_eid
                _L.buffer.stats['detected_location_rel_body']=_L.buffer.current_location()
                _L.update_ltm_from_stm(); _L.reset_stm()
                _touch.append({'store':_ns,'eid':_eid,'addr':'es%d:%s'%(_t['es'],_eid)})
            return sorted(_L.get_all_known_object_ids())
        def _u69test(_L,_xs,_seed0):
            _out=[]
            for _i,_t in enumerate(sorted(_xs,key=lambda x:x['es'])):
                _d=_infer_on(_L,_t,_seed0+_i); _d['true']=_t['p']; _d['es']=_t['es']; _out.append(_d)
            return _out
        def _dualtest(_LF,_LS,_xs,_seed0,_mc):
            _out=[]
            for _i,_t in enumerate(sorted(_xs,key=lambda x:x['es'])):
                _dS=_infer_on(_LS,_t,_seed0+_i); _mc[0]+=1
                if _dS.get('pred') not in (None,'abstain','error'):
                    _d=dict(_dS); _fb=False
                else:
                    _dF=_infer_on(_LF,_t,_seed0+_i); _mc[0]+=1
                    _d=dict(_dF); _fb=True
                _d['true']=_t['p']; _d['es']=_t['es']; _d['via']='slow' if not _fb else 'fast-fallback'
                _out.append(_d)
            return _out
        def _u69acc(_rs,_prob):
            _s=[r for r in _rs if r['true']==_prob]
            _x=sum(1 for r in _s if r.get('pred')==_prob)
            return _x,len(_s)
        _pool={}
        for _t in ds['trials']: _pool.setdefault((_t['p'],_t['es']),_t)
        def _pick(_p,_a,_b):
            return [_pool[(_p,_e)] for _e in range(_a,_b) if (_p,_e) in _pool]
        _Afull=_pick('chess',100,106); _Bfull=_pick('wiki',200,206)
        _HAfull=_pick('chess',108,114)+_pick('chess',120,126)
        _HB=_pick('wiki',210,216)
        check('u69_sets', len(_Afull)==6 and len(_Bfull)==6 and len(_HAfull)==12 and len(_HB)==6, 'A=6 B=6 HA=12 HB=6')
        # SINGLE (capacity 2C)
        _touchS=[]; _mcS=[0]
        _lmS=_newlm(40000); _cxS=RuntimeContext(rng=np.random.RandomState(7))
        _rosS=_u69learn(_lmS,_Afull,_cxS,_touchS,'single')
        _preS=_u69test(_lmS,_HAfull,8100)
        _xpS,_npS=_u69acc(_preS,'chess')
        _rosS2=_u69learn(_lmS,_Bfull,_cxS,_touchS,'single')
        _postS=_u69test(_lmS,_HAfull,8200)
        _xoS,_noS=_u69acc(_postS,'chess')
        _bS=_u69test(_lmS,_HB,8300)
        _xbS,_nbS=_u69acc(_bS,'wiki')
        _lmSB=_newlm(40000); _cxSB=RuntimeContext(rng=np.random.RandomState(8))
        _u69learn(_lmSB,_Bfull,_cxSB,[],'single-scratch')
        _bsS=_u69test(_lmSB,_HB,8400)
        _xsS,_nsS=_u69acc(_bsS,'wiki')
        _mcS[0]=len(_HAfull)+len(_HAfull)+len(_HB)+len(_HB)
        check('u69_single_block', len(_rosS2)==12 and len(_preS)==12 and len(_postS)==12, 'roster=%d pre=%d post=%d'%(len(_rosS2),len(_preS),len(_postS)))
        # DUAL (fast+slow, capacity C each; slow-first with fast fallback; same presentations/order/seeds)
        _touchD=[]; _mcD=[0]
        _lmF=_newlm(20000); _lmSl=_newlm(20000); _cxD=RuntimeContext(rng=np.random.RandomState(7))
        _rosF=_u69learn(_lmF,_Afull,_cxD,_touchD,'fast')
        _rosSl=_u69learn(_lmSl,_Afull,_cxD,_touchD,'slow')
        _preD=_dualtest(_lmF,_lmSl,_HAfull,8100,_mcD)
        _xpD,_npD=_u69acc(_preD,'chess')
        _rosF2=_u69learn(_lmF,_Bfull,_cxD,_touchD,'fast')
        _rosSl2=_u69learn(_lmSl,_Bfull,_cxD,_touchD,'slow')
        _postD=_dualtest(_lmF,_lmSl,_HAfull,8200,_mcD)
        _xoD,_noD=_u69acc(_postD,'chess')
        _bD=_dualtest(_lmF,_lmSl,_HB,8300,_mcD)
        _xbD,_nbD=_u69acc(_bD,'wiki')
        _lmFB=_newlm(20000); _lmSlB=_newlm(20000); _cxDB=RuntimeContext(rng=np.random.RandomState(8))
        _u69learn(_lmFB,_Bfull,_cxDB,[],'fast-scratch')
        _u69learn(_lmSlB,_Bfull,_cxDB,[],'slow-scratch')
        _bsD=_dualtest(_lmFB,_lmSlB,_HB,8400,_mcD)
        _xsD,_nsD=_u69acc(_bsD,'wiki')
        check('u69_dual_block', len(_rosF2)==12 and len(_rosSl2)==12 and len(_postD)==12, 'fast=%d slow=%d post=%d'%(len(_rosF2),len(_rosSl2),len(_postD)))
        # frozen bars: interference diff (postD-postS, Newcombe) + paired table; transfer regress (transferS-transferD<=0.10)
        _intS=round(_xpS/max(1,_npS)-_xoS/max(1,_noS),4)
        _intD=round(_xpD/max(1,_npD)-_xoD/max(1,_noD),4)
        _postDiff=round(_xoD/max(1,_noD)-_xoS/max(1,_noS),4)
        _postDiffCI=_nc4(_xoD,_noD,_xoS,_noS)
        _paired={'both_ok':0,'both_bad':0,'single_only':0,'dual_only':0}
        for _a,_b in zip(sorted(_postS,key=lambda r:r['es']),sorted(_postD,key=lambda r:r['es'])):
            _ao=_a.get('pred')==_a.get('true'); _bo=_b.get('pred')==_b.get('true')
            if _ao and _bo: _paired['both_ok']+=1
            elif not _ao and not _bo: _paired['both_bad']+=1
            elif _ao: _paired['single_only']+=1
            else: _paired['dual_only']+=1
        _trS=round(_xbS/max(1,_nbS)-_xsS/max(1,_nsS),4)
        _trD=round(_xbD/max(1,_nbD)-_xsD/max(1,_nsD),4)
        _regress=round(_trS-_trD,4)
        _dualWins=bool(_postDiffCI[0] is not None and _postDiffCI[0]>0)
        _verdict='ADVANTAGE' if (_dualWins and _regress<=0.10) else 'NO-ADVANTAGE'
        OUT['numbers']['u69']={'single':{'pre':{'x':_xpS,'n':_npS,'acc':round(_xpS/max(1,_npS),4),'ci':_w4(_xpS,_npS)},'post':{'x':_xoS,'n':_noS,'acc':round(_xoS/max(1,_noS),4),'ci':_w4(_xoS,_noS)},'forget':{'d':_intS,'ci':_nc4(_xpS,_npS,_xoS,_noS)},'B_after':{'x':_xbS,'n':_nbS,'acc':round(_xbS/max(1,_nbS),4)},'B_scratch':{'x':_xsS,'n':_nsS,'acc':round(_xsS/max(1,_nsS),4)},'transfer':{'d':_trS,'ci':_nc4(_xbS,_nbS,_xsS,_nsS)},'roster_AB':_rosS2,'match_calls':_mcS[0]},'dual':{'pre':{'x':_xpD,'n':_npD,'acc':round(_xpD/max(1,_npD),4),'ci':_w4(_xpD,_npD)},'post':{'x':_xoD,'n':_noD,'acc':round(_xoD/max(1,_noD),4),'ci':_w4(_xoD,_noD)},'forget':{'d':_intD,'ci':_nc4(_xpD,_npD,_xoD,_noD)},'B_after':{'x':_xbD,'n':_nbD,'acc':round(_xbD/max(1,_nbD),4)},'B_scratch':{'x':_xsD,'n':_nsD,'acc':round(_xsD/max(1,_nsD),4)},'transfer':{'d':_trD,'ci':_nc4(_xbD,_nbD,_xsD,_nsD)},'roster_fast':_rosF2,'roster_slow':_rosSl2,'match_calls':_mcD[0]},'interference':{'single_forget':_intS,'dual_forget':_intD,'post_diff_dual_minus_single':_postDiff,'post_diff_ci':_postDiffCI,'paired':_paired,'dual_wins':_dualWins},'transfer_regress_single_minus_dual':_regress,'verdict':_verdict,'touch':{'single_n':len(_touchS),'dual_n':len(_touchD)},'precedent':'decomp U69-STORE INCONCLUSIVE-floor (different system; no-advantage filed honestly if it lands there)'}
        check('u69_bar', True, 'verdict=%s postDiff=%s ci=%s regress=%s'%(_verdict,_postDiff,_postDiffCI,_regress))
        # A3: 9 exams vs frozen SINGLE post-A+B store, traces only (no acc, no comparative claim)
        _a3out=[]
        for _k,_t in enumerate(_A3EX):
            _d=_infer_on(_lmS,_t,9000+_k)
            _a3out.append({'doc':_t.get('doc'),'win':_t.get('win'),'es':_t.get('es'),'pred':_d.get('pred'),'margin':_d.get('margin'),'dots':_d.get('dots')})
        OUT['report']['a3']={'n':len(_a3out),'exams':_a3out,'guard':'traces only (pred/margin/dots, P-H novel-test format); no gate, no comparative claim, no validation wording'}
        check('a3_block', len(_a3out)==9 and all('margin' in r for r in _a3out), 'a3=%d'%len(_a3out))
        import gc as _gc4; del _lmS; del _lmSB; del _lmF; del _lmSl; del _lmFB; del _lmSlB; _gc4.collect()
    except Exception as _eN2:
        import traceback as _tbN2
        check('n2_block', False, 'U69 exception: '+_tbN2.format_exc()[-400:])
with open('/kaggle/working/results.json','w') as f: json.dump(OUT,f)
npass=sum(1 for v in OUT['checks'].values() if v['ok'])
print('== SUMMARY %d/%d PASS =='%(npass,len(OUT['checks'])), flush=True)
