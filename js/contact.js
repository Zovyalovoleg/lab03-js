document.addEventListener('DOMContentLoaded', initContactPage);

function initContactPage() {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  const modal = document.querySelector('.modal');
  const openBtn = document.querySelector('.open-modal');
  const closeBtn = modal?.querySelector('.close-modal');
  const resultEl = document.querySelector('.form-result');
  const counter = form.querySelector('.char-counter');
  const textarea = form.querySelector('textarea');
  const draftKey = 'contactDraft';

  if (openBtn && modal && closeBtn) {
    openBtn.addEventListener('click', () => modal.classList.add('show'));
    closeBtn.addEventListener('click', () => modal.classList.remove('show'));
    modal.addEventListener('click', e => {
      if (e.target === modal) modal.classList.remove('show');
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modal.classList.contains('show')) {
        modal.classList.remove('show');
      }
    });
  }

  const draft = JSON.parse(localStorage.getItem(draftKey) || '{}');
  Object.entries(draft).forEach(([name, value]) => {
    const field = form.elements[name];
    if (field) field.value = value;
  });

  updateCounter();

  form.addEventListener('input', () => {
    updateCounter();
    const data = Object.fromEntries(new FormData(form).entries());
    localStorage.setItem(draftKey, JSON.stringify(data));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    if (data.name.trim().length < 2) return showError('Ім’я має містити щонайменше 2 символи');
    if (!validateEmail(data.email)) return showError('Email некоректний');
    if (!data.message.trim()) return showError('Повідомлення не може бути пустим');

    showError('');
    const json = JSON.stringify(data, null, 2);

    if (resultEl) {
      resultEl.textContent = json;
    } else {
      alert(json);
    }

    localStorage.removeItem(draftKey);
    form.reset();
    updateCounter();
    if (modal) modal.classList.remove('show');
  });

  function updateCounter() {
    if (!counter || !textarea) return;
    counter.textContent = `${textarea.value.length} символи`;
  }

  function validateEmail(email) {
    return typeof email === 'string' && email.includes('@') && email.includes('.');
  }

  function showError(msg) {
    const errorBox = form.querySelector('.error-box');
    if (errorBox) errorBox.textContent = msg;
  }
}
