/* Keeps the lesson examples from being copied (the editor blocks pasting; see lesson-engine.js).
   Students can still read them and type them in. The CSS also makes them unselectable. */
(function () {
  function inExample(e) {
    return e.target.closest && e.target.closest('.steps code, .steps pre');
  }
  ['copy', 'cut', 'dragstart', 'contextmenu'].forEach(function (type) {
    document.addEventListener(type, function (e) { if (inExample(e)) e.preventDefault(); });
  });
})();
