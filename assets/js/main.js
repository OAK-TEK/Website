// ===== MOBILE NAV =====
(function () {
  var toggle = document.getElementById('nav-toggle');
  var links = document.getElementById('nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && links.classList.contains('open')) {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
  Array.prototype.forEach.call(links.querySelectorAll('a'), function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

// ===== HERO SPOTLIGHT (rotating app cards) =====
(function () {
  var root = document.getElementById('spotlight');
  if (!root) return;
  root.querySelectorAll('.hero-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--x', (e.clientX - r.left) + 'px');
      card.style.setProperty('--y', (e.clientY - r.top) + 'px');
    });
  });
  var slides = [].slice.call(root.querySelectorAll('.spotlight__slide'));
  var dots = [].slice.call(root.querySelectorAll('.spotlight__dot'));
  var toggle = root.querySelector('.spotlight__toggle');
  var controls = root.querySelector('.spotlight__controls');
  var i = 0, held = false;
  // Reduced motion: start paused, the visitor can still switch by hand.
  var paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function show(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle('is-active', k === i); s.tabIndex = k === i ? 0 : -1; });
    dots.forEach(function (d, k) { d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
  }
  function sync() {
    toggle.classList.toggle('is-paused', paused);
    toggle.setAttribute('aria-label', toggle.getAttribute(paused ? 'data-play' : 'data-pause'));
  }
  controls.hidden = false;
  sync();
  dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); }); });
  toggle.addEventListener('click', function () { paused = !paused; sync(); });
  root.addEventListener('mouseenter', function () { held = true; });
  root.addEventListener('mouseleave', function () { held = false; });
  root.addEventListener('focusin', function () { held = true; });
  root.addEventListener('focusout', function () { held = false; });
  setInterval(function () { if (!paused && !held) show(i + 1); }, 6000);
})();

// ===== CONTACT FORM (Netlify Forms, mailto as the fallback) =====
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = document.getElementById('contact-status');
  var button = form.querySelector('button[type="submit"]');
  function mailto() {
    var name = form.elements.name.value, email = form.elements.email.value, message = form.elements.message.value;
    window.location.href = 'mailto:oaktechnologiesfze@gmail.com'
      + '?subject=' + encodeURIComponent('Website message from ' + name)
      + '&body=' + encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
  }
  var ar = document.documentElement.lang === 'ar';
  var msg = ar ? {
    sending: 'جارٍ الإرسال...',
    ok: 'شكرًا لك. وصلت رسالتك وسنرد عليك بالبريد الإلكتروني.',
    fail: 'تعذّر الإرسال من هنا، لذا سنفتح تطبيق البريد لديك.'
  } : {
    sending: 'Sending...',
    ok: 'Thank you. Your message has been sent, and we will reply by email.',
    fail: 'We could not send that here, so we are opening your email app instead.'
  };
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    button.disabled = true;
    status.textContent = msg.sending;
    fetch(form.getAttribute('action'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString()
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      form.reset();
      status.textContent = msg.ok;
    }).catch(function () {
      status.textContent = msg.fail;
      mailto();
    }).then(function () { button.disabled = false; });
  });
})();
