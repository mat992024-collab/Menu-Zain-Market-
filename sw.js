var CACHE='mu-zain-market-v3-nooffers';
var CORE=['./','index.html','manifest.json','upgrade-config.js','images/asal-aashab.jpg'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 var req=e.request;if(req.method!=='GET')return;
 var url=new URL(req.url);if(url.origin!==location.origin)return;
 e.respondWith(caches.match(req).then(function(hit){
  var net=fetch(req).then(function(res){if(res&&res.ok){var cl=res.clone();caches.open(CACHE).then(function(c){c.put(req,cl)})}return res}).catch(function(){return hit});
  return hit||net;
 }));
});
