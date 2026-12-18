/* ==========================================================================
   VidaPet — prévia demonstrativa LaCode
   script.js — interações do site (index.html) e do painel (painel.html)
   JavaScript puro, sem dependências. Todo dado é fictício.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  root.classList.remove('no-js');

  var page = doc.body ? doc.body.getAttribute('data-page') : '';
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  function prefersReduced() { return !!(motionQuery && motionQuery.matches); }
  function scrollMode() { return prefersReduced() ? 'auto' : 'smooth'; }
  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  /* ---------- Toast ---------- */
  var toastTimer = null;
  function toast(message, duration) {
    var el = doc.getElementById('toast');
    if (!el || !message) return;
    el.textContent = message;
    el.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('is-visible'); }, duration || 3600);
  }

  /* ---------- Ano no rodapé ---------- */
  function initYear() {
    var el = doc.getElementById('year');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var items = $all('[data-reveal]');
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || prefersReduced()) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- FAQ em acordeão ---------- */
  function initFaq() {
    var items = $all('.faq-item');
    if (!items.length) return;
    function setState(item, open) {
      var btn = $('.faq-question', item);
      var panel = $('.faq-panel', item);
      item.classList.toggle('is-open', open);
      if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (panel) {
        if (open) panel.removeAttribute('aria-hidden');
        else panel.setAttribute('aria-hidden', 'true');
      }
    }
    items.forEach(function (item) {
      setState(item, item.classList.contains('is-open'));
      var btn = $('.faq-question', item);
      if (!btn) return;
      btn.addEventListener('click', function () {
        var willOpen = !item.classList.contains('is-open');
        items.forEach(function (other) { if (other !== item) setState(other, false); });
        setState(item, willOpen);
      });
    });
  }

  /* ---------- Hero: alternador cão / gato ---------- */
  function initHero() {
    var card = $('.hero-card');
    if (!card) return;
    var buttons = $all('.pet-toggle__btn', card);
    var pets = $all('.hero-pet', card);
    var themeMeta = doc.querySelector('meta[name="theme-color"]');
    var catImg = $('.hero-pet--cat', card);
    if (catImg) catImg.setAttribute('loading', 'eager');

    function setPet(pet) {
      if (pet !== 'dog' && pet !== 'cat') return;
      if (card.getAttribute('data-pet') === pet) return;
      card.setAttribute('data-pet', pet);
      buttons.forEach(function (btn) {
        var on = btn.getAttribute('data-pet-target') === pet;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      pets.forEach(function (img) {
        var on = img.classList.contains('hero-pet--' + pet);
        img.classList.toggle('is-active', on);
        if (on) img.removeAttribute('aria-hidden');
        else img.setAttribute('aria-hidden', 'true');
      });
      if (themeMeta) themeMeta.setAttribute('content', pet === 'cat' ? '#0B4F58' : '#71161F');
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () { setPet(btn.getAttribute('data-pet-target')); });
    });
  }

  /* ---------- Menu mobile do hero ---------- */
  function initMenu() {
    var toggle = $('.menu-toggle');
    var menu = doc.getElementById('hero-menu');
    if (!toggle || !menu) return;

    function setOpen(open) {
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    }
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (event) {
      if (event.target.closest && event.target.closest('a')) setOpen(false);
    });
    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    doc.addEventListener('click', function (event) {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (menu.contains(event.target) || toggle.contains(event.target)) return;
      setOpen(false);
    });
    var desktop = window.matchMedia ? window.matchMedia('(min-width: 900px)') : null;
    if (desktop && desktop.addEventListener) desktop.addEventListener('change', function (e) { if (e.matches) setOpen(false); });
  }

  /* ---------- Cabeçalho fixo translúcido ao rolar ---------- */
  function initHeader() {
    var header = $('.site-header');
    var hero = $('.hero');
    if (!header || !hero) return;
    var desktop = window.matchMedia ? window.matchMedia('(min-width: 1024px)') : null;
    var visible = false;

    function setVisible(show) {
      visible = !!show;
      header.classList.toggle('is-visible', visible);
      if ('inert' in header) header.inert = !visible;
    }
    setVisible(false);

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        var isDesktop = desktop ? desktop.matches : true;
        setVisible(!entries[0].isIntersecting && isDesktop);
      }, { rootMargin: '-72px 0px 0px 0px', threshold: 0 });
      observer.observe(hero);
    }
    if (desktop) {
      var onChange = function () { if (!desktop.matches && visible) setVisible(false); };
      if (desktop.addEventListener) desktop.addEventListener('change', onChange);
      else if (desktop.addListener) desktop.addListener(onChange);
    }
  }

  /* ---------- Wizard de agendamento ---------- */
  var SERVICE_PHRASE = {
    'Emergência 24h': 'atendimento de Emergência 24h',
    'Clínica geral': 'uma consulta de Clínica geral',
    'Cirurgia': 'uma avaliação de Cirurgia',
    'Internação': 'Internação',
    'Exames laboratoriais': 'Exames laboratoriais',
    'Imagem (raio-X e ultrassom)': 'Imagem (raio-X e ultrassom)',
    'Vacinação': 'Vacinação',
    'Banho e tosa': 'Banho e tosa'
  };
  var WA_BASE = 'https://wa.me/5527999990000';

  function initWizard() {
    var form = doc.getElementById('booking-form');
    if (!form) return;

    var card = form.closest('.booking-card') || form;
    var steps = $all('.wizard-step', form);
    var indicators = $all('[data-step-indicator]');
    var segs = $all('.wizard-progress__seg');
    var progressbar = doc.getElementById('wizard-progressbar');
    var stepLabel = doc.getElementById('wizard-step-label');
    var btnBack = doc.getElementById('wizard-back');
    var btnNext = doc.getElementById('wizard-next');
    var btnSubmit = doc.getElementById('wizard-submit');
    var preview = doc.getElementById('wa-preview-text');
    var nameInput = doc.getElementById('wizard-pet-name');
    var errors = [null, doc.getElementById('wizard-error-1'), doc.getElementById('wizard-error-2'), doc.getElementById('wizard-error-3'), doc.getElementById('wizard-error-4')];
    var sumService = doc.getElementById('summary-service');
    var sumSpecies = doc.getElementById('summary-species');
    var sumPeriod = doc.getElementById('summary-period');
    var serviceLabels = {
      'Emergência 24h': 'Emergência 24h',
      'Clínica geral': 'Clínica geral',
      'Cirurgia': 'Cirurgia',
      'Internação': 'Internação',
      'Exames laboratoriais': 'Exames laboratoriais',
      'Imagem (raio-X e ultrassom)': 'Imagem',
      'Vacinação': 'Vacinação',
      'Banho e tosa': 'Banho e tosa'
    };

    var state = { step: 1, service: '', species: '', period: '', name: '' };
    var total = 4;

    function checkedValue(name) {
      var input = form.querySelector('input[name="' + name + '"]:checked');
      return input ? input.value : '';
    }
    function syncState() {
      state.service = checkedValue('wizard-service');
      state.species = checkedValue('wizard-species');
      state.period = checkedValue('wizard-period');
      state.name = nameInput ? nameInput.value : '';
    }
    function markSelected() {
      $all('.wizard-option', form).forEach(function (label) {
        var input = label.querySelector('input');
        label.classList.toggle('is-selected', !!(input && input.checked));
      });
    }
    function clearError(step) {
      var el = errors[step];
      if (el) el.hidden = true;
      if (step === 4 && nameInput) nameInput.removeAttribute('aria-invalid');
    }
    function clearErrors() { for (var i = 1; i <= total; i++) clearError(i); }
    function showError(step) {
      clearErrors();
      var el = errors[step];
      if (el) el.hidden = false;
      if (step === 4 && nameInput) nameInput.setAttribute('aria-invalid', 'true');
    }
    function token(value, placeholder) {
      return value ? escapeHtml(value) : '<span class="wa-placeholder">' + placeholder + '</span>';
    }
    function updatePreview() {
      if (!preview) return;
      var name = state.name.trim();
      preview.innerHTML =
        'Olá! Quero agendar ' + token(state.service ? SERVICE_PHRASE[state.service] : '', '[serviço]') +
        ' para meu ' + token(state.species, '[espécie]') +
        ' chamado ' + token(name, '[nome]') +
        ', no período da ' + token(state.period, '[período]') + '.';
    }
    function updateSummary() {
      if (sumService) sumService.textContent = state.service ? (serviceLabels[state.service] || state.service) : '—';
      if (sumSpecies) sumSpecies.textContent = state.species || '—';
      if (sumPeriod) sumPeriod.textContent = state.period || '—';
    }
    function indicatorFor(step) { return step >= 3 ? 3 : step; }

    function goTo(step, focusLegend) {
      step = Math.max(1, Math.min(total, step));
      state.step = step;

      steps.forEach(function (fs) {
        var n = parseInt(fs.getAttribute('data-step'), 10);
        fs.hidden = n !== step;
        fs.classList.toggle('is-active', n === step);
      });
      if (btnBack) btnBack.hidden = step === 1;
      if (btnNext) btnNext.hidden = step === total;
      if (btnSubmit) btnSubmit.hidden = step !== total;

      segs.forEach(function (seg, i) {
        seg.classList.toggle('is-done', i < step - 1);
        seg.classList.toggle('is-active', i === step - 1);
      });
      if (progressbar) progressbar.setAttribute('aria-valuenow', String(step));
      if (stepLabel) stepLabel.textContent = 'Etapa ' + step + ' de ' + total;

      var activeIndicator = indicatorFor(step);
      indicators.forEach(function (li) {
        var k = parseInt(li.getAttribute('data-step-indicator'), 10);
        li.classList.toggle('is-current', k === activeIndicator);
        li.classList.toggle('is-done', k < activeIndicator);
      });

      var legend = $('.wizard-step[data-step="' + step + '"] legend', form);
      if (focusLegend && legend) {
        var rect = card.getBoundingClientRect();
        var barH = 56;
        if (rect.top < barH + 8 || rect.bottom > window.innerHeight - 8) {
          card.scrollIntoView({ behavior: scrollMode(), block: 'start' });
        }
        legend.focus({ preventScroll: true });
      }
    }

    function validateStep(step) {
      syncState();
      if (step === 1 && !state.service) { showError(1); focusFirstOption(1); return false; }
      if (step === 2 && !state.species) { showError(2); focusFirstOption(2); return false; }
      if (step === 3 && !state.period) { showError(3); focusFirstOption(3); return false; }
      if (step === 4 && !state.name.trim()) { showError(4); if (nameInput) nameInput.focus(); return false; }
      return true;
    }
    function focusFirstOption(step) {
      var input = form.querySelector('.wizard-step[data-step="' + step + '"] input');
      if (input) input.focus({ preventScroll: true });
    }

    function composeMessage() {
      var name = state.name.trim().replace(/\s+/g, ' ');
      if (!state.service || !SERVICE_PHRASE[state.service] || !state.species || !state.period || !name) return null;
      return 'Olá! Quero agendar ' + SERVICE_PHRASE[state.service] + ' para meu ' + state.species +
        ' chamado ' + name + ', no período da ' + state.period + '.';
    }

    function openWhatsApp(message) {
      var url = WA_BASE + '?text=' + encodeURIComponent(message);
      var link = doc.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.style.display = 'none';
      doc.body.appendChild(link);
      link.click();
      window.setTimeout(function () {
        if (link.parentNode) link.parentNode.removeChild(link);
      }, 600);
    }

    form.addEventListener('change', function (event) {
      var target = event.target;
      if (!target || !target.name) return;
      if (target.name === 'wizard-service' || target.name === 'wizard-species' || target.name === 'wizard-period') {
        syncState();
        var stepOf = target.name === 'wizard-service' ? 1 : target.name === 'wizard-species' ? 2 : 3;
        clearError(stepOf);
        markSelected();
        updatePreview();
        updateSummary();
      }
    });

    if (nameInput) {
      nameInput.addEventListener('input', function () {
        syncState();
        if (nameInput.value.trim()) clearError(4);
        updatePreview();
      });
    }

    if (btnNext) {
      btnNext.addEventListener('click', function () {
        if (!validateStep(state.step)) return;
        goTo(state.step + 1, true);
      });
    }
    if (btnBack) {
      btnBack.addEventListener('click', function () {
        clearErrors();
        goTo(state.step - 1, true);
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      syncState();
      var order = [1, 2, 3, 4];
      for (var i = 0; i < order.length; i++) {
        var s = order[i];
        if (!validateStep(s)) {
          if (s !== state.step) goTo(s, false);
          if (s === 4 && nameInput) nameInput.focus();
          else focusFirstOption(s);
          return;
        }
      }
      var message = composeMessage();
      if (!message) {
        if (nameInput) nameInput.focus();
        showError(4);
        return;
      }
      openWhatsApp(message);
      toast('Mensagem pronta! Continue no WhatsApp para enviar. Número fictício de demonstração.', 4600);
    });

    /* Barra de agendamento rápido → pré-seleciona o wizard */
    var quick = doc.getElementById('quick-book-form');
    if (quick) {
      quick.addEventListener('submit', function (event) {
        event.preventDefault();
        var qService = quick.querySelector('#quick-service');
        var qSpecies = quick.querySelector('#quick-species');
        var qPeriod = quick.querySelector('#quick-period');
        var service = qService ? qService.value : '';
        var species = qSpecies ? qSpecies.value : '';
        var period = qPeriod ? qPeriod.value : '';
        var any = !!(service || species || period);

        if (service) {
          var svcInput = form.querySelector('input[name="wizard-service"][value="' + service + '"]');
          if (svcInput) svcInput.checked = true;
        }
        if (species) {
          var spInput = form.querySelector('input[name="wizard-species"][value="' + species + '"]');
          if (spInput) spInput.checked = true;
        }
        if (period) {
          var perInput = form.querySelector('input[name="wizard-period"][value="' + period + '"]');
          if (perInput) perInput.checked = true;
        }
        syncState();
        clearErrors();
        markSelected();
        updatePreview();
        updateSummary();

        var target = !state.service ? 1 : !state.species ? 2 : !state.period ? 3 : 4;
        goTo(target, false);

        var booking = doc.getElementById('agendamento');
        if (booking) booking.scrollIntoView({ behavior: scrollMode(), block: 'start' });

        window.setTimeout(function () {
          var legend = $('.wizard-step[data-step="' + target + '"] legend', form);
          if (legend) legend.focus({ preventScroll: true });
        }, prefersReduced() ? 30 : 420);

        if (!any) {
          toast('Escolha um cuidado, a espécie ou o período para começar o agendamento.');
        } else {
          toast('Preferências aplicadas. Continue o agendamento abaixo.');
        }
      });
    }

    /* estado inicial */
    syncState();
    markSelected();
    updatePreview();
    updateSummary();
  }

  /* ======================================================================
     PAINEL DA RECEPÇÃO
     ====================================================================== */
  function initPanel() {
    /* ----- Agenda: filtros por status + busca ----- */
    var tbody = doc.getElementById('agenda-body');
    if (tbody) {
      var rows = $all('tr[data-status]', tbody);
      var chips = $all('.filter-chip');
      var search = doc.getElementById('panel-search');
      var count = doc.getElementById('agenda-count');
      var emptyRow = doc.getElementById('agenda-empty');
      var clearBtn = doc.getElementById('clear-filters');
      var total = rows.length;
      var activeFilter = 'all';

      var normalize = function (str) {
        return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      };
      var applyFilters = function () {
        var term = normalize(search ? search.value : '').trim();
        var tokens = term.split(/\s+/).filter(Boolean);
        var shown = 0;
        rows.forEach(function (row) {
          var okFilter = activeFilter === 'all' || row.getAttribute('data-status') === activeFilter;
          var haystack = normalize((row.getAttribute('data-search') || '') + ' ' + row.textContent);
          var okSearch = tokens.every(function (t) { return haystack.indexOf(t) !== -1; });
          var show = okFilter && okSearch;
          row.hidden = !show;
          if (show) shown++;
        });
        if (emptyRow) emptyRow.hidden = shown !== 0;
        if (count) count.textContent = 'Mostrando ' + shown + ' de ' + total + ' agendamentos';
      };
      var setChipState = function () {
        chips.forEach(function (chip) {
          var on = chip.getAttribute('data-filter') === activeFilter;
          chip.classList.toggle('is-active', on);
          chip.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      };

      chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
          activeFilter = chip.getAttribute('data-filter') || 'all';
          setChipState();
          applyFilters();
        });
      });
      if (search) search.addEventListener('input', applyFilters);
      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          activeFilter = 'all';
          setChipState();
          if (search) search.value = '';
          applyFilters();
          if (search) search.focus();
        });
      }
      doc.addEventListener('keydown', function (event) {
        if (event.key !== '/' || !search) return;
        var el = doc.activeElement;
        var tag = el && el.tagName ? el.tagName : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (el && el.isContentEditable)) return;
        event.preventDefault();
        search.focus();
      });
      applyFilters();
    }

    /* ----- Fila de emergência: iniciar atendimento (simulação) ----- */
    var queue = doc.getElementById('emergency-list');
    if (queue) {
      var queueButtons = $all('.js-start-emergency', queue);
      var queueBadge = doc.getElementById('queue-badge');
      var kpiEmergency = doc.getElementById('kpi-emergency');
      var navEmergencyBadge = doc.getElementById('nav-emergency-badge');

      queueButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var item = btn.closest('.queue-item');
          if (!item || item.classList.contains('is-started')) return;
          var petName = btn.getAttribute('data-pet') || 'Paciente';
          item.classList.add('is-started');

          var done = doc.createElement('span');
          done.className = 'queue-done';
          done.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-check-circle"></use></svg><span>Em atendimento</span>';
          btn.replaceWith(done);

          var remaining = $all('.queue-item:not(.is-started)', queue).length;
          if (queueBadge) queueBadge.textContent = remaining > 0 ? remaining + ' na fila' : 'Fila zerada';
          if (kpiEmergency) kpiEmergency.textContent = String(remaining);
          if (navEmergencyBadge) navEmergencyBadge.textContent = String(remaining);

          if (remaining === 0) {
            var empty = doc.createElement('li');
            empty.className = 'queue-empty';
            empty.textContent = 'Todos os pacientes da fila foram chamados nesta simulação.';
            queue.appendChild(empty);
          }
          toast(petName + ' chamado para atendimento (simulação). ' + (remaining > 0 ? 'Restam ' + remaining + ' na fila.' : 'Fila zerada.'), 4000);
        });
      });
    }

    /* ----- Lembretes de vacina: envio simulado ----- */
    $all('.js-send-reminder').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.disabled) return;
        var petName = btn.getAttribute('data-pet') || 'Pet';
        var tutorName = btn.getAttribute('data-tutor') || 'tutor';
        btn.disabled = true;
        btn.classList.add('is-sent');
        btn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg><span>Lembrete enviado</span>';
        var item = btn.closest('.vaccine-item');
        if (item) item.classList.add('is-sent');
        toast('Lembrete de vacina simulado para ' + petName + ' (' + tutorName + '). Nenhuma mensagem real foi enviada.', 4200);
      });
    });

    /* ----- Navegação lateral: item ativo ----- */
    var navLinks = $all('.app-nav a.app-nav__item');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.forEach(function (other) {
          other.classList.remove('is-active');
          other.removeAttribute('aria-current');
        });
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      });
    });
  }

  /* ---------- Inicialização ---------- */
  initYear();
  initReveal();
  initFaq();
  initHero();
  initMenu();
  initHeader();
  initWizard();
  if (page === 'painel') initPanel();
})();
