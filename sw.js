const CACHE='skifit-v4';
const FILES=['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png', './icon-512-maskable.png', './voice/manifest.json', './voice/A001.mp3', './voice/A002.mp3', './voice/A003.mp3', './voice/A004.mp3', './voice/A005.mp3', './voice/A006.mp3', './voice/A007.mp3', './voice/A008.mp3', './voice/A009.mp3', './voice/A010.mp3', './voice/A011.mp3', './voice/A012.mp3', './voice/A013.mp3', './voice/A014.mp3', './voice/A015.mp3', './voice/A016.mp3', './voice/A017.mp3', './voice/A018.mp3', './voice/A019.mp3', './voice/A020.mp3', './voice/A021.mp3', './voice/A022.mp3', './voice/A023.mp3', './voice/A024.mp3', './voice/A025.mp3', './voice/A026.mp3', './voice/A027.mp3', './voice/A028.mp3', './voice/A029.mp3', './voice/A030.mp3', './voice/A031.mp3', './voice/A032.mp3', './voice/A033.mp3', './voice/B034.mp3', './voice/B035.mp3', './voice/B036.mp3', './voice/B037.mp3', './voice/B038.mp3', './voice/B039.mp3', './voice/B040.mp3', './voice/B041.mp3', './voice/B042.mp3', './voice/B043.mp3', './voice/B044.mp3', './voice/B045.mp3', './voice/B046.mp3', './voice/B047.mp3', './voice/B048.mp3', './voice/B049.mp3', './voice/B050.mp3', './voice/B051.mp3', './voice/B052.mp3', './voice/B053.mp3', './voice/C054.mp3', './voice/C055.mp3', './voice/C056.mp3', './voice/C057.mp3', './voice/C058.mp3', './voice/C059.mp3', './voice/C060.mp3', './voice/C061.mp3', './voice/C062.mp3', './voice/C063.mp3', './voice/C064.mp3', './voice/C065.mp3', './voice/C066.mp3', './voice/C067.mp3', './voice/C068.mp3', './voice/C069.mp3', './voice/C070.mp3', './voice/C071.mp3', './voice/C072.mp3', './voice/C073.mp3', './voice/C074.mp3', './voice/C075.mp3', './voice/C076.mp3', './voice/C077.mp3', './voice/C078.mp3', './voice/C079.mp3', './voice/C080.mp3', './voice/C081.mp3', './voice/C082.mp3', './voice/C083.mp3', './voice/C084.mp3', './voice/C085.mp3', './voice/C086.mp3', './voice/C087.mp3', './voice/C088.mp3', './voice/D089.mp3', './voice/D090.mp3', './voice/D091.mp3', './voice/D092.mp3', './voice/D093.mp3', './voice/D094.mp3', './voice/D095.mp3', './voice/D096.mp3', './voice/D097.mp3', './voice/D098.mp3', './voice/D099.mp3', './voice/D100.mp3', './voice/D101.mp3', './voice/D102.mp3', './voice/D103.mp3', './voice/D104.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});

// Seiten: erst Netz (damit Updates sofort da sind), nach 3 s oder offline aus dem Cache.
// Alles andere (Icons ...): erst Cache.
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  if(r.mode==='navigate'||r.destination==='document'){
    e.respondWith((async()=>{
      const c=await caches.open(CACHE);
      try{
        const net=await Promise.race([fetch(r,{cache:'no-cache'}),new Promise((_,rej)=>setTimeout(rej,3000))]);
        if(net&&net.ok)c.put('./index.html',net.clone());
        return net;
      }catch(err){
        return (await c.match(r,{ignoreSearch:true}))||(await c.match('./index.html'))||Response.error();
      }
    })());
    return;
  }
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(n=>{if(n.ok){const cp=n.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return n})));
});
