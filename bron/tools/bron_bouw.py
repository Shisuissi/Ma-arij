#!/usr/bin/env python3
"""Zet de bronnen per les (tools/bron_spec.py) plus de Koranverwijzingen van de voorbeelden in content/core.js als CORE.bron.
De verwijzingen komen uit een vergelijking van elk Arabisch voorbeeld met de Uthmani-tekst van de Koran.
Gebruik: python3 -I tools/bron_bouw.py <pad naar quran.json>   (quran.json uit het npm-pakket quran-json)"""
import re,sys,json,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0,R+"/tools")
from bron_spec import LES,WAAROM,DOC,LEGENDA
qpath=sys.argv[1]
Q=json.load(open(qpath,encoding="utf-8"))
MARK=re.compile(r'[ً-ٰٟۖ-ۭـ࣓-ࣿ]')
def norm(t):
    t=MARK.sub("",t)
    t=re.sub(r'[ٱاأإآء]',"",t)
    t=t.replace("ؤ","و").replace("ئ","ي").replace("ى","ي").replace("ة","ه")
    return t
verses=[]
for c in Q:
    for v in c["verses"]:
        verses.append((c["id"],v["id"],norm(v["text"]).split()))
def find(phrase):
    toks=[x for x in norm(phrase).split() if x]
    if sum(len(x) for x in toks)<3:return None
    n=len(toks);hits=[]
    for c,v,w in verses:
        for i in range(len(w)-n+1):
            if w[i:i+n]==toks:
                hits.append("%d:%d"%(c,v));break
    return hits
s=open(R+"/index.html",encoding="utf-8").read()
keys=[(m.start(),m.group(1)) for m in re.finditer(r'(?:^|\n)\s*LS\.(\w+)\s*=',s)]
AUTO=set("nun makhraj t3 t4 t5 t16 t6 t7 t8 t9 t10 t11 t12 t13 t18 t19 t14 t15 t17 w1 w2 w3 w8 w9 w10 w11 w12".split())
out={"lessons":{}}
for m in re.finditer(r'<article class="rule" id="([^"]+)">(.*?)</article>',s,re.S):
    k=[x for x in keys if x[0]<m.start()]
    les=k[-1][1] if k else "nun"
    if les not in LES:
        sys.exit("STOP: les %s heeft nog geen bronnen in tools/bron_spec.py. Zoek eerst de sterke bronnen en schrijf ze op, bouw daarna pas de les."%les)
    b=m.group(2)
    sp=LES[les]
    L=out["lessons"].setdefault(les,{"lead":sp["lead"],"st":sp["st"],"ok":sp["ok"],"open":sp["open"],"a":{}})
    txt=sp["ok"]
    ex=(sp.get("ax") or {}).get(m.group(1))
    if ex:txt+=" "+ex
    ent={"s":txt}
    ao=(sp.get("ao") or {}).get(m.group(1))
    if ao:ent["o"]=ao
    elif sp["st"]=="o":ent["o"]="Dit stuk is niet bevestigd met een sterke bron. Laat het door je docent nakijken."
    verz=[]
    # verwijzingen die al in de bijschriften staan
    for cap in re.findall(r'<p class="cap">(.*?)</p>',b):
        for r in re.findall(r'\b(\d{1,3}:\d{1,3})\b',re.sub('<[^>]+>','',cap)):
            if r not in verz:verz.append(r)
    ex_list=[]
    if les in AUTO:
        cands=[]
        for vf in re.findall(r'<div class="vf"><p class="ar"[^>]*>(.*?)</p>',b,re.S):
            for part in re.sub('<[^>]+>','',vf).split("·"):
                cands.append(part.strip())
        for w in re.findall(r'<bdi class="arl"[^>]*>(.*?)</bdi>',b):
            cands.append(re.sub('<[^>]+>','',w).strip())
        for li in re.findall(r'<li><span class="ar"[^>]*>(.*?)</span>',b):
            li=re.sub('<[^>]+>','',li).strip()
            if len(li.split())>=2:cands.append(li)
        seen=set()
        for c in cands:
            if not c or c in seen:continue
            seen.add(c)
            h=find(c)
            if not h:continue
            ex_list.append([c,h[:3],len(h)])
    if verz:ent["r"]=verz
    if ex_list:ent["x"]=ex_list
    L["a"][m.group(1)]=ent
js=json.dumps(out,ensure_ascii=False,separators=(",",":"))
c=open(R+"/content/core.js",encoding="utf-8").read()
blk="/*BRON-START*/\nCORE.bron="+js+";\nCORE.bron.waarom="+json.dumps(WAAROM,ensure_ascii=False)+";CORE.bron.docent="+json.dumps(DOC,ensure_ascii=False)+";CORE.bron.legenda="+json.dumps(LEGENDA,ensure_ascii=False)+";\n/*BRON-END*/\n"
if "/*BRON-START*/" in c:
    c=re.sub(r'/\*BRON-START\*/.*?/\*BRON-END\*/\n',lambda m:blk,c,flags=re.S)
else:
    c=c.replace("window.CORE=CORE;",blk+"window.CORE=CORE;",1)
open(R+"/content/core.js","w",encoding="utf-8").write(c)
print("bron: lessen",len(out["lessons"]),"artikelen",sum(len(v["a"]) for v in out["lessons"].values()),"| met voorbeelden uit de Koran:",sum(1 for v in out["lessons"].values() for a in v["a"].values() if a.get("x") or a.get("r")))
