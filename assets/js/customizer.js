/* ==========================================================================
   MARCELLA PERES BORDADOS — Touch-Friendly Interactive Embroidery Customizer
   ========================================================================== */

(function () {
  'use strict';

  const PRESETS = {
    maite: {
      piece: 'Kit Fraldas de Boca & Ombro',
      name: 'Maitê',
      initial: 'M',
      showInitial: true,
      font: "'Great Vibes', cursive",
      fontLabel: 'Cursiva Romântica',
      motif: 'guirlanda',
      motifLabel: 'Guirlanda Floral & Laço',
      color: '#B47E7A',
      colorLabel: 'Rosé Antigo',
      trim: 'trim-guipir',
      trimLabel: 'Renda Guipir Branca'
    },
    enrico: {
      piece: 'Toalha com Capuz + Fraldas',
      name: 'Enrico',
      initial: 'E',
      showInitial: true,
      font: "'Alex Brush', cursive",
      fontLabel: 'Script Afetiva',
      motif: 'laco',
      motifLabel: 'Ramo Clássico',
      color: '#9F8054',
      colorLabel: 'Dourado Champanhe',
      trim: 'trim-vichy-bege',
      trimLabel: 'Vichy Bege'
    },
    oliver: {
      piece: 'Toalha com Capuz em Fustão',
      name: 'Oliver',
      initial: 'O',
      showInitial: true,
      font: "'Alex Brush', cursive",
      fontLabel: 'Script Afetiva',
      motif: 'minimal',
      motifLabel: 'Apenas Monograma',
      color: '#6A7B64',
      colorLabel: 'Verde Sálvia',
      trim: 'trim-linho-salvia',
      trimLabel: 'Linho & Fita Sálvia'
    },
    laura: {
      piece: 'Kit Enxoval Temático',
      name: 'Laura',
      initial: 'L',
      showInitial: false,
      font: "'Great Vibes', cursive",
      fontLabel: 'Cursiva Romântica',
      motif: 'safari',
      motifLabel: 'Botânico & Safari Delicado',
      color: '#C26C86',
      colorLabel: 'Rosa Doce',
      trim: 'trim-vichy-rosa',
      trimLabel: 'Vichy Rosa'
    },
    ian: {
      piece: 'Kit Maternidade Completo',
      name: 'Ian',
      initial: 'I',
      showInitial: true,
      font: "'Alex Brush', cursive",
      fontLabel: 'Script Afetiva',
      motif: 'minimal',
      motifLabel: 'Apenas Monograma',
      color: '#6E8CA8',
      colorLabel: 'Azul Serenity',
      trim: 'trim-linho-salvia',
      trimLabel: 'Linho & Fita'
    },
    'alice-elias': {
      piece: 'Jogo de Toalhas Irmãos',
      name: 'Alice & Elias',
      initial: 'A ♥ E',
      showInitial: false,
      font: "'Cormorant Garamond', serif",
      fontLabel: 'Serifada Nobre',
      motif: 'coracao',
      motifLabel: 'Moldura & Coração',
      color: '#9F8054',
      colorLabel: 'Dourado Champanhe',
      trim: 'trim-guipir',
      trimLabel: 'Renda Guipir Branca'
    },
    classico: {
      piece: 'Manta & Saída Coordenada',
      name: 'Helena',
      initial: 'H',
      showInitial: true,
      font: "'Playfair Display', serif",
      fontLabel: 'Editorial Clássica',
      motif: 'guirlanda',
      motifLabel: 'Guirlanda Floral & Laço',
      color: '#9F8054',
      colorLabel: 'Dourado Champanhe',
      trim: 'trim-fita-rose',
      trimLabel: 'Viés Cetim Rosé'
    }
  };

  const MOTIF_SVGS = {
    guirlanda: `
      <svg viewBox="0 0 220 110" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
        <path d="M110 88 C75 88 52 68 50 40 C50 26 62 18 72 22" stroke-linecap="round"/>
        <path d="M110 88 C145 88 168 68 170 40 C170 26 158 18 148 22" stroke-linecap="round"/>
        <path d="M88 86 Q110 72 132 86 Q110 100 88 86Z" fill="currentColor" fill-opacity="0.16"/>
        <circle cx="56" cy="48" r="5" fill="#D59A95" stroke="none"/>
        <circle cx="65" cy="30" r="4.5" fill="#D59A95" stroke="none"/>
        <circle cx="164" cy="48" r="5" fill="#D59A95" stroke="none"/>
        <circle cx="155" cy="30" r="4.5" fill="#D59A95" stroke="none"/>
        <circle cx="110" cy="86" r="3.5" fill="currentColor"/>
      </svg>
    `,
    laco: `
      <svg viewBox="0 0 220 110" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <path d="M110 56 C86 38 68 44 74 62 C78 73 98 66 110 56 Z" fill="currentColor" fill-opacity="0.14"/>
        <path d="M110 56 C134 38 152 44 146 62 C142 73 122 66 110 56 Z" fill="currentColor" fill-opacity="0.14"/>
        <path d="M110 58 C95 76 76 88 64 94" stroke-linecap="round"/>
        <path d="M110 58 C125 76 144 88 156 94" stroke-linecap="round"/>
        <circle cx="110" cy="56" r="4.5" fill="currentColor"/>
      </svg>
    `,
    coracao: `
      <svg viewBox="0 0 220 110" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
        <rect x="48" y="16" width="124" height="78" rx="4" stroke-dasharray="3 2" opacity="0.65"/>
        <path d="M110 42 C106 34 95 34 95 44 C95 53 110 62 110 62 C110 62 125 53 125 44 C125 34 114 34 110 42 Z" fill="currentColor" fill-opacity="0.22"/>
        <path d="M110 16 V30 M110 70 V94" opacity="0.55"/>
      </svg>
    `,
    safari: `
      <svg viewBox="0 0 220 110" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <path d="M74 78 C60 66 56 48 64 34" stroke-linecap="round"/>
        <path d="M146 78 C160 66 164 48 156 34" stroke-linecap="round"/>
        <ellipse cx="62" cy="54" rx="7" ry="3.5" transform="rotate(-24 62 54)" fill="currentColor" fill-opacity="0.18"/>
        <ellipse cx="158" cy="54" rx="7" ry="3.5" transform="rotate(24 158 54)" fill="currentColor" fill-opacity="0.18"/>
        <circle cx="110" cy="40" r="14" fill="currentColor" fill-opacity="0.12"/>
        <circle cx="98" cy="27" r="5" fill="currentColor" fill-opacity="0.18"/>
        <circle cx="122" cy="27" r="5" fill="currentColor" fill-opacity="0.18"/>
        <circle cx="105" cy="39" r="1.5" fill="currentColor"/>
        <circle cx="115" cy="39" r="1.5" fill="currentColor"/>
        <circle cx="74" cy="34" r="3" fill="#D59A95" stroke="none"/>
        <circle cx="146" cy="34" r="3" fill="#D59A95" stroke="none"/>
      </svg>
    `,
    minimal: `
      <svg viewBox="0 0 220 110" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
        <path d="M76 58 H144" opacity="0.35"/>
        <circle cx="110" cy="58" r="2.5" fill="currentColor" opacity="0.5"/>
      </svg>
    `
  };

  function initCustomizer() {
    const root = document.getElementById('embroideryCustomizer');
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const modelParam = params.get('modelo');
    const state = Object.assign({}, PRESETS.maite, modelParam && PRESETS[modelParam] ? PRESETS[modelParam] : {});

    const nameInput = document.getElementById('customNameInput');
    const initialInput = document.getElementById('customInitialInput');
    const showInitialToggle = document.getElementById('customShowInitial');
    const previewMotif = document.getElementById('previewMotif');
    const previewInitial = document.getElementById('previewInitial');
    const previewName = document.getElementById('previewName');
    const previewTrim = document.getElementById('previewTrim');
    const previewSummary = document.getElementById('previewSummary');
    const whatsappBtn = document.getElementById('customWhatsappBtn');
    const copyBtn = document.getElementById('customCopyBtn');
    const copyFeedback = document.getElementById('customCopyFeedback');

    function render() {
      const displayName = (state.name || '').trim() || 'Seu Bebê';
      const derivedInitial = (state.initial || '').trim() || displayName.charAt(0).toUpperCase();

      previewName.textContent = displayName;
      previewName.style.fontFamily = state.font;
      previewName.style.color = state.color;

      previewInitial.textContent = derivedInitial;
      previewInitial.style.color = state.color === '#9F8054' ? '#C7AF87' : state.color;
      previewInitial.style.opacity = state.showInitial ? '0.30' : '0';

      previewMotif.innerHTML = MOTIF_SVGS[state.motif] || MOTIF_SVGS.guirlanda;
      previewMotif.style.color = state.color;

      previewTrim.className = 'canvas-trim ' + state.trim;

      previewSummary.textContent = `${state.piece} · ${state.motifLabel} · Linha ${state.colorLabel} · ${state.trimLabel}`;

      const msg = [
        'Olá, Marcella Peres Bordados! Montei uma prévia no Personalizador do site:',
        `• Peça desejada: ${state.piece}`,
        `• Nome para bordar: ${displayName}`,
        state.showInitial ? `• Inicial / Brasão ao fundo: ${derivedInitial}` : '• Sem inicial ao fundo',
        `• Tipografia: ${state.fontLabel}`,
        `• Motivo / Moldura: ${state.motifLabel}`,
        `• Cor da linha: ${state.colorLabel}`,
        `• Barrado / Acabamento: ${state.trimLabel}`,
        'Gostaria de receber o orçamento e prazo de produção.'
      ].join('\n');

      const waNum = (window.MP_SITE_CONFIG && window.MP_SITE_CONFIG.whatsappNumber) || '5511999999999';
      whatsappBtn.href = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
      whatsappBtn.dataset.summary = msg;
    }

    // Sync initial inputs with state
    nameInput.value = state.name;
    initialInput.value = state.initial;
    showInitialToggle.checked = state.showInitial;

    function syncChoiceGroups() {
      root.querySelectorAll('[data-opt-group]').forEach((group) => {
        const key = group.getAttribute('data-opt-group');
        group.querySelectorAll('[data-opt-value]').forEach((btn) => {
          btn.classList.toggle('is-selected', btn.getAttribute('data-opt-value') === state[key]);
        });
      });
    }

    nameInput.addEventListener('input', () => {
      state.name = nameInput.value;
      if (!initialInput.dataset.touched && state.name.trim()) {
        state.initial = state.name.trim().charAt(0).toUpperCase();
        initialInput.value = state.initial;
      }
      render();
    });

    initialInput.addEventListener('input', () => {
      initialInput.dataset.touched = '1';
      state.initial = initialInput.value;
      render();
    });

    showInitialToggle.addEventListener('change', () => {
      state.showInitial = showInitialToggle.checked;
      render();
    });

    root.querySelectorAll('[data-opt-group]').forEach((group) => {
      const key = group.getAttribute('data-opt-group');
      const labelKey = group.getAttribute('data-opt-label-key');

      group.querySelectorAll('[data-opt-value]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state[key] = btn.getAttribute('data-opt-value');
          if (labelKey && btn.getAttribute('data-opt-label')) {
            state[labelKey] = btn.getAttribute('data-opt-label');
          }
          syncChoiceGroups();
          render();
        });
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const text = whatsappBtn.dataset.summary || '';
        try {
          await navigator.clipboard.writeText(text);
          copyFeedback.textContent = 'Especificação copiada! Agora você pode colar no atendimento.';
        } catch {
          copyFeedback.textContent = 'Resumo pronto para envio pelo botão do WhatsApp acima.';
        }
      });
    }

    syncChoiceGroups();
    render();
  }

  document.addEventListener('DOMContentLoaded', initCustomizer);
})();
