/* Secret Current audio tours: one thread of the map per episode.
   To add an episode: put the MP3 in audio/ and add an entry at the top of EPISODES.
   `nodes` are map node ids; each becomes a chip that jumps to that node on the web. */
const EPISODES=[
{n:10,title:"The Estimate",date:"2026-12-20",file:"audio/ep10-the-estimate.mp3",
 summary:"The Air Force's own engineers call the saucers real, its first project reportedly concludes they're interplanetary, and the report is said to be burned. Edward Ruppelt names the UFO, runs Blue Book through its golden age, writes the best inside account we have, then takes most of it back the year he dies.",
 nodes:["bluebook","hynek","roswell","robertson","nukes","condon","cia"]},
{n:9,title:"The Problem of the Public",date:"2026-12-20",file:"audio/ep09-the-problem-of-the-public.mp3",
 summary:"The CIA's Robertson Panel of 1953 decides the danger isn't in the sky but in the public mind: a science of mass panic built on a panic the newspapers mostly invented, a plan to debunk through Disney and the media, and secret spy planes the Air Force explained away as ice crystals.",
 nodes:["robertson","cia","bluebook","hynek","u2","skunkworks","nicap","condon"]},
{n:8,title:"Case Closed",date:"2026-12-20",file:"audio/ep08-case-closed.mp3",
 summary:"Roswell in layers: a secret nuclear-listening balloon, a flying disc and a weather balloon, Marcel and Moore, the destroyed base records, the Air Force's dummies, a hoax autopsy and a dead man's affidavit that turned up in a Pentagon UFO study.",
 nodes:["roswell","nukes","mj12","doty","bigelow","aawsap","aaro"]},
{n:7,title:"Mirage Men",date:"2026-12-20",file:"audio/ep07-mirage-men.mp3",
 summary:"A physicist reports lights over a nuclear weapons site, and the Air Force answers with a mythology. Paul Bennewitz, AFOSI agent Richard Doty, William Moore's 1989 confession, the Dulce base, MJ-12 and AARO.",
 nodes:["bennewitz","nukes","doty","howe","mj12","roswell","vallee","lazar","knapp","aaro"]},
{n:6,title:"The Control System",date:"2026-12-20",file:"audio/ep06-the-control-system.mp3",
 summary:"Jacques Vallée, from an erased tape at the Paris Observatory to Hynek's Invisible College, Passport to Magonia, the ARPANET, the control-system idea and the contested Trinity crash book.",
 nodes:["vallee","hynek","bluebook","condon","highstrange","marian","engelbart","arpanet","closeenc","bennewitz","doty","nolan","sol","trinity","kripal"]},
{n:5,title:"Access to Tools",date:"2026-12-19",file:"audio/ep05-access-to-tools.mp3",
 summary:"Stewart Brand's road from a Menlo Park LSD study to the Whole Earth Catalog, the Mother of All Demos, the WELL, the Global Business Network and the Pentagon's futurists.",
 nodes:["brand","alhubbard","harman","kesey","acidtests","engelbart","arpanet","vallee","barlow","wired"]},
{n:4,title:"The Religion of No Religion",date:"2026-12-19",file:"audio/ep04-the-religion-of-no-religion.mp3",
 summary:"Esalen: a mystic back from an Indian ashram and a survivor of electroshock open a bathhouse on a cliff. Then come Gestalt, the Army's warrior monks, Soviet hot-tub diplomacy and Boris Yeltsin.",
 nodes:["esalen","aurobindo","huxley","watts","reich","lilly","mckenna","kripal"]},
{n:3,title:"Captain Trips",date:"2026-12-19",file:"audio/ep03-captain-trips.mp3",
 summary:"One molecule, two programs. Al Hubbard hands out LSD to open minds while MKUltra doses people to break them, and a CIA-funded study in Menlo Park leaks into the counterculture.",
 nodes:["hofmann","osmond","huxley","alhubbard","mkultra","gottlieb","olson","wasson","kesey","hunter","acidtests","gdead","owsley","leary","harman","ions","helms"]},
{n:2,title:"Psychic Electronics",date:"2026-12-18",file:"audio/ep02-psychic-electronics.mp3",
 summary:"From John W. Campbell's cardboard psionic machine to SRI, the CIA and twenty years of Army remote viewing, with Scientology running through the founders and 'psionic assets' back in the news.",
 nodes:["hubbard","psionics","swann","targ","puthoff","stargate","cia","price","scientology","geller","puharich","mitchell","mcmoneagle","monroe","china","ttsa"]},
{n:1,title:"The Rocket and the Beast",date:"2026-12-18",file:"audio/ep01-the-rocket-and-the-beast.mp3",
 summary:"Jack Parsons: the Caltech Suicide Squad and JPL, Crowley's Agape Lodge, the Babalon Working with L. Ron Hubbard, the yacht swindle, Scientology's cover story, Marjorie Cameron and the film underground, an explosion in Pasadena and the 'door' some say opened in 1946.",
 nodes:["parsons","jpl","crowley","hubbard","cameron","anger","scientology","psionics","roswell","trinity"]}
];

(function(){
const panel=document.getElementById('v-audio');if(!panel)return;
const L=(window.SC&&window.SC.byId)||{};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtDate=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const fmtT=s=>{if(!isFinite(s))return'';s=Math.round(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const audio=document.getElementById('ep-audio');
let cur=null;
function chips(ep){return ep.nodes.filter(id=>L[id]).map(id=>`<button class="chip" data-n="${esc(id)}">${esc(L[id].label)}</button>`).join('')}
function load(ep,play){
 cur=ep;
 document.getElementById('ep-now').innerHTML=`<p class="lbl">${ep===EPISODES[0]?'Latest episode':'Now playing'} · Episode ${ep.n}</p><h3 class="ep-t">${esc(ep.title)}</h3><p class="ep-m">${fmtDate(ep.date)}<span id="ep-dur"></span></p><p class="ep-s">${esc(ep.summary)}</p>`;
 document.getElementById('ep-map').innerHTML=chips(ep);
 if(audio.getAttribute('src')!==ep.file){audio.src=ep.file;const t=+store.get('sc-ep-'+ep.n)||0;audio.addEventListener('loadedmetadata',()=>{if(t>5&&t<audio.duration-10)audio.currentTime=t},{once:true})}
 if('mediaSession' in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:`${ep.n}. ${ep.title}`,artist:'The Secret Current',album:'Secret Current Tours'});
 drawList();if(typeof mpDraw==='function')mpDraw();
 if(play)audio.play().catch(()=>{});
}
function drawList(){
 document.getElementById('ep-list').innerHTML=EPISODES.map(ep=>`<li class="${cur===ep?'on':''}"><button class="ep-row" data-ep="${ep.n}" aria-label="Play episode ${ep.n}, ${esc(ep.title)}"><span class="ep-n">${String(ep.n).padStart(2,'0')}</span><span class="ep-rt"><b>${esc(ep.title)}</b><span>${fmtDate(ep.date)}${store.get('sc-ep-done-'+ep.n)?' · played':''}</span></span><span class="ep-go" aria-hidden="true">${cur===ep&&!audio.paused?'❚❚':'▶\uFE0E'}</span></button></li>`).join('');
}
audio.addEventListener('loadedmetadata',()=>{const d=document.getElementById('ep-dur');if(d)d.textContent=' · '+fmtT(audio.duration)});
audio.addEventListener('timeupdate',()=>{if(cur&&Math.floor(audio.currentTime)%5===0)store.set('sc-ep-'+cur.n,audio.currentTime)});
const step=d=>EPISODES.find(e=>cur&&e.n===cur.n+d);
audio.addEventListener('ended',()=>{if(!cur)return;store.set('sc-ep-'+cur.n,0);store.set('sc-ep-done-'+cur.n,'1');const nx=step(1);if(nx){store.set('sc-ep-'+nx.n,0);load(nx,true)}else drawList()});
if('mediaSession' in navigator){try{navigator.mediaSession.setActionHandler('nexttrack',()=>{const e=step(1);if(e)load(e,true)});navigator.mediaSession.setActionHandler('previoustrack',()=>{const e=step(-1);if(e)load(e,true)})}catch(e){}}
audio.addEventListener('play',drawList);audio.addEventListener('pause',drawList);
panel.addEventListener('click',ev=>{const b=ev.target.closest('[data-ep]');if(!b)return;const ep=EPISODES.find(e=>e.n===+b.dataset.ep);if(ep===cur){audio.paused?audio.play():audio.pause()}else load(ep,true)});

/* pinned mini player under the tabs: same audio element, visible on every tab */
const mp={play:document.getElementById('mp-play'),back:document.getElementById('mp-back'),title:document.getElementById('mp-title'),bar:document.getElementById('mp-bar'),fill:document.getElementById('mp-fill'),time:document.getElementById('mp-time')};

function mpMarquee(label){const t=mp.title;
 t.innerHTML=`<span class="mq"><span>${esc(label)}</span><span aria-hidden="true">${esc(label)}</span></span>`;t.classList.add('run');
 requestAnimationFrame(()=>{const s=t.querySelector('.mq span');if(s)t.style.setProperty('--mq-d',Math.max(8,s.offsetWidth/34)+'s')})}
addEventListener('resize',()=>{if(cur&&mp.title){mp.title.dataset.label='';mpDraw()}});
function mpDraw(){if(!cur||!mp.play)return;const d=audio.duration,t=audio.currentTime||0;
 {const label=`${cur.n}. ${cur.title}`;if(mp.title.dataset.label!==label){mp.title.dataset.label=label;mpMarquee(label)}}
 mp.play.textContent=audio.paused?'▶\uFE0E':'❚❚';mp.play.setAttribute('aria-label',audio.paused?'Play':'Pause');mp.play.classList.toggle('on',!audio.paused);
 const pct=isFinite(d)&&d>0?t/d*100:0;mp.fill.style.width=pct+'%';mp.bar.setAttribute('aria-valuenow',Math.round(pct));
 mp.time.textContent=isFinite(d)?'-'+fmtT(Math.max(0,d-t)):''}
if(mp.play){
 mp.play.addEventListener('click',()=>{audio.paused?audio.play().catch(()=>{}):audio.pause()});
 mp.back.addEventListener('click',()=>{audio.currentTime=Math.max(0,audio.currentTime-15)});
 mp.title.addEventListener('click',()=>{const t=document.querySelector('#views [data-v="audio"]');if(t)t.click();document.querySelector('.dock').scrollIntoView({block:'start'})});
 const seek=e=>{const r=mp.bar.getBoundingClientRect();const x=Math.min(1,Math.max(0,((e.touches?e.touches[0].clientX:e.clientX)-r.left)/r.width));if(isFinite(audio.duration))audio.currentTime=x*audio.duration};
 let drag=false;mp.bar.addEventListener('pointerdown',e=>{drag=true;mp.bar.setPointerCapture(e.pointerId);seek(e)});
 mp.bar.addEventListener('pointermove',e=>{if(drag)seek(e)});mp.bar.addEventListener('pointerup',()=>{drag=false});
 mp.bar.addEventListener('keydown',e=>{if(e.key==='ArrowRight')audio.currentTime+=15;if(e.key==='ArrowLeft')audio.currentTime-=15});
 ['timeupdate','play','pause','loadedmetadata','ended'].forEach(ev=>audio.addEventListener(ev,mpDraw));
 if('mediaSession' in navigator){try{navigator.mediaSession.setActionHandler('seekbackward',()=>{audio.currentTime=Math.max(0,audio.currentTime-15)});navigator.mediaSession.setActionHandler('seekforward',()=>{audio.currentTime+=15})}catch(e){}}
}

/* "Start here" block at the top of the page: points at the next episode to hear */
const first=EPISODES[EPISODES.length-1],latest=EPISODES[0];
function nextUp(){
 const asc=EPISODES.slice().reverse();
 const live=cur&&!store.get('sc-ep-done-'+cur.n)&&(audio.currentTime>5||(+store.get('sc-ep-'+cur.n)||0)>5)?cur:null;
 const ep=live||asc.find(e=>!store.get('sc-ep-done-'+e.n));
 if(!ep)return {ep:first,lbl:'Start over with Episode 1'};
 const t=ep===cur?audio.currentTime:(+store.get('sc-ep-'+ep.n)||0);
 if(t>5)return {ep,lbl:`Resume Episode ${ep.n}`};
 if(ep===first)return {ep,lbl:'Start with Episode 1'};
 return {ep,lbl:`Up next · Episode ${ep.n}`};
}
function drawStart(){
 const set=(id,t)=>{const el=document.getElementById(id);if(el)el.textContent=t};
 const nu=nextUp(),b=document.querySelector('#start [data-start="first"] b');
 if(b)b.textContent='\u25B6\uFE0E '+nu.lbl;set('start-first',nu.ep.title);
 const lb=document.querySelector('#start [data-start="latest"]');if(lb)lb.hidden=nu.ep===latest;
}
{const set=(id,t)=>{const el=document.getElementById(id);if(el)el.textContent=t};
 set('start-latest-n',`Latest · Episode ${latest.n}`);set('start-latest',latest.title);
 set('start-s',`Narrated episodes that walk one thread of the map at a time, grading every claim as they go. ${EPISODES.length} episodes so far, fifteen to twenty minutes each, best on headphones. Start at the beginning or jump in anywhere.`);
 const st=document.getElementById('start');
 if(st)st.addEventListener('click',ev=>{const b=ev.target.closest('[data-start]');if(!b)return;const k=b.dataset.start;
  const tab=document.querySelector('#views [data-v="audio"]');
  if(k==='all'){if(tab)tab.click();document.querySelector('.dock').scrollIntoView({block:'start'});return}
  const nu=nextUp();
  if(k==='first'&&nu.lbl.startsWith('Start over'))for(const e of EPISODES){store.set('sc-ep-done-'+e.n,'');store.set('sc-ep-'+e.n,0)}
  const ep=k==='first'?nu.ep:latest;
  if(ep===cur){if(audio.paused)audio.play().catch(()=>{})}else load(ep,true);
  requestAnimationFrame(()=>document.querySelector('.dock').scrollIntoView({behavior:'smooth',block:'start'}))});
 ['play','pause','ended'].forEach(e=>audio.addEventListener(e,()=>setTimeout(drawStart,0)));
}
load(EPISODES[0],false);
mpDraw();drawStart();
if(location.hash==='#episodes'){const t=document.querySelector('#views [data-v="audio"]');if(t){t.click();requestAnimationFrame(()=>document.querySelector('.dock').scrollIntoView({block:'start'}))}}
document.querySelector('#views [data-v="audio"]').addEventListener('click',()=>{if(location.hash!=='#episodes')history.replaceState(null,'','#episodes')});
document.querySelectorAll('#views [data-v]:not([data-v="audio"])').forEach(b=>b.addEventListener('click',()=>{if(location.hash==='#episodes')history.replaceState(null,'',location.pathname+location.search)}));
})();
