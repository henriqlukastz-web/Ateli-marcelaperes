/* ==========================================================================
   MARCELLA PERES BORDADOS — Curated Real Photography Gallery & Touch Lightbox
   ========================================================================== */

(function () {
  'use strict';

  const CATALOG_ITEMS = [
    {
      id: 'maite',
      title: 'Conjunto Maitê Rosé & Guirlanda',
      category: 'enxoval',
      categoryLabel: 'Enxoval & Tricô',
      image: 'assets/images/kit-maite-floral-trico.jpg',
      alt: 'Vestido em tricô malva com florzinhas bordadas à mão e fraldas personalizadas com o nome Maitê em guirlanda floral',
      description: 'Vestido em tricô malva com gola bordada e flores manuais, acompanhado de fraldas com guirlanda floral e inicial M.',
      preset: 'maite'
    },
    {
      id: 'enrico',
      title: 'Kit Enrico Vichy Bege & Monograma',
      category: 'enxoval',
      categoryLabel: 'Enxoval Bordado',
      image: 'assets/images/kit-enrico-vichy-bege.jpg',
      alt: 'Kit de toalha com capuz e fraldinhas brancas com barrado xadrez vichy bege e monograma E com nome Enrico bordado',
      description: 'Toalha com capuz e fraldinhas em algodão macio com barrado xadrez vichy bege, renda delicada e monograma dourado.',
      preset: 'enrico'
    },
    {
      id: 'saida-bebe-offwhite',
      title: 'Saída Maternidade Pérola no Berço',
      category: 'maternidade',
      categoryLabel: 'Saída de Maternidade',
      image: 'assets/images/bebe-saida-maternidade-offwhite.jpg',
      alt: 'Bebê vestindo saída de maternidade off-white em tricô trabalhado com pérolas e manta coordenada no berço',
      description: 'Casaquinho em tricô trabalhado com pérolas, gola em renda delicada, calça coordenada e manta artesanal off-white.',
      preset: 'classico'
    },
    {
      id: 'oliver',
      title: 'Toalha Capuz Oliver Linho & Sálvia',
      category: 'enxoval',
      categoryLabel: 'Enxoval Bordado',
      image: 'assets/images/toalha-oliver-linho-salvia.jpg',
      alt: 'Toalha com capuz branca personalizada com monograma O dourado, nome Oliver em verde sálvia e barrado em linho',
      description: 'Toalha felpuda com capuz em fustão, monograma dourado suave, nome em verde sálvia e barrado em linho natural.',
      preset: 'oliver'
    },
    {
      id: 'alice-elias',
      title: 'Jogo Irmãos Alice & Elias Guipir',
      category: 'familia',
      categoryLabel: 'Irmãos & Família',
      image: 'assets/images/kit-alice-elias-guipir.jpg',
      alt: 'Toalhas brancas com barrado largo de renda guipir e bordado em fio champanhe Alice, Elias e monograma A e E',
      description: 'Toalhas de banho e lavabo com barrado nobre em renda guipir branca e bordado em fio champanhe acetinado.',
      preset: 'alice-elias'
    },
    {
      id: 'laura-safari',
      title: 'Kit Safari Rosé Laura',
      category: 'tematico',
      categoryLabel: 'Kits Temáticos',
      image: 'assets/images/kit-laura-safari-rosa.jpg',
      alt: 'Toalha com capuz e fraldas com barrado vichy rosa e bordados de girafa, leoa e elefante com o nome Laura',
      description: 'Enxoval lúdico com bordado de alta definição de bichinhos safari, laços delicados e barrado vichy rosa.',
      preset: 'laura'
    },
    {
      id: 'ian-cavalinho',
      title: 'Kit Ian Cavalinho & Azul Serenity',
      category: 'tematico',
      categoryLabel: 'Kits Temáticos',
      image: 'assets/images/kit-ian-cavalinho-azul.jpg',
      alt: 'Macacão em tricô listrado azul serenity e caramelo com toalha capuz e fraldinhas bordadas Ian',
      description: 'Macacão em tricô listrado com manta coordenada, toalha com capuz e fraldinhas personalizadas em azul serenity e linho.',
      preset: 'ian'
    },
    {
      id: 'pied-de-poule-berco',
      title: 'Conjunto Pied-de-Poule Atelier',
      category: 'maternidade',
      categoryLabel: 'Saída de Maternidade',
      image: 'assets/images/bebe-pied-de-poule-berco.jpg',
      alt: 'Bebê vestindo conjunto tricô pied-de-poule preto e branco com gola branca, laços de veludo com pérola e manta',
      description: 'Clássico atemporal em tricô pied-de-poule, gola em tricoline branca, laços com pérolas e manta coordenada.',
      preset: 'classico'
    },
    {
      id: 'saida-offwhite-cabide',
      title: 'Saída Tricô Renda & Pérolas',
      category: 'maternidade',
      categoryLabel: 'Saída de Maternidade',
      image: 'assets/images/saida-maternidade-perolas-offwhite.jpg',
      alt: 'Saída de maternidade off-white no cabide exibindo casaquinho com pontos vazados, pérolas, gola de renda e manta',
      description: 'Conjunto completo com pontos trabalhados em tricô macio, botões perolados, gola em renda e manta rendada.',
      preset: 'classico'
    },
    {
      id: 'pied-de-poule-cabide',
      title: 'Kit Completo Pied-de-Poule & Manta',
      category: 'maternidade',
      categoryLabel: 'Saída de Maternidade',
      image: 'assets/images/conjunto-pied-de-poule-cabide.jpg',
      alt: 'Conjunto pied-de-poule no cabide acompanhado de mijão em tricô branco e manta coordenada',
      description: 'Blusa com laços e pérolas, calça com pezinho em tricô off-white e manta ampla para recepção na maternidade.',
      preset: 'classico'
    },
    {
      id: 'trico-classico-vermelho',
      title: 'Conjunto Tricô Clássico Bordô & Verde',
      category: 'maternidade',
      categoryLabel: 'Saída de Maternidade',
      image: 'assets/images/conjunto-trico-classico-vermelho.jpg',
      alt: 'Vestido em tricô off-white e bordô com faixa verde, botões dourados e manta coordenada no cabide',
      description: 'Composição marcante em tricô macio off-white, bordô e verde com bolsos frontais e manta para dias especiais.',
      preset: 'classico'
    }
  ];

  window.MP_CATALOG_ITEMS = CATALOG_ITEMS;

  function renderGallery() {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;

    const filterBtns = document.querySelectorAll('[data-filter]');
    let currentFilter = 'all';
    let filteredItems = CATALOG_ITEMS.slice();

    function buildCard(item, idx) {
      return `
        <article class="product-card" data-category="${item.category}">
          <div class="product-card__media">
            <img src="${item.image}" alt="${item.alt}" loading="${idx < 3 ? 'eager' : 'lazy'}" />
            <span class="product-card__tag">${item.categoryLabel}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${item.title}</h3>
            <p class="product-card__desc">${item.description}</p>
            <div class="product-card__actions">
              <button type="button" class="btn btn--secondary btn--sm" data-open-lightbox="${item.id}">
                Ampliar foto
              </button>
              <a href="personalizador.html?modelo=${encodeURIComponent(item.preset)}" class="btn btn--primary btn--sm">
                Personalizar
              </a>
            </div>
          </div>
        </article>
      `;
    }

    function updateGrid(filter) {
      currentFilter = filter;
      filteredItems =
        filter === 'all' ? CATALOG_ITEMS.slice() : CATALOG_ITEMS.filter((item) => item.category === filter);

      grid.innerHTML = filteredItems.map(buildCard).join('');

      grid.querySelectorAll('[data-open-lightbox]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-open-lightbox');
          const index = filteredItems.findIndex((x) => x.id === id);
          openLightbox(filteredItems, Math.max(0, index));
        });
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        updateGrid(btn.getAttribute('data-filter') || 'all');
      });
    });

    updateGrid(currentFilter);
  }

  /* ------------------------------------------------------------------------
     Touch-Swipe Lightbox (Works on both Gallery page & Home showcase)
     ------------------------------------------------------------------------ */
  let lightboxEl = null;
  let activeList = [];
  let activeIndex = 0;

  function ensureLightbox() {
    if (lightboxEl) return lightboxEl;

    lightboxEl = document.createElement('div');
    lightboxEl.className = 'lightbox';
    lightboxEl.setAttribute('role', 'dialog');
    lightboxEl.setAttribute('aria-modal', 'true');
    lightboxEl.setAttribute('aria-label', 'Visualizador de fotografias');
    lightboxEl.innerHTML = `
      <div class="lightbox__top">
        <span data-lb-counter style="font-size:0.9rem;color:rgba(255,255,255,0.8);">1 / 1</span>
        <button type="button" class="lightbox__btn" data-lb-close aria-label="Fechar imagem">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="lightbox__stage" data-lb-stage>
        <button type="button" class="lightbox__btn lightbox__nav lightbox__nav--prev" data-lb-prev aria-label="Foto anterior">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <img class="lightbox__img" data-lb-img alt="" />
        <button type="button" class="lightbox__btn lightbox__nav lightbox__nav--next" data-lb-next aria-label="Próxima foto">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>
      <div class="lightbox__caption">
        <h3 data-lb-title></h3>
        <p data-lb-desc></p>
      </div>
    `;
    document.body.appendChild(lightboxEl);

    lightboxEl.querySelector('[data-lb-close]').addEventListener('click', closeLightbox);
    lightboxEl.querySelector('[data-lb-prev]').addEventListener('click', () => stepLightbox(-1));
    lightboxEl.querySelector('[data-lb-next]').addEventListener('click', () => stepLightbox(1));

    lightboxEl.addEventListener('click', (e) => {
      if (e.target === lightboxEl || e.target.matches('[data-lb-stage]')) closeLightbox();
    });

    // Touch swipe support for mobile
    const stage = lightboxEl.querySelector('[data-lb-stage]');
    let touchStartX = 0;
    stage.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    stage.addEventListener(
      'touchend',
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 42) {
          stepLightbox(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    document.addEventListener('keydown', (e) => {
      if (!lightboxEl.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    });

    return lightboxEl;
  }

  function renderSlide() {
    if (!lightboxEl || !activeList.length) return;
    const item = activeList[activeIndex];
    lightboxEl.querySelector('[data-lb-img]').src = item.image;
    lightboxEl.querySelector('[data-lb-img]').alt = item.alt;
    lightboxEl.querySelector('[data-lb-title]').textContent = item.title;
    lightboxEl.querySelector('[data-lb-desc]').textContent = item.description;
    lightboxEl.querySelector('[data-lb-counter]').textContent = `${activeIndex + 1} / ${activeList.length}`;
  }

  function openLightbox(items, startIndex) {
    ensureLightbox();
    activeList = items;
    activeIndex = startIndex;
    renderSlide();
    lightboxEl.classList.add('is-open');
    document.body.classList.add('modal-open');
  }

  function stepLightbox(delta) {
    if (!activeList.length) return;
    activeIndex = (activeIndex + delta + activeList.length) % activeList.length;
    renderSlide();
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.classList.remove('is-open');
    document.body.classList.remove('modal-open');
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderGallery();

    // Wire any standalone [data-lightbox-id] buttons on home page
    document.querySelectorAll('[data-lightbox-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-lightbox-id');
        const idx = CATALOG_ITEMS.findIndex((i) => i.id === id);
        if (idx >= 0) openLightbox(CATALOG_ITEMS, idx);
      });
    });
  });
})();
