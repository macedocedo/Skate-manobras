/* ==========================================================
   SKATE.MACEDO — script.js
   ========================================================== */
(() => {
  'use strict';

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ── NAV: fundo ao rolar ── */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── NAV: menu mobile ── */
  const menuToggle = $('#menuToggle');
  const navLinks   = $('#navLinks');

  const setMenu = (open) => {
    navLinks.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };

  menuToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  $$('a', navLinks).forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ── REVEAL ao entrar na tela ── */
  const reveals = $$('.reveal');

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  /* ── FILTROS (manobras e benefícios) ──
     btnSel   = botões (usam data-filter)
     itemSel  = itens a filtrar
     itemKey  = nome do data-* do item (data-level / data-grupo)
     allValue = valor do botão que mostra tudo                  */
  function setupFilter(btnSel, itemSel, itemKey, allValue) {
    const buttons = $$(btnSel);
    const items   = $$(itemSel);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const value = btn.dataset.filter;

        buttons.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', String(on));
        });

        items.forEach((item) => {
          const show = value === allValue || item.dataset[itemKey] === value;
          item.hidden = !show;
          if (show) item.classList.add('in');
        });
      });
    });
  }

  setupFilter('.filter-btn',    '.category',        'level', 'all');
  setupFilter('.beneficio-tab', '.beneficio-card',  'grupo', 'todos');

  /* ── CURSOR personalizado (só em mouse) ── */
  const cursor = $('#cursor');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (cursor && finePointer) {
    document.addEventListener('mousemove', (e) => {
      cursor.classList.add('active');
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    });

    document.addEventListener('mouseover', (e) => {
      const interactive = e.target.closest('a, button, .beneficio-card, .trick-list li, .level-card');
      cursor.classList.toggle('hover', Boolean(interactive));
    });

    document.addEventListener('mouseleave', () => cursor.classList.remove('active'));
  }
})();
