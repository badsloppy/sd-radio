// Dave's Radio: lets the phone install the page as an app.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{}); // no caching: radio streams always come live from the stations
