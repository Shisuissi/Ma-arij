/* Maarij: offline gebruik. Versie dead06a0a7 */
var V="maarij-dead06a0a7",FILES=["./", "index.html", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "fonts/amiri-quran-arabic-400-normal.woff2", "fonts/amiri-quran-latin-400-normal.woff2", "fonts/literata-latin-ext-wght-normal.woff2", "fonts/literata-latin-wght-normal.woff2", "fonts/nunito-sans-latin-ext-wght-normal.woff2", "fonts/nunito-sans-latin-wght-normal.woff2", "audio/letters/alif.mp3", "audio/letters/ayn.mp3", "audio/letters/ba.mp3", "audio/letters/dad.mp3", "audio/letters/dal.mp3", "audio/letters/dhal.mp3", "audio/letters/fa.mp3", "audio/letters/ghayn.mp3", "audio/letters/ha.mp3", "audio/letters/ha2.mp3", "audio/letters/jim.mp3", "audio/letters/kaf.mp3", "audio/letters/kha.mp3", "audio/letters/lam.mp3", "audio/letters/mim.mp3", "audio/letters/nun.mp3", "audio/letters/qaf.mp3", "audio/letters/ra.mp3", "audio/letters/sad.mp3", "audio/letters/shin.mp3", "audio/letters/sin.mp3", "audio/letters/ta.mp3", "audio/letters/ta2.mp3", "audio/letters/tha.mp3", "audio/letters/waw.mp3", "audio/letters/ya.mp3", "audio/letters/za2.mp3", "audio/letters/zay.mp3"];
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
