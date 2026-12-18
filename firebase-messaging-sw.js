// Yaarana moved to gotizzy.com. This switches off the old background helper on yaarana.app.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister().then(()=>self.clients.matchAll()).then(cs=>cs.forEach(c=>{try{c.navigate('https://gotizzy.com/')}catch(x){}}))));
