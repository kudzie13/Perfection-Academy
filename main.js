(function () {
  'use strict';
  var WA = '263786023537'; // Perfection Academy WhatsApp (0786 023 537)

  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  });

  // Prefilled WhatsApp messages on any [data-wa] link
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(a.getAttribute('data-wa'));
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // Enrolment form -> WhatsApp
  var form = document.getElementById('enrol');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var parent = (d.get('parent') || '').trim();
    var student = (d.get('student') || '').trim();
    var f = d.get('form');
    var subj = (d.get('subjects') || '').trim();
    var err = form.querySelector('.err');
    if (!parent || !student || !f) { err.hidden = false; return; }
    err.hidden = true;
    var msg = 'Hello Perfection Academy, I would like to book a free trial lesson.\n' +
      'Parent/guardian: ' + parent + '\n' +
      'Student: ' + student + '\n' +
      'Form: ' + f + (subj ? '\nSubjects: ' + subj : '');
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });

  // Footer year
  document.getElementById('yr').textContent = new Date().getFullYear();
})();
