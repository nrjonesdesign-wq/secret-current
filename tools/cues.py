# Build map cues for each episode: (seconds into the MP3, node id) for every map name the narrator says.
import json, re, sys, hashlib, numpy as np, soundfile as sf
SR=24000; LEAD=6.0; INTRO_GAP=7.0; TR=3.5
nodes=json.load(open('/tmp/nodes.json'))
# match terms: full labels, label parts split on " / " and parentheses, and distinctive surnames for people
terms={}
SUR=set()
def add(term,id):
    term=term.strip()
    if len(term)<3: return
    terms.setdefault(term,set()).add(id)
for n in nodes:
    lab=n['label']; add(lab,n['id'])
    for part in re.split(r'\s+/\s+|\s*\(|\)',lab):
        part=part.strip()
        if not part or part==lab or len(part)<4 or re.fullmatch(r'[\d\s–-]+',part): continue
        if n['t']=='person' and '(' in lab and part in lab.split('(',1)[1]: continue   # "Richard Doty (AFOSI)": AFOSI isn't Doty
        add(part,n['id'])
    yr=re.sub(r'\s*\(?\b(1[89]|20)\d\d\)?$','',lab).strip()       # "Roswell 1947" -> "Roswell"
    if yr!=lab and len(yr)>=4: add(yr,n['id'])
    if n['t']=='person':
        last=lab.split()[-1].strip('.,')
        if len(last)>=5 and last[0].isupper(): add(last,n['id']); SUR.add(last)
# drop ambiguous terms (one word mapping to several names) and very generic words
GENERIC={'State','Group','Project','Science','Church','Order','Society','Institute','Movement','Theory','Network','Program','Office','Panel','Report','Foundation','Process','Magic','House','Current','Secret','Agency','Press','School','Media','Space','Center','Research','Review','Book','Times'}
terms={t:next(iter(v)) for t,v in terms.items() if len(v)==1 and t not in GENERIC}
pats=sorted(terms,key=len,reverse=True)
rx=re.compile(r'(?<![\w-])('+'|'.join(re.escape(t) for t in pats)+r')(?![\w-])')
def paras_of(src):
    body=src.split("[COLD OPEN]",1)[1].split("### Producer notes")[0].replace("---","")
    segs=[[p.strip() for p in s.split("\n\n") if p.strip()] for s in re.split(r"\[[^\]]*\]",body)]
    return [s for s in segs if s]
def items(seg):
    out=[]; tag='This is the Secret Current.'
    for p in seg:
        if p==tag: out.append((tag,1.8))
        elif p.startswith(tag): out+=[(tag,1.8),(p[len(tag):].strip(),0.5)]
        else: out.append((p,0.5))
    return out
def build(e,orig,tts):
    A=paras_of(open(orig).read()); B=paras_of(open(tts).read())
    assert len(A)==len(B), (e,len(A),len(B))
    t=0.0; cues=[]; seen_last=None
    for si,(sa,sb) in enumerate(zip(A,B)):
        if si>0: t+=(INTRO_GAP if si==1 else 0.5)+TR+0.7
        ia,ib=items(sa),items(sb); assert len(ia)==len(ib),(e,si)
        for (pa,_),(pb,after) in zip(ia,ib):
            v="am_michael" if pb.startswith("Grade") else "bm_george"
            cf="/home/claude/tts/cache/"+hashlib.md5((v+pb).encode()).hexdigest()+".wav"
            d=sf.info(cf).duration
            for m in rx.finditer(pa):
                id=terms[m.group(1)]
                if m.group(1) in SUR:   # a bare surname only counts when it isn't part of another full name
                    before=pa[:m.start()].split()[-1:] ; after_=pa[m.end():].split()[:1]
                    if (before and before[0][:1].isupper() and not before[0].endswith('.')) or (after_ and after_[0][:1].isupper()): continue
                # place the cue at the word's rough position within the paragraph
                at=LEAD+t+d*(m.start()/max(1,len(pa)))
                if id!=seen_last: cues.append([round(at,1),id]); seen_last=id
            t+=d+after
    return cues
out={}
import os
for e in [k for k in range(1,40) if os.path.exists(f'/home/claude/tts/ep{k}_voice.wav') and os.path.exists(f'/home/claude/tts/ep{k}-tts.md')]:
    orig=f'ep{e}.md'
    out[e]=build(e,'/home/claude/tts/'+orig,f'/home/claude/tts/ep{e}-tts.md')
    print(e,len(out[e]),'cues; first:',[c[1] for c in out[e][:6]])
json.dump(out,open('/tmp/cues.json','w'))
