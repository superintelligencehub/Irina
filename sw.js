// Нужен только для установки на экран. Ничего не кэширует: всегда свежая версия с сайта.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
