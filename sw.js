/* เก็บรูปจาก Supabase ไว้ในเครื่องผู้เล่น: โหลดครั้งแรกครั้งเดียว ครั้งต่อไปดึงจากเครื่อง */
var CACHE='cardduel-img-v1';
var PREFIX='https://qsjzrffomlbvqlqnwjbs.supabase.co/storage/v1/object/public/card-assets/';

self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});

self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET'||req.url.indexOf(PREFIX)!==0)return;
  var u=new URL(req.url);u.searchParams.delete('r'); /* r = ตัวเลขกันแคชตอนลองโหลดใหม่ */
  var key=u.href;
  e.respondWith(caches.open(CACHE).then(function(c){
    return c.match(key).then(function(hit){
      if(hit)return hit;
      return fetch(key,{mode:'cors',credentials:'omit',cache:'no-cache'}).then(function(res){
        if(res.status===200)e.waitUntil(c.put(key,res.clone()).catch(function(){}));
        return res;
      });
    });
  }).catch(function(){return fetch(req)}));
});
