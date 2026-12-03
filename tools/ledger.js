const fs=require('fs');const s=fs.readFileSync(process.argv[2],'utf8');
function arr(marker){const i=s.indexOf(marker);let d=1,k=i-1;while(d>0){const c=s[k];if(c==']')d++;else if(c=='[')d--;k--;}return eval(s.slice(k+1,i+1));}
const W='https://en.wikipedia.org/wiki/';
const N=arr('].map(([id,label,g,about])');const E=arr('].map(([s,t,tier,note,src])');
const bi=s.indexOf('const B=[');const be=s.indexOf('\n];',bi);const B=eval(s.slice(bi+8,be+2));
const G=eval('('+s.match(/const G=(\{[^}]*\})/)[1]+')');
const lab=Object.fromEntries(N.map(n=>[n[0],n[1]]));
const T={d:'Documented',p:'Plausible',s:'Speculative'};
const date=process.argv[3];
let o=`# The Secret Current — map ledger\n\nSnapshot of the interactive map as of ${date}: ${N.length} names, ${E.length} links, ${B.length} books.\nGrades: Documented = primary sources or solid reporting; Plausible = strong circumstantial case; Speculative = claimed, unproven.\n\n## Names by group\n`;
for(const g in G){const ns=N.filter(n=>n[2]==g);if(!ns.length)continue;o+=`\n### ${G[g]}\n`;for(const n of ns)o+=`- **${n[1]}** (${n[0]}) — ${n[3]}\n`;}
o+=`\n## Links\n`;
for(const t of ['d','p','s']){o+=`\n### ${T[t]}\n`;for(const e of E.filter(e=>e[2]==t))o+=`- ${lab[e[0]]} ↔ ${lab[e[1]]} — ${e[3]} [${e[4]}]\n`;}
o+=`\n## Bookshelf\n`;for(const b of B)o+=`- *${b[0]}* — ${b[1]} (${T[b[2]]}) — ${b[3]}\n`;
process.stdout.write(o);
