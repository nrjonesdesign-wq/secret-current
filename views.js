(function(){
if(!window.SC)return;
const {G,N,E,byId,TN,state,node,link,svg,zoom,fig,render,focusOn,fit,stopTour,edgeOn,other,esc,PR,reduce,setTab}=window.SC;
const vis=n=>!window.SC.typeOn||window.SC.typeOn(n);
/* views: paths, timeline, matrix, clusters */
const stageEl=document.querySelector('.stage');
let view='web';
const GSH={occult:'Occult',intel:'Intel',ufo:'UFO',counter:'Counter',consc:'Mind',psy:'Psyche',tech:'Tech',media:'Media',strange:'Strange',right:'Right',east:'East',faith:'Religion'};
const TR={d:3,p:2,s:1};
function zoomSet(set){if(!set.length)return;const w=fig.clientWidth,h=fig.clientHeight;const side=w>760?Math.min(450,w*.46):0,vw=w-side;const xs=set.map(m=>m.x),ys=set.map(m=>m.y);const x0=Math.min(...xs)-90,x1=Math.max(...xs)+90,y0=Math.min(...ys)-30,y1=Math.max(...ys)+30;const k=Math.max(.25,Math.min(vw/(x1-x0),h/(y1-y0),1.1));svg.transition().duration(reduce.matches?0:600).call(zoom.transform,d3.zoomIdentity.translate(vw/2-k*(x0+x1)/2,h/2-k*(y0+y1)/2).scale(k))}

/* hamburger menu for the views */
const menuBtn=document.getElementById('menu-btn'),menuEl=document.getElementById('views');
function menuClose(){if(!menuEl||menuEl.hidden)return;menuEl.hidden=true;menuBtn.setAttribute('aria-expanded','false')}
function menuOpen(){const cw=document.getElementById('ctlwrap');if(cw)cw.open=false;menuEl.hidden=false;menuBtn.setAttribute('aria-expanded','true');const s=menuEl.querySelector('[aria-selected=true]')||menuEl.querySelector('button');if(s)s.focus({preventScroll:true})}
if(menuBtn&&menuEl){
 menuBtn.addEventListener('click',e=>{e.stopPropagation();menuEl.hidden?menuOpen():menuClose()});
 menuEl.addEventListener('click',e=>{if(e.target.closest('[data-v]'))menuClose()});
 document.addEventListener('click',e=>{if(!menuEl.hidden&&!e.target.closest('#views')&&!e.target.closest('#menu-btn'))menuClose()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menuEl.hidden){menuClose();menuBtn.focus()}});
}

/* search & filters panel lives in the pinned bar; one overlay open at a time */
{const cw=document.getElementById('ctlwrap');if(cw){
 cw.addEventListener('toggle',()=>{if(cw.open){menuClose();const q=document.getElementById('q');if(q&&matchMedia('(pointer:fine)').matches)q.focus({preventScroll:true})}});
 document.addEventListener('click',e=>{if(cw.open&&!e.target.closest('#ctlwrap'))cw.open=false});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cw.open){cw.open=false;cw.querySelector('summary').focus()}});
}}
function setView(v){
 view=v;
 document.querySelectorAll('#views [data-v]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.v===v)));
 {const cur=document.querySelector(`#views [data-v="${v}"]`),lab=document.getElementById('menu-cur');if(cur&&lab)lab.textContent=cur.textContent;menuClose()}
 const web=v==='web'||v==='clusters';
 stageEl.hidden=!web;
 document.querySelectorAll('.vpanel').forEach(p=>{p.hidden=p.id!=='v-'+v});
 if(v==='clusters')paintClusters();else unpaintClusters();
 render();
 if(v==='paths')drawPaths();
 if(v==='time')drawTime();
 if(v==='matrix')drawMatrix();
 if(v==='groups')drawGroups();
 if(web)requestAnimationFrame(()=>fit());
}
function goTo(id){if(!byId[id])return;stopTour();if(view!=='clusters')setView('web');setTab('p');state.sel=id;render();stageEl.scrollIntoView({behavior:reduce.matches?'auto':'smooth',block:'start'});requestAnimationFrame(()=>focusOn(byId[id]))}


/* groups: one card per group, with a button to highlight it on the web */
const gOpen=new Set();
function drawGroups(){const el=document.getElementById('gcards');if(!el||!window.SC.groupCard)return;
 el.innerHTML=Object.keys(G).map(k=>{const h=window.SC.groupCard(k),i=h.indexOf('</h2>')+5,n=(h.match(/<p class="gstat">(\d+) names/)||[])[1];
  return `<details class="grp" data-k="${k}"${gOpen.has(k)?' open':''}><summary>${h.slice(h.indexOf('<h2>'),i).replace(/<\/span>([^<]*)<\/h2>/,'</span><span class="gname">$1</span></h2>').replace('</h2>',`<span class="gcount">${n?n+' names':''}</span><span class="gtog" aria-hidden="true"></span></h2>`)}</summary><div class="gbody">${h.slice(i,-6)}<button class="chip ghl" data-hl="${k}" style="--c:var(--g-${k})"><span class="sw" style="background:var(--g-${k})"></span>Highlight on the web</button></div></details>`}).join('');
 el.querySelectorAll('details.grp').forEach(d=>d.addEventListener('toggle',()=>{d.open?gOpen.add(d.dataset.k):gOpen.delete(d.dataset.k)}))}
{const gc=document.getElementById('gcards');if(gc)gc.addEventListener('click',ev=>{
 const go=ev.target.closest('[data-go]');if(go){goTo(go.dataset.go);return}
 const hl=ev.target.closest('[data-hl]');if(!hl)return;const k=hl.dataset.hl;
 state.hl.clear();state.hl.add(k);state.sel=null;
 document.querySelectorAll('#groups [data-g]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.g===k)));
 setView('web');render();stageEl.scrollIntoView({behavior:reduce.matches?'auto':'smooth',block:'start'})})}
/* paths */
const adj={};N.forEach(n=>adj[n.id]=[]);
E.forEach(e=>{adj[e.source.id].push([e.target.id,e]);adj[e.target.id].push([e.source.id,e])});
Object.values(adj).forEach(a=>a.sort((x,y)=>TR[y[1].tier]-TR[x[1].tier]));
function bfs(a,b,ok){const prev={[a]:null},q=[a];for(let i=0;i<q.length;i++){const u=q[i];for(const [v,e] of adj[u]){if(!ok[e.tier]||v in prev||!vis(byId[v]))continue;prev[v]=[u,e];if(v===b){const p=[];let x=b;while(prev[x]){p.unshift(prev[x][1]);x=prev[x][0]}return p}q.push(v)}}return null}
const pathNodes=(p,a)=>{const ns=[byId[a]];let cur=a;p.forEach(e=>{const o=other(e,cur);ns.push(o);cur=o.id});return ns};
const weakest=p=>p.reduce((w,e)=>TR[e.tier]<TR[w]?e.tier:w,'d');
let PATHS=[];
function chainHTML(t,sub,p,a,idx){const ns=pathNodes(p,a),wk=weakest(p);
 return `<div class="chain"><h3>${t}</h3><p class="gstat">${sub} · ${p.length} step${p.length>1?'s':''} · weakest link <span class="tag ${wk}">${TN[wk]}</span></p><ol>${ns.map((n,i)=>`<li><button class="nm" data-n="${esc(n.id)}"><span class="sw" style="background:var(--g-${n.g})"></span>${esc(n.label)}</button>${i<p.length?`<div class="hop t-${p[i].tier}"><span class="tag ${p[i].tier}">${TN[p[i].tier]}</span><p>${esc(p[i].note)}</p><a class="src" href="${esc(p[i].src)}" target="_blank" rel="noopener">Source</a></div>`:''}</li>`).join('')}</ol><button class="chip" data-show="${idx}">Show on the web</button></div>`}
function drawPaths(){
 const pa=document.getElementById('pa'),pb=document.getElementById('pb');
 if(!pa.options.length){const o=N.slice().sort((a,b)=>a.label.localeCompare(b.label)).map(n=>`<option value="${esc(n.id)}">${esc(n.label)}</option>`).join('');pa.innerHTML=o;pb.innerHTML=o;
  pa.value=byId[state.sel]?state.sel:(byId.parsons?'parsons':N[0].id);
  pb.value=byId.vallee&&pa.value!=='vallee'?'vallee':(byId.crowley&&pa.value!=='crowley'?'crowley':N.find(n=>n.id!==pa.value).id)}
 const a=pa.value,b=pb.value,out=document.getElementById('pout');
 PATHS=[];
 if(a===b){out.innerHTML='<p class="note">Pick two different names.</p>';return}
 const L=[['Strongest chain','Documented threads only',{d:1}],['Documented or plausible','No speculative threads',{d:1,p:1}],['Shortest chain','Any grade',{d:1,p:1,s:1}]];
 const seen=new Set();let html='';
 L.forEach(([t,sub,ok])=>{const p=bfs(a,b,ok);
  if(!p){html+=`<div class="chain none"><h3>${t}</h3><p class="note">No chain between these two using ${sub.toLowerCase()}.</p></div>`;return}
  const key=p.map(e=>E.indexOf(e)).join(',');if(seen.has(key))return;seen.add(key);
  const idx=PATHS.push({p,a,b})-1;html+=chainHTML(t,sub,p,a,idx)});
 out.innerHTML=html;
}
function showPath(i){const P0=PATHS[i];if(!P0)return;const {p,a,b}=P0,ns=pathNodes(p,a),ids=new Set(ns.map(n=>n.id)),es=new Set(p);
 setView('web');state.sel=null;render();
 node.classed('dim',d=>!ids.has(d.id)).classed('sel',d=>d.id===a||d.id===b);
 link.style('display',e=>es.has(e)||edgeOn(e)?null:'none').classed('dim',e=>!es.has(e)).classed('hot',e=>es.has(e));
 document.getElementById('card').innerHTML=`<button id="close" aria-label="Close">×</button><h2>${esc(byId[a].label)} to ${esc(byId[b].label)}</h2><p class="about">${p.length} steps · weakest link ${TN[weakest(p)].toLowerCase()}</p><ul>${p.map((e,k)=>`<li><button data-go="${esc(ns[k+1].id)}">${esc(ns[k+1].label)}</button><span class="tag ${e.tier}">${TN[e.tier]}</span><p>${esc(e.note)}</p></li>`).join('')}</ul>`;
 stageEl.scrollIntoView({behavior:reduce.matches?'auto':'smooth',block:'start'});
 requestAnimationFrame(()=>requestAnimationFrame(()=>zoomSet(ns)));
}

/* timeline */
let EV=null;
function drawTime(){
 if(!EV){EV=[];N.forEach(n=>{const p=PR[n.id];if(!p||!p.t)return;p.t.forEach(([d,x])=>{const m=String(d).match(/(1[0-9]{3}|20[0-9]{2})/);if(m)EV.push({y:+m[1],d:String(d),x,n})})});EV.sort((a,b)=>a.y-b.y||a.n.label.localeCompare(b.n.label))}
 const tg=document.getElementById('tg');
 if(tg.options.length<2)tg.insertAdjacentHTML('beforeend',Object.entries(G).map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join(''));
 const gs=tg.value?new Set([tg.value]):(state.hl.size?state.hl:null);
 const ev=EV.filter(e=>(!gs||gs.has(e.n.g))&&vis(e.n));
 document.getElementById('tnote').textContent=`${ev.length} dated events from the profiles${gs?' in '+[...gs].map(k=>G[k]).join(', '):''}. Tap a bar to jump to its decade, or a name to open its profile.`;
 const bars=document.getElementById('tbars'),ax=document.getElementById('tax'),out=document.getElementById('tout');
 if(!ev.length){bars.innerHTML='';ax.innerHTML='';out.innerHTML='';return}
 const d0=Math.floor(ev[0].y/10)*10,d1=Math.floor(ev[ev.length-1].y/10)*10,decs=[],by={};
 for(let d=d0;d<=d1;d+=10)decs.push(d);
 ev.forEach(e=>{const d=Math.floor(e.y/10)*10;(by[d]=by[d]||[]).push(e)});
 const mx=Math.max(...decs.map(d=>(by[d]||[]).length));
 bars.innerHTML=decs.map(d=>{const n=(by[d]||[]).length;return `<button data-dec="${d}" title="${d}s · ${n}" aria-label="${d}s: ${n} events"${n?'':' disabled'}><i style="height:${n/mx*100}%;min-height:${n?3:0}px"></i></button>`}).join('');
 ax.innerHTML=`<span>${d0}s</span><span>${d1}s</span>`;
 out.innerHTML=decs.filter(d=>by[d]).map(d=>`<h3 class="tdec" id="dec-${d}">${d}s <span class="gstat">${by[d].length} events</span></h3><ul class="tev">${by[d].map(e=>`<li><span class="yr">${esc(e.d)}</span><div><button class="nm sm" data-n="${esc(e.n.id)}"><span class="sw" style="background:var(--g-${e.n.g})"></span>${esc(e.n.label)}</button><p>${esc(e.x)}</p></div></li>`).join('')}</ul>`).join('');
}

/* matrix */
let mSel=null;
function drawMatrix(){
 const ks=Object.keys(G),M={};
 ks.forEach(a=>ks.forEach(b=>M[a+'|'+b]={d:0,p:0,s:0,n:0,e:[]}));
 E.filter(edgeOn).forEach(e=>{const a=e.source.g,b=e.target.g,add=c=>{c[e.tier]++;c.n++;c.e.push(e)};add(M[a+'|'+b]);if(a!==b)add(M[b+'|'+a])});
 let max=1;ks.forEach(a=>ks.forEach(b=>{if(a!==b)max=Math.max(max,M[a+'|'+b].n)}));
 if(!mSel){let best=null;ks.forEach(a=>ks.forEach(b=>{if(a<b&&(!best||M[a+'|'+b].n>M[best].n))best=a+'|'+b}));mSel=best}
 const [sa,sb]=mSel.split('|');
 document.getElementById('mx').innerHTML=`<thead><tr><th></th>${ks.map(k=>`<th scope="col">${esc(GSH[k]||k)}</th>`).join('')}</tr></thead><tbody>${ks.map(a=>`<tr><th scope="row"><span class="sw" style="background:var(--g-${a})"></span>${esc(GSH[a]||a)}</th>${ks.map(b=>{const c=M[a+'|'+b],al=Math.round(Math.min(1,c.n/max)*(a===b?35:75)),doc=c.n?Math.round(c.d/c.n*100):0,on=(a===sa&&b===sb)||(a===sb&&b===sa);return `<td><button data-cell="${a}|${b}" aria-pressed="${on}" aria-label="${esc(G[a])} and ${esc(G[b])}: ${c.n} threads, ${doc}% documented" style="background:color-mix(in srgb,var(--red) ${al}%,var(--bg))">${c.n||'·'}<i><b style="width:${doc}%"></b></i></button></td>`}).join('')}</tr>`).join('')}</tbody>`;
 const pairs=[];ks.forEach(a=>ks.forEach(b=>{if(a<b&&M[a+'|'+b].n)pairs.push([a,b,M[a+'|'+b]])}));pairs.sort((x,y)=>y[2].n-x[2].n);
 document.getElementById('mrank').innerHTML=`<ul class="tev">${pairs.slice(0,8).map(([a,b,c])=>`<li><span class="yr">${c.n}</span><div><button class="nm sm" data-cell="${a}|${b}">${esc(G[a])} ↔ ${esc(G[b])}</button><p class="gstat">${Math.round(c.d/c.n*100)}% documented · ${c.p} plausible · ${c.s} speculative</p></div></li>`).join('')}</ul>`;
 const c=M[mSel];
 document.getElementById('mout').innerHTML=`<h3 class="lbl" id="mhead">${esc(G[sa])}${sa===sb?' · within the group':' ↔ '+esc(G[sb])} · ${c.n} threads</h3><ul class="tev">${c.e.slice().sort((x,y)=>'dps'.indexOf(x.tier)-'dps'.indexOf(y.tier)).map(e=>`<li><span class="yr"><span class="tag ${e.tier}">${TN[e.tier]}</span></span><div><button class="nm sm" data-n="${esc(e.source.id)}">${esc(e.source.label)}</button> ↔ <button class="nm sm" data-n="${esc(e.target.id)}">${esc(e.target.label)}</button><p>${esc(e.note)}</p><a class="src" href="${esc(e.src)}" target="_blank" rel="noopener">Source</a></div></li>`).join('')||'<li><span></span><p class="note">No threads here with the current grade filters.</p></li>'}</ul>`;
}

/* clusters: Louvain modularity */
function louvain(n0,edges){
 let n=n0,members=Array.from({length:n0},(_,i)=>[i]),ed=edges;
 for(let level=0;level<20;level++){
  const nb=Array.from({length:n},()=>new Map()),k=new Float64Array(n);let m2=0;
  ed.forEach(([i,j,w])=>{if(i===j){nb[i].set(i,(nb[i].get(i)||0)+2*w);k[i]+=2*w;m2+=2*w;return}nb[i].set(j,(nb[i].get(j)||0)+w);nb[j].set(i,(nb[j].get(i)||0)+w);k[i]+=w;k[j]+=w;m2+=2*w});
  if(!m2)break;
  const c=Array.from({length:n},(_,i)=>i),tot=Float64Array.from(k);
  let any=false;
  for(let pass=0;pass<60;pass++){let moved=false;
   for(let i=0;i<n;i++){const ci=c[i],wt=new Map();nb[i].forEach((w,j)=>{if(j!==i)wt.set(c[j],(wt.get(c[j])||0)+w)});
    tot[ci]-=k[i];let best=ci,bg=(wt.get(ci)||0)-tot[ci]*k[i]/m2;
    wt.forEach((w,cc)=>{const g=w-tot[cc]*k[i]/m2;if(g>bg+1e-10){bg=g;best=cc}});
    tot[best]+=k[i];if(best!==ci){c[i]=best;moved=true;any=true}}
   if(!moved)break}
  if(!any)break;
  const map=new Map();c.forEach(x=>{if(!map.has(x))map.set(x,map.size)});
  const nn=map.size,nm=Array.from({length:nn},()=>[]);
  for(let i=0;i<n;i++)nm[map.get(c[i])].push(...members[i]);
  const ag=new Map();ed.forEach(([i,j,w])=>{let a=map.get(c[i]),b=map.get(c[j]);if(a>b)[a,b]=[b,a];const key=a+','+b;ag.set(key,(ag.get(key)||0)+w)});
  ed=[...ag].map(([key,w])=>{const [a,b]=key.split(',').map(Number);return [a,b,w]});
  members=nm;n=nn;
 }
 const out=new Array(n0);members.forEach((m,ci)=>m.forEach(i=>out[i]=ci));return out;
}
const CL={};
function clusters(mode){
 const key=mode+'|'+Object.entries(state.types||{}).filter(([,v])=>!v).map(([k])=>k).join(',');
 if(CL[key])return CL[key];
 const ix=Object.fromEntries(N.map((n,i)=>[n.id,i])),W=mode==='doc'?{d:1,p:0,s:0}:{d:3,p:2,s:1};
 const ed=E.filter(e=>W[e.tier]&&vis(e.source)&&vis(e.target)).map(e=>[ix[e.source.id],ix[e.target.id],W[e.tier]]);
 const raw=louvain(N.length,ed),mem={};
 N.forEach((n,i)=>(mem[raw[i]]=mem[raw[i]]||[]).push(n.id));
 const groups=Object.values(mem),loose=groups.filter(m=>m.length===1).flat();
 const list0=groups.filter(m=>m.length>1).sort((a,b)=>b.length-a.length||a[0].localeCompare(b[0]));
 const of={};list0.forEach((m,i)=>m.forEach(id=>of[id]=i));
 const list=list0.map((m,i)=>{
  const inner={},t={d:0,p:0,s:0};let ni=0;
  E.forEach(e=>{if(of[e.source.id]===i&&of[e.target.id]===i){t[e.tier]++;ni++;if(W[e.tier]){inner[e.source.id]=(inner[e.source.id]||0)+1;inner[e.target.id]=(inner[e.target.id]||0)+1}}});
  const gc={};m.forEach(id=>{const g=byId[id].g;gc[g]=(gc[g]||0)+1});
  const gs=Object.entries(gc).sort((a,b)=>b[1]-a[1]);
  const ms=m.slice().sort((a,b)=>(inner[b]||0)-(inner[a]||0)||byId[a].label.localeCompare(byId[b].label));
  return {i,m:ms,hub:ms[0],gs,dom:gs[0][0],t,n:ni};
 });
 return CL[key]={list,of,loose:loose.filter(id=>vis(byId[id]))};
}
let cMode='all';
const HUES=[268,188,142,38,328,212,92,12,298,166,54,238,120,350,80,200];
const ccol=i=>i==null?'#7a7a7a':`hsl(${HUES[i%HUES.length]} ${i<HUES.length?88:62}% ${i<HUES.length?68:58}%)`;
function paintClusters(){const C=clusters(cMode);node.select('rect').style('fill',d=>ccol(C.of[d.id]));drawClusters()}
function unpaintClusters(){node.select('rect').style('fill',null)}
function drawClusters(){
 const C=clusters(cMode),D=cMode==='all'?clusters('doc'):null;
 document.querySelectorAll('#cmode [data-m]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m===cMode)));
 const nm=c=>'Around '+byId[c.hub].label;
 const lc=c=>`<button class="nm sm" data-hc="${c.i}"><span class="sw" style="background:${ccol(c.i)}"></span>${esc(nm(c))}</button>`;
 const cards=C.list.map(c=>{let hold='';
  if(D){const cnt={};c.m.forEach(id=>{const k=D.of[id]!=null?D.of[id]:'x'+id;cnt[k]=(cnt[k]||0)+1});hold=` · ${Math.round(Math.max(...Object.values(cnt))/c.m.length*100)}% holds on documented threads alone`}
  return `<div class="ccard"><button class="chd" data-hc="${c.i}"><span class="sw" style="background:${ccol(c.i)}"></span>${esc(nm(c))}</button><p class="gstat">${c.m.length} names · ${c.n} threads inside · ${c.t.d} documented · ${c.t.p} plausible · ${c.t.s} speculative${hold}</p><p class="gmix">${c.gs.map(([g,v])=>`<span><span class="sw" style="background:var(--g-${g})"></span>${esc(G[g])} ${v}</span>`).join('')}</p><div class="cnames">${c.m.map(id=>`<button data-n="${esc(id)}">${esc(byId[id].label)}</button>`).join('')}</div></div>`}).join('');
 const splits=Object.keys(G).map(k=>{const cnt={};N.forEach(n=>{if(n.g===k&&C.of[n.id]!=null)cnt[C.of[n.id]]=(cnt[C.of[n.id]]||0)+1});return [k,Object.entries(cnt).filter(([,v])=>v>=3).sort((a,b)=>b[1]-a[1])]}).filter(([,p])=>p.length>=2);
 const merges=C.list.filter(c=>c.gs.length>1&&c.gs[1][1]>=3&&c.gs[1][1]>=c.m.length*.3);
 const bridges=[];C.list.forEach(c=>{if(c.m.length<4)return;c.m.forEach(id=>{if(byId[id].g!==c.dom)bridges.push([id,c])})});
 bridges.sort((x,y)=>(byId[y[0]].deg||0)-(byId[x[0]].deg||0)||byId[x[0]].label.localeCompare(byId[y[0]].label));
 document.getElementById('cout').innerHTML=`<p class="gstat">${C.list.length} clusters${C.loose.length?` · ${C.loose.length} names with no ${cMode==='doc'?'documented ':''}threads left uncolored`:''}</p>`+
 (splits.length?`<h3 class="lbl">Groups that split</h3><ul class="tev wide">${splits.map(([k,p])=>`<li><span class="sw" style="background:var(--g-${k})"></span><div><b>${esc(G[k])}</b> divides across ${p.length} clusters: ${p.map(([ci,v])=>`${lc(C.list[+ci])} <span class="gstat">${v} names</span>`).join(' ')}</div></li>`).join('')}</ul>`:'')+
 (merges.length?`<h3 class="lbl">Groups that merge</h3><ul class="tev wide">${merges.map(c=>`<li><span class="sw" style="background:${ccol(c.i)}"></span><div>${lc(c)} joins ${c.gs.filter(([,v])=>v>=2).map(([g,v])=>`${esc(G[g])} (${v})`).join(', ')}</div></li>`).join('')}</ul>`:'')+
 (bridges.length?`<h3 class="lbl">Bridges</h3><p class="note">Names placed in a cluster that is mostly another group. Often the most interesting leads.</p><ul class="tev wide">${bridges.slice(0,24).map(([id,c])=>`<li><span class="sw" style="background:var(--g-${byId[id].g})"></span><div><button class="nm sm" data-n="${esc(id)}">${esc(byId[id].label)}</button><p class="gstat">${esc(G[byId[id].g])} · sits in a cluster that is mostly ${esc(G[c.dom])}</p>${lc(c)}</div></li>`).join('')}</ul>`:'')+
 `<h3 class="lbl">Every cluster</h3><div class="cgrid">${cards}</div>`;
}
function showCluster(i){const c=clusters(cMode).list[i];if(!c)return;const ids=new Set(c.m);
 state.sel=null;render();
 node.classed('dim',d=>!ids.has(d.id));
 link.classed('dim',e=>!(ids.has(e.source.id)&&ids.has(e.target.id)));
 document.getElementById('card').innerHTML=`<button id="close" aria-label="Close">×</button><h2>Around ${esc(byId[c.hub].label)}</h2><p class="about">${c.m.length} names · mostly ${esc(G[c.dom])}</p><ul>${c.m.map(id=>`<li><button data-go="${esc(id)}">${esc(byId[id].label)}</button><p class="gstat">${esc(G[byId[id].g])}</p></li>`).join('')}</ul>`;
 stageEl.scrollIntoView({behavior:reduce.matches?'auto':'smooth',block:'start'});
 requestAnimationFrame(()=>zoomSet(N.filter(n=>ids.has(n.id))));
}

/* view wiring */
document.getElementById('views').addEventListener('click',ev=>{const b=ev.target.closest('[data-v]');if(b){stopTour();setView(b.dataset.v)}});
document.addEventListener('click',ev=>{
 if(!ev.target.closest('.vpanel'))return;
 const t=ev.target.closest('[data-n],[data-hc],[data-cell],[data-dec],[data-show],[data-m]');if(!t)return;
 const d=t.dataset;
 if(d.n)goTo(d.n);
 else if(d.hc!=null)showCluster(+d.hc);
 else if(d.cell){mSel=d.cell;drawMatrix();const mh=document.getElementById('mhead');if(mh)mh.scrollIntoView({behavior:reduce.matches?'auto':'smooth',block:'start'})}
 else if(d.dec){const el=document.getElementById('dec-'+d.dec);if(el)el.scrollIntoView({behavior:reduce.matches?'auto':'smooth',block:'start'})}
 else if(d.show!=null)showPath(+d.show);
 else if(d.m){cMode=d.m;paintClusters()}
});
document.getElementById('pa').addEventListener('change',drawPaths);
document.getElementById('pb').addEventListener('change',drawPaths);
document.getElementById('pswap').addEventListener('click',()=>{const a=document.getElementById('pa'),b=document.getElementById('pb'),x=a.value;a.value=b.value;b.value=x;drawPaths()});
document.getElementById('tg').addEventListener('change',drawTime);
document.getElementById('tiers').addEventListener('click',()=>{if(view==='matrix')drawMatrix()});
document.getElementById('types').addEventListener('click',()=>{if(view==='matrix')drawMatrix();if(view==='time')drawTime();if(view==='paths')drawPaths();if(view==='clusters')paintClusters()});
document.getElementById('groups').addEventListener('click',()=>{if(view==='time')drawTime()});

})();
