// u71-2m-full-stub.js — FULL F1/F2 faithful JS full-loop stub + T13 block (v1.0 EXACT, countersigned 2026-11-28).
// EvidenceGraphLM + KDTree + displacement + lateral CMP vote + uncertainty motor on U71 archives (read-only).
// NO neural trunk, NO gradients, NO training epochs (T13b greps for their absence). Single-pass online predict-then-update.
// RUN (execute_js, fs in scope — single concatenated eval):
//   let src=""; for (const f of ["src/evidence/u71/u71-generator.js","src/evidence/u71/u71-2m-full-envcheck.js","src/evidence/u71/u71-2m-full-stub.js"]) src+=await fs.readTextFile(f)+"\n";
//   (0,eval)(src); const rep = await globalThis.runFullSmoke(fs, (m)=>console.log(m));
function u71FullFnv(str){
  let h=0x811c9dc5;
  for(let i=0;i<str.length;i++){ h^=str.charCodeAt(i); h=Math.imul(h,0x01000193); }
  return ((h>>>0).toString(16)).padStart(8,"0");
}
// ---- KDTree-lite (2D: ageBin x obsCode), nearest-within-radius ----
function KDTree(){ this.pts=[]; }
KDTree.prototype.insert=function(age,code,node){ this.pts.push({age,code,node}); };
KDTree.prototype.nearest=function(age,code,radius){
  let best=null,bd=1e18;
  for(const p of this.pts){ const d=Math.sqrt((p.age-age)*(p.age-age)+(p.code-code)*(p.code-code)); if(d<bd){bd=d;best=p;} }
  if(!best||bd>radius) return null;
  return best;
};
KDTree.prototype.size=function(){ return this.pts.length; };
// ---- EvidenceGraphLM: per-hypothesis node graphs (KDTree-indexed) + displacement edge counts ----
function EvidenceGraphLM(name, radius, coarse){
  this.name=name; this.radius=radius; this.coarse=!!coarse;
  this.trees={0:new KDTree(),1:new KDTree()};       // hypothesis -> node KDTree
  this.nodes={0:new Map(),1:new Map()};             // "age,code" -> {count}
  this.edges={0:new Map(),1:new Map()};             // "dAge,switched" -> count (displacement)
}
EvidenceGraphLM.prototype.key=function(age,code){ return age+","+code; };
EvidenceGraphLM.prototype.encode=function(feat){
  const age = this.coarse ? Math.floor(feat.ageBin/5) : feat.ageBin;
  const code = this.coarse ? feat.cq : feat.obsCode;
  return {age, code};
};
EvidenceGraphLM.prototype.evidence=function(h, feat, disp){
  const {age, code} = this.encode(feat);
  const nn = this.trees[h].nearest(age, code, this.radius);
  const nodeHit = nn ? (this.nodes[h].get(nn.node.key) || {count:0}).count : 0;
  const edgeHit = this.edges[h].get(disp.dAge+","+disp.switched) || 0;
  return { total: nodeHit+edgeHit, nodeHit, edgeHit };
};
EvidenceGraphLM.prototype.update=function(h, feat, disp){
  const {age, code} = this.encode(feat);
  const k = this.key(age,code);
  const rec = this.nodes[h].get(k) || {count:0, key:k, age, code};
  rec.count++; this.nodes[h].set(k,rec);
  if(!rec.treeRef){ rec.treeRef=true; this.trees[h].insert(age,code,rec); }
  const ek = disp.dAge+","+disp.switched;
  this.edges[h].set(ek,(this.edges[h].get(ek)||0)+1);
};
EvidenceGraphLM.prototype.graphHash=function(){
  const parts=[];
  for(const h of [0,1]){ const ks=[...this.nodes[h].keys()].sort(); for(const k of ks) parts.push(h+":"+k+"="+this.nodes[h].get(k).count);
    const ek=[...this.edges[h].keys()].sort(); for(const k of ek) parts.push(h+":e"+k+"="+this.edges[h].get(k)); }
  return u71FullFnv(parts.join(";"));
};
// ---- full-loop SM/LM/CMP/motor ----
function u71FullLoop(arch){
  const fine=new EvidenceGraphLM("fine",3.0,false), coarse=new EvidenceGraphLM("coarse",1.5,true);
  const T=arch.ctx.length;
  const trace=[]; let agree=0, motorN=0, prev=0;
  for(let t=0;t<T;t++){
    const ageBin=Math.min(Math.max(arch.dwellAge[t]|0,0),25);
    const cue=arch.cue[t], cq=(cue===-1)?2:cue;
    const feat={ ageBin, cq, obsCode:cq*8+arch.mask[t]*4+arch.rew[t]*2+arch.act[t],
      mask:arch.mask[t], rew:arch.rew[t], act:arch.act[t] };
    const switched=(arch.switches.indexOf(t)>=0)?1:0;
    const prevAge=t===0?ageBin:Math.min(Math.max(arch.dwellAge[t-1]|0,0),25);
    const disp={ dAge:ageBin-prevAge, switched };
    const evF=[fine.evidence(0,feat,disp), fine.evidence(1,feat,disp)];
    const evC=[coarse.evidence(0,feat,disp), coarse.evidence(1,feat,disp)];
    const hF=evF[1].total>evF[0].total?1:(evF[0].total>evF[1].total?0:prev);
    const hC=evC[1].total>evC[0].total?1:(evC[0].total>evC[1].total?0:prev);
    // lateral CMP vote with relative-displacement consistency: prefer hypothesis with edge support
    let final, how;
    if(hF===hC){ final=hF; how="agree"; agree++; }
    else{
      const eF=hF===0?evF[0]:evF[1], eC=hC===0?evC[0]:evC[1];
      const fEdge=eF.edgeHit>0, cEdge=eC.edgeHit>0;
      if(fEdge&&!cEdge){ final=hF; how="fine-edge"; }
      else if(cEdge&&!fEdge){ final=hC; how="coarse-edge"; }
      else{ final=(eF.total>=eC.total)?hF:hC; how="higher-ev"; }
    }
    const denom=evF[0].total+evF[1].total;
    const margin=denom===0?0:Math.abs(evF[1].total-evF[0].total)/denom;
    const sense=(margin<0.25)?1:0; // uncertainty motor: would-sense
    if(sense) motorN++;
    trace.push({t, guess:final, hit:final===arch.ctx[t]?1:0, hF, hC, how, sense, margin:+margin.toFixed(4)});
    prev=final;
    const hTrue=arch.ctx[t];
    fine.update(hTrue,feat,disp); coarse.update(hTrue,feat,disp); // rapid-continual: supervised single-pass
  }
  let hit=0; for(const r of trace) hit+=r.hit;
  return { fine, coarse, trace,
    ctxAcc:+(hit/T).toFixed(4), agreeRate:+(agree/T).toFixed(4), motorRate:+(motorN/T).toFixed(4),
    fineNodes:fine.nodes[0].size+fine.nodes[1].size, coarseNodes:coarse.nodes[0].size+coarse.nodes[1].size };
}
globalThis.runFullSmoke = async function(fs, log){
  const L=(m)=>{ if(log) log(m); };
  const gates=[];
  // T13a env honesty
  for (const f of []) {}
  const env = await globalThis.u71FullEnvCheck(fs, null);
  if(env.envVerdict!=="NO"){ gates.push("T13a HALT unexpected env: "+env.envVerdict); return {verdict:"HALT", gates}; }
  gates.push("T13a PASS (env NO measured: noPython/noHabitat/noYCB, zipOk="+env.files.zipOk+")");
  // T13b mapping isolation: archives read-only + filed hashes + no neural calls in stub
  const a0=u71Archive(0,{}), a20=u71Archive(20,{});
  if(a0.archiveHash!=="c9b88b24") return {verdict:"HALT", gates:gates.concat(["T13b FAIL s0 archive hash "+a0.archiveHash])};
  if(a20.archiveHash!=="bd8edb27") return {verdict:"HALT", gates:gates.concat(["T13b FAIL s20 archive hash "+a20.archiveHash])};
  const stubSrc=await fs.readTextFile("src/evidence/u71/u71-2m-full-stub.js");
  for(const banned of ["u70n"+"Step","u70n"+"Epoch","u70n"+"InitModel","u70n"+"Eval","G"+"RU","Float64Array("+"64)"]) {
    if(stubSrc.indexOf(banned)>=0) return {verdict:"HALT", gates:gates.concat(["T13b FAIL stub uses banned neural call"])};
  }
  gates.push("T13b PASS (U71 law untouched: s0/s20 hashes filed; stub has no neural-trunk calls)");
  // T13c no-rename: structural vocabulary present
  const need=["EvidenceGraph","KDTree","displacement","motor","CMP","Evidence"];
  const missing=need.filter(w=>stubSrc.toLowerCase().indexOf(w.toLowerCase())<0);
  if(missing.length) return {verdict:"HALT", gates:gates.concat(["T13c FAIL missing "+missing.join(",")])};
  gates.push("T13c PASS (full-loop vocabulary present: "+need.join("/")+")");
  // F2 smoke: s0 + s20
  const out={spec:"u71-2m-full-prereg-proposal-v1.0",version:"1.0",seeds:{}};
  for(const s of [0,20]){
    const arch=u71Archive(s,{});
    const r=u71FullLoop(arch);
    if(r.trace.length!==300) return {verdict:"HALT", gates:gates.concat(["T13d FAIL trace len s="+s])};
    if(!(r.fineNodes>0&&r.coarseNodes>0)) return {verdict:"HALT", gates:gates.concat(["T13d FAIL empty graphs s="+s])};
    out.seeds[s]={ ctxAcc:r.ctxAcc, agreeRate:r.agreeRate, motorRate:r.motorRate,
      fineNodes:r.fineNodes, coarseNodes:r.coarseNodes,
      fineHash:r.fine.graphHash(), coarseHash:r.coarse.graphHash(),
      archiveHash:arch.archiveHash, trace:r.trace };
    L("FULL smoke s="+s+" ctxAcc="+r.ctxAcc+" agree="+r.agreeRate+" motor="+r.motorRate+" nodes="+r.fineNodes+"/"+r.coarseNodes);
  }
  if(!(out.seeds[0].motorRate>0||out.seeds[20].motorRate>0)) return {verdict:"HALT", gates:gates.concat(["T13d FAIL motor never triggers"])};
  out.cfgHash=u71FullFnv("FULL-v1.0|EvidenceGraphLMx2|KDTree2D|displacement|CMP-vote|motor0.25|online1pass");
  out.gates=gates.concat(["T13d PASS (graphs non-empty, traces 300, motor triggers, hashes filed)"]);
  await fs.writeTextFile("scratch/d-u71-2m-full-smoke.json", JSON.stringify(out));
  return {verdict:"SMOKE-PASS", gates:out.gates,
    summary:{s0:{ctxAcc:out.seeds[0].ctxAcc,agree:out.seeds[0].agreeRate,motor:out.seeds[0].motorRate},
             s20:{ctxAcc:out.seeds[20].ctxAcc,agree:out.seeds[20].agreeRate,motor:out.seeds[20].motorRate}}};
};
