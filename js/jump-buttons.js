/* Phone helpers: "Try it in the editor ↓" under the goals, and "↑ Back to the lesson" next to the editor. */
(function () {
  var $ = PSC.$, from = null;

  ['view-lesson-1', 'view-lesson-2', 'view-lesson-3', 'view-challenge-1'].forEach(function (v) {
    var view = $(v), work = view.querySelector('.work'), back = document.createElement('button');
    back.type = 'button'; back.className = 'btn ghost jumpback'; back.textContent = '↑ Back to the lesson';
    work.appendChild(back); back.hidden = true;
    back.addEventListener('click', function () {
      back.hidden = true;
      if (from) from.scrollIntoView({ block: 'center' });
    });

    view.querySelectorAll('.check').forEach(function (c) {
      if (v === 'view-lesson-1' && c.id !== 'c1') return;
      if (v === 'view-challenge-1' && c.id !== 'chc1') return;
      var j = document.createElement('button');
      j.type = 'button'; j.className = 'btn ghost jump'; j.textContent = 'Try it in the editor ↓';
      var after = c;
      if (v === 'view-lesson-1') after = c.parentNode.querySelector('#c3');
      if (v === 'view-challenge-1') after = $('chgoals');
      after.insertAdjacentElement('afterend', j);
      j.addEventListener('click', function () { from = j; back.hidden = false; work.scrollIntoView(); });
    });
  });
})();
