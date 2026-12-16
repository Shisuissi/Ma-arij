#!/usr/bin/env python3
"""Bouwt de losse app in app/ (voor GitHub Pages of elke gewone webhost).
Gebruik:  python3 -I tools/bouw.py && python3 -I tools/app_bouw.py
Zet daarna de INHOUD van app/ op de website. Werkt offline na het eerste bezoek."""
import os,re,json,shutil,hashlib
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A=R+"/app"
if os.path.isdir(A):shutil.rmtree(A)
os.makedirs(A+"/icons");os.makedirs(A+"/fonts");os.makedirs(A+"/audio/letters")
s=open(R+"/dist/index.html",encoding="utf-8").read()
head=('<link rel="manifest" href="manifest.webmanifest">\n'
 '<link rel="icon" type="image/png" href="icons/icon-192.png">\n'
 '<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n'
 '<meta name="mobile-web-app-capable" content="yes">\n'
 '<meta name="apple-mobile-web-app-capable" content="yes">\n'
 '<meta name="apple-mobile-web-app-title" content="Maarij">\n'
 '<meta name="apple-mobile-web-app-status-bar-style" content="default">\n')
assert "<title>" in s
s=s.replace("<title>",head+"<title>",1)
reg=('<script>\nif("serviceWorker" in navigator&&/^https?:$/.test(location.protocol)){window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){});});}\n</script>\n')
assert "</body>" in s
s=s.replace("</body>",reg+"</body>",1)
open(A+"/index.html","w",encoding="utf-8").write(s)
for f in os.listdir(R+"/fonts"):shutil.copy(R+"/fonts/"+f,A+"/fonts/"+f)
for f in os.listdir(R+"/audio/letters"):shutil.copy(R+"/audio/letters/"+f,A+"/audio/letters/"+f)
for f in ["icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png"]:shutil.copy(R+"/assets/"+f,A+"/icons/"+f)
man={"name":"Maʿārij, Arabisch en tajweed","short_name":"Maarij","description":"Arabisch en tajweed leren voor de Koran, stap voor stap.","lang":"nl","dir":"ltr",
 "start_url":"./","scope":"./","display":"standalone","orientation":"any","background_color":"#0A1713","theme_color":"#0A1713","categories":["education"],
 "icons":[{"src":"icons/icon-192.png","sizes":"192x192","type":"image/png","purpose":"any"},{"src":"icons/icon-512.png","sizes":"512x512","type":"image/png","purpose":"any"},{"src":"icons/icon-maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}
open(A+"/manifest.webmanifest","w",encoding="utf-8").write(json.dumps(man,ensure_ascii=False,indent=1))
ver=hashlib.sha256(s.encode("utf-8")).hexdigest()[:10]
files=["./","index.html","manifest.webmanifest"]+["icons/"+f for f in sorted(os.listdir(A+"/icons"))]+["fonts/"+f for f in sorted(os.listdir(A+"/fonts"))]+["audio/letters/"+f for f in sorted(os.listdir(A+"/audio/letters")) if f.endswith(".mp3")]
sw='''/* Maarij: offline gebruik. Versie %s */
var V="maarij-%s",FILES=%s;
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES);}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){
  var r=e.request;if(r.method!=="GET")return;
  var u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==="navigate"){
    e.respondWith(fetch(r).then(function(res){var c=res.clone();caches.open(V).then(function(ca){ca.put("index.html",c);});return res;}).catch(function(){return caches.match("index.html");}));
    return;
  }
  e.respondWith(caches.match(r).then(function(h){return h||fetch(r).then(function(res){if(res&&res.ok){var c=res.clone();caches.open(V).then(function(ca){ca.put(r,c);});}return res;});}));
});
'''%(ver,ver,json.dumps(files))
open(A+"/sw.js","w",encoding="utf-8").write(sw)
open(A+"/.nojekyll","w").write("")
print("app/ gebouwd, versie",ver,"|",len(files),"bestanden in cache")
