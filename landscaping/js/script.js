/* GreenScape Lawn & Landscape — interactions */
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
    { i: '🌱', name: 'Lawn Maintenance', desc: 'Mowing, edging, and trimming on a schedule you set.' },
    { i: '🌳', name: 'Landscape Design', desc: 'Custom beds, plantings, and hardscape installs.' },
    { i: '🍂', name: 'Seasonal Cleanups', desc: 'Spring prep and fall leaf removal done right.' },
    { i: '💧', name: 'Irrigation', desc: 'Smart sprinkler install, tune-ups, and repairs.' },
    { i: '🌿', name: 'Fertilization', desc: 'Custom programs for thick, weed-free turf.' },
    { i: '🧱', name: 'Hardscaping', desc: 'Patios, walkways, and retaining walls.' }
  ];
  var grid = document.getElementById('service-grid');
  if (grid) {
    services.forEach(function (s) {
      var c = document.createElement('article');
      c.className = 'card svc';
      c.innerHTML = '<div class="icon" aria-hidden="true">' + s.i + '</div>' +
        '<h3>' + s.name + '</h3><p>' + s.desc + '</p>';
      grid.appendChild(c);
    });
  }

  var gal = document.getElementById('gallery-grid');
  if (gal) {
    for (var i = 0; i < 8; i++) {
      var t = document.createElement('div');
      t.className = 'tile';
      t.setAttribute('role', 'img');
      t.setAttribute('aria-label', 'Landscaping project ' + (i + 1));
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
      msg.textContent = 'Thanks! We’ll reach out within one business day with your estimate.';
      form.reset();
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
