(() => {
  'use strict';

  document.documentElement.classList.add('js');

  /* меню */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  const setMenu = (open) => {
    if (!burger || !nav) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    nav.classList.toggle('is-open', open);
  };

  if (burger && nav) {
    burger.addEventListener('click', () => {
      setMenu(burger.getAttribute('aria-expanded') !== 'true');
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        burger.focus();
      }
    });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', (event) => {
      if (event.matches) setMenu(false);
    });
  }

  /* услуги: аккордеон */
  const triggers = document.querySelectorAll('.acc-trigger');

  const setAccordion = (trigger, open) => {
    const panel = document.getElementById(trigger.getAttribute('aria-controls'));
    if (!panel) return;
    trigger.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    const item = trigger.closest('.acc-item');
    if (item) item.classList.toggle('is-open', open);
  };

  triggers.forEach((trigger, index) => {
    trigger.addEventListener('click', () => {
      setAccordion(trigger, trigger.getAttribute('aria-expanded') !== 'true');
    });
    trigger.addEventListener('keydown', (event) => {
      let target = null;
      if (event.key === 'ArrowDown') target = triggers[(index + 1) % triggers.length];
      if (event.key === 'ArrowUp') target = triggers[(index - 1 + triggers.length) % triggers.length];
      if (event.key === 'Home') target = triggers[0];
      if (event.key === 'End') target = triggers[triggers.length - 1];
      if (target) {
        event.preventDefault();
        target.focus();
      }
    });
  });

  /* запись: выбор услуги и переход к форме */
  const form = document.getElementById('booking-form');
  const serviceSelect = document.getElementById('f-service');
  const nameInput = document.getElementById('f-name');

  document.querySelectorAll('[data-book]').forEach((button) => {
    button.addEventListener('click', (event) => {
      const service = button.getAttribute('data-service');
      if (service && serviceSelect) {
        serviceSelect.value = service;
      }
      if (button.tagName === 'BUTTON') {
        event.preventDefault();
        const contacts = document.getElementById('contacts');
        if (contacts) contacts.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.setTimeout(() => {
          if (nameInput) nameInput.focus({ preventScroll: true });
        }, 500);
      }
    });
  });

  /* форма заявки */
  const status = document.getElementById('form-status');
  const EMAIL = '89123033777@mail.ru';

  const setError = (inputId, errorId, message) => {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    if (!input || !error) return;
    error.textContent = message;
    input.closest('.field').classList.toggle('has-error', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  };

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = form.elements.name.value.trim();
      const phone = form.elements.phone.value.trim();
      const service = form.elements.service.value;
      const comment = form.elements.comment.value.trim();
      const digits = phone.replace(/\D/g, '');

      let valid = true;

      if (name.length < 2) {
        setError('f-name', 'e-name', 'Укажите имя');
        valid = false;
      } else {
        setError('f-name', 'e-name', '');
      }

      if (digits.length < 10) {
        setError('f-phone', 'e-phone', 'Введите телефон, не меньше 10 цифр');
        valid = false;
      } else {
        setError('f-phone', 'e-phone', '');
      }

      if (!valid) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const subject = 'Заявка на запись: ' + service;
      const body = [
        'Имя: ' + name,
        'Телефон: ' + phone,
        'Услуга: ' + service,
        'Автомобиль и проблема: ' + (comment || 'не указано')
      ].join('\n');

      if (status) {
        status.textContent = 'Открываем почтовую программу с готовым письмом. Если она не открылась, позвоните: +7 929 273-37-77.';
      }

      window.location.href =
        'mailto:' + EMAIL +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
    });

    form.addEventListener('input', (event) => {
      const target = event.target;
      if (target.id === 'f-name') setError('f-name', 'e-name', '');
      if (target.id === 'f-phone') setError('f-phone', 'e-phone', '');
    });
  }

  /* появление секций */
  const revealItems = document.querySelectorAll(
    '.hero, .about-head, .adv, .rating-feature, .fact-card, .acc-item, .step, .faq, .contacts-info, .form'
  );
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => {
      if (item.classList.contains('hero')) return;
      item.classList.add('reveal');
      observer.observe(item);
    });
  }
})();
