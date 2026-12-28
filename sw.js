const C='maktabati-v45',F=["./","index.html","manifest.json","icon-192.png","icon-512.png","https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js","https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('maktabati-')&&x!==C).map(x=>caches.delete(x))))));
async function take(req){
  const form=await req.formData(),c=await caches.open('shared-files');let n=0;
  const all=form.getAll('files'),pdf=all.filter(f=>f.type==='application/pdf'||/\.pdf$/i.test(f.name));
  for(const f of pdf.length?pdf:all)await c.put('shared/'+Date.now()+'-'+n++,new Response(f,{headers:{'content-type':f.type,'x-name':encodeURIComponent(f.name)}}));
  return Response.redirect('./',303);
}
self.addEventListener('fetch',e=>{
  if(e.request.method==='POST'){e.respondWith(take(e.request));return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(w=>w.length?w[0].focus():clients.openWindow('./')))});
