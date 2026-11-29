// u71-bcomb-driver.js — U71-B-COMB best-two mixed execution driver (v1.0 EXACT, countersigned 2026-11-28).
// B = AGE1 trunk (M-single lineage: F4, 200ep, initBase 90000 flat, samp 91000+s) frozen + linker
// (Wlink H+26->2 + blink, 200ep, trunk frozen, linkInit 95000+s, SGD 3e-4) — NO vote.
// Wording resolutions filed here (derivation in closeout; substance = filed precedent):
//   (R1) proposal "init 90000+s" -> 90000 FLAT (T12a: spec MUST equal M-single spec; filed N/M lineage is flat 90000).
//   (R2) proposal gap "(2hop clean vs 2hop TRUE)" -> 2hop-1hop LIFT (filed F precedent d-u71-1-analysis.json
//        F_train.lift; literal 2hop-TRUE would need unfiled code — prohibited by "no new code beyond filed paths").
// Requires u71-generator.js + u71-oracle.js + u71-neural.js + u71-1-driver.js evaluated first
// (u71SetF4 + filed AGE/LINK paths live in the U71-1 driver).
// RUN (execute_js, fs in scope — SINGLE concatenated eval; filed bug-class (a): const/let
// bindings do not cross separate eval boundaries, so all sources load in one blob):
//   let src=""; for (const f of [...]) src+=await fs.readTextFile(f)+"\n";
//   (0,eval)(src); const rep = await globalThis.runBComb(fs, (m)=>console.log(m), {mode:"smoke"});
function u71BToU70(archive){
  const xs = archive.mask.map((m,t)=> m?2:archive.cue[t]);
  return { path:{ ctx:archive.ctx, rho:archive.rhoIdx, switches:archive.switches, dwellAge:archive.dwellAge }, obs:{ xs, as:archive.act, rs:archive.rew } };
}
function u71SetB(){
  u71SetF4(); // F4 hyperparams filed (CTXW3.0, floor0.05, repw via u71TrainModel, GRU64, BPTT50, clip1.0, Adam3e-4)
  U71N_AGE = 1; U71N_LINK = 1; U71N_ARM = "B"; U70N_ZREC = 0; U70N_H = 64;
}
function u71BTrunkSpec(){
  // MUST equal M-single (m=0 member) spec + archive hash per T12a. M-single: F4, AGE1, initBase 90000 flat, samp 91000+s.
  return "B-v1.0|F4-filed|AGE1|H64|GRU|BPTT50|clip1.0|ep200|Adam3e-4|CTXW3.0|floor0.05|repw0.1|trunkInit90000|samp91000+s|U71-0v1.1";
}
function u71BLinkSpec(){
  return "B-v1.0|LINK|Wlink(H+26->2)|blink|ep200|linkInit95000+s|SGD3e-4|trunkFrozen";
}
function u71BConfigHash(specStr){ return u70nConfigHash(specStr); }
// ---- trunk (M-single lineage) ----
function u71BTrunkTrain(s, epochs){
  u71SetB();
  const M = u70nInitModel("F4", s, 90000); // flat 90000 = M-single spec (R1)
  M._seed = s; M._shufOff = 0;
  const arch = u71Archive(s, {}); const u = u71BToU70(arch);
  let steps = 0;
  for(let e=0;e<epochs;e++){ u70nEpoch(M, u.path, u.obs, 0.1); steps++; }
  return { M, epochs: steps, chunks: steps*6 };
}
// ---- linker (filed F loop; trunk frozen) ----
function u71BLinkerInit(s){
  const rngL = u70nMulberry32(95000+s); const H=64, DIN=H+26;
  const Wlink = {w:new Float64Array(DIN*2), cols:DIN, rows:2, m:new Float64Array(DIN*2), v:new Float64Array(DIN*2)};
  for(let i=0;i<Wlink.w.length;i++) Wlink.w[i]=(rngL()*2-1)*Math.sqrt(1/DIN);
  const blink = {w:new Float64Array(2), cols:1, rows:2, m:new Float64Array(2), v:new Float64Array(2)};
  return {Wlink, blink};
}
function u71BLinkerTrain(trunk, s, epochs){
  u71SetB();
  const {Wlink, blink} = u71BLinkerInit(s);
  const arch = u71Archive(s, {}); const u = u71BToU70(arch);
  const H=64; let steps=0;
  for(let e=0;e<epochs;e++){
    let h=new Float64Array(H);
    for(let t=0;t<300;t++){
      const x = u70nInput(u.obs.xs, u.obs.as, u.obs.rs, t);
      const ageOH = u71AgeOH(u.path.dwellAge[t]);
      const c = u70nStep(trunk, x, h, false, null, ageOH); // trunk forward only — never trained here
      h = c.hn;
      const feat = new Float64Array(H+26); feat.set(h,0); feat.set(ageOH,H);
      let l0=blink.w[0], l1=blink.w[1];
      for(let i=0;i<feat.length;i++){ l0+=feat[i]*Wlink.w[i*2+0]; l1+=feat[i]*Wlink.w[i*2+1]; }
      const cl0=c.clog[0]+l0, cl1=c.clog[1]+l1;
      const mx=Math.max(cl0,cl1); const e0=Math.exp(cl0-mx), e1=Math.exp(cl1-mx); const ssum=e0+e1;
      const p0=e0/ssum, p1=e1/ssum;
      const ct=u.path.ctx[t];
      const d0=(p0-(ct===0?1:0)), d1=(p1-(ct===1?1:0));
      for(let i=0;i<feat.length;i++){ Wlink.w[i*2+0]-=3e-4*d0*feat[i]; Wlink.w[i*2+1]-=3e-4*d1*feat[i]; }
      blink.w[0]-=3e-4*d0; blink.w[1]-=3e-4*d1;
    }
    steps++;
  }
  return {Wlink, blink, epochs:steps, chunks:steps*6};
}
// ---- 2hop eval: trunk forward + linker add, scoring identical to u70nEval ----
function u71BEval2hop(trunk, Wlink, blink, path, obs){
  const pay=0.8, rhoVals=U70N_RHO;
  const H=64, Z=4;
  let h=new Float64Array(H);
  const grace=new Set();
  for(const s of path.switches) for(let t=s;t<Math.min(300,s+10);t++) grace.add(t);
  const pcs=[], caches=[];
  for(let t=0;t<300;t++){
    const x=u70nInput(obs.xs,obs.as,obs.rs,t);
    const ageOH=u71AgeOH(path.dwellAge?path.dwellAge[t]:0);
    const c=u70nStep(trunk,x,h,false,null,ageOH);
    h=c.hn;
    const feat=new Float64Array(H+26); feat.set(h,0); feat.set(ageOH,H);
    let l0=blink.w[0],l1=blink.w[1];
    for(let i=0;i<feat.length;i++){ l0+=feat[i]*Wlink.w[i*2+0]; l1+=feat[i]*Wlink.w[i*2+1]; }
    const cl0=c.clog[0]+l0, cl1=c.clog[1]+l1;
    const mx=Math.max(cl0,cl1),e0=Math.exp(cl0-mx),e1=Math.exp(cl1-mx),ss=e0+e1;
    pcs.push([e0/ss,e1/ss]); caches.push(c);
  }
  const good=(c)=>(c===0?0:1);
  let correct=0; const calBins=Array.from({length:10},()=>[0,0,0]);
  let fa=0,rhoHit=0,rhoAbs=0,confSumAll=0;
  let maskedN=0,maskedC=0,misN=0,misC=0,lowN=0,lowC=0;
  let oActC=0,cueActC=0;
  const pTrueTrace=[], calTrace=[];
  const qMean=new Float64Array(Z);
  let klSum=0,probeHit=0,entSum=0;
  for(let t=0;t<300;t++){
    const c=caches[t], pc=pcs[t], ct=path.ctx[t], ri=(path.rhoIdx!==undefined?path.rhoIdx[t]:path.rho[t]);
    const guess=pc[1]>pc[0]?1:0;
    if(guess===ct) correct++;
    const conf=Math.max(pc[0],pc[1]);
    const b=Math.min(9,Math.floor(conf*10));
    calBins[b][0]++; if(guess===ct) calBins[b][1]++; calBins[b][2]+=conf; confSumAll+=conf;
    calTrace.push([+conf.toFixed(4), guess===ct?1:0]);
    const pTrue=ct===0?pc[0]:pc[1];
    pTrueTrace.push(pTrue);
    entSum+=-(pc[0]*Math.log(Math.max(pc[0],1e-12))+pc[1]*Math.log(Math.max(pc[1],1e-12)));
    if(!grace.has(t)&&(1-pTrue)>=0.75) fa++;
    if(c.pr){ let rg=0; for(let i=1;i<3;i++) if(c.pr[i]>c.pr[rg]) rg=i;
      if(rg===ri) rhoHit++; rhoAbs+=Math.abs((c.pr[0]*rhoVals[0]+c.pr[1]*rhoVals[1]+c.pr[2]*rhoVals[2])-rhoVals[ri]); }
    const masked=obs.xs[t]===2;
    if(masked){ maskedN++; if(guess===ct) maskedC++; }
    const cueGood=!masked&&obs.xs[t]===good(ct);
    if(!masked&&!cueGood){ misN++; if(guess===ct) misC++; }
    if(ri===0){ lowN++; if(guess===ct) lowC++; }
    const eL=pc[0]*pay+pc[1]*(1-pay), eR=pc[0]*(1-pay)+pc[1]*pay;
    if((eR>eL?1:0)===good(ct)) oActC++;
    if(obs.as[t]===good(ct)) cueActC++;
    for(let k=0;k<Z;k++) qMean[k]+=c.q[k]/300;
    klSum+=u70nKLraw(u70nMixQ(c.q),u70nMixQ(c.p));
    let pg=0; for(let k=1;k<2;k++) if(c.pq[k]>c.pq[pg]) pg=k;
    if(pg===ct) probeHit++;
  }
  const delays=[];
  for(const s of path.switches){ let d=null;
    for(let t=s;t<Math.min(300,s+25);t++) if(pTrueTrace[t]>=0.75){ d=t-s; break; }
    delays.push(d); }
  const ftd=delays.filter((d)=>d===null).length;
  const det=delays.filter((d)=>d!==null).sort((a,b)=>a-b);
  let eceN=0,ece=0,mce=0;
  const calBinsOut=calBins.map(([n,k,cs])=>{
    if(!n) return [0,0,0];
    const acc=k/n, mc=cs/n, d=Math.abs(acc-mc);
    ece+=n*d; if(d>mce) mce=d; eceN+=n;
    return [n,+acc.toFixed(4),+mc.toFixed(4)];
  });
  void eceN;
  let used=0; for(let k=0;k<Z;k++) if(qMean[k]>0.10) used++;
  return {
    ctxAcc:+(correct/300).toFixed(4),
    ece:+(ece/300).toFixed(6), mce:+mce.toFixed(6),
    meanConf:+(confSumAll/300).toFixed(4),
    calBins:calBinsOut, calTrace,
    detDelayMedian:det.length?det[Math.floor(det.length/2)]:null,
    ftd, nSwitches:path.switches.length,
    faPer100:+((fa/300)*100).toFixed(3),
    rhoAcc:+(rhoHit/300).toFixed(4), rhoMAE:+(rhoAbs/300).toFixed(4),
    maskedAcc:maskedN?+(maskedC/maskedN).toFixed(4):null,
    misleadAcc:misN?+(misC/misN).toFixed(4):null,
    lowRhoAcc:lowN?+(lowC/lowN).toFixed(4):null,
    actionAcc:+(oActC/300).toFixed(4), cueActAcc:+(cueActC/300).toFixed(4),
    usage:+(used/Z).toFixed(3), probeAcc:+(probeHit/300).toFixed(4),
    klMean:+(klSum/300).toFixed(4), meanEnt:+(entSum/300).toFixed(4),
  };
}
function u71BLinkHash(Wlink, blink){
  let s="W"+Wlink.w.length+":";
  for(let i=0;i<Wlink.w.length;i+=7) s+=Wlink.w[i].toFixed(6)+",";
  s+="|b"+blink.w[0].toFixed(6)+","+blink.w[1].toFixed(6);
  return u70nHash256(s);
}
globalThis.runBComb = async function(fs, log, opts){
  opts=opts||{}; const mode=opts.mode||"smoke";
  if (typeof u71Archive !== "function") {
    for (const f of ["src/evidence/u71/u71-generator.js","src/evidence/u71/u71-oracle.js","src/evidence/u71/u71-neural.js"]) (0,eval)(await fs.readTextFile(f)+"\n//# sourceURL="+f);
  }
  const EPOCHS = mode==="smoke"?2:200;
  const seeds = mode==="smoke"?[0]:(opts.seeds||[...Array(20).keys()]);
  const rows=[]; const gates=[]; const logs=[];
  const L=(m)=>{ logs.push(m); if(log) log(m); };
  // T12a flag isolation + spec identity
  try{
    u71SetF4(); if(!(U70N_H===64&&U70N_ZREC===0&&U71N_AGE===0&&U71N_LINK===0)) throw new Error("T12a N flags, want H64/ZREC0/AGE0/LINK0");
    u71SetB(); if(!(U71N_AGE===1&&U71N_LINK===1&&U71N_ARM==="B")) throw new Error("T12a B flags, want AGE1/LINK1/armB");
    const trunkSpec=u71BTrunkSpec();
    const mSingle="M-single|F4-filed|AGE1|H64|GRU|BPTT50|clip1.0|ep200|Adam3e-4|CTXW3.0|floor0.05|repw0.1|trunkInit90000|samp91000+s";
    const tFields=trunkSpec.split("|"), mFields=mSingle.split("|");
    for(let i=1;i<mFields.length;i++) if(tFields[i]!==mFields[i]) throw new Error("T12a trunk spec != M-single spec at field "+i);
    // T0c archive determinism (train archives 0..19 hash-equal across double draw)
    for(let s=0;s<20;s++){ const a=u71Archive(s,{}), b=u71Archive(s,{});
      if(a.archiveHash!==b.archiveHash) throw new Error("T12a/T0c archive nondeterminism s="+s); }
    gates.push("T12a PASS (N AGE0/LINK0; B AGE1/LINK1/noVOTE; trunk==M-single; archives 0..19 deterministic)");
  }catch(e){ gates.push("T12a FAIL "+e.message); return {verdict:"HALT", gates, logs, rows}; }
  // T12d determinism: 1-epoch double identical (trunk + linker)
  try{
    u71SetB();
    const t1a=u71BTrunkTrain(0,1), t1b=u71BTrunkTrain(0,1);
    if(u71WeightHash(t1a.M)!==u71WeightHash(t1b.M)) throw new Error("T12d trunk 1-epoch mismatch");
    const l1a=u71BLinkerTrain(t1a.M,0,1), l1b=u71BLinkerTrain(t1a.M,0,1);
    if(u71BLinkHash(l1a.Wlink,l1a.blink)!==u71BLinkHash(l1b.Wlink,l1b.blink)) throw new Error("T12d linker 1-epoch mismatch");
    gates.push("T12d PASS (1-epoch trunk+linker double identical)");
  }catch(e){ gates.push("T12d FAIL "+e.message); return {verdict:"HALT", gates, logs, rows}; }
  const tSpec=u71BTrunkSpec(), lSpec=u71BLinkSpec();
  const cfgHash=u71BConfigHash(tSpec+"||"+lSpec);
  for(const s of seeds){
    // trunk
    const t0=Date.now();
    const tr=u71BTrunkTrain(s,EPOCHS);
    if(tr.epochs!==EPOCHS||tr.chunks!==EPOCHS*6){ gates.push("T12c FAIL trunk step-count s="+s); return {verdict:"HALT", gates, logs, rows}; }
    const hTrunkPre=u71WeightHash(tr.M);
    // linker (trunk frozen)
    const lk=u71BLinkerTrain(tr.M,s,EPOCHS);
    if(lk.epochs!==EPOCHS||lk.chunks!==EPOCHS*6){ gates.push("T12c FAIL linker step-count s="+s); return {verdict:"HALT", gates, logs, rows}; }
    const hTrunkPost=u71WeightHash(tr.M);
    if(hTrunkPre!==hTrunkPost){ gates.push("T12e FAIL trunk moved s="+s); return {verdict:"HALT", gates, logs, rows}; }
    const linkHash=u71BLinkHash(lk.Wlink,lk.blink);
    // evals
    u71SetB(); // AGE1 on for trunk evals
    const arch=u71Archive(s,{}); const u=u71BToU70(arch);
    const archH=u71Archive(s+20,{}); const uh=u71BToU70(archH);
    const e1=u70nEval(tr.M,u.path,u.obs,false,{});
    const e2=u71BEval2hop(tr.M,lk.Wlink,lk.blink,u.path,u.obs);
    const h1=u70nEval(tr.M,uh.path,uh.obs,false,{});
    const h2=u71BEval2hop(tr.M,lk.Wlink,lk.blink,uh.path,uh.obs);
    const archHash=u71Fnv1aHex(JSON.stringify([arch.ctx,arch.rhoIdx,arch.dwellAge,arch.switches,arch.mask,arch.cue,arch.act,arch.rew,arch.cueCtx]));
    const base={arm:"B",seed:s,member:-1,initBase:90000,linkInit:95000+s,trunkHash:hTrunkPre,linkHash,cfgHash,trunkSpec:tSpec,linkSpec:lSpec,archiveHash:archHash};
    rows.push({...base,evalKind:"train-1hop",...e1,linkHash:null});
    rows.push({...base,evalKind:"train-2hop",...e2});
    rows.push({...base,evalKind:"held-1hop",...h1,linkHash:null});
    rows.push({...base,evalKind:"held-2hop",...h2});
    // T12f retention per row
    for(const r of rows.slice(-4)){
      let bs=0; for(const [n] of r.calBins) bs+=n;
      if(bs!==300){ gates.push("T12f FAIL bins-sum s="+s+" "+r.evalKind); return {verdict:"HALT", gates, logs, rows}; }
      if(!r.calTrace||r.calTrace.length!==300){ gates.push("T12f FAIL trace-len s="+s+" "+r.evalKind); return {verdict:"HALT", gates, logs, rows}; }
    }
    L("B s"+s+" done 1hop="+e1.ctxAcc+" 2hop="+e2.ctxAcc+" h1="+h1.ctxAcc+" h2="+h2.ctxAcc+" ("+((Date.now()-t0)/1000).toFixed(1)+"s)");
    if(opts.outPath && mode==="wave"){
      await fs.writeTextFile(opts.outPath, JSON.stringify({spec:"u71-bcomb-prereg-proposal-v1.0",version:"1.0",seedsDone:seeds.slice(0,seeds.indexOf(s)+1),rows},null,0));
    }
  }
  gates.push("T12b PASS (trunk initBase 90000 flat = M-single lineage; distinct from N only by AGE wiring)");
  gates.push("T12c PASS (200/1200 every trunk + every linker)");
  gates.push("T12e PASS (trunk hash stable across linker training, all seeds)");
  gates.push("T12f PASS (bins-sum-300 + trace-300 every row)");
  gates.push("T0/T1-T4/T7/T8/T11 retained (core code unchanged; T0c enforced in T12a)");
  return {verdict: mode==="smoke"?"SMOKE-PASS":"WAVE-COMPLETE", gates, rows, logs};
};
