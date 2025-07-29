/* Metro Thunder Elite — interactions */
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

  var games = [
    { date: 'Jul 12', event: 'Summer Slam (U13–U17)', loc: 'Indianapolis, IN' },
    { date: 'Jul 26', event: 'Regional Qualifier', loc: 'Columbus, OH' },
    { date: 'Aug 09', event: 'National Championships', loc: 'Orlando, FL' },
    { date: 'Sep 06', event: 'Fall League Opener', loc: 'Eastside Sports Center' }
  ];
  var tbody = document.querySelector('#schedule-table tbody');
  if (tbody) {
    games.forEach(function (g) {
      var tr = document.createElement('tr');
      tr.innerHTML = '<td>' + g.date + '</td><td>' + g.event + '</td><td>' + g.loc + '</td>';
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
      msg.textContent = 'Spot reserved! Tryout details are on the way to your email.';
      form.reset();
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
