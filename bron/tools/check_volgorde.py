#!/usr/bin/env python3
"""Volgordecontrole: gebruikt een les een begrip voordat het is uitgelegd?
Gebruik:  python3 -I tools/check_volgorde.py
Leest content/core.js (begrippen, lesvolgorde) en de gebouwde lessen uit index.html.
Een begrip mag pas gebruikt worden vanaf de les waar het is uitgelegd (concepts[].intro),
tenzij de les het bewust vooruit noemt (lessonMeta[les].forward)."""
import json,re,subprocess,sys,os,html
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
core=subprocess.run(["node","-e","global.window={};new Function(require('fs').readFileSync('%s/content/core.js','utf8'))();console.log(JSON.stringify(window.CORE))"%ROOT],capture_output=True,text=True).stdout
CORE=json.loads(core)
order=[l["id"] for ph in CORE["phases"] for l in ph["ls"]]
built=[l["id"] for ph in CORE["phases"] for l in ph["ls"] if l.get("built")]
pos={i:n for n,i in enumerate(order)}
src=open(ROOT+"/index.html",encoding="utf-8").read()
src=src.replace("var LS={}","var LS=window.__LS={}",1)
tmp=ROOT+"/_check.html";open(tmp,"w",encoding="utf-8").write(src)
def plain(x):
    if isinstance(x,str):return re.sub(r"<[^>]+>"," ",x)
    if isinstance(x,list):return " ".join(plain(i) for i in x)
    if isinstance(x,dict):return " ".join(plain(v) for k,v in x.items() if k not in("href","map"))
    return ""
problems=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files"])
    pg=b.new_page();pg.add_init_script("try{localStorage.clear()}catch(e){}")
    pg.goto("file://"+tmp+"#/");pg.wait_for_timeout(600)
    for lid in built:
        txt=pg.evaluate("(id)=>window.__LS&&window.__LS[id]?JSON.stringify(window.__LS[id]):null",lid)
        if txt:
            text=plain(json.loads(txt))
        else:  # statische les: tekst uit de pagina
            pg.goto("file://"+tmp+"#/les/"+lid);pg.wait_for_timeout(500)
            text=pg.evaluate("[...document.querySelectorAll('section.step')].map(e=>e.textContent).join(' ')")
        # letterkaarten horen bij de les
        if lid in("l1","l1b","l1c","l1d","l1e","l1f"):
            text+=" "+pg.evaluate("[...document.querySelectorAll('.lc')].map(e=>e.textContent).join(' ')") if False else ""
        text=html.unescape(re.sub(r"\s+"," ",text))
        fwd=set(CORE["lessonMeta"].get(lid,{}).get("forward",[]))
        for c in CORE["concepts"]:
            if c["id"] in fwd:continue
            if pos.get(c["intro"],-1)>pos[lid]:
                m=re.search(c["re"],text,re.I)
                if m:
                    problems.append((lid,c["id"],c["intro"],text[max(0,m.start()-60):m.end()+50]))
    b.close()
os.remove(tmp)
# letterkaarten (LROW) horen bij de letterlessen: eigen controle
rows=CORE["letterRows"];lt=" ".join(r[7]+" "+r[5] for r in rows)
for c in CORE["concepts"]:
    if pos.get(c["intro"],-1)>pos["l1"]:
        m=re.search(c["re"],lt,re.I)
        if m:problems.append(("letterkaarten",c["id"],c["intro"],lt[max(0,m.start()-60):m.end()+50]))
for n in CORE["makhraj"]["letterNotes"].values():
    for c in CORE["concepts"]:
        if pos.get(c["intro"],-1)>pos["l1"] and re.search(c["re"],n,re.I):problems.append(("plekken-op-kaart",c["id"],c["intro"],n))
if problems:
    print("VOLGORDEFOUTEN: %d"%len(problems))
    for p in problems:print(" -",p[0],"gebruikt",p[1],"(uitgelegd in",p[2]+"):",p[3])
    sys.exit(1)
print("Geen volgordefouten gevonden in",len(built),"gebouwde lessen.")
