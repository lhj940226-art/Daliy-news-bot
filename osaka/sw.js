const C='kansai-osaka';
addEventListener('install',()=>skipWaiting());addEventListener('activate',e=>e.waitUntil(clients.claim()));
const wait=(p,ms)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n(Error('slow')),ms))]);
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||(r.mode!=='navigate'&&(r.cache==='no-cache'||r.cache==='no-store'))||u.origin!==location.origin||!r.url.startsWith(registration.scope)||u.pathname.endsWith('.pdf'))return;
 if(r.mode==='navigate')e.respondWith((async()=>{const c=await caches.open(C),old=await c.match('./');
  const net=fetch(r).then(async x=>{if(x.ok&&old&&/\/(index\.html)?$/.test(u.pathname))await c.put('./',x.clone());return x});
  if(!old)return net;try{const x=await wait(net,2500);return x.ok?x:old}catch(_){net.catch(()=>{});return old}})());
 else e.respondWith((async()=>{const c=await caches.open(C);return await c.match(u.origin+u.pathname)||fetch(r)})())});
