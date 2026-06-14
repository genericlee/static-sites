/* Stillpoint Yoga Studio — interactions */
(function () {
  'use strict';

  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var classes = [
    { i: '🌬️', name: 'Vinyasa Flow', desc: 'Breath-linked movement to build strength and ease.' },
    { i: '🌙', name: 'Restorative', desc: 'Slow, supported poses for deep release.' },
    { i: '🌱', name: 'Beginners', desc: 'Foundations of breath, alignment, and posture.' },
    { i: '🔥', name: 'Power Yoga', desc: 'A vigorous, heated practice to energize.' },
    { i: '🧘', name: 'Meditation', desc: 'Guided stillness to quiet a busy mind.' },
    { i: '🤰', name: 'Prenatal', desc: 'Gentle practice tailored for each trimester.' }
  ];
  var grid = document.getElementById('class-grid');
  if (grid) {
    classes.forEach(function (c) {
      var el = document.createElement('article');
      el.className = 'card cls';
      el.innerHTML = '<div class="dot" aria-hidden="true">' + c.i + '</div>' +
        '<h3>' + c.name + '</h3><p>' + c.desc + '</p>';
      grid.appendChild(el);
    });
  }

  var rows = [
    { day: 'Monday', time: '6:00 AM', cls: 'Vinyasa Flow' },
    { day: 'Tuesday', time: '5:30 PM', cls: 'Beginners' },
    { day: 'Wednesday', time: '7:00 PM', cls: 'Restorative' },
    { day: 'Friday', time: '6:00 PM', cls: 'Power Yoga' },
    { day: 'Sunday', time: '9:00 AM', cls: 'Meditation' }
  ];
  var tbody = document.querySelector('#schedule-table tbody');
  if (tbody) {
    rows.forEach(function (r) {
      var tr = document.createElement('tr');
      tr.innerHTML = '<td>' + r.day + '</td><td>' + r.time + '</td><td>' + r.cls + '</td>';
      tbody.appendChild(tr);
    });
  }

  var form = document.getElementById('lead-form');
  var msg = document.getElementById('form-msg');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        msg.textContent = 'Please complete all fields.';
        return;
      }
      msg.textContent = 'You’re all set — your free week starts whenever you do. See you on the mat!';
      form.reset();
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
