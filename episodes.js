/* Secret Current audio tours: one thread of the map per episode.
   To add an episode: put the MP3 in audio/ and add an entry at the top of EPISODES.
   `nodes` are map node ids; each becomes a chip that jumps to that node on the web. */
const EPISODES=[
{n:50,title:"Condign",date:"2026-12-20",file:"audio/ep50-condign.mp3",
 summary:"Britain's sixty years of UFO files: a working party, Rendlesham, Nick Pope's desk, the Cosford triangles, and a secret report that blamed plasma that affects the brain, then told the government to stop looking.",
 nodes:["condign", "di55", "pope", "cosford", "rendlesham"]},
{n:49,title:"Thread-3",date:"2026-12-20",file:"audio/ep49-thread-3.mp3",
 summary:"A jellyfish of light over a Soviet city, a nationwide military net to catch UFOs, and the late-Soviet program George Knapp carried out of Russia. The other side of the Cold War sky.",
 nodes:["petrozavodsk", "setka", "thread3", "knapp", "aawsap"]},
{n:48,title:"Moon Dust",date:"2026-12-20",file:"audio/ep48-moon-dust.mp3",
 summary:"The Air Force really did run a secret program to recover what fell from the sky and fly it to Wright-Patterson. What the documents show it found, and why it sits behind every crash-retrieval story.",
 nodes:["moondust", "ftd", "bluebook", "kecksburg", "kean", "grusch"]},
{n:47,title:"Broken Arrows",date:"2026-12-20",file:"audio/ep47-broken-arrows.mp3",
 summary:"Green fireballs over Los Alamos, ten missiles dead at Malmstrom, a B-52 tracking a glow at Minot, a lost film from Big Sur, and drones over the bases today. UFOs and nuclear weapons.",
 nodes:["fireballs", "malmstrom", "salas", "hastings", "minot", "bigsur"]},
{n:46,title:"False Flags",date:"2026-12-20",file:"audio/ep46-false-flags.mp3",
 summary:"Israeli intelligence bombs in Egypt, the Joint Chiefs' Northwoods plan, a war begun on an attack that never happened, and NATO's secret armies. Documented false flags, one standard for every state.",
 nodes:["lavon", "northwoods", "lemnitzer", "tonkin", "gladio", "tension"]},
{n:45,title:"The Philadelphia Experiment",date:"2026-12-20",file:"audio/ep45-the-philadelphia-experiment.mp3",
 summary:"A merchant seaman's letters, an annotated book sent to the Navy, a UFO writer found dead, and a legend that grew from one source into Montauk and Stranger Things.",
 nodes:["philexp", "jessup", "allende", "wmoore", "ttbrown", "montauk"]},
{n:44,title:"Operation Mindfuck",date:"2026-12-20",file:"audio/ep44-operation-mindfuck.mp3",
 summary:"A joke religion born in a bowling alley, a Marine who served beside Lee Harvey Oswald, a DA hunting a second Oswald, and the Playboy prank that invented the modern Illuminati.",
 nodes:["thornley", "discordian", "oswald", "garrison", "mindfuck", "illuminatus"]},
{n:43,title:"The Process",date:"2026-12-20",file:"audio/ep43-the-process.mp3",
 summary:"Two ex-Scientologists, a hurricane in Mexico, and a church of Jehovah, Lucifer and Satan in black capes with German shepherds. Blamed for Manson and the Son of Sam, it ended as an animal sanctuary in Utah.",
 nodes:["process", "maclean", "degrimston", "terry", "sonofsam", "bestfriends"]},
{n:42,title:"Weird Scenes Inside the Canyon",date:"2026-12-20",file:"audio/ep42-weird-scenes-inside-the-canyon.mp3",
 summary:"An admiral at Tonkin and his son singing against the war. A secret Air Force film studio at the top of Laurel Canyon. Dave McGowan's case that the counterculture was managed, and why the evidence isn't there.",
 nodes:["laurel", "lookout", "admorrison", "tonkin", "morrison", "mcgowan"]},
{n:41,title:"Strange Harvest",date:"2026-12-20",file:"audio/ep41-strange-harvest.mp3",
 summary:"A dead horse in Colorado, cattle cut and cored across the West, unmarked helicopters, an astronaut-senator, a retired FBI agent who sat with the carcasses, and an Air Force agent who offered a filmmaker the aliens.",
 nodes:["mutilations", "rommel", "schmitt", "strangeharvest", "howe", "doty"]},
{n:40,title:"The Financier",date:"2026-12-20",file:"audio/ep40-the-financier.mp3",
 summary:"Jeffrey Epstein buys his way into elite science, abuses girls for years, and gets a deal no one else would. Three million pages later: what the files show about his money, his protectors, and the intelligence question.",
 nodes:["epstein", "edge", "ped", "medialab", "acosta", "epsteinfiles"]},
{n:39,title:"The Psychedelic Renaissance",date:"2026-12-20",file:"audio/ep39-the-psychedelic-renaissance.mp3",
 summary:"From MKUltra to the FDA: the molecule the CIA tried to weaponize and the counterculture tried to liberate comes back as a product, with Peter Thiel's money and a populist government's blessing.",
 nodes:["mkultra", "maps", "lykos", "compass", "thiel", "fda"]},
{n:38,title:"Hyperstition",date:"2026-12-20",file:"audio/ep38-hyperstition.mp3",
 summary:"A philosophy unit in Coventry mixes jungle, Lovecraft and numerology, and names fictions that make themselves real. Then Nick Land moves to Shanghai and writes The Dark Enlightenment, and Curtis Yarvin's ideas reach Peter Thiel and JD Vance.",
 nodes:["ccru", "plant", "land", "fisher", "hyperstition", "yarvin"]},
{n:37,title:"Hot Tub Diplomacy",date:"2026-12-20",file:"audio/ep37-hot-tub-diplomacy.mp3",
 summary:"Esalen goes to Moscow looking for psychics, builds a back channel through the coldest years of the Cold War, and puts Boris Yeltsin in a Houston supermarket.",
 nodes:["esalen", "trackwo", "hickman", "rockefeller", "yeltsin"]},
{n:36,title:"The Harvard Experiment",date:"2026-12-20",file:"audio/ep36-the-harvard-experiment.mp3",
 summary:"Henry Murray designed interrogations for the OSS. At Harvard he built a laboratory for humiliation and tested it for three years on a lonely sixteen-year-old: Ted Kaczynski. Down the hall, Timothy Leary handed out mushrooms.",
 nodes:["murray", "kaczynski", "leary", "mkultra"]},
{n:35,title:"The Center of the Cyclone",date:"2026-12-20",file:"audio/ep35-the-center-of-the-cyclone.mp3",
 summary:"John Lilly floats in the dark at a government lab, writes a classified paper on controlling human agents, teaches dolphins with NASA money, and comes back from ketamine with a warning about a machine intelligence.",
 nodes:["lilly", "floattank", "orderdolphin", "sagan", "ecco", "nasa"]},
{n:34,title:"Orgone",date:"2026-12-20",file:"audio/ep34-orgone.mp3",
 summary:"Wilhelm Reich explains fascism through repression and the Nazis burn his books. In America he sells boxes of life energy, fights UFOs in the desert, and dies in prison while the FDA burns his books again.",
 nodes:["reich", "orgone", "cloudbuster", "fda"]},
{n:33,title:"The First Earth Battalion",date:"2026-12-20",file:"audio/ep33-the-first-earth-battalion.mp3",
 summary:"A Vietnam veteran tours Esalen and comes back with a manual for warrior monks. The head of Army intelligence tries to walk through a wall, and Jon Ronson follows the trail to the goats and the interrogation cells.",
 nodes:["channon", "firstearth", "stubblebine", "ronson", "esalen"]},
{n:32,title:"The Psi Gap",date:"2026-12-20",file:"audio/ep32-the-psi-gap.mp3",
 summary:"A French rumor about a telepathic submarine, a Soviet scientist who uses it, a best-selling book, and a secret DIA report that cites it. How each side's fear of psychic weapons became the other side's evidence.",
 nodes:["psidiscoveries", "dia1972", "kulagina", "stargate", "dia"]},
{n:31,title:"The Aswang",date:"2026-12-20",file:"audio/ep31-the-aswang.mp3",
 summary:"An advertising man turned CIA psywar officer studies what Filipino villagers fear in the dark, and gives them a vampire. Edward Lansdale, from the Huk rebellion to a plan to fake the Second Coming over Cuba.",
 nodes:["lansdale", "aswang", "mongoose", "cia", "church"]},
{n:30,title:"The Age of Disclosure",date:"2026-12-20",file:"audio/ep30-the-age-of-disclosure.mp3",
 summary:"From the 2017 Times story and Grusch's testimony to the 2026 PURSUE files and another failed disclosure bill: where things stand, and how to read a government that discloses on its own terms. The season finale.",
 nodes:["grusch", "uapda", "agedisc", "pursue", "aaro", "burlison"]},
{n:29,title:"VALIS",date:"2026-12-20",file:"audio/ep29-valis.mp3",
 summary:"Philip K. Dick writes to the FBI about his readers, then a pink beam tells him the Roman Empire never ended. Eight thousand pages later, he still can't tell revelation from paranoia.",
 nodes:["pkd", "valis", "lem", "gnosis", "raw", "matrix"]},
{n:28,title:"The Medium Is the Message",date:"2026-12-20",file:"audio/ep28-the-medium-is-the-message.mp3",
 summary:"Marshall McLuhan says the medium matters more than the message, and an ad man launches him like a product. Jerry Mander wants television abolished, George Gerbner finds a frightened public, and Neil Postman says Huxley was right.",
 nodes:["mcluhan", "gossage", "mander", "gerbner", "postman", "huxley"]},
{n:27,title:"Mockingbird",date:"2026-12-20",file:"audio/ep27-mockingbird.mp3",
 summary:"Frank Wisner builds a Mighty Wurlitzer out of the world's press. The CIA funds Encounter and Animal Farm, wiretaps two columnists under the name Mockingbird, and a Senate committee and Carl Bernstein count the journalists.",
 nodes:["wisner", "mockingbird", "church", "bernstein", "ccf", "animalfarm"]},
{n:26,title:"Agent 666",date:"2026-12-20",file:"audio/ep26-agent-666.mp3",
 summary:"Aleister Crowley writes German propaganda in wartime New York, and an American file concludes he is on the British government's books. Richard Spence's case for the Great Beast as a secret agent, and how far the evidence goes.",
 nodes:["crowley", "spence", "viereck", "feilding", "knight", "fleming"]},
{n:25,title:"The Nine",date:"2026-12-20",file:"audio/ep25-the-nine.mp3",
 summary:"An Army doctor who lectured the Pentagon on ESP hears from a council of nine beings in Maine, finds them again in Uri Geller, and puts the creator of Star Trek at the table. Andrija Puharich and the Nine.",
 nodes:["puharich", "nine", "vinod", "geller", "roddenberry", "stargateconsp"]},
{n:24,title:"The Holographic Universe",date:"2026-12-20",file:"audio/ep24-the-holographic-universe.mp3",
 summary:"David Bohm, shut out of the bomb project and his own country, pictures a universe where everything is enfolded in everything else. Karl Pribram finds the hologram in the brain, Michael Talbot adds telepathy and UFOs, and the Army files it under the Gateway Process.",
 nodes:["bohm", "pribram", "talbot", "holo", "gabor", "holoprinciple"]},
{n:23,title:"Varginha",date:"2026-12-20",file:"audio/ep23-varginha.mp3",
 summary:"Three young women see a creature by a wall in a Brazilian coffee town. Rumors of army trucks and a capture spread fast; the army investigates itself, names a local man called Mudinho, and closes the file. Brazil's Roswell.",
 nodes:["varginha", "prato", "roswell"]},
{n:22,title:"The Belgian Wave",date:"2026-12-20",file:"audio/ep22-the-belgian-wave.mp3",
 summary:"Thousands of Belgians report silent black triangles. The air force cooperates with civilian researchers and scrambles F-16s that lock onto something and see nothing. The defining photo turns out to be polystyrene, and the wave is still not fully explained.",
 nodes:["belgium", "debrouwer", "sobeps", "kean"]},
{n:21,title:"Tehran 1976",date:"2026-12-20",file:"audio/ep21-tehran-1976.mp3",
 summary:"Two Iranian F-4s chase a light over Tehran. One loses its instruments; the other's weapons fail as the pilot tries to fire. The US attach\u00e9's report goes to the White House and the CIA, and the DIA calls it a classic. Philip Klass says Jupiter.",
 nodes:["tehran", "jafari", "dia", "klass", "nimitz"]},
{n:16,title:"The Wilson Memo",date:"2026-12-20",file:"audio/ep16-the-wilson-memo.mp3",
 summary:"Leaked notes describe a retired DIA director who found a crash-retrieval program inside a defense contractor and was refused a briefing. The admiral denies the meeting, exactly as the notes predicted he would. Season two opens.",
 nodes:["wilsonmemo", "twilson", "ericdavis", "greer", "mitchell", "puthoff", "grusch"]},
{n:20,title:"Paperclip",date:"2026-12-20",file:"audio/ep20-paperclip.mp3",
 summary:"How America brought home the engineers behind Hitler's rockets and the slave labor that built them, made one of them a Disney star, and let a French best-seller turn the story into occult myth.",
 nodes:["paperclip", "vonbraun", "rudolph", "strughold", "dora", "nasa", "mkultra", "morningmag"]},
{n:19,title:"The Ariel School",date:"2026-12-20",file:"audio/ep19-the-ariel-school.mp3",
 summary:"Sixty-two Zimbabwean schoolchildren say a craft landed and a being looked at them. A Harvard psychiatrist believes them, and is investigated by his own university.",
 nodes:["ariel", "mack", "kripal", "vallee"]},
{n:18,title:"The Mothman Prophecies",date:"2026-12-20",file:"audio/ep18-the-mothman-prophecies.mp3",
 summary:"A winged figure in an old explosives plant, men in black, and a bridge that fell. John Keel turns a West Virginia scare into a theory: the visitors have always been here, and they wear whatever mask we hand them.",
 nodes:["mothman", "keel", "barker", "vallee"]},
{n:17,title:"Rendlesham",date:"2026-12-20",file:"audio/ep17-rendlesham.mp3",
 summary:"Christmas 1980: American airmen follow lights into an English forest beside two nuclear-armed bases, and their deputy commander writes it up for the British government. A lighthouse, a tape, a memo, and a story that grew.",
 nodes:["rendlesham", "halt", "nukes", "malmstrom"]},
{n:15,title:"The Tic Tac",date:"2026-12-20",file:"audio/ep15-the-tic-tac.mp3",
 summary:"Navy pilots chase something off San Diego in 2004 that nobody has explained. Thirteen years later, a group of insiders takes the videos to the New York Times, reopening the subject in Congress, and leading to the 2026 release of the government's files. Season finale.",
 nodes:["aawsap", "bigelow", "reid", "elizondo", "ttsa", "puthoff", "grusch", "aaro"]},
{n:14,title:"The Collins Elite",date:"2026-12-20",file:"audio/ep14-the-collins-elite.mp3",
 summary:"A book claims a secret group in government decided the visitors were demons. The sourcing is thin. But a real Pentagon program studied a haunted ranch in Utah, and its own leaders say some officials objected on religious grounds.",
 nodes:["parsons", "crowley", "skinwalker", "bigelow", "aawsap", "elizondo", "reid"]},
{n:13,title:"The Gateway Process",date:"2026-12-20",file:"audio/ep13-the-gateway-process.mp3",
 summary:"A radio executive who said he left his body at night patents a way to steer the mind with two tones, one in each ear. The Army's psychic spies train with it, and an intelligence officer writes a cosmology to explain it, with one page missing. Best on headphones: this episode's bed uses the same effect.",
 nodes:["monroe", "stargate", "bentov", "mcmoneagle", "cia"]},
{n:12,title:"Electrogravitics",date:"2026-12-20",file:"audio/ep12-electrogravitics.mp3",
 summary:"Thomas Townsend Brown believed he could cancel gravity with high voltage. The physics says ion wind. But he helped found NICAP, his name got tangled in the Philadelphia Experiment legend, and for a few years in the 1950s the aerospace industry chased antigravity before the subject went silent.",
 nodes:["nicap", "skunkworks", "michels"]},
{n:11,title:"Close Encounters",date:"2026-12-20",file:"audio/ep11-close-encounters.mp3",
 summary:"The Air Force's own skeptic, J. Allen Hynek, spends eighteen years explaining UFOs away, until two words, swamp gas, make him a national joke and help end Blue Book. Freed, he gives the subject the language of close encounters, a cameo in Spielberg's film, and a quiet debt to Rudolf Steiner.",
 nodes:["hynek", "bluebook", "robertson", "condon", "closeenc", "vallee"]},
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
EPISODES.sort((a,b)=>b.n-a.n); // newest first, always in number order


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


/* The map follows the narration: each cue is [seconds into the episode, map name id], taken from the
   recording's own timeline. While an episode plays, the web selects and zooms to each name as it's spoken.
   Touching the map pauses following for 20 seconds. */
const CUES={"1":[[52.3,"crowley"],[64.9,"parsons"],[72.6,"scientology"],[112.2,"parsons"],[227.9,"jpl"],[258.1,"parsons"],[298.0,"nasa"],[302.1,"parsons"],[331.2,"china"],[374.8,"parsons"],[398.9,"crowley"],[410.0,"parsons"],[414.7,"crowley"],[450.3,"parsons"],[491.7,"crowley"],[507.3,"parsons"],[524.9,"hubbard"],[526.4,"parsons"],[529.0,"crowley"],[567.6,"parsons"],[599.2,"cameron"],[616.3,"crowley"],[621.9,"parsons"],[645.3,"crowley"],[653.0,"parsons"],[779.3,"scientology"],[791.6,"crowley"],[820.8,"scientology"],[846.4,"cameron"],[849.4,"parsons"],[858.4,"cameron"],[867.4,"anger"],[901.8,"parsons"],[996.0,"cameron"],[1010.4,"parsons"],[1021.7,"cameron"],[1027.9,"parsons"],[1069.1,"crowley"],[1091.1,"roswell"],[1096.8,"parsons"],[1112.1,"cameron"],[1123.5,"crowley"],[1158.8,"parsons"],[1202.2,"jpl"],[1206.1,"parsons"]],"2":[[58.9,"cia"],[111.0,"hubbard"],[258.2,"swann"],[282.7,"scientology"],[289.7,"swann"],[318.7,"targ"],[321.0,"cia"],[337.7,"puthoff"],[342.5,"cia"],[373.4,"puthoff"],[386.1,"swann"],[390.4,"price"],[408.2,"nsa"],[410.7,"cia"],[417.0,"price"],[431.6,"scientology"],[438.1,"cia"],[444.1,"price"],[475.6,"geller"],[484.1,"puthoff"],[487.5,"geller"],[490.4,"puharich"],[499.2,"mitchell"],[506.9,"geller"],[507.9,"cia"],[509.3,"mitchell"],[510.2,"puharich"],[523.3,"geller"],[542.8,"mossad"],[544.0,"cia"],[544.4,"geller"],[559.0,"cia"],[578.1,"stargate"],[580.5,"dia"],[600.8,"mcmoneagle"],[609.9,"monroe"],[661.4,"china"],[688.7,"stargate"],[715.9,"cia"],[740.2,"geller"],[763.0,"cia"],[811.9,"puthoff"],[821.2,"aawsap"],[827.1,"cia"],[828.6,"semivan"],[841.5,"agedisc"],[843.4,"targ"],[900.0,"cia"],[947.9,"mkultra"]],"3":[[36.4,"huxley"],[40.1,"alhubbard"],[51.0,"cia"],[91.6,"hofmann"],[133.4,"cia"],[135.8,"hofmann"],[159.9,"osmond"],[176.5,"huxley"],[189.7,"osmond"],[260.5,"huxley"],[282.5,"osmond"],[296.2,"huxley"],[301.0,"osmond"],[335.2,"cia"],[354.1,"osmond"],[370.0,"cia"],[380.8,"mkultra"],[387.8,"gottlieb"],[415.1,"church"],[428.0,"cia"],[564.8,"wasson"],[590.1,"mkultra"],[592.2,"cia"],[600.2,"mkultra"],[622.0,"kesey"],[634.6,"cia"],[639.4,"hunter"],[648.1,"mkultra"],[655.2,"kesey"],[668.3,"acidtests"],[670.5,"gdead"],[672.6,"owsley"],[677.8,"hunter"],[703.5,"leary"],[707.9,"huxley"],[712.9,"leary"],[716.0,"ramdass"],[719.3,"leary"],[730.4,"cia"],[736.8,"stark"],[742.7,"leary"],[747.6,"stark"],[768.5,"alhubbard"],[779.5,"harman"],[786.2,"puthoff"],[789.2,"cia"],[792.0,"harman"],[794.3,"ions"],[803.1,"mitchell"],[806.1,"harman"],[835.6,"cia"],[836.7,"helms"],[838.9,"mkultra"],[841.0,"gottlieb"],[861.1,"cia"],[912.9,"mkultra"],[922.3,"alhubbard"],[935.8,"bigsur"]],"4":[[6.0,"bigsur"],[97.3,"aurobindo"],[123.1,"price"],[152.7,"esalen"],[159.8,"price"],[162.4,"kripal"],[165.5,"price"],[182.6,"huxley"],[196.3,"price"],[197.5,"huxley"],[201.2,"bigsur"],[204.2,"jfk"],[208.4,"watts"],[250.9,"reich"],[290.0,"lilly"],[295.9,"mckenna"],[298.1,"sheldrake"],[321.5,"channon"],[343.9,"firstearth"],[364.5,"channon"],[369.4,"ronson"],[377.4,"firstearth"],[452.7,"stargate"],[464.5,"hickman"],[487.2,"trackwo"],[506.5,"bigsur"],[521.0,"cia"],[564.4,"yeltsin"],[577.2,"reagan"],[592.2,"yeltsin"],[650.8,"kripal"],[719.4,"yeltsin"],[741.2,"bigsur"],[743.3,"brand"]],"5":[[49.5,"brand"],[61.6,"bigsur"],[75.7,"brand"],[135.8,"alhubbard"],[142.6,"harman"],[160.1,"roswell"],[172.9,"harman"],[189.3,"brand"],[191.1,"kesey"],[203.2,"gdead"],[214.0,"brand"],[220.5,"nasa"],[232.8,"brand"],[238.5,"nasa"],[246.1,"brand"],[247.8,"nasa"],[255.7,"brand"],[344.5,"engelbart"],[354.7,"harman"],[356.3,"engelbart"],[362.1,"nasa"],[384.2,"brand"],[411.2,"engelbart"],[414.1,"arpanet"],[424.5,"vallee"],[437.7,"arpanet"],[460.7,"brand"],[523.4,"gdead"],[525.6,"barlow"],[551.6,"brand"],[556.7,"wired"],[558.0,"mcluhan"],[580.1,"barlow"],[604.8,"brand"],[791.2,"vallee"],[792.9,"arpanet"],[793.6,"bluebook"]],"6":[[44.8,"vallee"],[128.3,"nasa"],[145.0,"hynek"],[151.1,"bluebook"],[155.1,"hynek"],[167.6,"vallee"],[168.6,"hynek"],[198.0,"vallee"],[202.3,"hynek"],[215.7,"vallee"],[312.7,"hynek"],[313.5,"vallee"],[340.5,"arpanet"],[343.5,"engelbart"],[353.4,"arpanet"],[377.7,"closeenc"],[380.1,"hynek"],[389.5,"vallee"],[507.0,"bennewitz"],[527.2,"doty"],[528.6,"bennewitz"],[551.5,"vallee"],[572.1,"bennewitz"],[594.7,"vallee"],[607.9,"nolan"],[645.3,"vallee"],[648.4,"sol"],[651.0,"nolan"],[664.0,"vallee"],[692.2,"roswell"],[720.1,"vallee"],[749.4,"kripal"],[756.1,"aoti"],[760.4,"vallee"],[808.7,"bennewitz"],[824.2,"vallee"],[840.1,"doty"]],"7":[[51.0,"bennewitz"],[56.6,"vallee"],[144.5,"doty"],[171.9,"bennewitz"],[239.0,"doty"],[240.4,"bennewitz"],[373.1,"roswell"],[400.8,"bennewitz"],[407.2,"wmoore"],[454.8,"howe"],[507.3,"wmoore"],[517.8,"mj12"],[524.4,"roswell"],[528.9,"wmoore"],[556.1,"mj12"],[588.5,"vallee"],[592.8,"bennewitz"],[633.9,"wmoore"],[641.0,"cia"],[666.6,"wmoore"],[668.7,"lazar"],[672.5,"knapp"],[677.6,"area51"],[689.2,"lazar"],[694.3,"aaro"],[781.8,"roswell"],[787.4,"bennewitz"],[813.4,"roswell"]],"8":[[7.0,"roswell"],[362.0,"mj12"],[368.9,"roswell"],[391.1,"wmoore"],[412.6,"roswell"],[682.4,"dia"],[686.0,"aawsap"],[703.7,"roswell"],[713.9,"aaro"],[725.5,"roswell"],[736.6,"aawsap"],[797.4,"roswell"],[814.5,"cia"],[814.9,"robertson"]],"9":[[73.5,"roswell"],[230.9,"cia"],[357.4,"nazi"],[375.2,"hynek"],[378.0,"cia"],[556.4,"hynek"],[563.4,"bluebook"],[597.2,"nicap"],[629.2,"cia"],[756.2,"robertson"],[779.3,"cia"],[849.2,"ruppelt"],[850.3,"bluebook"],[852.1,"estimate"]],"10":[[64.9,"cia"],[98.4,"roswell"],[152.0,"twining"],[169.7,"sign"],[333.5,"estimate"],[425.0,"sign"],[431.7,"grudge"],[467.9,"twining"],[514.2,"ruppelt"],[558.9,"bluebook"],[564.7,"ruppelt"],[635.9,"hynek"],[681.0,"ruppelt"],[704.0,"robertson"],[707.6,"cia"],[715.5,"ruppelt"],[787.8,"malmstrom"],[813.9,"ruppelt"],[949.0,"hynek"]],"11":[[68.7,"ruppelt"],[127.6,"sign"],[140.1,"hynek"],[167.3,"cia"],[167.8,"robertson"],[193.4,"hynek"],[194.7,"robertson"],[202.9,"socorro"],[225.2,"hynek"],[226.2,"socorro"],[250.9,"hynek"],[282.3,"rosicrucians"],[292.4,"vallee"],[325.6,"hynek"],[375.0,"condon"],[384.8,"bluebook"],[421.7,"hynek"],[465.6,"cufos"],[506.1,"hynek"],[512.6,"closeenc"],[561.8,"hynek"],[571.1,"steiner"],[588.6,"hynek"],[590.4,"steiner"],[597.8,"hynek"],[598.5,"vallee"],[607.9,"hynek"],[686.3,"steiner"],[712.2,"ttbrown"]],"12":[[38.6,"holoprinciple"],[53.9,"ttbrown"],[64.8,"hynek"],[67.2,"closeenc"],[80.1,"ttbrown"],[214.8,"philexp"],[267.8,"ttbrown"],[270.1,"wmoore"],[283.1,"ttbrown"],[335.9,"nicap"],[347.3,"ttbrown"],[349.7,"nicap"],[393.5,"egrav"],[397.7,"ttbrown"],[544.9,"michels"],[547.2,"ttbrown"],[589.6,"holoprinciple"],[646.7,"monroe"]],"13":[[62.5,"monroe"],[68.0,"ttbrown"],[83.0,"rmonroe"],[214.1,"monroe"],[227.3,"rmonroe"],[258.1,"cia"],[283.5,"stargate"],[305.1,"monroe"],[307.8,"rmonroe"],[314.2,"mcmoneagle"],[316.6,"rmonroe"],[323.5,"cia"],[369.6,"bentov"],[423.8,"cia"],[476.2,"monroe"],[543.2,"rmonroe"],[562.0,"theosophy"],[580.6,"monroe"],[664.0,"collins"]],"14":[[41.6,"collins"],[90.3,"redfern"],[105.6,"parsons"],[113.4,"redfern"],[116.3,"parsons"],[117.2,"crowley"],[127.6,"redfern"],[142.7,"collins"],[161.0,"redfern"],[240.8,"keel"],[255.4,"vallee"],[284.9,"collins"],[307.1,"dia"],[310.8,"aawsap"],[324.5,"bigelow"],[329.8,"skinwalker"],[356.2,"aawsap"],[359.4,"bigelow"],[376.2,"aawsap"],[396.4,"elizondo"],[432.6,"collins"],[436.1,"reid"],[438.0,"aawsap"],[446.7,"elizondo"],[448.3,"aawsap"],[461.2,"collins"],[462.8,"elizondo"],[466.0,"redfern"],[495.5,"vallee"],[525.3,"collins"]],"15":[[115.9,"fravor"],[197.2,"aawsap"],[199.8,"dia"],[204.9,"bigelow"],[210.3,"reid"],[220.3,"skinwalker"],[228.7,"aawsap"],[244.9,"elizondo"],[253.9,"aawsap"],[265.5,"elizondo"],[284.5,"ttsa"],[295.0,"puthoff"],[314.0,"kean"],[330.7,"elizondo"],[359.5,"robertson"],[365.8,"bennewitz"],[386.4,"aawsap"],[443.0,"aaro"],[447.9,"grusch"],[479.5,"aaro"],[507.1,"pursue"],[518.2,"nasa"],[529.3,"pursue"]],"16":[[27.0,"dia"],[94.9,"greer"],[100.3,"mitchell"],[107.0,"ions"],[135.9,"greer"],[136.6,"mitchell"],[198.9,"puthoff"],[206.0,"aawsap"],[227.1,"bigelow"],[234.5,"aawsap"],[275.0,"mitchell"],[339.5,"mj12"],[383.6,"grusch"],[408.2,"uapda"],[411.7,"schumer"],[413.3,"rounds"],[425.1,"grusch"],[433.6,"aaro"],[492.3,"mj12"],[507.3,"roswell"]],"17":[[57.6,"rendlesham"],[158.8,"halt"],[350.3,"malmstrom"],[352.1,"roswell"],[391.4,"pope"],[462.3,"keel"],[463.6,"mothman"]],"18":[[14.7,"mothman"],[61.5,"rendlesham"],[76.4,"mothman"],[172.0,"keel"],[185.1,"mothman"],[238.1,"barker"],[284.4,"mothman"],[405.2,"vallee"],[426.3,"mothman"],[507.6,"ariel"]],"19":[[64.4,"ariel"],[71.1,"mothman"],[72.4,"keel"],[85.1,"ariel"],[387.5,"vallee"],[389.2,"kripal"],[473.0,"ariel"],[489.9,"paperclip"],[491.4,"vonbraun"]],"20":[[29.5,"rudolph"],[41.6,"nasa"],[49.5,"paperclip"],[55.4,"ariel"],[79.1,"vonbraun"],[104.0,"dora"],[157.1,"vonbraun"],[174.5,"paperclip"],[232.6,"strughold"],[282.1,"mkultra"],[287.4,"strughold"],[293.9,"paperclip"],[313.2,"vonbraun"],[367.4,"rudolph"],[380.2,"parsons"],[384.2,"jpl"],[386.2,"crowley"],[387.4,"parsons"],[388.5,"vonbraun"],[407.4,"morningmag"],[521.4,"tehran"]],"21":[[10.0,"tehran"],[141.1,"jafari"],[231.1,"tehran"],[242.2,"cia"],[250.4,"dia"],[280.1,"nsa"],[281.8,"robertson"],[285.4,"cia"],[333.5,"nicap"],[342.4,"klass"],[400.5,"jafari"],[411.1,"kean"],[420.5,"jafari"],[439.4,"cia"],[440.2,"nsa"],[456.8,"tehran"]],"22":[[132.4,"sobeps"],[149.5,"debrouwer"],[156.4,"sobeps"],[177.0,"kean"],[369.3,"sobeps"],[453.2,"varginha"]],"23":[[18.4,"ttbrown"],[48.8,"varginha"],[50.4,"roswell"],[66.1,"varginha"],[260.1,"roswell"],[318.5,"varginha"],[319.4,"prato"],[378.8,"varginha"],[380.3,"roswell"],[395.0,"holoprinciple"]],"24":[[31.7,"bohm"],[71.4,"holoprinciple"],[87.0,"manhattan"],[178.3,"krishnamurti"],[234.1,"gabor"],[269.2,"holoprinciple"],[279.4,"pribram"],[349.4,"talbot"],[353.7,"pribram"],[361.0,"talbot"],[388.9,"pribram"],[397.5,"monroe"],[404.7,"pribram"],[440.8,"holoprinciple"],[455.8,"talbot"],[463.5,"holoprinciple"],[519.6,"puharich"]],"25":[[15.6,"vinod"],[29.0,"puharich"],[38.0,"geller"],[51.2,"nine"],[63.7,"puharich"],[87.0,"roundtable"],[93.5,"wallace"],[123.5,"puharich"],[155.2,"einhorn"],[157.3,"puharich"],[160.0,"cia"],[177.5,"einhorn"],[190.3,"vinod"],[207.0,"puharich"],[222.6,"wasson"],[233.1,"puharich"],[251.3,"geller"],[255.9,"puharich"],[258.2,"geller"],[262.0,"puharich"],[263.2,"geller"],[270.3,"targ"],[271.6,"puthoff"],[282.5,"geller"],[323.1,"puharich"],[329.9,"nine"],[337.9,"roddenberry"],[354.4,"stargateconsp"],[370.8,"roddenberry"],[391.0,"nine"],[392.2,"puharich"],[395.0,"schlemmer"],[414.5,"puharich"],[479.9,"crowley"],[485.4,"britintel"]],"26":[[7.5,"crowley"],[68.3,"parsons"],[77.9,"crowley"],[88.7,"china"],[104.9,"crowley"],[108.7,"britintel"],[117.4,"crowley"],[160.5,"viereck"],[165.6,"crowley"],[167.2,"viereck"],[181.9,"britintel"],[186.3,"crowley"],[219.9,"spence"],[222.8,"feilding"],[233.6,"crowley"],[241.3,"feilding"],[242.2,"crowley"],[246.0,"britintel"],[259.2,"crowley"],[293.1,"spence"],[306.5,"crowley"],[324.2,"wheatley"],[325.4,"crowley"],[329.2,"knight"],[347.1,"crowley"],[349.7,"wheatley"],[351.4,"crowley"],[367.7,"fleming"],[372.1,"crowley"],[433.2,"parsons"],[442.6,"cia"]],"27":[[8.7,"cia"],[11.8,"wisner"],[46.1,"cia"],[76.7,"wisner"],[96.4,"cordmeyer"],[100.9,"cia"],[135.7,"ccf"],[154.5,"animalfarm"],[168.5,"cia"],[175.1,"ccf"],[192.5,"cia"],[206.5,"mockingbird"],[213.1,"cia"],[245.8,"mockingbird"],[268.2,"church"],[270.5,"cia"],[316.5,"bernstein"],[323.6,"cia"],[348.3,"church"],[353.7,"cia"],[365.6,"church"],[373.2,"cia"],[391.3,"robertson"],[395.1,"cia"],[406.7,"doty"],[441.1,"cia"],[444.2,"animalfarm"],[484.7,"mcluhan"]],"28":[[14.3,"mcluhan"],[136.1,"gossage"],[153.5,"mcluhan"],[160.9,"brand"],[168.3,"wired"],[169.8,"mcluhan"],[178.9,"gossage"],[182.8,"mander"],[185.5,"mcluhan"],[189.4,"mander"],[270.3,"gerbner"],[325.4,"postman"],[330.7,"mcluhan"],[335.6,"postman"],[344.8,"huxley"],[357.8,"postman"],[359.6,"huxley"],[412.3,"robertson"],[417.4,"mcluhan"],[419.2,"postman"],[503.9,"pkd"],[505.4,"valis"]],"29":[[8.7,"pkd"],[56.5,"valis"],[70.1,"pkd"],[105.7,"cia"],[141.3,"lem"],[241.6,"valis"],[342.5,"raw"],[361.9,"vallee"],[373.6,"pkd"],[387.0,"matrix"]],"30":[[77.9,"elizondo"],[87.9,"grusch"],[125.6,"uapda"],[127.4,"schumer"],[128.7,"rounds"],[132.3,"oswald"],[145.8,"aaro"],[171.1,"agedisc"],[176.5,"elizondo"],[221.2,"luna"],[222.9,"burchett"],[238.3,"pursue"],[267.5,"aaro"],[273.0,"kosloski"],[289.9,"mickwest"],[291.9,"seth"],[297.8,"aaro"],[299.3,"kirkpatrick"],[315.6,"uapda"],[331.2,"burlison"],[370.9,"vallee"],[392.8,"robertson"],[394.5,"cia"],[443.7,"gdead"],[449.1,"tehran"]],"31":[[66.4,"lansdale"],[87.4,"cia"],[99.9,"lansdale"],[288.8,"jfk"],[291.0,"lansdale"],[292.8,"mongoose"],[302.2,"church"],[384.0,"lansdale"]],"32":[[34.4,"dia"],[75.8,"psidiscoveries"],[143.8,"morningmag"],[182.8,"kulagina"],[239.4,"dia"],[248.3,"dia1972"],[291.2,"cia"],[301.6,"targ"],[302.7,"puthoff"],[309.3,"stargate"],[392.8,"firstearth"]],"33":[[36.9,"stubblebine"],[47.4,"firstearth"],[64.1,"channon"],[101.2,"ronson"],[105.5,"firstearth"],[127.2,"channon"],[196.7,"stubblebine"],[202.6,"ronson"],[204.3,"stubblebine"],[237.2,"ronson"],[274.1,"firstearth"],[310.6,"channon"],[321.9,"ronson"],[331.2,"channon"],[344.4,"stubblebine"],[394.6,"firstearth"],[421.9,"reich"]],"34":[[10.6,"fda"],[42.0,"reich"],[61.1,"freud"],[165.0,"reich"],[208.5,"fda"],[234.7,"reich"]],"35":[[95.7,"lilly"],[174.9,"nasa"],[180.2,"lilly"],[194.1,"sagan"],[198.1,"lilly"],[205.7,"orderdolphin"],[232.7,"lilly"],[273.8,"ecco"],[295.9,"lilly"],[342.6,"nasa"],[362.1,"ecco"],[391.7,"kaczynski"]],"36":[[42.5,"kaczynski"],[66.0,"murray"],[97.2,"lansdale"],[98.0,"crowley"],[122.1,"murray"],[144.1,"kaczynski"],[148.0,"murray"],[161.9,"kaczynski"],[168.7,"murray"],[191.8,"kaczynski"],[208.0,"leary"],[216.4,"murray"],[234.1,"leary"],[235.8,"murray"],[237.9,"mkultra"],[238.9,"cia"],[244.8,"murray"],[247.5,"cia"],[264.5,"murray"],[266.8,"mkultra"],[269.0,"cia"],[280.8,"kaczynski"],[366.9,"leary"],[384.0,"cia"],[406.6,"yeltsin"]],"37":[[36.1,"yeltsin"],[41.4,"bigsur"],[167.1,"trackwo"],[172.8,"rockefeller"],[175.9,"hickman"],[213.4,"cia"],[217.1,"hickman"],[243.6,"yeltsin"],[257.9,"reagan"],[264.2,"yeltsin"],[375.2,"land"],[376.6,"ccru"]],"38":[[66.7,"plant"],[72.2,"land"],[80.7,"deleuze"],[105.7,"plant"],[107.5,"ccru"],[114.7,"fisher"],[129.2,"ccru"],[204.9,"plant"],[213.6,"ccru"],[227.8,"darkenl"],[245.8,"yarvin"],[260.2,"thiel"],[262.3,"yarvin"],[266.2,"vance"],[267.0,"thiel"],[268.4,"yarvin"],[276.3,"vance"],[278.2,"yarvin"],[288.4,"ccru"],[290.0,"fisher"],[360.3,"ccru"],[383.6,"thiel"],[386.8,"mkultra"]],"39":[[7.2,"cia"],[31.8,"fda"],[44.7,"thiel"],[69.7,"hofmann"],[71.8,"cia"],[72.2,"mkultra"],[74.2,"alhubbard"],[75.3,"kesey"],[76.5,"gdead"],[78.7,"leary"],[83.3,"murray"],[120.9,"maps"],[166.9,"compass"],[173.6,"thiel"],[199.9,"cia"],[210.9,"yarvin"],[219.6,"maps"],[221.0,"lykos"],[329.2,"cia"],[350.1,"mkultra"],[377.2,"epstein"]],"40":[[66.1,"epstein"],[74.5,"holoprinciple"],[98.9,"epstein"],[127.5,"holoprinciple"],[135.8,"edge"],[140.7,"epstein"],[239.1,"acosta"],[249.5,"trump"],[252.8,"epstein"],[256.8,"acosta"],[264.6,"epstein"],[303.4,"maxwell"],[324.7,"mossad"],[331.6,"epstein"],[334.9,"barak"],[345.2,"epstein"],[346.4,"barak"],[367.4,"epstein"],[370.1,"acosta"],[370.9,"epstein"],[378.4,"mossad"],[392.0,"epstein"],[397.1,"barak"],[399.2,"epstein"],[401.2,"mossad"],[422.4,"epstein"]],"41":[[185.0,"schmitt"],[228.0,"rommel"],[314.1,"howe"],[319.5,"strangeharvest"],[379.2,"bennewitz"],[387.8,"doty"],[397.1,"bennewitz"],[406.0,"howe"],[455.4,"bennewitz"],[488.7,"bigelow"],[495.3,"skinwalker"]],"42":[[33.7,"admorrison"],[40.2,"morrison"],[104.2,"young"],[212.5,"mcgowan"],[228.3,"morrison"],[255.4,"mcgowan"],[276.9,"anger"],[279.7,"crowley"],[298.5,"manson"],[360.6,"mcgowan"],[425.5,"cia"],[428.7,"ccf"],[451.8,"mcgowan"],[471.3,"cia"]],"43":[[13.9,"young"],[40.7,"process"],[70.9,"scientology"],[75.4,"maclean"],[81.9,"scientology"],[118.0,"degrimston"],[276.1,"terry"],[378.6,"bestfriends"],[494.8,"oswald"],[501.1,"mindfuck"]],"44":[[51.8,"oswald"],[65.3,"mindfuck"],[83.1,"thornley"],[107.3,"discordian"],[144.4,"garrison"],[147.2,"discordian"],[160.0,"thornley"],[179.9,"oswald"],[180.9,"thornley"],[183.7,"oswald"],[200.3,"thornley"],[204.7,"oswald"],[218.3,"thornley"],[234.2,"oswald"],[239.3,"garrison"],[242.7,"jfk"],[247.5,"garrison"],[259.0,"oswald"],[262.5,"garrison"],[263.7,"thornley"],[267.2,"oswald"],[270.7,"garrison"],[273.6,"thornley"],[276.6,"oswald"],[288.6,"thornley"],[303.1,"raw"],[311.5,"thornley"],[318.8,"mindfuck"],[355.6,"thornley"],[361.0,"illuminatus"],[373.1,"jfk"],[374.7,"atlantis"],[396.2,"pkd"],[410.4,"illuminatus"],[438.2,"thornley"],[440.1,"garrison"],[441.5,"thornley"],[498.2,"oswald"],[520.1,"mindfuck"],[524.7,"ccru"],[551.6,"philexp"]],"45":[[35.7,"jessup"],[64.3,"philexp"],[96.9,"jessup"],[362.2,"roswell"],[364.6,"doty"],[366.5,"philexp"],[372.2,"wmoore"],[375.9,"ttbrown"],[390.6,"wmoore"],[395.9,"ttbrown"],[405.6,"philexp"],[445.1,"montauk"],[528.2,"philexp"]],"46":[[165.3,"lavon"],[197.5,"jfk"],[199.9,"mongoose"],[204.8,"lansdale"],[225.0,"lemnitzer"],[232.9,"northwoods"],[275.2,"jfk"],[277.6,"lemnitzer"],[354.5,"nsa"],[392.3,"cia"],[541.4,"mossad"],[558.0,"cia"]],"47":[[8.9,"malmstrom"],[67.7,"parsons"],[72.2,"estimate"],[131.1,"malmstrom"],[156.8,"salas"],[166.8,"malmstrom"],[197.4,"salas"],[228.3,"minot"],[256.5,"bluebook"],[305.2,"bigsur"],[362.6,"hastings"],[367.5,"malmstrom"],[368.5,"hastings"],[385.4,"salas"]],"48":[[114.6,"moondust"],[124.2,"ftd"],[175.5,"moondust"],[181.9,"ftd"],[211.5,"bluebook"],[217.8,"roswell"],[316.0,"moondust"],[345.1,"kecksburg"],[379.7,"kean"],[381.8,"tehran"],[384.1,"nasa"],[387.5,"kecksburg"],[388.8,"nasa"],[429.1,"moondust"],[450.3,"grusch"],[504.3,"nasa"],[544.1,"thread3"]],"49":[[9.8,"petrozavodsk"],[55.7,"thread3"],[68.4,"petrozavodsk"],[149.1,"setka"],[184.9,"bluebook"],[231.5,"knapp"],[259.7,"setka"],[260.6,"thread3"],[261.6,"setka"],[263.1,"thread3"],[281.4,"knapp"],[285.2,"setka"],[287.1,"thread3"],[308.6,"aawsap"],[314.2,"bigelow"],[316.2,"knapp"],[316.9,"dia"],[334.3,"knapp"],[370.8,"malmstrom"],[391.0,"setka"],[393.8,"knapp"],[395.3,"thread3"],[501.3,"condign"]],"50":[[65.6,"condign"],[144.5,"halt"],[146.8,"rendlesham"],[165.2,"pope"],[184.4,"cosford"],[248.0,"di55"],[358.6,"pope"],[432.9,"cosford"],[508.8,"vallee"]]};
let follow=store.get('sc-follow')!=='0',followHold=0,lastCue=null;
const fb=document.getElementById('ep-follow');
function drawFollow(){if(fb)fb.setAttribute('aria-pressed',String(follow))}
if(fb)fb.addEventListener('click',()=>{follow=!follow;store.set('sc-follow',follow?'1':'0');lastCue=null;drawFollow();if(follow)followTick(true)});
drawFollow();
{const f=document.getElementById('fig');if(f)['pointerdown','wheel'].forEach(ev=>f.addEventListener(ev,()=>{followHold=Date.now()+20000},{passive:true}))}
function followTick(force){
 if(!follow||!cur||(audio.paused&&!force)||Date.now()<followHold)return;
 const cs=CUES[cur.n];if(!cs||!cs.length)return;
 const t=audio.currentTime;let c=null;
 for(const x of cs){if(x[0]<=t+0.3)c=x;else break}
 if(!c){return}
 const id=c[1];if(id===lastCue&&!force)return;lastCue=id;
 const S=window.SC;if(!S||!S.byId[id])return;
 S.stopTour();S.setTab('p');S.state.sel=id;S.render();
 const fig=document.getElementById('fig');
 if(fig&&fig.offsetParent&&fig.clientWidth)S.focusOn(S.byId[id]);
}
audio.addEventListener('timeupdate',()=>followTick(false));
audio.addEventListener('seeked',()=>{lastCue=null;followTick(true)});
audio.addEventListener('play',()=>{lastCue=null;followTick(true)});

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
 set('start-s',`Narrated episodes that walk one thread of the map at a time, grading every claim as they go. ${EPISODES.length} episodes so far, ten to twenty minutes each, best on headphones. Start at the beginning or jump in anywhere.`);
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
