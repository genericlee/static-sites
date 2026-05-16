/* NorthThread Trims — interactions */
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

  var cats = [
    { i: 'ZP', name: 'Zippers', desc: 'Coil, metal, and invisible — stock and custom lengths.' },
    { i: 'LB', name: 'Woven & Printed Labels', desc: 'Brand, care, and size labels with low minimums.' },
    { i: 'BT', name: 'Buttons & Snaps', desc: 'Corozo, metal, and poly in every gauge.' },
    { i: 'DC', name: 'Drawcords & Tipping', desc: 'Flat, round, and braided with tipped ends.' },
    { i: 'EL', name: 'Elastic & Webbing', desc: 'Knit, woven, and jacquard elastic by the roll.' },
    { i: 'HW', name: 'Hardware', desc: 'Grommets, sliders, D-rings, and toggles.' }
  ];
  var grid = document.getElementById('catalog-grid');
  if (grid) {
    cats.forEach(function (c) {
      var card = document.createElement('article');
      card.className = 'card cat';
      card.innerHTML = '<div class="icon" aria-hidden="true">' + c.i + '</div>' +
        '<h3>' + c.name + '</h3><p>' + c.desc + '</p>';
      grid.appendChild(card);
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
      msg.textContent = 'Thanks! Your account rep will reply within two business days.';
      form.reset();
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
