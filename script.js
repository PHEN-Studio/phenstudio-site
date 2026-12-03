(function () {
  'use strict';
  var header = document.getElementById('header');
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  document.getElementById('year').textContent = new Date().getFullYear();

  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.classList.toggle('no-scroll', open);
  }
  burger.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---- Contatos: preencha os valores abaixo ---- */
  var CONTACTS = {
    whatsapp: '',   // ex.: 'https://wa.me/55DDDNUMERO'
    instagram: '',  // ex.: 'https://instagram.com/seuperfil'
    email: ''       // ex.: 'contato@seudominio.com'
  };
  var note = document.getElementById('placeholder-note');
  document.querySelectorAll('[data-placeholder]').forEach(function (a) {
    var k = a.getAttribute('data-placeholder'), v = CONTACTS[k];
    if (v) {
      a.href = k === 'email' ? 'mailto:' + v : v;
      if (k !== 'email') { a.target = '_blank'; a.rel = 'noopener'; }
    } else {
      a.addEventListener('click', function (e) { e.preventDefault(); note.hidden = false; });
    }
  });

  /* ---- Revelação única ao entrar na tela (seções de conteúdo) ---- */
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.15 });
    document.querySelectorAll('.svc, .proj, .steps li').forEach(function (el) { el.classList.add('rv'); io.observe(el); });
  }
})();
