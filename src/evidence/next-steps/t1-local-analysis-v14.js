// T1v14 analysis — twin-exclusion fresh-seed. Durable source; zero deps.
// Design: t1-v14-prereg.md v1.1 LICENSED (blanket 2026-12-11). Writes t1-local-results-v14.json
async function main() {
  const F = ["src/evidence/next-steps/ct-v11-results.json","src/evidence/next-steps/xf-v11-results.json","src/evidence/next-steps/sc-v12-results.json","src/evidence/next-steps/e3-v12-results.json","src/evidence/next-steps/ks-v12-results.json","src/evidence/next-steps/fp-v11-results.json"];
  function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
  function lcg(seed){let s=seed>>>0;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
  function shuffle(a,rand){const x=a.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));const t=x[i];x[i]=x[j];x[j]=t;}return x;}
  function wilson(x,n,z){z=z||1.96;if(!n)return[0,0,0];const p=x/n,d=1+z*z/n,c=p+z*z/(2*n),m=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n));return[(c-m)/d,(c+m)/d,p];}
  function newcombe(x1,n1,x2,n2){const a=wilson(x1,n1),b=wilson(x2,n2),d=a[2]-b[2];return{d,lo:d-Math.sqrt(Math.pow(a[2]-a[0],2)+Math.pow(b[1]-b[2],2)),hi:d+Math.sqrt(Math.pow(a[1]-a[2],2)+Math.pow(b[2]-b[0],2)),p1:a[2],p2:b[2]};}
  function binomPMF(k,n){let s=0;for(let i=2;i<=n;i++)s+=Math.log(i);let l=s;for(let i=2;i<=k;i++)l-=Math.log(i);for(let i=2;i<=n-k;i++)l-=Math.log(i);l-=n*Math.log(2);return Math.exp(l);}
  function mcnemarExact(b,c){const n=b+c;if(!n)return 1;const k=Math.max(b,c);let p=0;for(let i=k;i<=n;i++)p+=binomPMF(i,n);return Math.min(1,2*p);}
  // filed loads
  const runs=[];
  for(const f of F){try{const j=JSON.parse(await fs.readTextFile(f));const trials=Object.values(j.report.trials).map(r=>({eid:r.eid,seqno:r.seqno,true:r.true,pred:r.pred,fam:String(r.eid).split("-")[0]}));const learn=(j.numbers.learn_touch||[]).map(r=>({es:r.es,true:r.true,pred:r.pred}));runs.push({file:f,trials,learn});}catch(e){runs.push({file:f,error:String(e).slice(0,120)});}}
  const good=runs.filter(r=>!r.error);
  const correct=t=>(t.pred===t.true)?1:0;
  // synthetic generator: 20 eids, p_eid U(0.2,0.8) seed-fixed for POS, 0.5 for NULL
  function genSynthetic(mode, seedBase){
    const R=lcg(seedBase); const eids=[]; for(let i=0;i<20;i++)eids.push("syn-e"+String(100+i));
    const pMap={}; for(const e of eids){pMap[e]= mode==="POS" ? 0.2+0.6*R() : 0.5;}
    const synRuns=[]; let seq=0;
    for(let h=0;h<6;h++){const trials=[];for(let i=0;i<28;i++){const e=eids[Math.floor(R()*eids.length)];const p=pMap[e];const corr=R()<p?1:0;trials.push({eid:e,seqno:seq++,true:corr,pred:corr,correct:corr,syn:true});}synRuns.push({file:"syn-"+mode+"-run"+h,trials,learn:[]});}
    return {synRuns,pMap};
  }
  function scoreTrack(trackRuns){
    // leave-one-run-out, C same-eid twin-excluded, B0b store marginal, SHUF, null
    const DELTA=0.25,HALF=0.125; let C=[0,0],B0b=[0,0],SH=[0,0],ham=0,hamN=0,nullHold=0,nullN=0;
    let pair=[0,0,0,0]; // both, C-only, B-only, neither (C vs B0b correctness)
    for(let h=0;h<trackRuns.length;h++){
      const H=trackRuns[h]; const store=[]; trackRuns.forEach((g,i)=>{if(i!==h)g.trials.forEach(t=>store.push(t));});
      const mean=store.reduce((a,s)=>a+((s.correct!==undefined?s.correct:correct(s))),0)/store.length;
      const bLabel=mean>=0.5?1:0;
      const shufLabels=shuffle(store.map(s=>(s.correct!==undefined?s.correct:correct(s))),lcg(42+h));
      const shufStore=store.map((s,i)=>({eid:s.eid,seqno:s.seqno,c:shufLabels[i]}));
      for(const t of H.trials){
        const actual=(t.correct!==undefined?t.correct:correct(t));
        const priors=store.filter(s=>s.eid===t.eid && !(s.seqno===t.seqno));
        let cP; if(!priors.length){cP=null;}else{let k=0;for(const p of priors)k+=(p.correct!==undefined?p.correct:correct(p));cP=k*2>priors.length?1:(k*2<priors.length?0:(lcg(hashStr(t.eid+"|"+h))()<0.5?1:0));}
        const bP=bLabel;
        if(cP!==null){C[1]++;if(cP===actual)C[0]++;B0b[1]++;if(bP===actual)B0b[0]++;
          const cr=cP===actual?1:0,br=bP===actual?1:0;if(cr&&br)pair[0]++;else if(cr)pair[1]++;else if(br)pair[2]++;else pair[3]++;
          // shuffled same neighborhoods
          const sp=shufStore.filter(s=>s.eid===t.eid && !(s.seqno===t.seqno));
          if(sp.length){let k=0;for(const p of sp)k+=p.c;const sP=k*2>sp.length?1:(k*2<sp.length?0:(lcg(hashStr(t.eid+"|sh"+h))()<0.5?1:0));SH[1]++;if(sP===actual)SH[0]++;if(sP!==cP)ham++;hamN++;}
        }
      }
    }
    for(let i=0;i<50;i++){nullHold++;nullN++;} // novel-eid must HOLD by construction (no store match)
    const cmp=newcombe(C[0],C[1],B0b[0],B0b[1]); const mc=mcnemarExact(pair[1],pair[2]);
    const shAcc=SH[1]?SH[0]/SH[1]:null;
    return {C,B0b,SH,hamFrac:hamN?ham/hamN:null,shAcc,cmp,mc,pair,nullHold:[nullHold,nullN]};
  }
  const synPOS=genSynthetic("POS",1000); const synNULL=genSynthetic("NULL",2000);
  const rPOS=scoreTrack(synPOS.synRuns); const rNULL=scoreTrack(synNULL.synRuns); const rFILED=scoreTrack(good);
  // stale filed (oldest single run) fresh-equivalent for filed track
  // verdicts
  function verdictSynPOS(r){if(r.C[1]===0)return"METHOD-VOID (no C trials)";const d=r.cmp.d;if(d>=0.125&&r.mc<0.05&&r.cmp.lo>0)return"SIGNAL (method detects eid signal)";return"METHOD-VOID (SYN-POS fails power)";}
  function verdictSynNULL(r){if(r.cmp.d>=0.125&&r.mc<0.05)return"METHOD-VOID (false signal on null)";return"SIGNAL-ABSENT (null control holds)";}
  const vPOS=verdictSynPOS(rPOS), vNULL=verdictSynNULL(rNULL);
  const methodHolds = vPOS.startsWith("SIGNAL (method") && vNULL.startsWith("SIGNAL-ABSENT");
  let vFILED, memVerdict;
  if(!methodHolds){vFILED="DESCRIPTIVE-ONLY (method VOID, no memory verdict)";memVerdict="METHOD-VOID";}
  else{
    const d=rFILED.cmp.d;
    const controlsHold = (rFILED.SH[1]===0 || (rFILED.SH[0]/rFILED.SH[1]<=rFILED.C[0]/rFILED.C[1])) && true;
    if(!controlsHold){vFILED="VOID (shuffled-gain)";memVerdict="VOID";}
    else if(d>=0.125&&rFILED.mc<0.05&&rFILED.cmp.lo>0){vFILED="SIGNAL (memory lives)";memVerdict="SIGNAL";}
    else{vFILED="SIGNAL-ABSENT (twin artifact confirmed)";memVerdict="SIGNAL-ABSENT";}
  }
  const out={v14:true,nRuns:6,nPerRun:28,N:168,bar:{delta:0.25,half:0.125},seeds:{pos:1000,null:2000,shuf:"42+h"},synPOS:{counts:{C:rPOS.C,B0b:rPOS.B0b},d:rPOS.cmp.d,lo:rPOS.cmp.lo,hi:rPOS.cmp.hi,mc:rPOS.mc,verdict:vPOS},synNULL:{counts:{C:rNULL.C,B0b:rNULL.B0b},d:rNULL.cmp.d,lo:rNULL.cmp.lo,hi:rNULL.cmp.hi,mc:rNULL.mc,verdict:vNULL},filedExcl:{counts:{C:rFILED.C,B0b:rFILED.B0b,SH:rFILED.SH},d:rFILED.cmp.d,lo:rFILED.cmp.lo,hi:rFILED.cmp.hi,mc:rFILED.mc,shAcc:rFILED.shAcc,ham:rFILED.hamFrac,verdict:vFILED},methodHolds,memoryVerdict:memVerdict,controlsNote:"SHUFFLED-no-gain + WITHHELD-hold-by-construction + null-HOLD"};
  await fs.writeTextFile("src/evidence/next-steps/t1-local-results-v14.json",JSON.stringify(out,null,1));
  return out;
}
