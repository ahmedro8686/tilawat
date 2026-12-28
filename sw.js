/* عامل الخدمة: يخزّن صفحات الموقع وملفاته وكل نص المصحف، فيفتح من غير إنترنت.
   الصوت والفيديو مش متخزّنين: دول محتاجين اتصال، أو المستخدم ينزّلهم الأول.
   التحديث: صفحات HTML بتجيب من الشبكة الأول، فلما يكون فيه اتصال البناء الجديد بيوصل فورًا. */

var VERSION = 'v103';
var CACHE = 'tilawat-' + VERSION;

var PRECACHE = [
  './',
  'index.html',
  'mushaf.html',
  'manifest.webmanifest',
  'assets/css/style.css?v=82',
  'assets/css/mushaf.css?v=93',
  'assets/js/app.js?v=98',
  'assets/js/mushaf.js?v=98',
  'assets/js/quran-data.js',
  'assets/fonts/amiri-400-arabic.woff2',
  'assets/fonts/amiri-400-latin.woff2',
  'assets/fonts/amiri-700-arabic.woff2',
  'assets/fonts/amiri-700-latin.woff2',
  'assets/fonts/ibm-plex-sans-arabic-400-arabic.woff2',
  'assets/fonts/ibm-plex-sans-arabic-400-latin.woff2',
  'assets/fonts/ibm-plex-sans-arabic-500-arabic.woff2',
  'assets/fonts/ibm-plex-sans-arabic-500-latin.woff2',
  'assets/fonts/ibm-plex-sans-arabic-600-arabic.woff2',
  'assets/fonts/ibm-plex-sans-arabic-600-latin.woff2',
  'assets/fonts/ibm-plex-sans-arabic-700-arabic.woff2',
  'assets/fonts/ibm-plex-sans-arabic-700-latin.woff2',
  'assets/img/mark.svg',
  'assets/img/apple-touch-icon.png',
  'assets/img/icon-192.png',
  'assets/img/icon-512.png',
  'assets/img/icon-maskable-512.png',
  'assets/img/mosque-arch.jpg',
  'assets/img/sheikh.jpg',
  'assets/video/v1.jpg',
  'assets/video/v2.jpg',
  'assets/video/v2-black.jpg',
  'assets/video/v3.jpg',
  'assets/video/v16.jpg',
  'assets/video/v17.jpg',
  'assets/video/v3-black.jpg',
  'assets/video/v4.jpg',
  'assets/video/v5.jpg',
  'assets/video/v6.jpg',
  'assets/video/v7.jpg',
  'assets/video/v8.jpg',
  'assets/video/v9.jpg',
  'assets/video/v10.jpg',
  'assets/video/v11.jpg',
  'assets/video/v12.jpg',
  'assets/video/v13.jpg',
  'assets/video/v14.jpg'
];

var MEDIA = /\.(mp3|m4a|mp4|ogg|wav|webm)(\?|$)/i;

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(PRECACHE.map(function (url) {
        return cache.add(new Request(url, { cache: 'reload' })).catch(function () {
          /* ملف ناقص ما يوقفش التثبيت */
        });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key === CACHE ? null : caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var url;
  try { url = new URL(request.url); } catch (error) { return; }

  /* الصوت والفيديو: شبكة بس. من غير نت الطلب بيفشل، والصفحة بتوري رسالة. */
  if (request.destination === 'audio' || request.destination === 'video' || MEDIA.test(url.pathname)) return;

  /* أي حاجة برّه الموقع (عداد الزيارات مثلًا): تسيب زي ما هي. */
  if (url.origin !== self.location.origin) return;

  /* صفحات HTML: الشبكة الأول علشان التحديث يوصل، ولو مفيش نت نعرض المخزّن. */
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request, { cache: 'no-cache' }).then(function (response) {
        var copy = response.clone();
        caches.open(CACHE).then(function (cache) { cache.put(request, copy); }).catch(function () {});
        return response;
      }).catch(function () {
        return caches.match(request, { ignoreSearch: true }).then(function (hit) {
          return hit || caches.match('index.html');
        });
      })
    );
    return;
  }

  /* باقي الملفات: من المخزّن فورًا لو نفس الرابط بالظبط، وبيتحدّث في الخلفية للزيارة الجاية.
     المطابقة بالظبط مش بتتجاهل ?v=، علشان البناء الجديد ما يتلخبطش مع القديم. */
  event.respondWith(
    caches.match(request).then(function (hit) {
      var fromNet = fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put(request, copy); }).catch(function () {});
        }
        return response;
      }).catch(function () {
        return hit || caches.match(request, { ignoreSearch: true });
      });
      return hit || fromNet;
    })
  );
});
