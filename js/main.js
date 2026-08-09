
// minimal replacement for the original site runtime: anchors, mobile nav, contact form
document.addEventListener('DOMContentLoaded', function () {
  // 1. give each section-anchor the #_N id used by the nav
  document.querySelectorAll('.section-anchor').forEach(function (el, i) {
    if (!el.id) el.id = '_' + (i + 1);
  });
  // 2. smooth scroll for #_N links
  document.querySelectorAll('a[href^="#_"], a[href="#counselors"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var t = document.getElementById(a.getAttribute('href').slice(1));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
    });
  });
  // 3. mobile nav toggle
  var burger = document.querySelector('.s-nav-hamburger, .mobile-nav-toggle, .s-mobile-nav-toggle');
  var nav = document.querySelector('.s-nav');
  if (burger && nav) burger.addEventListener('click', function () { nav.classList.toggle('s-nav-open'); });
  // 4. contact form -> mailto (static site has no backend)
  document.querySelectorAll('form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (sel) { var el = form.querySelector(sel); return el ? el.value : ''; };
      var name = get('input[name*="name" i], input[placeholder*="Name" i]');
      var email = get('input[type="email"], input[name*="email" i]');
      var phone = get('input[type="tel"], input[name*="phone" i]');
      var msg = get('textarea');
      var body = '姓名: ' + name + '\n郵箱: ' + email + '\n電話: ' + phone + '\n\n' + msg;
      location.href = 'mailto:fammarrc@yahoo.com.tw?subject=' +
        encodeURIComponent('網站聯絡表單') + '&body=' + encodeURIComponent(body);
    });
  });
});

// scrollspy: highlight the nav item of the section in view
document.addEventListener('DOMContentLoaded', function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.s-nav-item[href^="#_"], .navbar-drawer-item[href^="#_"]'));
  var anchors = links.length ? Array.prototype.slice.call(document.querySelectorAll('.section-anchor')) : [];
  if (!anchors.length) return;
  function spy() {
    var y = window.scrollY + window.innerHeight * 0.35;
    var current = 0;
    anchors.forEach(function (a, i) { if (a.offsetTop <= y) current = i; });
    links.forEach(function (l) {
      l.classList.toggle('selected', l.getAttribute('href') === '#_' + (current + 1));
    });
  }
  window.addEventListener('scroll', spy, { passive: true });
  spy();
});
