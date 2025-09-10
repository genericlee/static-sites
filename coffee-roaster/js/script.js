/* Ember & Oak Coffee — interactions */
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

  var beans = [
    { name: 'Ethiopia Guji', notes: 'Blueberry · jasmine · bright', price: '$19' },
    { name: 'Colombia Huila', notes: 'Caramel · red apple · balanced', price: '$17' },
    { name: 'Oak Espresso Blend', notes: 'Cocoa · toffee · full body', price: '$18' }
  ];
  var grid = document.getElementById('bean-grid');
  if (grid) {
    beans.forEach(function (b) {
      var c = document.createElement('article');
      c.className = 'card bean';
      c.innerHTML = '<div class="bag" role="img" aria-label="' + b.name + ' coffee bag"></div>' +
        '<h3>' + b.name + '</h3><p class="notes">' + b.notes + '</p>' +
        '<p class="price">' + b.price + ' / 12oz</p>';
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
      msg.textContent = 'Welcome to the club! Your first bag ships this week.';
      form.reset();
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
