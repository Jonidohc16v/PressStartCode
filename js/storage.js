/* Shared helpers: the PSC namespace, element lookup and safe localStorage access.
   Everything lives under one global object, PSC, so files can load in order
   with plain <script> tags (this also works when index.html is opened from disk). */
var PSC = window.PSC || {};

(function () {
  PSC.$ = function (id) { return document.getElementById(id); };

  PSC.load = function (key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  };

  PSC.save = function (key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage blocked: the site still works */ }
  };

  // Set by progress.js. The lesson engine calls it after every check.
  PSC.onProgress = null;
})();
