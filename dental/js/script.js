/* BrightSmile Dental — interactions */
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
    { i: '🦷', name: 'Cleanings & Checkups', desc: 'Preventive care to keep teeth and gums healthy.' },
    { i: '✨', name: 'Teeth Whitening', desc: 'Professional whitening for a brighter smile.' },
    { i: '🪥', name: 'Fillings & Crowns', desc: 'Tooth-colored restorations that last.' },
    { i: '😁', name: 'Invisalign®', desc: 'Clear aligners for discreet straightening.' },
    { i: '🚑', name: 'Emergency Care', desc: 'Same-day relief for pain and injuries.' },
    { i: '👶', name: 'Kids Dentistry', desc: 'Friendly visits that build good habits early.' }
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

  var faqs = [
    { q: 'Do you accept my insurance?', a: 'We accept most major PPO plans and file claims on your behalf.' },
    { q: 'Are you taking new patients?', a: 'Yes! New patients of all ages are welcome.' },
    { q: 'What if I have a dental emergency?', a: 'Call us and we will do our best to see you the same day.' }
  ];
  var faqList = document.getElementById('faq-list');
  if (faqList) {
    faqs.forEach(function (f) {
      var d = document.createElement('details');
      d.innerHTML = '<summary>' + f.q + '</summary><p>' + f.a + '</p>';
      faqList.appendChild(d);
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
      msg.textContent = 'Thank you! Our front desk will call to confirm your time.';
      form.reset();
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
