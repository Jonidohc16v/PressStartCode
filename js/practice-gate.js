/* Each lesson starts with the lesson itself (a carousel). The code editor, live preview, goals, hints and bonus
   stay hidden until the student presses "Your turn" on the last part. "Back to the lesson" goes the other way.
   The choice is remembered, so a returning student lands where they stopped.

   Markup, inside <div class="lesson" data-gate="l1">:
     .steps > [data-carousel][data-finish]   the lesson parts
     .steps > .practice                      goals, Stuck?, Bonus (.bonus), .review button, .win box
     .work                                   editor and preview */
(function () {
  var KEYS = { l1: 'psc-l1', l2: 'psc-l2', l3: 'psc-l3' };   // the lesson engine's storage key for each lesson

  Array.prototype.forEach.call(document.querySelectorAll('.lesson[data-gate]'), function (lesson) {
    var id = lesson.getAttribute('data-gate'), phaseKey = 'psc-phase-' + id,
      box = lesson.querySelector('[data-carousel]'), practice = lesson.querySelector('.practice'),
      work = lesson.querySelector('.work'), review = lesson.querySelector('.review'),
      win = lesson.querySelector('.win'), bonus = lesson.querySelector('.bonus');

    function show(isPractice, scroll) {
      lesson.classList.toggle('learning', !isPractice);
      box.hidden = isPractice;
      practice.hidden = !isPractice;
      work.hidden = !isPractice;
      PSC.save(phaseKey, isPractice ? 'practice' : 'lesson');
      if (scroll) lesson.scrollIntoView({ block: 'start' });
    }

    // The bonus only appears once all the goals are done (the "Level clear" box shows at the same moment).
    function syncBonus() { bonus.hidden = win.hidden; }
    new MutationObserver(syncBonus).observe(win, { attributes: true, attributeFilter: ['hidden'] });
    syncBonus();

    box.addEventListener('carousel-finish', function () { show(true, true); });
    review.addEventListener('click', function () { show(false, true); });

    // A student who already wrote code or finished the lesson goes straight to the practice panel.
    var k = KEYS[id];
    show(PSC.load(phaseKey) === 'practice' || PSC.load(k + '-code') !== null || !!PSC.load(k + '-done'), false);
  });
})();
