/* ALSKwela bank-ready v4.0 — pre-cache foundation and expansion sets. */
const CACHE="alskwela-ae2027-jhs-ls2science-illustrated-v4-3-0";
const PREFIX="alskwela-ae2027-jhs-ls2science-";
const VERSION='4.3.0';
const ROOT=new URL(self.registration.scope);
const ASSETS=['./practice.html','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./verify-update-v3.html','./report-v3-check.json','./bank/expansion-loader.js','./bank/manifest.json','./bank/foundation.json','./bank/stimulus-figures.js'];
async function cacheOne(cache,path){
 const url=new URL(path,ROOT);const response=await fetch(new Request(url.href,{cache:'reload'}));
 if(!response.ok)throw Error(path+': '+response.status);
 await cache.put(url.href,response.clone());return response;
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 for(const path of ASSETS)await cacheOne(cache,path);
 const manifest=await (await cache.match(new URL('./bank/manifest.json',ROOT))).json();
 if(!manifest.sets?.some(set=>set.id==='D' && set.file==='bank/sets/set_D_v1.json'))throw Error('Set D unavailable');
 for(const set of manifest.sets){
   if(!/^bank\/sets\/[A-Za-z0-9_-]+\.json$/.test(set.file))throw Error('Invalid bank set path');
   const response=await cacheOne(cache,'./'+set.file);
   const bank=await response.json();
   if(bank.set!==set.id || bank.items?.length!==40)throw Error('Incomplete question set');
 }
 const index=await cache.match(new URL('./index.html',ROOT).href);
 if(!(await index.clone().text()).includes("const appVersion='"+VERSION+"'"))throw Error('Reviewer version mismatch');
 const figures=await cache.match(new URL('./bank/stimulus-figures.js',ROOT).href);
 if(!(await figures.text()).includes('Science stimuli v'+VERSION))throw Error('Illustrations unavailable');
 await cache.put(ROOT.href,index.clone());
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)));
 await self.clients.claim();
})()));
self.addEventListener('message',event=>{
 if(event.data?.type==='SKIP_WAITING')self.skipWaiting();
 if(event.data?.type==='GET_VERSION')event.ports?.[0]?.postMessage({version:VERSION,cache:CACHE});
});
self.addEventListener('fetch',event=>{
 const request=event.request;if(request.method!=='GET')return;
 const u=new URL(request.url);
 if(u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 // Serve the matching page and illustrations together, even during a partial rollout.
 if([ROOT.pathname,new URL('./practice.html',ROOT).pathname,new URL('./index.html',ROOT).pathname,new URL('./bank/stimulus-figures.js',ROOT).pathname].includes(u.pathname)){
   event.respondWith((async()=>{
     const cache=await caches.open(CACHE);
     return await cache.match(request,{ignoreSearch:true}) || fetch(request);
   })());
   return;
 }
 const bankFile=u.pathname.includes('/bank/');
 if(request.mode==='navigate'||bankFile||u.pathname.endsWith('/report-v3-check.json')){
   event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      try{
        const response=await fetch(request,{cache:'no-store'});
        if(!response.ok)throw Error('HTTP '+response.status);
        await cache.put(request,response.clone());
        return response;
      }catch(error){
         return await cache.match(request,{ignoreSearch:true})||
          (request.mode==='navigate'?await cache.match(ROOT.href):null)||
          new Response('Resource unavailable offline',{status:503});
      }
   })());return;
 }
 event.respondWith((async()=>{
  const hit=await caches.match(request,{ignoreSearch:true});if(hit)return hit;
  try{const response=await fetch(request);if(response.ok){const cache=await caches.open(CACHE);await cache.put(request,response.clone());}return response;}
  catch(error){return Response.error();}
 })());
});
