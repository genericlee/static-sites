/* Sterling & Vance LLP — interactions */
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

  var areas = [
    { i: '⚖', name: 'Personal Injury', desc: 'Auto, premises, and wrongful death claims.' },
    { i: '§', name: 'Business Law', desc: 'Contracts, disputes, and entity formation.' },
    { i: '⚓', name: 'Family Law', desc: 'Divorce, custody, and support matters.' },
    { i: '🏛', name: 'Estate Planning', desc: 'Wills, trusts, and probate guidance.' },
    { i: '🛡', name: 'Employment', desc: 'Wrongful termination and discrimination.' },
    { i: '📑', name: 'Real Estate', desc: 'Transactions, leasing, and litigation.' }
  ];
  var grid = document.getElementById('practice-grid');
  if (grid) {
    areas.forEach(function (a) {
      var c = document.createElement('article');
      c.className = 'card pa';
      c.innerHTML = '<div class="icon" aria-hidden="true">' + a.i + '</div>' +
        '<h3>' + a.name + '</h3><p>' + a.desc + '</p>';
      grid.appendChild(c);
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
      msg.textContent = 'Thank you. An attorney will contact you confidentially within 24 hours.';
      form.reset();
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
