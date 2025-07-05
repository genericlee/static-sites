/* Shared behavior for the 50-site batch: mobile nav toggle, demo form handling,
   and current-year stamping. Loaded by every site; progressive and dependency-free. */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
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

    var form = document.getElementById('lead-form');
    var msg = document.getElementById('form-msg');
    if (form && msg) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.checkValidity()) {
          msg.textContent = 'Please complete all required fields.';
          return;
        }
        msg.textContent = form.getAttribute('data-success') ||
          'Thank you! We’ll be in touch shortly.';
        form.reset();
      });
    }

    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
  });
})();
