/* =========================================================
   Alpha Log Transportes — scripts
   Altere apenas a constante WHATSAPP para trocar o número.
   ========================================================= */
(function () {
  'use strict';

  /** Número do comercial em formato internacional, somente dígitos. */
  var WHATSAPP = '5511987654321';

  var waLink = function (text) {
    return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text);
  };

  /* ---------- Links de WhatsApp ---------- */
  document.querySelectorAll('.js-wpp').forEach(function (el) {
    var msg = el.dataset.wppText || 'Olá! Gostaria de solicitar uma cotação de frete.';
    el.setAttribute('href', waLink(msg));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });

  /* ---------- Ano do rodapé ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Header com sombra ao rolar ---------- */
  var header = document.getElementById('header');
  var onScroll = function () {
    header.classList.toggle('is-stuck', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  var closeNav = function () {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Abrir menu');
  };

  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });

  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });

  document.addEventListener('click', function (e) {
    if (!nav.classList.contains('is-open')) return;
    if (nav.contains(e.target) || burger.contains(e.target)) return;
    closeNav();
  });

  /* ---------- Máscara de telefone ---------- */
  var tel = document.getElementById('telefone');
  if (tel) {
    tel.addEventListener('input', function () {
      var v = tel.value.replace(/\D/g, '').slice(0, 11);
      var out = '';
      if (v.length) out = '(' + v.slice(0, 2);
      if (v.length >= 3) out += ') ' + v.slice(2, v.length > 10 ? 7 : 6);
      if (v.length > 6) out += '-' + (v.length > 10 ? v.slice(7) : v.slice(6));
      tel.value = out;
    });
  }

  /* ---------- Validação + envio do formulário ---------- */
  var form = document.getElementById('formCotacao');

  if (form) {
    var messages = {
      nome: 'Informe seu nome.',
      empresa: 'Informe o nome da empresa.',
      telefone: 'Informe um telefone válido com DDD.',
      origem: 'Informe a cidade de origem.',
      destino: 'Informe a cidade de destino.',
      tipoCarga: 'Selecione o tipo de carga.'
    };

    var setError = function (input, message) {
      var field = input.closest('.field');
      var slot = field.querySelector('.error');
      field.classList.toggle('is-invalid', Boolean(message));
      if (slot) slot.textContent = message || '';
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    };

    var validate = function (input) {
      var value = (input.value || '').trim();
      var message = '';

      if (!value) {
        message = messages[input.name] || 'Campo obrigatório.';
      } else if (input.name === 'telefone' && value.replace(/\D/g, '').length < 10) {
        message = messages.telefone;
      } else if (input.name !== 'telefone' && value.length < 2) {
        message = messages[input.name] || 'Preencha corretamente.';
      }

      setError(input, message);
      return !message;
    };

    var required = Array.prototype.slice.call(form.querySelectorAll('[required]'));

    required.forEach(function (input) {
      input.addEventListener('blur', function () { validate(input); });
      input.addEventListener('input', function () {
        if (input.closest('.field').classList.contains('is-invalid')) validate(input);
      });
      input.addEventListener('change', function () {
        if (input.tagName === 'SELECT') validate(input);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var firstInvalid = null;
      required.forEach(function (input) {
        if (!validate(input) && !firstInvalid) firstInvalid = input;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        firstInvalid.scrollIntoView({ block: 'center', behavior: 'smooth' });
        return;
      }

      var data = new FormData(form);
      var get = function (k) { return (data.get(k) || '').toString().trim(); };
      var extra = get('mensagem');

      var text =
        'Olá! Gostaria de solicitar uma cotação na Alpha Log Transportes.\n\n' +
        '*Nome:* ' + get('nome') + '\n' +
        '*Empresa:* ' + get('empresa') + '\n' +
        '*Telefone:* ' + get('telefone') + '\n' +
        '*Origem:* ' + get('origem') + '\n' +
        '*Destino:* ' + get('destino') + '\n' +
        '*Tipo de carga:* ' + get('tipoCarga') +
        (extra ? '\n*Mensagem:* ' + extra : '');

      var ok = document.getElementById('formOk');
      if (ok) {
        ok.hidden = false;
        ok.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }

      window.open(waLink(text), '_blank', 'noopener');

      window.setTimeout(function () {
        form.reset();
        required.forEach(function (input) { setError(input, ''); });
        if (ok) ok.hidden = true;
      }, 5000);
    });
  }

  /* ---------- Reveal + contadores ---------- */
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var reveals = document.querySelectorAll('.reveal');
  var counters = document.querySelectorAll('[data-count]');

  var formatNumber = function (n) {
    return n.toLocaleString('pt-BR');
  };

  var runCounter = function (el) {
    var target = parseInt(el.dataset.count, 10) || 0;
    var prefix = el.dataset.prefix || '';
    var suffix = el.dataset.suffix || '';

    if (reduced) {
      el.textContent = prefix + formatNumber(target) + suffix;
      return;
    }

    var duration = 1400;
    var start = null;

    var step = function (ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + formatNumber(Math.round(target * eased)) + suffix;
      if (p < 1) window.requestAnimationFrame(step);
    };

    window.requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
    counters.forEach(runCounter);
    return;
  }

  var revealObserver = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(function (el) { revealObserver.observe(el); });

  var counterObserver = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      runCounter(entry.target);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  counters.forEach(function (el) { counterObserver.observe(el); });
})();
