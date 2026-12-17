// Stage 1 v4 detector calibration — FROZEN script (authored before any candidate results).
// EXPLORATORY, arm-blind: full graph + random subsets + rand-walk visited sets
// (seeds disjoint from wave seeds). NO nav/nb traces, no arm comparison.
// PREDECLARED SELECTION CRITERION (written before seeing results):
//   Winner = highest mean ARI_all48 over the 60 subset sets
//   (20 random-82% + 20 random-61% + 20 rand-walk-T48), PROVIDED
//   full-graph ARI >= 0.80 (else disqualified); exact tie -> simpler
//   detector in order D1 > D2 > D3 > D4.
// Candidates (all on induced subgraph of the set, k=3):
//   D1 = unnormalized-Laplacian NJW evecs1..3 + single farthest k-means (v3 frozen)
//   D2 = D1 embedding + multi-restart deterministic k-means (best inertia)
//   D3 = normalized-Laplacian NJW evecs0..2 + multi-restart k-means
//   D4 = Bethe-Hessian embedding (r=sqrt(avg_deg)) + multi-restart k-means
// Saves FULL raw JSON to stage1-v4-detector-calibration.json BEFORE returning summary.
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function djb2(str){var h=5381;for(var i=0;i<str.length;i++)h=((h<<5)+h+str.charCodeAt(i))>>>0;return("0000000"+h.toString(16)).slice(-8)}
var N=48,PC=16,PIN=0.22,POUT=0.022,MB=20261214;
function clusterOf(i){return Math.floor(i/PC)}
function buildGraph(){for(var attempt=0;attempt<1000;attempt++){var rng=mulberry32(MB+attempt);var adj=[];for(var i=0;i<N;i++)adj.push([]);var edges=0;for(var a=0;a<N;a++)for(var b=a+1;b<N;b++){var p=clusterOf(a)===clusterOf(b)?PIN:POUT;if(rng()<p){adj[a].push(b);adj[b].push(a);edges++}}var seen=[0],vis={0:1};for(var q=0;q<seen.length;q++){var nb=adj[seen[q]];for(var k=0;k<nb.length;k++)if(!vis[nb[k]]){vis[nb[k]]=1;seen.push(nb[k])}}if(seen.length===N)return{adj:adj,edges:edges,masterSeedUsed:MB+attempt,attempts:attempt+1}}}
function comb2(x){return x*(x-1)/2}
function ari(A,B){var n=A.length;if(n<2)return 1;var ca={},cb={},cab={};for(var i=0;i<n;i++){ca[A[i]]=(ca[A[i]]||0)+1;cb[B[i]]=(cb[B[i]]||0)+1;var k=A[i]+"|"+B[i];cab[k]=(cab[k]||0)+1}var s=0;for(var k1 in cab)s+=comb2(cab[k1]);var sa=0,sb=0;for(var k2 in ca)sa+=comb2(ca[k2]);for(var k3 in cb)sb+=comb2(cb[k3]);var tot=comb2(n),exp=sa*sb/tot,mx=0.5*(sa+sb),den=mx-exp;return den===0?1:(s-exp)/den}
function jacobi(Ain){var n=Ain.length;var A=Ain.map(function(r){return r.slice()});var V=[];for(var i=0;i<n;i++){V.push(new Array(n).fill(0));V[i][i]=1}
for(var sweep=0;sweep<200;sweep++){var off=0;for(var p=0;p<n;p++)for(var q=p+1;q<n;q++)off+=A[p][q]*A[p][q];if(off<1e-20)break;
for(var pp=0;pp<n-1;pp++)for(var qq=pp+1;qq<n;qq++){var apq=A[pp][qq];if(Math.abs(apq)<1e-13)continue;var app=A[pp][pp],aqq=A[qq][qq];var tau=(aqq-app)/(2*apq);var t=(tau>=0?1:-1)/(Math.abs(tau)+Math.sqrt(1+tau*tau));var c=1/Math.sqrt(1+t*t),s=t*c;
for(var k=0;k<n;k++){var akp=A[k][pp],akq=A[k][qq];A[k][pp]=c*akp-s*akq;A[k][qq]=s*akp+c*akq}
for(var k2=0;k2<n;k2++){var apk=A[pp][k2],aqk=A[qq][k2];A[pp][k2]=c*apk-s*aqk;A[qq][k2]=s*apk+c*aqk}
for(var k3=0;k3<n;k3++){var vkp=V[k3][pp],vkq=V[k3][qq];V[k3][pp]=c*vkp-s*vkq;V[k3][qq]=s*vkp+c*vkq}}}
var idx=[];for(var i2=0;i2<n;i2++)idx.push(i2);idx.sort(function(x,y){return A[x][x]-A[y][y]});
return{vals:idx.map(function(i){return A[i][i]}),vecs:idx.map(function(col){var v=[];for(var r=0;r<n;r++)v.push(V[r][col]);return v})}}
function dist2(a,b){var d=0;for(var j=0;j<a.length;j++){var df=a[j]-b[j];d+=df*df}return d}
function farthestGreedy(pts,startIdx,K){var centers=[pts[startIdx].slice()];while(centers.length<K){var bi=-1,bd=-1;for(var i=0;i<pts.length;i++){var md=Infinity;for(var c=0;c<centers.length;c++){var d=dist2(pts[i],centers[c]);if(d<md)md=d}if(md>bd){bd=md;bi=i}}centers.push(pts[bi].slice())}return centers}
function kmeansRun(pts,centers0){var n=pts.length,dim=pts[0].length,K=centers0.length;var centers=centers0.map(function(c){return c.slice()});var lab=new Array(n).fill(-1);
for(var it=0;it<200;it++){var changed=false;for(var i=0;i<n;i++){var bc=0,bd=Infinity;for(var c=0;c<K;c++){var d=dist2(pts[i],centers[c]);if(d<bd){bd=d;bc=c}}if(lab[i]!==bc){lab[i]=bc;changed=true}}
var nc=centers.map(function(){return new Array(dim).fill(0)}),cnt=new Array(K).fill(0);for(var i2=0;i2<n;i2++){cnt[lab[i2]]++;for(var j=0;j<dim;j++)nc[lab[i2]][j]+=pts[i2][j]}
for(var c2=0;c2<K;c2++)if(cnt[c2])for(var j2=0;j2<dim;j2++)centers[c2][j2]=nc[c2][j2]/cnt[c2];if(!changed)break}
var inertia=0;for(var i3=0;i3<n;i3++)inertia+=dist2(pts[i3],centers[lab[i3]]);
return{lab:lab,inertia:inertia}}
function kmeansSingle(pts){return kmeansRun(pts,farthestGreedy(pts,0,3)).lab}
function kmeansMulti(pts){var n=pts.length;var dim=pts[0].length;var cen=new Array(dim).fill(0);pts.forEach(function(p){for(var j=0;j<dim;j++)cen[j]+=p[j]});for(var j2=0;j2<dim;j2++)cen[j2]/=n;
var farC=0,nearC=0,bdF=-1,bdN=Infinity;for(var i=0;i<n;i++){var d=dist2(pts[i],cen);if(d>bdF){bdF=d;farC=i}if(d<bdN){bdN=d;nearC=i}}
var starts=[0,n-1,Math.floor(n/2),Math.floor(n/3),Math.floor(2*n/3),farC,nearC];var seenS={},best=null;
for(var si=0;si<starts.length;si++){var st=starts[si];if(seenS[st])continue;seenS[st]=1;var r=kmeansRun(pts,farthestGreedy(pts,st,3));if(!best||r.inertia<best.inertia)best=r}
return best.lab}
function inducedAdj(adj,nodes){var pos={};nodes.forEach(function(v,i){pos[v]=i});var nbrs=nodes.map(function(v){return adj[v].filter(function(x){return pos[x]!==undefined}).map(function(x){return pos[x]})});return{nbrs:nbrs,pos:pos}}
function embUnnorm(adj,nodes){var n=nodes.length,ind=inducedAdj(adj,nodes);var L=[];for(var i=0;i<n;i++)L.push(new Array(n).fill(0));
for(var i2=0;i2<n;i2++){var deg=ind.nbrs[i2].length;L[i2][i2]=deg;ind.nbrs[i2].forEach(function(j){L[i2][j]-=1})}
var vecs=jacobi(L).vecs;return nodes.map(function(v,i){var r=[vecs[1][i],vecs[2][i],vecs[3][i]];var norm=Math.sqrt(r[0]*r[0]+r[1]*r[1]+r[2]*r[2])||1;return r.map(function(x){return x/norm})})}
function embNorm(adj,nodes){var n=nodes.length,ind=inducedAdj(adj,nodes);var deg=ind.nbrs.map(function(a){return a.length});var L=[];for(var i=0;i<n;i++)L.push(new Array(n).fill(0));
for(var i2=0;i2<n;i2++){L[i2][i2]=deg[i2]>0?1:0;ind.nbrs[i2].forEach(function(j){L[i2][j]-=1/Math.sqrt(deg[i2]*deg[j])})}
var vecs=jacobi(L).vecs;return nodes.map(function(v,i){var r=[vecs[0][i],vecs[1][i],vecs[2][i]];var norm=Math.sqrt(r[0]*r[0]+r[1]*r[1]+r[2]*r[2])||1;return r.map(function(x){return x/norm})})}
function embBethe(adj,nodes){var n=nodes.length,ind=inducedAdj(adj,nodes);var deg=ind.nbrs.map(function(a){return a.length});var avg=deg.reduce(function(x,y){return x+y},0)/n;var r=Math.sqrt(avg);
var H=[];for(var i=0;i<n;i++)H.push(new Array(n).fill(0));
for(var i2=0;i2<n;i2++){H[i2][i2]=(r*r-1)+deg[i2];ind.nbrs[i2].forEach(function(j){H[i2][j]-=r})}
var eig=jacobi(H);var neg=0;eig.vals.forEach(function(v){if(v<-1e-9)neg++});
var dims=(neg>=2)?Math.min(neg,3):3;
return{nodes:nodes.map(function(v,i){var row=[];for(var d=0;d<dims;d++)row.push(eig.vecs[d][i]);return row}),neg:neg}}
function metrics(adj,nodes,labels){var ariSub=+ari(nodes.map(clusterOf),labels).toFixed(6);var pos={};nodes.forEach(function(v,i){pos[v]=labels[i]});var labAll=new Array(N);var sg=0;for(var v=0;v<N;v++)labAll[v]=pos[v]!==undefined?("c"+pos[v]):("u"+(sg++));var truth=[];for(var v2=0;v2<N;v2++)truth.push(clusterOf(v2));return{ariSubset:ariSub,ariAll48:+ari(labAll,truth).toFixed(6)}}
function choiceIndex(seed,step,salt,len){return Math.floor(mulberry32(seed*1000003+step*131+salt)()*len)}
function startNode(seed){return Math.floor(mulberry32(seed*131+7)()*N)}
function randWalkVisited(adj,seed){var cur=startNode(seed),seen={},vis=[];function add(x){if(!seen[x]){seen[x]=1;vis.push(x)}}add(cur);for(var step=0;step<48;step++){var nb=adj[cur];cur=nb[choiceIndex(seed,step,3,nb.length)];add(cur)}return vis}
function randSubset(frac,trial){var rng=mulberry32(91000+trial*131+Math.floor(frac*1000));var idx=[];for(var i=0;i<N;i++)idx.push(i);for(var k=idx.length-1;k>0;k--){var j=Math.floor(rng()*(k+1));var t=idx[k];idx[k]=idx[j];idx[j]=t}return idx.slice(0,Math.round(frac*N)).sort(function(a,b){return a-b})}
var G=buildGraph();var adjHash=djb2(JSON.stringify(G.adj));
if(adjHash!=="068a7f88"||G.edges!==96)throw new Error("graph mismatch adjHash="+adjHash+" edges="+G.edges);
var sets=[];
var all=[];for(var i0=0;i0<N;i0++)all.push(i0);sets.push({kind:"full",id:"full",nodes:all});
for(var t=0;t<20;t++)sets.push({kind:"rand82",id:t,nodes:randSubset(0.82,t)});
for(var t2=0;t2<20;t2++)sets.push({kind:"rand61",id:t2,nodes:randSubset(0.61,t2)});
for(var t3=0;t3<20;t3++)sets.push({kind:"randwalkT48",id:2001+t3,nodes:randWalkVisited(G.adj,2001+t3)});
var detNames=["D1-unnorm-single","D2-unnorm-multi","D3-norm-multi","D4-bethe-multi"];
var rows=[];
sets.forEach(function(st){
  var eU=embUnnorm(G.adj,st.nodes);
  var labD1=kmeansSingle(eU), labD2=kmeansMulti(eU);
  var eN=embNorm(G.adj,st.nodes); var labD3=kmeansMulti(eN);
  var eB=embBethe(G.adj,st.nodes); var labD4=kmeansMulti(eB.nodes);
  [labD1,labD2,labD3,labD4].forEach(function(lab,di){var m=metrics(G.adj,st.nodes,lab);rows.push({setKind:st.kind,setId:st.id,n:st.nodes.length,detector:detNames[di],ariSubset:m.ariSubset,ariAll48:m.ariAll48,betheNegEigs:eB.neg})});
});
function agg(det,kind){var rs=rows.filter(function(r){return r.detector===det&&(kind==="ALLSUB"?(r.setKind!=="full"):r.setKind===kind)});return rs.length?+(rs.reduce(function(x,y){return x+y.ariAll48},0)/rs.length).toFixed(6):null}
function aggSub(det,kind){var rs=rows.filter(function(r){return r.detector===det&&(kind==="ALLSUB"?(r.setKind!=="full"):r.setKind===kind)});return rs.length?+(rs.reduce(function(x,y){return x+y.ariSubset},0)/rs.length).toFixed(6):null}
var summary={};detNames.forEach(function(d){summary[d]={fullARIall48:agg(d,"full"),meanARIall48_rand82:agg(d,"rand82"),meanARIall48_rand61:agg(d,"rand61"),meanARIall48_randwalk:agg(d,"randwalkT48"),meanARIall48_ALLSUBSETS:agg(d,"ALLSUB"),meanARIsubset_ALLSUBSETS:aggSub(d,"ALLSUB")}});
var res={kind:"stage1-v4-detector-calibration-EXPLORATORY-arm-blind-not-gated",
selectionCriterionPredeclared:"Winner = highest meanARIall48_ALLSUBSETS (60 sets: rand82+rand61+randwalkT48), fullARIall48>=0.80 required, exact tie -> D1>D2>D3>D4 order.",
graph:{edges:G.edges,degMean:+(G.adj.reduce(function(s,a){return s+a.length},0)/N).toFixed(6),adjHashVerified:adjHash,masterSeedUsed:G.masterSeedUsed},
summaryByDetector:summary,rows:rows,
note:"No nav/nb traces used. randwalk sets: rand arm (salt3) seeds 2001-2020 T=48 first-arrival visited sets. D3 uses normalized-Laplacian eigenvectors 0..2 NJW; D4 dims = min(#negative Bethe-Hessian eigenvalues,3) with fallback 3 smallest."};
await fs.writeTextFile("src/evidence/stage1/stage1-v4-detector-calibration.json",JSON.stringify(res,null,2));
return{savedTo:"src/evidence/stage1/stage1-v4-detector-calibration.json",graph:res.graph,summaryByDetector:summary};
