var V="seh-v3";
var FILES=["./","./index.html","./cases.json","./manifest.json","./icon-192.png","./icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==V}).map(function(n){return caches.delete(n)}))}));self.clients.claim()});
// Network first (newest version when online), saved copy when offline or the network is slow.
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(new Promise(function(res){
    var done=false;
    var t=setTimeout(function(){caches.match(e.request).then(function(m){if(m&&!done){done=true;res(m)}})},3000);
    fetch(e.request,{cache:"no-cache"}).then(function(r){
      clearTimeout(t);
      if(r.ok){var c=r.clone();caches.open(V).then(function(k){k.put(e.request,c)})}
      if(!done){done=true;res(r)}
    }).catch(function(){
      clearTimeout(t);
      caches.match(e.request).then(function(m){if(!done){done=true;res(m||Response.error())}});
    });
  }));
});
