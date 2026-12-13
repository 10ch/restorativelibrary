// The only script on the site: keeps the header height measured and makes the
// mobile menu button open and close the menu. Everything else is plain HTML/CSS.
(function () {
  var root = document.documentElement;
  var header = document.getElementById('header');
  function setHeaderHeight() {
    if (header) root.style.setProperty('--header-height', header.getBoundingClientRect().height + 'px');
  }
  setHeaderHeight();
  window.addEventListener('resize', setHeaderHeight);
  window.addEventListener('load', setHeaderHeight);

  var folder = document.querySelector('.header-menu-nav-folder');
  if (folder) folder.classList.add('header-menu-nav-folder--active');

  // Slideshow (Field Guide page): previous / next buttons.
  document.querySelectorAll('.sqs-gallery-block-slideshow').forEach(function (box) {
    var slides = box.querySelectorAll('.slide');
    var i = 0;
    function show(n) {
      slides[i].classList.remove('sqs-active-slide');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('sqs-active-slide');
    }
    var prev = box.querySelector('.sqs-gallery-controls .previous');
    var next = box.querySelector('.sqs-gallery-controls .next');
    [[prev, -1], [next, 1]].forEach(function (pair) {
      if (!pair[0]) return;
      pair[0].addEventListener('click', function (e) { e.preventDefault(); show(i + pair[1]); });
      pair[0].addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(i + pair[1]); }
      });
    });
  });

  // Card lookup (Lookup page): match call numbers like 001.20, 00120 or 1.2, or words.
  var data = document.getElementById('lookup-data');
  var input = document.getElementById('lookup-q');
  if (data && input) {
    var pages = JSON.parse(data.textContent);
    var list = document.querySelector('.rl-lookup-results');
    var digits = function (s) { return s.replace(/[^0-9]/g, ''); };
    var norm = function (s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
    function find(q) {
      q = q.trim();
      if (!q) return [];
      var d = digits(q);
      var isNumber = /^[\d.\s]+$/.test(q);
      if (isNumber) {
        var parts = q.split('.');
        var padded = parts.length === 2 ? ('000' + parts[0]).slice(-3) + (parts[1] + '00').slice(0, 2) : d;
        return pages.filter(function (p) { return p.n && digits(p.n).indexOf(padded) === 0; });
      }
      var words = norm(q).split(/\s+/);
      var scored = pages.map(function (p) {
        var t = norm(p.t), x = norm(p.x), s = 0;
        words.forEach(function (w) { if (t.indexOf(w) >= 0) s += 10; else if (x.indexOf(w) >= 0) s += 1; else s -= 100; });
        return { p: p, s: s };
      }).filter(function (r) { return r.s > 0; });
      scored.sort(function (a, b) { return b.s - a.s; });
      return scored.map(function (r) { return r.p; });
    }
    function render() {
      var hits = find(input.value).slice(0, 12);
      list.innerHTML = '';
      if (!input.value.trim()) return;
      if (!hits.length) { list.innerHTML = '<li class="rl-none">No cards match that. Try a call number like 001.20.</li>'; return; }
      hits.forEach(function (p) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = p.u;
        a.innerHTML = (p.n ? '<span class="rl-num">' + p.n + '</span> ' : '') + p.t.replace(/[<>&]/g, '');
        li.appendChild(a);
        list.appendChild(li);
      });
    }
    input.addEventListener('input', render);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var first = list.querySelector('a');
        if (first) window.location.href = first.getAttribute('href');
      }
    });
  }

  document.querySelectorAll('.header-burger-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = document.body.classList.toggle('header--menu-open');
      document.querySelectorAll('.header-burger-btn').forEach(function (b) {
        b.classList.toggle('burger--active', open);
        b.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  });
})();
