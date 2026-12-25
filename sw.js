/* عامل الخدمة: موجود حتى يقبل المتصفح تثبيت الموقع كتطبيق.
   لا يخزّن أي شيء: كل طلب يذهب إلى الشبكة، حتى لا يظهر بناء قديم بعد التحديث. */
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request, { cache: 'no-cache' }));
    return;
  }
  event.respondWith(fetch(event.request));
});
