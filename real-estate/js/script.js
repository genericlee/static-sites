/* Crest & Co. Realty — interactions */
(function () {
  'use strict';

  // Mobile nav toggle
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

  // Dynamically render featured listings
  var listings = [
    { price: '$725,000', title: 'Sunlit Craftsman', meta: '4 bd · 3 ba · 2,410 sqft', area: 'Lakeside Heights' },
    { price: '$540,000', title: 'Modern Townhome', meta: '3 bd · 2.5 ba · 1,780 sqft', area: 'Harbor District' },
    { price: '$1,180,000', title: 'Waterfront Estate', meta: '5 bd · 4 ba · 3,950 sqft', area: 'Crescent Bay' }
  ];
  var grid = document.getElementById('listing-grid');
  if (grid) {
    listings.forEach(function (l) {
      var card = document.createElement('article');
      card.className = 'card listing';
      card.innerHTML =
        '<div class="photo"><span class="price">' + l.price + '</span></div>' +
        '<div class="body"><h3>' + l.title + '</h3>' +
        '<p class="meta"><span>' + l.area + '</span></p>' +
        '<p class="meta">' + l.meta + '</p></div>';
      grid.appendChild(card);
    });
  }

  // Lead form (front-end demo validation)
  var form = document.getElementById('lead-form');
  var msg = document.getElementById('form-msg');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        msg.textContent = 'Please complete all fields.';
        return;
      }
      var name = document.getElementById('name').value.trim();
      msg.textContent = 'Thanks, ' + name + '! A broker will email your valuation shortly.';
      form.reset();
    });
  }

  // Current year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
