/* ============================================================
   Studio Aurora — script.js
   Interações: menu mobile, header scroll, filtro serviços,
   agendamento 4 etapas, calendário, lightbox, carrossel,
   scroll reveal, WhatsApp
   ============================================================ */

(() => {
  'use strict';

  /* ----------------------------------------------------------
     Utilitários
     ---------------------------------------------------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  /* ----------------------------------------------------------
     1. Header scroll + Demo banner offset
     ---------------------------------------------------------- */
  const header = $('#header');
  const demoBanner = $('.demo-banner');
  const bannerHeight = demoBanner?.offsetHeight || 32;

  function onScroll() {
    if (window.scrollY > bannerHeight + 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ----------------------------------------------------------
     2. Menu Mobile
     ---------------------------------------------------------- */
  const navToggle = $('#navToggle');
  const mobileMenu = $('#mobileMenu');
  const mainNav = $('#mainNav');
  const mobileLinks = $$('.mobile-nav-link', mobileMenu);

  function openMobileMenu() {
    navToggle.setAttribute('aria-expanded', 'true');
    mobileMenu.hidden = false;
    document.body.style.overflow = 'hidden';
    // Foco no primeiro link
    setTimeout(() => mobileLinks[0]?.focus(), 100);
  }

  function closeMobileMenu() {
    navToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.hidden = true;
    document.body.style.overflow = '';
  }

  navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    expanded ? closeMobileMenu() : openMobileMenu();
  });

  // Fechar ao clicar em link
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Fechar com ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileMenu.hidden) closeMobileMenu();
  });

  /* ----------------------------------------------------------
     3. Filtro de Serviços
     ---------------------------------------------------------- */
  const filterBtns = $$('.filter-btn');
  const servicoItems = $$('.servico-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Atualizar botões
      filterBtns.forEach(b => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', b === btn);
      });

      // Filtrar itens
      servicoItems.forEach(item => {
        const cat = item.dataset.category;
        const show = filter === 'todos' || cat === filter;
        item.style.display = show ? 'flex' : 'none';
        item.setAttribute('aria-hidden', !show);
      });
    });
  });

  /* ----------------------------------------------------------
     4. Agendamento — Fluxo 4 etapas
     ---------------------------------------------------------- */

  // Estado do agendamento
  const state = {
    step: 1,
    servico: null,
    profissional: 'sem-preferencia',
    data: null,
    horario: null,
    nome: '',
    telefone: ''
  };

  // Dados dos serviços com detalhes para pré-registro
  const servicosData = [
    { id: 'mechas', nome: 'Mechas & Loiro Iluminado', categoria: 'cabelo', duracao: '3h30', preco: '[valor a confirmar]', descricao: 'Técnica personalizada para iluminar com saúde, respeitando o fundo natural e a integridade dos fios. Inclui avaliação, descoloração, tonalização, tratamento e finalização.' },
    { id: 'visagismo', nome: 'Cor & Visagismo', categoria: 'cabelo', duracao: '2h', preco: '[valor a confirmar]', descricao: 'Análise das cores que harmonizam com você para definir a tonalidade ideal do seu cabelo. Inclui diagnóstico de cor pessoal e coloração.' },
    { id: 'coloracao', nome: 'Coloração & Retoque de Raiz', categoria: 'cabelo', duracao: '1h30', preco: '[valor a confirmar]', descricao: 'Cobertura e brilho com produtos profissionais [marca profissional] para resultado duradouro. Inclui tratamento protetor.' },
    { id: 'terapia', nome: 'Terapia Capilar', categoria: 'tratamento', duracao: '1h', preco: '[valor a confirmar]', descricao: 'Diagnóstico do couro cabeludo e protocolos para queda, oleosidade, descamação e reconstrução. Inclui análise tricológica e aplicação de ativos.' },
    { id: 'tratamento', nome: 'Tratamentos & Nutrição', categoria: 'tratamento', duracao: '1h15', preco: '[valor a confirmar]', descricao: 'Rituais com linhas profissionais premium para reconstruir, nutrir e devolver movimento aos fios. Inclui lavatório, máscara, selagem e finalização.' },
    { id: 'corte', nome: 'Corte & Escova', categoria: 'cabelo', duracao: '1h', preco: '[valor a confirmar]', descricao: 'Corte pensado para o seu rosto e sua rotina, com finalização que valoriza a textura natural. Inclui lavagem, corte, escova e finalização.' },
    { id: 'eventos', nome: 'Produção para Eventos', categoria: 'eventos', duracao: '2h30', preco: '[valor a confirmar]', descricao: 'Penteado + maquiagem para noivas, formandas e madrinhas, tudo em um só lugar com equipe própria. Inclui prova prévia opcional.' },
    { id: 'unhas', nome: 'Manicure & Pedicure', categoria: 'unhas', duracao: '1h', preco: '[valor a confirmar]', descricao: 'Cuidado completo das unhas em ambiente relaxante, com produtos de alta durabilidade. Inclui hidratação de mãos e pés.' }
  ];

  // Profissionais (placeholder)
  const profissionais = [
    { id: 'sem-preferencia', nome: 'Sem preferência', desc: 'A primeira disponível' },
    { id: 'equipe-demo', nome: 'Equipe demonstrativa', desc: '[nomes da equipe a confirmar]' }
  ];

  // Elementos DOM
  const steps = $$('.agendamento-step');
  const progressSteps = $$('.progress-step');
  const btnAvancar = $('#btnAvancar');
  const btnVoltar = $('#btnVoltar');
  const btnReiniciar = $('#btnReiniciar');
  const btnConfirmarWhatsApp = $('#btnConfirmarWhatsApp');
  const servicoOptions = $('#servicoOptions');
  const profissionalOptions = $('#profissionalOptions');
  const calendarGrid = $('#calendarGrid');
  const calMonth = $('#calMonth');
  const calPrev = $('#calPrev');
  const calNext = $('#calNext');
  const horariosWrapper = $('#horariosWrapper');
  const horariosGrid = $('#horariosGrid');
  const selectedDateEl = $('#selectedDate');
  const clienteNome = $('#clienteNome');
  const clienteTelefone = $('#clienteTelefone');
  const resumoServico = $('#resumoServico');
  const resumoProfissional = $('#resumoProfissional');
  const resumoData = $('#resumoData');
  const resumoHorario = $('#resumoHorario');

  // Calendário state
  let calDate = new Date();
  calDate.setDate(1); // primeiro dia do mês

  /* ---- Render: Opções de Serviço ---- */
  function renderServicos() {
    servicoOptions.innerHTML = servicosData.map(s => `
      <label class="option-card" data-servico="${s.id}">
        <input type="radio" name="servico" value="${s.id}" ${state.servico === s.id ? 'checked' : ''}>
        <div class="option-content">
          <span class="option-name">${s.nome}</span>
          <span class="option-category">${s.categoria}</span>
        </div>
        <div class="option-details" aria-hidden="true">
          <div class="detail-row"><span class="detail-label">Duração</span><span class="detail-value">${s.duracao}</span></div>
          <div class="detail-row"><span class="detail-label">Investimento</span><span class="detail-value">${s.preco}</span></div>
          <p class="detail-desc">${s.descricao}</p>
        </div>
      </label>
    `).join('');

    // Event listeners
    $$('input[name="servico"]', servicoOptions).forEach(input => {
      input.addEventListener('change', () => {
        state.servico = input.value;
        updateStepUI();
        updateServiceDetails();
      });
    });

    // Mostrar detalhes do serviço selecionado
    updateServiceDetails();
  }

  function updateServiceDetails() {
    $$('.option-card', servicoOptions).forEach(card => {
      const isSelected = card.dataset.servico === state.servico;
      card.classList.toggle('is-selected', isSelected);
      const details = card.querySelector('.option-details');
      if (details) details.setAttribute('aria-hidden', !isSelected);
    });
  }

  /* ---- Render: Opções de Profissional ---- */
  function renderProfissionais() {
    profissionalOptions.innerHTML = profissionais.map(p => `
      <label class="option-card">
        <input type="radio" name="profissional" value="${p.id}" ${state.profissional === p.id ? 'checked' : ''}>
        <span class="option-name">${p.nome}</span>
        <span class="option-desc">${p.desc}</span>
      </label>
    `).join('');

    $$('input[name="profissional"]', profissionalOptions).forEach(input => {
      input.addEventListener('change', () => {
        state.profissional = input.value;
        updateStepUI();
      });
    });
  }

  /* ---- Calendário ---- */
  function renderCalendar() {
    const year = calDate.getFullYear();
    const month = calDate.getMonth();

    const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    calMonth.textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay(); // 0 = Domingo
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 14); // próximos 14 dias

    let html = '';
    // Cabeçalhos
    ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].forEach(d => {
      html += `<div class="cal-day-header">${d}</div>`;
    });

    // Dias do mês anterior (placeholder)
    for (let i = 0; i < firstDay; i++) {
      html += `<div class="cal-day other-month"></div>`;
    }

    // Dias do mês atual
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isPast = date < today;
      const isFuture = date > maxDate;
      const isToday = date.getTime() === today.getTime();
      const isSelected = state.data && date.getTime() === state.data.getTime();
      const disabled = isPast || isFuture;

      let classes = 'cal-day';
      if (isToday) classes += ' is-today';
      if (isSelected) classes += ' is-selected';
      if (disabled) classes += ' is-disabled';

      html += `<button type="button" class="${classes}" data-date="${date.toISOString().split('T')[0]}" ${disabled ? 'disabled' : ''} aria-label="${day} de ${monthNames[month]}">${day}</button>`;
    }

    calendarGrid.innerHTML = html;

    // Event listeners
    $$('.cal-day:not(.other-month):not(.is-disabled)', calendarGrid).forEach(btn => {
      btn.addEventListener('click', () => {
        const dateStr = btn.dataset.date;
        state.data = new Date(dateStr + 'T00:00:00');
        state.horario = null; // reset horário ao mudar data
        renderCalendar();
        renderHorarios();
        updateStepUI();
      });
    });
  }

  /* ---- Horários (mock) ---- */
  function renderHorarios() {
    if (!state.data) {
      horariosWrapper.hidden = true;
      return;
    }

    horariosWrapper.hidden = false;

    // Formatar data para exibição
    const opts = { weekday: 'long', day: 'numeric', month: 'long' };
    selectedDateEl.textContent = state.data.toLocaleDateString('pt-BR', opts);

    // Horários fixos de demonstração (9h às 19h, intervalos de 1h)
    const allHours = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];

    // Simular alguns ocupados (baseado no dia)
    const dayNum = state.data.getDate();
    const occupied = allHours.filter((_, i) => (dayNum + i) % 3 === 0).slice(0, 3); // ~3 ocupados

    horariosGrid.innerHTML = allHours.map(h => {
      const isOccupied = occupied.includes(h);
      const isSelected = state.horario === h;
      return `
        <label class="${isOccupied ? 'occupied' : ''}">
          <input type="radio" name="horario" value="${h}" ${isSelected ? 'checked' : ''} ${isOccupied ? 'disabled' : ''}>
          <span class="horario-time">${h}</span>
          <span class="horario-status">${isOccupied ? 'Indisponível' : 'Disponível'}</span>
        </label>
      `;
    }).join('');

    $$('input[name="horario"]', horariosGrid).forEach(input => {
      input.addEventListener('change', () => {
        state.horario = input.value;
        updateStepUI();
      });
    });
  }

  /* ---- Navegação de mês ---- */
  calPrev?.addEventListener('click', () => {
    calDate.setMonth(calDate.getMonth() - 1);
    renderCalendar();
  });

  calNext?.addEventListener('click', () => {
    const maxMonth = new Date();
    maxMonth.setDate(maxMonth.getDate() + 14);
    if (calDate.getMonth() < maxMonth.getMonth() || calDate.getFullYear() < maxMonth.getFullYear()) {
      calDate.setMonth(calDate.getMonth() + 1);
      renderCalendar();
    }
  });

  /* ---- Resumo (step 4) ---- */
  function renderResumo() {
    const serv = servicosData.find(s => s.id === state.servico);
    const prof = profissionais.find(p => p.id === state.profissional);

    resumoServico.textContent = serv?.nome || '—';
    resumoProfissional.textContent = prof?.nome || '—';

    if (state.data) {
      const opts = { weekday: 'long', day: 'numeric', month: 'long' };
      resumoData.textContent = state.data.toLocaleDateString('pt-BR', opts);
    } else {
      resumoData.textContent = '—';
    }

    resumoHorario.textContent = state.horario || '—';
  }

  /* ---- Atualização de UI por step ---- */
  function updateStepUI() {
    // Steps
    steps.forEach(step => {
      const stepNum = parseInt(step.dataset.step, 10);
      step.classList.toggle('is-active', stepNum === state.step);
    });

    // Progress
    progressSteps.forEach((ps, i) => {
      const stepNum = i + 1;
      ps.classList.toggle('is-active', stepNum === state.step);
      ps.classList.toggle('is-complete', stepNum < state.step);
    });

    // Botões navegação
    btnVoltar.hidden = state.step === 1;
    btnAvancar.hidden = state.step === 4;
    btnConfirmarWhatsApp.hidden = state.step !== 4;
    btnReiniciar.hidden = state.step !== 4;

    // Habilitar/desabilitar avançar
    let canAdvance = false;
    switch (state.step) {
      case 1: canAdvance = !!state.servico; break;
      case 2: canAdvance = !!state.profissional; break;
      case 3: canAdvance = !!state.data && !!state.horario; break;
    }
    btnAvancar.disabled = !canAdvance;
    btnConfirmarWhatsApp.disabled = !(state.nome && state.telefone);

    // Render step-specific
    if (state.step === 3) renderHorarios();
    if (state.step === 4) renderResumo();
  }

  /* ---- Navegação steps ---- */
  function goToStep(step) {
    if (step < 1 || step > 4) return;
    state.step = step;
    updateStepUI();
    // Scroll suave para o topo do agendamento
    $('#agendamento')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  btnAvancar?.addEventListener('click', () => goToStep(state.step + 1));
  btnVoltar?.addEventListener('click', () => goToStep(state.step - 1));

  btnReiniciar?.addEventListener('click', () => {
    Object.assign(state, {
      step: 1,
      servico: null,
      profissional: 'sem-preferencia',
      data: null,
      horario: null,
      nome: '',
      telefone: ''
    });
    clienteNome.value = '';
    clienteTelefone.value = '';
    renderServicos();
    renderProfissionais();
    renderCalendar();
    goToStep(1);
  });

  /* ---- Inputs step 4 ---- */
  clienteNome?.addEventListener('input', () => {
    state.nome = clienteNome.value.trim();
    updateStepUI();
  });

  clienteTelefone?.addEventListener('input', () => {
    state.telefone = clienteTelefone.value.trim();
    updateStepUI();
  });

  /* ---- WhatsApp ---- */
  function buildWhatsAppMessage() {
    const serv = servicosData.find(s => s.id === state.servico);
    const prof = profissionais.find(p => p.id === state.profissional);
    const dataStr = state.data ? state.data.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }) : '—';
    const horaStr = state.horario || '—';

    const msg = [
      'Olá, Studio Aurora!',
      '',
      'Gostaria de agendar:',
      `[Serviço] ${serv?.nome || '—'}`,
      `[Profissional] ${prof?.nome || '—'}`,
      `[Data] ${dataStr}`,
      `[Horário] ${horaStr}`,
      `[Nome] ${state.nome}`,
      `[WhatsApp] ${state.telefone}`,
      '',
      'Aguardo confirmação. Obrigada!'
    ].join('\n');

    return encodeURIComponent(msg);
  }

  btnConfirmarWhatsApp?.addEventListener('click', () => {
    if (!state.nome || !state.telefone) return;
    const url = `https://wa.me/5527999999999?text=${buildWhatsAppMessage()}`;
    window.open(url, '_blank', 'noopener');
  });

  /* ---- Pré-selecionar serviço vindo de links "Agendar este serviço" ---- */
  function handleDeepLink() {
    const hash = window.location.hash;
    if (hash.startsWith('#agendamento')) {
      // Verifica se há parâmetro de serviço na URL (ex: ?servico=mechas)
      const params = new URLSearchParams(window.location.search);
      const servicoParam = params.get('servico');
      if (servicoParam) {
        const serv = servicosData.find(s => s.id === servicoParam);
        if (serv) {
          state.servico = serv.id;
          goToStep(2); // pula para profissional
        }
      }
    }
  }

  /* ---- Handler para links "Agendar este serviço" nos cards ---- */
  function handleServicoCTA() {
    $$('.servico-cta').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const servicoNome = link.dataset.servico;
        const serv = servicosData.find(s => s.nome === servicoNome);
        if (serv) {
          state.servico = serv.id;
          goToStep(2);
          $('#agendamento')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ---- Handler para botão flutuante WhatsApp ---- */
  function handleWhatsAppFloat() {
    const btn = $('#whatsappFloat');
    if (!btn) return;
    btn.addEventListener('click', () => {
      // Reset para passo 1 (início do fluxo)
      state.step = 1;
      state.servico = null;
      state.profissional = 'sem-preferencia';
      state.data = null;
      state.horario = null;
      state.nome = '';
      state.telefone = '';
      // Atualiza inputs se existirem
      const nomeInput = $('#clienteNome');
      const telInput = $('#clienteTelefone');
      if (nomeInput) nomeInput.value = '';
      if (telInput) telInput.value = '';
      // Re-render e vai pro passo 1
      renderServicos();
      renderProfissionais();
      renderCalendar();
      goToStep(1);
      // Scroll suave
      $('#agendamento')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---- Inicialização agendamento ---- */
  function initAgendamento() {
    renderServicos();
    renderProfissionais();
    renderCalendar();
    handleDeepLink();
    handleServicoCTA();
    handleWhatsAppFloat();
    updateStepUI();
  }

  /* ----------------------------------------------------------
     5. Lightbox Galeria
     ---------------------------------------------------------- */
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const lightboxCaption = $('#lightboxCaption');
  const lightboxClose = $('.lightbox-close', lightbox);
  const lightboxPrev = $('.lightbox-prev', lightbox);
  const lightboxNext = $('.lightbox-next', lightbox);
  const galeriaLinks = $$('.galeria-link[data-lightbox="galeria"]');

  let currentIndex = 0;
  const images = galeriaLinks.map(link => ({
    src: link.href,
    alt: link.querySelector('img')?.alt || '',
    caption: link.querySelector('.galeria-caption')?.textContent || ''
  }));

  function openLightbox(index) {
    currentIndex = index;
    const img = images[currentIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.caption;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
  }

  function navigateLightbox(dir) {
    currentIndex = (currentIndex + dir + images.length) % images.length;
    const img = images[currentIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.caption;
  }

  galeriaLinks.forEach((link, i) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      openLightbox(i);
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxPrev?.addEventListener('click', () => navigateLightbox(-1));
  lightboxNext?.addEventListener('click', () => navigateLightbox(1));

  // Fechar clicando fora da imagem
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Teclado
  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });

  /* ----------------------------------------------------------
     6. Carrossel Depoimentos
     ---------------------------------------------------------- */
  const track = $('#depoimentosTrack');
  const depoimentos = $$('.depoimento', track);
  const prevBtn = $('.carousel-prev');
  const nextBtn = $('.carousel-next');
  const dotsContainer = $('#carouselDots');

  let currentSlide = 0;
  const slidesPerView = () => {
    if (window.innerWidth >= 1100) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  };

  // Criar dots
  function createDots() {
    const totalSlides = depoimentos.length;
    const slidesPer = slidesPerView();
    const dotCount = Math.ceil(totalSlides / slidesPer);
    dotsContainer.innerHTML = '';
    for (let i = 0; i < dotCount; i++) {
      const btn = document.createElement('button');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-label', `Ir para grupo ${i + 1}`);
      btn.setAttribute('aria-selected', i === 0);
      btn.addEventListener('click', () => goToSlide(i * slidesPer));
      dotsContainer.appendChild(btn);
    }
    updateDots();
  }

  function updateDots() {
    const slidesPer = slidesPerView();
    const activeDot = Math.floor(currentSlide / slidesPer);
    $$('button', dotsContainer).forEach((btn, i) => {
      btn.setAttribute('aria-selected', i === activeDot);
    });
  }

  function goToSlide(index) {
    const maxStart = depoimentos.length - slidesPerView();
    currentSlide = clamp(index, 0, maxStart);
    const slideWidth = depoimentos[0]?.offsetWidth || 0;
    const gap = 24; // gap do CSS
    track.scrollTo({ left: currentSlide * (slideWidth + gap), behavior: 'smooth' });
    updateDots();
  }

  prevBtn?.addEventListener('click', () => goToSlide(currentSlide - slidesPerView()));
  nextBtn?.addEventListener('click', () => goToSlide(currentSlide + slidesPerView()));

  // Auto-update dots on scroll
  let scrollTimeout;
  track?.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      const slideWidth = depoimentos[0]?.offsetWidth || 0;
      const gap = 24;
      const approx = Math.round(track.scrollLeft / (slideWidth + gap));
      if (approx !== currentSlide) {
        currentSlide = approx;
        updateDots();
      }
    }, 100);
  }, { passive: true });

  // Recreate dots on resize
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(createDots, 150);
  });

  createDots();

  /* ----------------------------------------------------------
     7. Scroll Reveal (IntersectionObserver)
     ---------------------------------------------------------- */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReduced) {
    const revealElements = $$('.section-header, .sobre-image, .sobre-text, .servico-item, .step, .saude-alert, .galeria-item, .depoimento, .agendamento-wrapper, .contato-info, .contato-mapa');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal', 'is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.1
    });

    revealElements.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${Math.min(i * 80, 400)}ms`;
      observer.observe(el);
    });

    // Stagger para listas
    $$('.servicos-grid, .galeria-grid, .saude-steps, .sobre-diferenciais').forEach(container => {
      container.classList.add('reveal-stagger');
      container.style.setProperty('--stagger-delay', '0');
      $$('> *', container).forEach((child, i) => {
        child.style.transitionDelay = `${i * 80}ms`;
      });
    });
  } else {
    // Sem animação - mostrar tudo
    $$('.reveal').forEach(el => el.classList.add('is-visible'));
  }

  /* ----------------------------------------------------------
     8. Smooth scroll para links internos
     ---------------------------------------------------------- */
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      const target = $(targetId);
      if (target) {
        e.preventDefault();
        const headerOffset = header.offsetHeight + bannerHeight;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
        target.focus({ preventScroll: true });
      }
    });
  });

  /* ----------------------------------------------------------
     9. Inicialização global
     ---------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initAgendamento();

    // Atualizar ano no rodapé se houver
    const yearEl = $('#year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });

})();