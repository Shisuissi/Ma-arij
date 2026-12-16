#!/usr/bin/env python3
"""Past het door Capacitor gemaakte Android-project aan: icoon, opstartscherm, kleuren en versienummer.
Gebruik (in map android-bouw, na 'npx cap add android'):  python3 pas_aan.py <versiecode> <versienaam>"""
import os,re,sys,glob
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__))
RES=HERE+"/android/app/src/main/res"
BG=(10,23,19)               # #0A1713, diep smaragd zoals de app
code=sys.argv[1] if len(sys.argv)>1 else "1"
name=sys.argv[2] if len(sys.argv)>2 else "1.0"
icon=Image.open(HERE+"/www/icons/icon-512.png").convert("RGBA")
mask=Image.open(HERE+"/www/icons/icon-maskable-512.png").convert("RGBA")
legacy={"mdpi":48,"hdpi":72,"xhdpi":96,"xxhdpi":144,"xxxhdpi":192}
fore={"mdpi":108,"hdpi":162,"xhdpi":216,"xxhdpi":324,"xxxhdpi":432}
for d,px in legacy.items():
    for n in ("ic_launcher.png","ic_launcher_round.png"):
        p=f"{RES}/mipmap-{d}/{n}"
        if os.path.exists(p):icon.resize((px,px),Image.LANCZOS).save(p)
for d,px in fore.items():
    p=f"{RES}/mipmap-{d}/ic_launcher_foreground.png"
    if os.path.exists(p):mask.resize((px,px),Image.LANCZOS).save(p)
# opstartscherm: effen smaragd met het icoon in het midden (alle bestaande splash-bestanden, zelfde afmetingen)
for p in glob.glob(RES+"/drawable*/splash.png"):
    w,h=Image.open(p).size
    im=Image.new("RGB",(w,h),BG)
    s=int(min(w,h)*0.42)
    ic=icon.resize((s,s),Image.LANCZOS)
    im.paste(ic,((w-s)//2,(h-s)//2),ic)
    im.save(p)
open(RES+"/values/ic_launcher_background.xml","w").write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#0A1713</color>\n</resources>\n')
open(RES+"/values/colors.xml","w").write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="colorPrimary">#0A1713</color>\n    <color name="colorPrimaryDark">#0A1713</color>\n    <color name="colorAccent">#C9A24B</color>\n</resources>\n')
g=HERE+"/android/app/build.gradle"
s=open(g).read()
s=re.sub(r"versionCode \d+","versionCode "+code,s,count=1)
s=re.sub(r'versionName "[^"]*"','versionName "'+name+'"',s,count=1)
open(g,"w").write(s)
print("Android-project aangepast: versie",name,"code",code)
