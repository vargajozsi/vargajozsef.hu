// A szélmező háttér betöltője.
// A p5.js (kb. 1 MB) csak az oldal betöltése után, halasztva töltődik be,
// így az első megjelenést nem lassítja. Adattakarékos módban nem töltődik be,
// ilyenkor a CSS-háttér marad. Külön fájlban van, hogy szigorú CSP
// (script-src 'self') mellett is működjön.
(function () {
  "use strict";
  var conn = navigator.connection;
  if (conn && conn.saveData) return;

  function load(src, cb) {
    var s = document.createElement("script");
    s.src = src;
    s.async = true;
    if (cb) s.onload = cb;
    document.body.appendChild(s);
  }

  function start() {
    load("vendor/p5-1.11.13.min.js", function () {
      load("scripts/szelmezo.js");
    });
  }

  function later() {
    if ("requestIdleCallback" in window) {
      requestIdleCallback(start, { timeout: 1500 });
    } else {
      setTimeout(start, 300);
    }
  }

  if (document.readyState === "complete") later();
  else window.addEventListener("load", later);
})();
