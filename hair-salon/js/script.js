/* Lumière Hair Studio — interactions */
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

  var services = [
    { name: 'Cut & Style', price: 'from $65', desc: 'Consultation, precision cut, and finish.' },
    { name: 'Balayage', price: 'from $180', desc: 'Hand-painted, lived-in dimension.' },
    { name: 'Full Color', price: 'from $95', desc: 'Single-process color, roots to ends.' },
    { name: 'Bridal & Events', price: 'from $140', desc: 'Trial plus day-of styling.' }
  ];
  var list = document.getElementById('service-list');
  if (list) {
    services.forEach(function (s) {
      var c = document.createElement('article');
      c.className = 'card service';
      c.innerHTML = '<div><h3>' + s.name + '</h3><p>' + s.desc + '</p></div>' +
        '<span class="price">' + s.price + '</span>';
      list.appendChild(c);
    });
  }

  var gal = document.getElementById('gallery-grid');
  if (gal) {
    for (var i = 0; i < 8; i++) {
      var t = document.createElement('div');
      t.className = 'tile';
      t.setAttribute('role', 'img');
      t.setAttribute('aria-label', 'Hairstyle sample ' + (i + 1));
      gal.appendChild(t);
    }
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
      msg.textContent = 'Request received — we’ll confirm your appointment shortly!';
      form.reset();
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
