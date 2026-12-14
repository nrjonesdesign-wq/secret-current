const fs=require('fs');const dir=process.argv[2];const date=process.argv[3];
global.window={};eval(fs.readFileSync(dir+'/profiles.js','utf8'));const P=window.P;
const s=fs.readFileSync(dir+'/index.html','utf8');const W='https://en.wikipedia.org/wiki/';
function arr(m){const i=s.indexOf(m);let d=1,k=i-1;while(d>0){const c=s[k];if(c==']')d++;else if(c=='[')d--;k--;}return eval(s.slice(k+1,i+1));}
const N=arr('].map(([id,label,g,about])');
const T={d:'Documented',p:'Plausible',s:'Speculative'};
const ref=r=>r.startsWith('W:')?W+r.slice(2):r.startsWith('B:')?'*'+r.slice(2)+'*':(r.includes('|')?r.split('|')[0]+' ('+r.split('|').slice(1).join('|')+')':r);
const extra=JSON.parse(process.argv[4]||'{}');
let out=[],n=0,missing=[];
for(const [id,label] of N){const p=P[id];if(!p){missing.push(id);continue;}n++;
 let b=`## ${label} (${id})\n\n${p.o}\n`;
 if(extra[id])b+=`\n${extra[id]}\n`;
 if(p.w)b+=`\n**Why it's on the map:** ${p.w}\n`;
 if(p.t&&p.t.length)b+=`\n**Timeline**\n`+p.t.map(([y,e])=>`- ${y}: ${e}`).join('\n')+'\n';
 if(p.q&&p.q.length)b+=`\n**Contested**\n`+p.q.map(([g,c])=>`- (${T[g]}) ${c}`).join('\n')+'\n';
 if(p.r&&p.r.length)b+=`\n**Read more:** `+p.r.map(ref).join('; ')+'\n';
 out.push(b);}
process.stdout.write(`# The Secret Current — node profiles\n\nDeep-dive profile for every name on the map, as shown in the Profile tab, in map order. Snapshot ${date}, ${n} profiles. Generated from profiles.js; grades as in the ledger. Statements by an institution about its own conduct are labeled as such (see the brief's interested-parties rule).\n\n`+out.join('\n'));
process.stderr.write('profiles '+n+' missing '+missing.join(',')+'\n');
