document.addEventListener('DOMContentLoaded', init);

function init() {
  initActiveNav();
  initMenuToggle();
  initThemeToggle();
  initBackToTop();
  initYear();
  initAccordion();
  initFilters();
}

function initActiveNav() {
  const links = document.querySelectorAll('nav a');
  links.forEach(link => {
    if (link.href.includes(location.pathname)) {
      link.classList.add('is-active');
    }
  });
}

function initMenuToggle() {
  const btn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', nav.classList.contains('open'));
  });
}

function initThemeToggle() {
  const btn = document.querySelector('.theme-toggle');
  if (!btn) return;

  const body = document.body;
  const saved = localStorage.getItem('siteTheme');
  if (saved === 'theme-dark') body.classList.add('theme-dark');

  updateThemeButton(btn, body);

  btn.addEventListener('click', () => {
    body.classList.toggle('theme-dark');
    const theme = body.classList.contains('theme-dark') ? 'theme-dark' : '';
    localStorage.setItem('siteTheme', theme);
    updateThemeButton(btn, body);
  });
}

function updateThemeButton(btn, body) {
  const isDark = body.classList.contains('theme-dark');
  btn.textContent = `Тема: ${isDark ? 'чёрная' : 'белая'}`;
  btn.setAttribute('aria-pressed', String(isDark));
}

function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.hidden = window.scrollY < 200;
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initYear() {
  const yearEl = document.querySelector('.year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function initAccordion() {
  const items = document.querySelectorAll('.accordion-item');
  items.forEach(item => {
    const header = item.querySelector('.accordion-header');
    header.addEventListener('click', () => {
      item.classList.toggle('open');
    });
  });
}

function initFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.service-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category;
      cards.forEach(card => {
        card.style.display = (category === 'all' || card.dataset.category === category) ? 'inline-block' : 'none';
      });
    });
  });
}
