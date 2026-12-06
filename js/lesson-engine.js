/* The lesson engine. PSC.lesson(options) wires one editor + live preview + goal list.
   Options:
     id      prefix of the element ids in index.html ('' for lesson 1, 'l2', 'l3', 'ch')
     key     localStorage key ('psc-l1' ...): saves '-code' and '-done'
     badge   id of the badge shown on the lesson page
     start   starter code (string, or a function returning one)
     check   function(parsedDoc) -> [true/false ...]  goals read from the code
     live    function(previewDoc) -> [true/false ...] goals read from how the page really looks
     liveN   how many live goals there are (so the list has the right length before the preview loads)
     links   'inherit' keeps link colours from the student's CSS
   Only a fresh result (never a stale one from a previous preview) can mark a lesson done. */
(function () {
  var $ = PSC.$, load = PSC.load, save = PSC.save;

  PSC.lesson = function (o) {
    var q = function (n) { return $(o.id + n); },
        ed = q('editor'), frame = q('preview'), rb = q('reset'), cb = q('copy'),
        timer, armed = false, cr = [], lv = [];
    var begin = typeof o.start === 'function' ? o.start : function () { return o.start; };
    for (var k = 0; k < (o.liveN || 0); k++) lv.push(false);

    function badge() {
      if (load(o.key + '-done')) $(o.badge).textContent = 'Done ✓';
    }

    function apply(fresh) {
      var r = cr.concat(lv), n = 0;
      r.forEach(function (ok, i) {
        q('c' + (i + 1)).classList.toggle('done', ok);
        if (ok) n++;
      });
      q('count').textContent = n + ' of ' + r.length + ' goals done.';
      q('win').hidden = n < r.length;
      if (n === r.length && fresh) save(o.key + '-done', '1');
      badge();
      if (PSC.onProgress) PSC.onProgress();
    }

    function update() {
      var d = PSC.parse(ed.value), w = frame.contentWindow, y = w ? w.scrollY : 0, html = PSC.page(ed.value, o.links);
      q('tab').textContent = PSC.text(d.head.querySelector('title')) || 'Untitled page';
      if (o.check) cr = o.check(d);
      apply(!o.live);
      frame.onload = function () {
        if (frame.contentWindow) frame.contentWindow.scrollTo(0, y);   // keep the scroll position while typing
        if (o.live && frame.contentDocument && frame.contentDocument.body) {
          lv = o.live(frame.contentDocument);
          apply(true);
        }
      };
      frame.srcdoc = html;
      if (q('links')) {
        q('links').textContent = Array.prototype.map.call(d.body.querySelectorAll('a[href]'), function (a) {
          return 'Link “' + (PSC.text(a) || 'no text') + '” goes to: ' + a.getAttribute('href');
        }).join(' · ');
      }
    }

    var saved = load(o.key + '-code');
    ed.value = saved === null ? begin() : saved;
    update();

    ed.addEventListener('input', function () {
      save(o.key + '-code', ed.value);
      clearTimeout(timer);
      timer = setTimeout(update, 250);
    });

    // No pasting or dropping text into the editor: students type the code themselves.
    var note = document.createElement('p'), noteTimer;
    note.className = 'paste-note'; note.setAttribute('role', 'status'); note.hidden = true;
    note.textContent = 'Pasting is turned off. Type the code yourself, that is how you learn. :)';
    ed.insertAdjacentElement('afterend', note);
    function refuse(e) {
      e.preventDefault();
      note.hidden = false;
      clearTimeout(noteTimer);
      noteTimer = setTimeout(function () { note.hidden = true; }, 4000);
    }
    ed.addEventListener('paste', refuse);
    ed.addEventListener('drop', refuse);
    ed.addEventListener('beforeinput', function (e) {
      if (/^insertFrom(Paste|Drop|Yank)/.test(e.inputType)) refuse(e);
    });

    // "Start again" needs two presses so code is never erased by accident.
    rb.addEventListener('click', function () {
      if (!armed) {
        armed = true;
        rb.textContent = 'Press again to erase your code';
        setTimeout(function () { armed = false; rb.textContent = 'Start again'; }, 4000);
        return;
      }
      armed = false;
      rb.textContent = 'Start again';
      ed.value = begin();
      save(o.key + '-code', ed.value);
      update();
    });

    if (cb) cb.addEventListener('click', function () {
      function say(m) { cb.textContent = m; setTimeout(function () { cb.textContent = 'Copy my code'; }, 2500); }
      function fallback() { ed.focus(); ed.select(); say('Press Ctrl+C'); }
      try { navigator.clipboard.writeText(ed.value).then(function () { say('Copied ✓'); }, fallback); }
      catch (e) { fallback(); }
    });

    return {
      // Called when a view opens: loads the starter code if nothing has been saved yet.
      refresh: function () {
        if (load(o.key + '-code') === null) { ed.value = begin(); update(); }
      }
    };
  };
})();
