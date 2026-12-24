/* Levy's Suite: "moved" service worker (Stream CC-O, 22 Dec 2026). The website moved to https://blackswanmaths.github.io/ .
   This replaces the old app worker so that this address stops showing the saved old copy. It does only three things:
   install at once, delete the saved copies of the app (caches whose names start with levy-), and remove itself.
   It never touches saved data (that is not in a cache), never makes a request and never moves a page that is open. */
"use strict";
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.filter(function (n) { return /^levy-/i.test(n); }).map(function (n) { return caches.delete(n); }));
    }).then(function () { return self.registration.unregister(); }).catch(function () { })
  );
});
