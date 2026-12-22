/* Phone helpers: "Try it in the editor ↓" under the goals, and "↑ Back to the goals" next to the editor. */
(function () {
  var $ = PSC.$, from = null;

  ['view-lesson-1', 'view-lesson-2', 'view-lesson-3', 'view-challenge-1'].forEach(function (v) {
    var view = $(v), work = view.querySelector('.work'), back = document.createElement('button');
    back.type = 'button'; back.className = 'btn ghost jumpback'; back.textContent = '↑ Back to the goals';
    work.appendChild(back); back.hidden = true;

    // The button goes right under the list of goals: lesson 1 after its last goal, the others after the .goals box.
    var after = v === 'view-lesson-1' ? $('c3') : view.querySelector('.goals');
    var j = document.createElement('button');
    j.type = 'button'; j.className = 'btn ghost jump'; j.textContent = 'Try it in the editor ↓';
    after.insertAdjacentElement('afterend', j);

    j.addEventListener('click', function () { from = j; back.hidden = false; work.scrollIntoView(); });
    back.addEventListener('click', function () {
      back.hidden = true;
      if (from && from.offsetParent) from.scrollIntoView({ block: 'center' });
    });
  });
})();
