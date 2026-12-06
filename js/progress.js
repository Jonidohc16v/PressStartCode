/* Progress, locks and the main button.
   Locks: the challenge needs lessons 1 to 3, and Level 2 needs the challenge.
   They are stored in the browser only, so they are a guide for students, not security. */
(function () {
  var $ = PSC.$, load = PSC.load;

  var LESSONS = [
    { hash: 'lesson-1', key: 'psc-l1' },
    { hash: 'lesson-2', key: 'psc-l2' },
    { hash: 'lesson-3', key: 'psc-l3' },
    { hash: 'challenge-1', key: 'psc-c1' }
  ];
  var TITLES = [
    ['lesson-1', 'Lesson 1: How a web page is built'],
    ['lesson-2', 'Lesson 2: Useful HTML tags'],
    ['lesson-3', 'Lesson 3: Create your neon title']
  ];

  PSC.last = load('psc-last');   // the last lesson the student opened

  PSC.visit = function (view) {
    PSC.last = view;
    PSC.save('psc-last', view);
  };

  function touched(l) { return load(l.key + '-code') !== null || !!load(l.key + '-done'); }

  PSC.unlocked = function () {
    return LESSONS.slice(0, 3).every(function (l) { return !!load(l.key + '-done'); });
  };

  // Main button: "Start coding" for a new student, "Resume coding" once a lesson has been opened.
  PSC.cta = function () {
    var started = !!PSC.last || LESSONS.some(touched), to = 'lesson-1';
    var pool = LESSONS.filter(function (l) { return l.hash !== 'challenge-1' || PSC.unlocked(); });
    function undone(l) { return !load(l.key + '-done'); }
    if (started) {
      var current = pool.filter(function (l) { return l.hash === PSC.last; })[0] || pool.filter(touched).pop();
      if (current && undone(current)) to = current.hash;
      else {
        var next = (current ? pool.slice(pool.indexOf(current) + 1).concat(pool) : pool).filter(undone)[0];
        to = next ? next.hash : 'map';
      }
    }
    $('main-cta').textContent = started ? 'Resume coding' : 'Start coding';
    $('main-cta').setAttribute('href', '#' + to);
  };

  // Updates every lock, badge and message that depends on progress.
  PSC.progress = function () {
    var un = PSC.unlocked(), dn = !!load('psc-c1-done');
    $('ch-li-open').hidden = !un; $('ch-li-lock').hidden = un; $('note1').hidden = un;
    $('badgech').textContent = dn ? 'Done ✓' : 'Play ▶';
    $('lvl2').classList.toggle('locked', !dn);
    $('note2').textContent = dn ? 'Unlocked. Coming soon.' : 'Finish the Level 1 challenge to unlock this level.';
    $('l3winmsg').textContent = un ? 'You finished all three lessons. The Level 1 challenge is now unlocked.' : 'Nice work! Finish the other lessons to unlock the Level 1 challenge.';
    $('l3winbtn').textContent = un ? 'Start the challenge' : 'Back to the course map';
    $('l3winbtn').setAttribute('href', un ? '#challenge-1' : '#map');
    $('ch-lock').hidden = un; $('ch-open').hidden = !un;
    if (!un) {
      var list = $('ch-todo'), first = null;
      list.textContent = '';
      TITLES.forEach(function (t, i) {
        var ok = !!load(LESSONS[i].key + '-done'), li = document.createElement('li'), a = document.createElement('a'), b = document.createElement('b');
        if (ok) li.className = 'done'; else if (!first) first = t[0];
        a.href = '#' + t[0];
        a.appendChild(document.createTextNode(t[1] + ' '));
        b.textContent = ok ? 'Done ✓' : 'To do';
        a.appendChild(b); li.appendChild(a); list.appendChild(li);
      });
      $('ch-go').setAttribute('href', '#' + (first || 'map'));
    }
  };

  PSC.onProgress = PSC.progress;
})();
