/* ==========================================================================
   MARCELLA PERES BORDADOS — Core Interactions, Motion & Privacy Controls
   ========================================================================== */

(function () {
  'use strict';

  const SITE_CONFIG = {
    brandName: 'Marcella Peres Bordados',
    whatsappNumber: '5511999999999', // Substituir pelo número oficial com DDI+DDD
    whatsappDefaultMsg: 'Olá! Gostaria de saber mais sobre os bordados e enxovais personalizados da Marcella Peres Bordados.',
    instagramUrl: 'https://instagram.com/marcellaperesbordados',
    instagramHandle: '@marcellaperesbordados',
    email: 'atendimento@marcellaperesbordados.com.br',
    cookieKey: 'mp_bordados_cookie_consent_v1'
  };

  window.MP_SITE_CONFIG = SITE_CONFIG;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Page Transition Curtain (Smooth exit on internal navigation)
     ------------------------------------------------------------------------ */
  function initPageTransitions() {
    let curtain = document.querySelector('.page-transition');
    if (!curtain) {
      curtain = document.createElement('div');
      curtain.className = 'page-transition';
      curtain.setAttribute('aria-hidden', 'true');
      document.body.appendChild(curtain);
    }

    // Ensure curtain is hidden when navigating back via bfcache
    window.addEventListener('pageshow', () => {
      curtain.classList.remove('is-active');
    });

    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (!link) return;

      const href = link.getAttribute('href');
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('http') ||
        link.target === '_blank' ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      ) {
        return;
      }

      if (prefersReducedMotion) return;

      event.preventDefault();
      curtain.classList.add('is-active');
      setTimeout(() => {
        window.location.href = href;
      }, 240);
    });
  }

  /* ------------------------------------------------------------------------
     2. Header Scroll State & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initHeaderAndDrawer() {
    const header = document.querySelector('.site-header');
    if (header) {
      const onScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 18);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    const drawer = document.getElementById('mobileDrawer');
    const toggleBtn = document.querySelector('[data-menu-open]');
    const closeEls = document.querySelectorAll('[data-menu-close]');

    if (!drawer || !toggleBtn) return;

    function openDrawer() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('nav-open');
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    }

    toggleBtn.addEventListener('click', openDrawer);
    closeEls.forEach((el) => el.addEventListener('click', closeDrawer));

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
        toggleBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Scroll Reveals & Gentle GPU Parallax
     ------------------------------------------------------------------------ */
  function initRevealAndParallax() {
    const revealEls = document.querySelectorAll('[data-reveal]');
    if (revealEls.length) {
      if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealEls.forEach((el) => el.classList.add('is-visible'));
      } else {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
        );

        revealEls.forEach((el) => {
          const delay = el.getAttribute('data-delay');
          if (delay) {
            el.style.setProperty('--reveal-delay', delay + 's');
          }
          observer.observe(el);
        });
      }
    }

    // Subtle scroll parallax for desktop/tablet (lightweight rAF)
    const parallaxEls = document.querySelectorAll('[data-parallax]');
    if (parallaxEls.length && !prefersReducedMotion) {
      let ticking = false;
      const updateParallax = () => {
        const isMobile = window.innerWidth < 768;
        const vh = window.innerHeight;
        parallaxEls.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > vh) return;
          const speed = parseFloat(el.getAttribute('data-parallax')) || 0.08;
          const factor = isMobile ? speed * 0.35 : speed;
          const centerOffset = rect.top + rect.height / 2 - vh / 2;
          const shift = Math.max(-24, Math.min(24, centerOffset * factor * -0.18));
          el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        });
        ticking = false;
      };

      window.addEventListener(
        'scroll',
        () => {
          if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
          }
        },
        { passive: true }
      );
    }
  }

  /* ------------------------------------------------------------------------
     4. Responsive Unboxing Video Player Overlay
     ------------------------------------------------------------------------ */
  function initVideoPlayers() {
    document.querySelectorAll('[data-video-player]').forEach((wrap) => {
      const video = wrap.querySelector('video');
      const overlay = wrap.querySelector('[data-video-overlay]');
      if (!video || !overlay) return;

      const startPlay = () => {
        video.play().catch(() => {});
        overlay.classList.add('is-hidden');
      };

      overlay.addEventListener('click', startPlay);
      overlay.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          startPlay();
        }
      });

      video.addEventListener('play', () => overlay.classList.add('is-hidden'));
      video.addEventListener('pause', () => {
        if (!video.ended) overlay.classList.remove('is-hidden');
      });
      video.addEventListener('ended', () => overlay.classList.remove('is-hidden'));
    });
  }

  /* ------------------------------------------------------------------------
     5. FAQ Accordion
     ------------------------------------------------------------------------ */
  function initFaqAccordions() {
    document.querySelectorAll('[data-faq]').forEach((item) => {
      const btn = item.querySelector('.faq-item__btn');
      const panel = item.querySelector('.faq-item__panel');
      if (!btn || !panel) return;

      btn.addEventListener('click', () => {
        const isOpen = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(isOpen));
        panel.style.maxHeight = isOpen ? panel.scrollHeight + 'px' : '0px';
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Cookie Consent Banner + Preferences Modal (LGPD)
     ------------------------------------------------------------------------ */
  function initCookies() {
    const saved = (() => {
      try {
        return JSON.parse(localStorage.getItem(SITE_CONFIG.cookieKey) || 'null');
      } catch {
        return null;
      }
    })();

    // Create compact mobile-friendly banner
    const banner = document.createElement('aside');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Aviso de Cookies');
    banner.innerHTML = `
      <h2 class="cookie-banner__title">Privacidade &amp; Cookies</h2>
      <p class="cookie-banner__text">
        Utilizamos cookies essenciais para o funcionamento do site e opcionais para melhorar sua experiência.
        Consulte nossa <a href="privacidade.html">Política de Privacidade</a>.
      </p>
      <div class="cookie-banner__actions">
        <button type="button" class="btn btn--primary" data-cookie-accept>Aceitar todos</button>
        <button type="button" class="btn btn--secondary" data-cookie-prefs>Preferências</button>
        <button type="button" class="btn btn--secondary" data-cookie-reject>Recusar opcionais</button>
      </div>
    `;

    // Create Preferences Modal
    const modal = document.createElement('div');
    modal.className = 'cookie-modal';
    modal.id = 'cookieModal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'cookieModalTitle');
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="cookie-modal__dialog">
        <div class="cookie-modal__head">
          <div>
            <span class="eyebrow">LGPD</span>
            <h2 id="cookieModalTitle" class="display-title" style="font-size:1.75rem;margin-top:4px;">Preferências de Cookies</h2>
          </div>
          <button type="button" class="mobile-drawer__close" data-cookie-close aria-label="Fechar preferências">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <p style="font-size:0.9rem;color:var(--ink-secondary);margin:0 0 18px;">
          Gerencie como seus dados de navegação são utilizados durante a sua visita ao ateliê Marcella Peres Bordados.
        </p>

        <div class="cookie-toggle-row">
          <div>
            <strong style="display:block;font-size:0.95rem;">Cookies Essenciais</strong>
            <span style="font-size:0.83rem;color:var(--ink-secondary);">Necessários para navegação, personalizador e segurança. Sempre ativos.</span>
          </div>
          <label class="cookie-switch">
            <input type="checkbox" checked disabled />
            <span class="cookie-switch__track"></span>
          </label>
        </div>

        <div class="cookie-toggle-row">
          <div>
            <strong style="display:block;font-size:0.95rem;">Desempenho &amp; Métricas</strong>
            <span style="font-size:0.83rem;color:var(--ink-secondary);">Ajudam a entender quais coleções encantam mais nossas clientes.</span>
          </div>
          <label class="cookie-switch">
            <input type="checkbox" id="cookieAnalyticsToggle" />
            <span class="cookie-switch__track"></span>
          </label>
        </div>

        <div class="cookie-toggle-row">
          <div>
            <strong style="display:block;font-size:0.95rem;">Preferências do Ateliê</strong>
            <span style="font-size:0.83rem;color:var(--ink-secondary);">Recordam sua última paleta escolhida no personalizador.</span>
          </div>
          <label class="cookie-switch">
            <input type="checkbox" id="cookiePersonalizationToggle" />
            <span class="cookie-switch__track"></span>
          </label>
        </div>

        <div class="btn-group" style="margin-top:20px;">
          <button type="button" class="btn btn--primary" style="flex:1;" data-cookie-save>Salvar preferências</button>
          <button type="button" class="btn btn--rose" style="flex:1;" data-cookie-accept>Aceitar todos</button>
        </div>
      </div>
    `;

    document.body.appendChild(banner);
    document.body.appendChild(modal);

    const analyticsInput = modal.querySelector('#cookieAnalyticsToggle');
    const personalizationInput = modal.querySelector('#cookiePersonalizationToggle');

    function syncToggles(prefs) {
      analyticsInput.checked = Boolean(prefs && prefs.analytics);
      personalizationInput.checked = Boolean(prefs && prefs.personalization);
    }

    function savePrefs(prefs) {
      const payload = {
        essential: true,
        analytics: Boolean(prefs.analytics),
        personalization: Boolean(prefs.personalization),
        updatedAt: new Date().toISOString()
      };
      try {
        localStorage.setItem(SITE_CONFIG.cookieKey, JSON.stringify(payload));
      } catch {}
      hideBanner();
      closeModal();
    }

    function syncBannerHeight() {
      if (banner.classList.contains('is-visible')) {
        document.documentElement.style.setProperty('--cookie-banner-h', banner.offsetHeight + 'px');
      }
    }

    function showBanner() {
      banner.classList.add('is-visible');
      document.body.classList.add('cookie-banner-open');
      syncBannerHeight();
    }

    window.addEventListener('resize', syncBannerHeight, { passive: true });

    function hideBanner() {
      banner.classList.remove('is-visible');
      document.body.classList.remove('cookie-banner-open');
    }

    function openModal() {
      const current = (() => {
        try {
          return JSON.parse(localStorage.getItem(SITE_CONFIG.cookieKey) || 'null');
        } catch {
          return null;
        }
      })();
      syncToggles(current || { analytics: true, personalization: true });
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    }

    if (!saved) {
      setTimeout(showBanner, 900);
    }

    banner.querySelector('[data-cookie-accept]').addEventListener('click', () =>
      savePrefs({ analytics: true, personalization: true })
    );
    banner.querySelector('[data-cookie-reject]').addEventListener('click', () =>
      savePrefs({ analytics: false, personalization: false })
    );
    banner.querySelector('[data-cookie-prefs]').addEventListener('click', openModal);

    modal.querySelector('[data-cookie-close]').addEventListener('click', closeModal);
    modal.querySelector('[data-cookie-save]').addEventListener('click', () =>
      savePrefs({
        analytics: analyticsInput.checked,
        personalization: personalizationInput.checked
      })
    );
    modal.querySelector('[data-cookie-accept]').addEventListener('click', () =>
      savePrefs({ analytics: true, personalization: true })
    );
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    // Global triggers in footer ("Preferências de Cookies")
    document.querySelectorAll('[data-open-cookies]').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Floating WhatsApp Button (Non-intrusive, respects cookie bar & safe area)
     ------------------------------------------------------------------------ */
  function initFloatingWhatsApp() {
    if (document.body.hasAttribute('data-hide-float-wa')) return;

    const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(SITE_CONFIG.whatsappDefaultMsg)}`;
    const btn = document.createElement('a');
    btn.className = 'whatsapp-float';
    btn.href = url;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
    btn.setAttribute('aria-label', 'Atendimento pelo WhatsApp da Marcella Peres Bordados');
    btn.innerHTML = `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.9 11.9 0 0 0 5.83 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.19-1.24-6.19-3.51-8.42ZM12.07 21.84h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.87 9.87 0 0 1-1.52-5.28c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.88-9.83 9.88Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/>
      </svg>
      <span class="whatsapp-float__label">Atendimento</span>
    `;
    document.body.appendChild(btn);

    const toggleFloatVisibility = () => {
      btn.classList.toggle('is-visible', window.scrollY > 220);
    };
    toggleFloatVisibility();
    window.addEventListener('scroll', toggleFloatVisibility, { passive: true });
  }

  /* ------------------------------------------------------------------------
     8. Contact Form Handler (contato.html)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById('atelierContactForm');
    if (!form) return;

    const statusBox = document.getElementById('formStatus');
    const waSubmitBtn = document.getElementById('submitWhatsappBtn');

    function collectData() {
      const fd = new FormData(form);
      return {
        nome: (fd.get('nome') || '').toString().trim(),
        whatsapp: (fd.get('whatsapp') || '').toString().trim(),
        bebe: (fd.get('bebe') || '').toString().trim(),
        peca: (fd.get('peca') || '').toString().trim(),
        dataPrevista: (fd.get('dataPrevista') || '').toString().trim(),
        mensagem: (fd.get('mensagem') || '').toString().trim()
      };
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const d = collectData();
      if (statusBox) {
        statusBox.innerHTML = `
          <strong>Solicitação registrada com carinho, ${escapeHtml(d.nome)}!</strong><br>
          Preparamos o resumo para atendimento imediato. Caso deseje agilizar ainda mais, toque no botão abaixo para abrir a conversa no WhatsApp com seus dados preenchidos.
        `;
        statusBox.classList.add('is-visible');
      }

      const msg = buildContactWhatsappText(d);
      const waLink = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      if (waSubmitBtn) {
        waSubmitBtn.setAttribute('href', waLink);
        waSubmitBtn.style.display = 'inline-flex';
      }
    });
  }

  function buildContactWhatsappText(d) {
    return [
      'Olá, Marcella Peres Bordados! Gostaria de solicitar um orçamento personalizado:',
      `• Nome: ${d.nome}`,
      `• WhatsApp: ${d.whatsapp}`,
      d.bebe ? `• Nome do bebê/bordado: ${d.bebe}` : null,
      d.peca ? `• Coleção de interesse: ${d.peca}` : null,
      d.dataPrevista ? `• Previsão / Data desejada: ${d.dataPrevista}` : null,
      d.mensagem ? `• Detalhes: ${d.mensagem}` : null
    ]
      .filter(Boolean)
      .join('\n');
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPageTransitions();
    initHeaderAndDrawer();
    initRevealAndParallax();
    initVideoPlayers();
    initFaqAccordions();
    initCookies();
    initFloatingWhatsApp();
    initContactForm();
  });
})();
