/* Vertex Apparel — interactions */
(function () {
  'use strict';

  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  var products = [
    { name: 'Heavyweight Tee', price: '$38' },
    { name: 'Boxy Hoodie', price: '$84' },
    { name: 'Relaxed Crew', price: '$72' },
    { name: 'Field Jacket', price: '$148' }
  ];
  var grid = document.getElementById('product-grid');
  var count = 0;
  var countEl = document.getElementById('cart-count');

  if (grid) {
    products.forEach(function (p) {
      var card = document.createElement('article');
      card.className = 'product';
      card.innerHTML =
        '<div class="ph" role="img" aria-label="' + p.name + '"></div>' +
        '<div class="info"><h3>' + p.name + '</h3>' +
        '<span class="price">' + p.price + '</span>' +
        '<button class="add" type="button">Add to Cart</button></div>';
      card.querySelector('.add').addEventListener('click', function () {
        count++;
        if (countEl) countEl.textContent = String(count);
        this.textContent = 'Added ✓';
        var btn = this;
        setTimeout(function () { btn.textContent = 'Add to Cart'; }, 1200);
      });
      grid.appendChild(card);
    });
  }

  var form = document.getElementById('lead-form');
  var msg = document.getElementById('form-msg');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        msg.textContent = 'Please enter a valid email.';
        return;
      }
      msg.textContent = 'You’re in! Check your inbox for your 10% code.';
      form.reset();
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
