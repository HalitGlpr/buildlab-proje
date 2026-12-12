/* ==========================================================================
   BuildLab — Ön Yüz Etkileşimleri (js/main.js)
   Özellikler:
   - Açık API (Frankfurter) ile canlı EUR/TRY/USD döviz kuru ve çevrimdışı önbellek
   - Tüm sayfalarda senkron para birimi çevirici (TL / USD / EUR)
   - Ürün detay modalı (teknik özellikler + tek tıkla sisteme ekle / favorile / karşılaştır)
   - Gerçek çalışan "Sisteme ekle" aksiyonu ve navbar parça sayacı
   - Hazır sistem şablonları, canlı Watt ölçer, sistem profili ve 5 uyumluluk kuralı
   - Karşılaştırma tablosunda en avantajlı fiyat vurgusu ve kategori uyarısı
   - İletişim formu doğrulaması + localStorage mesaj geçmişi
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE = {
    favorites: 'buildlab-favorites',
    compare: 'buildlab-compare',
    theme: 'buildlab-theme',
    build: 'buildlab-build',
    budget: 'buildlab-budget',
    currency: 'buildlab-currency',
    rates: 'buildlab-rates',
    messages: 'buildlab-messages'
  };

  // Canlı kur durumu (EUR bazlı gelen veriden TRY ve USD hesaplanır)
  const currencyState = {
    active: 'TRY',
    eurToTry: 55.62,
    eurToUsd: 1.10,
    date: '',
    isOffline: false
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const page = document.body.dataset.page || 'home';

  let refreshCatalogFn = null;
  let refreshBuilderFn = null;

  /* ---------------------------------------------------------
     1. Yardımcı Fonksiyonlar ve localStorage
     --------------------------------------------------------- */

  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      console.warn(`BuildLab: ${key} okunamadı.`, error);
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      showToast('Tarayıcı depolaması kullanılamıyor. Gizli mod veya depolama ayarlarını kontrol et.', 'error');
      return false;
    }
  }

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char]));
  }

  function getUsdToTry() {
    return currencyState.eurToTry / currencyState.eurToUsd;
  }

  function formatPrice(valueTry) {
    const curr = currencyState.active;
    if (curr === 'USD') {
      const usd = Math.round(valueTry / getUsdToTry());
      return '$' + new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(usd);
    }
    if (curr === 'EUR') {
      const eur = Math.round(valueTry / currencyState.eurToTry);
      return new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 }).format(eur) + ' €';
    }
    return new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 }).format(valueTry) + ' ₺';
  }

  function getFavorites() { return readStore(STORAGE.favorites, []); }
  function getCompare() { return readStore(STORAGE.compare, []); }
  function getBuild() { return readStore(STORAGE.build, {}); }
  function getMessages() { return readStore(STORAGE.messages, []); }

  function productById(id) {
    return PRODUCTS.find((product) => product.id === id);
  }

  function showToast(message, type = 'success') {
    const region = $('#toast-region');
    if (!region) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    region.appendChild(toast);
    window.setTimeout(() => toast.remove(), 3200);
  }

  function updateCounters() {
    const favorites = getFavorites();
    const compare = getCompare();
    const build = getBuild();
    const buildCount = Object.values(build).filter((id) => Boolean(productById(id))).length;

    const favNode = $('#favorite-count');
    const compareNode = $('#compare-count');
    const buildNode = $('#build-count');
    if (favNode) favNode.textContent = favorites.length;
    if (compareNode) compareNode.textContent = compare.length;
    if (buildNode) buildNode.textContent = `${buildCount}/${CATEGORY_INFO.length}`;

    const favHero = $('#favorites-hero-count');
    if (favHero) favHero.textContent = favorites.length;
    const compareHero = $('#compare-hero-count');
    if (compareHero) compareHero.textContent = `${compare.length}/3`;
  }

  /* ---------------------------------------------------------
     2. Canlı Döviz Kuru API (fetch) ve Para Birimi Çevirici
     --------------------------------------------------------- */

  function loadInitialCurrencyAndRates() {
    const savedCurr = readStore(STORAGE.currency, 'TRY');
    if (['TRY', 'USD', 'EUR'].includes(savedCurr)) {
      currencyState.active = savedCurr;
    }

    const cachedRates = readStore(STORAGE.rates, null);
    if (cachedRates && typeof cachedRates.eurToTry === 'number' && typeof cachedRates.eurToUsd === 'number') {
      currencyState.eurToTry = cachedRates.eurToTry;
      currencyState.eurToUsd = cachedRates.eurToUsd;
      currencyState.date = cachedRates.date || '';
    }
  }

  function updateCurrencyUI() {
    const labelMap = { TRY: '₺ TRY', USD: '$ USD', EUR: '€ EUR' };
    const triggerLabel = $('#fx-trigger-label');
    if (triggerLabel) {
      triggerLabel.textContent = labelMap[currencyState.active] || '₺ TRY';
    }

    $$('.fx-option').forEach((btn) => {
      const isSelected = btn.dataset.currency === currencyState.active;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-checked', String(isSelected));
    });

    const usdRateNode = $('#fx-usd-rate');
    const eurRateNode = $('#fx-eur-rate');
    if (usdRateNode) usdRateNode.textContent = `1 $ = ${getUsdToTry().toFixed(2)} ₺`;
    if (eurRateNode) eurRateNode.textContent = `1 € = ${currencyState.eurToTry.toFixed(2)} ₺`;

    const builderNote = $('#builder-fx-note');
    if (builderNote) {
      if (currencyState.active === 'TRY') {
        builderNote.textContent = `Canlı kur: 1 $ = ${getUsdToTry().toFixed(2)} ₺ · 1 € = ${currencyState.eurToTry.toFixed(2)} ₺`;
      } else if (currencyState.active === 'USD') {
        builderNote.textContent = `USD dönüşümü: 1 $ = ${getUsdToTry().toFixed(2)} ₺`;
      } else {
        builderNote.textContent = `EUR dönüşümü: 1 € = ${currencyState.eurToTry.toFixed(2)} ₺`;
      }
    }
  }

  function closeFxPopover() {
    const popover = $('#fx-popover');
    const trigger = $('#fx-trigger');
    if (popover) popover.classList.add('hidden');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
  }

  function refreshAllPriceViews() {
    updateCurrencyUI();
    initHome();
    if (typeof refreshCatalogFn === 'function') refreshCatalogFn();
    if (page === 'favorites') renderFavorites();
    if (page === 'compare') renderCompare();
    if (typeof refreshBuilderFn === 'function') refreshBuilderFn();
  }

  function initCurrencyControls() {
    updateCurrencyUI();

    const trigger = $('#fx-trigger');
    const popover = $('#fx-popover');
    const refreshBtn = $('#fx-refresh');

    if (trigger && popover) {
      trigger.addEventListener('click', (event) => {
        event.stopPropagation();
        const willOpen = popover.classList.contains('hidden');
        popover.classList.toggle('hidden', !willOpen);
        trigger.setAttribute('aria-expanded', String(willOpen));
      });

      document.addEventListener('click', (event) => {
        if (!event.target.closest('#fx-widget')) {
          closeFxPopover();
        }
      });
    }

    $$('.fx-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.currency || 'TRY';
        currencyState.active = next;
        writeStore(STORAGE.currency, next);
        refreshAllPriceViews();
        closeFxPopover();
        showToast(`Para birimi ${next} olarak güncellendi.`);
      });
    });

    if (refreshBtn) {
      refreshBtn.addEventListener('click', async () => {
        refreshBtn.classList.add('is-spinning');
        await fetchLiveRates();
        window.setTimeout(() => refreshBtn.classList.remove('is-spinning'), 450);
      });
    }
  }

  async function fetchLiveRates() {
    const statusText = $('#fx-status-text');
    const dot = $('#fx-dot');
    if (statusText) {
      statusText.classList.remove('is-offline');
      statusText.textContent = 'Canlı kurlar güncelleniyor...';
    }

    try {
      const response = await fetch('https://api.frankfurter.dev/v1/latest?base=EUR&symbols=TRY,USD');
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      if (data && data.rates && data.rates.TRY && data.rates.USD) {
        currencyState.eurToTry = data.rates.TRY;
        currencyState.eurToUsd = data.rates.USD;
        currencyState.date = data.date || '';
        currencyState.isOffline = false;

        writeStore(STORAGE.rates, {
          eurToTry: currencyState.eurToTry,
          eurToUsd: currencyState.eurToUsd,
          date: currencyState.date
        });

        if (dot) dot.classList.remove('is-offline');
        if (statusText) statusText.textContent = `Canlı · ${currencyState.date}`;
        refreshAllPriceViews();
      } else {
        throw new Error('Kur verisi eksik.');
      }
    } catch (error) {
      currencyState.isOffline = true;
      if (dot) dot.classList.add('is-offline');
      if (statusText) {
        statusText.classList.add('is-offline');
        statusText.textContent = currencyState.date
          ? `Çevrimdışı · Son kur (${currencyState.date})`
          : 'Çevrimdışı · Tahmini kur aktif';
      }
      refreshAllPriceViews();
    }
  }

  /* ---------------------------------------------------------
     3. Tema, Mobil Menü ve Klavye Kısayolları
     --------------------------------------------------------- */

  function setTheme(theme) {
    const resolved = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = resolved;
    try { localStorage.setItem(STORAGE.theme, resolved); } catch (error) { /* İsteğe bağlı */ }
    const button = $('.theme-toggle');
    if (button) {
      button.setAttribute('aria-label', resolved === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç');
      const icon = $('.theme-icon', button);
      if (icon) icon.textContent = resolved === 'dark' ? '◐' : '☼';
    }
  }

  function initShell() {
    const activeLink = $(`[data-nav="${page}"]`);
    if (activeLink) activeLink.classList.add('active');

    let storedTheme = 'dark';
    try { storedTheme = localStorage.getItem(STORAGE.theme) || 'dark'; } catch (error) { /* Varsayılan */ }
    setTheme(storedTheme);
    updateCounters();

    const themeButton = $('.theme-toggle');
    if (themeButton) {
      themeButton.addEventListener('click', () => {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        setTheme(next);
      });
    }

    const navToggle = $('.nav-toggle');
    const nav = $('.main-nav');
    if (navToggle && nav) {
      navToggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
        navToggle.setAttribute('aria-label', isOpen ? 'Menüyü kapat' : 'Menüyü aç');
      });
      $$('.main-nav a').forEach((link) => link.addEventListener('click', () => {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }));
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        const search = $('#product-search');
        if (search) {
          event.preventDefault();
          search.focus();
        }
      }
      if (event.key === 'Escape') {
        closeProductModal();
        closeFxPopover();
      }
    });
  }

  /* ---------------------------------------------------------
     4. Ürün Kartları, Detay Modalı ve Ortak Etkileşimler
     --------------------------------------------------------- */

  function isProductInBuild(product) {
    const build = getBuild();
    return build[product.category] === product.id;
  }

  function productCard(product) {
    const favorite = getFavorites().includes(product.id);
    const compare = getCompare().includes(product.id);
    const inBuild = isProductInBuild(product);

    return `
      <article class="product-card">
        <div class="product-art" data-open-modal="${escapeHTML(product.id)}">
          <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.categoryLabel)} kategorisini temsil eden donanım görseli" loading="lazy" />
          ${product.badge ? `<span class="product-badge">${escapeHTML(product.badge)}</span>` : ''}
          <div class="product-actions">
            <button class="icon-action ${favorite ? 'is-active' : ''}" type="button" data-product-action="favorite" data-id="${escapeHTML(product.id)}" aria-label="${favorite ? 'Favorilerden çıkar' : 'Favorilere ekle'}" aria-pressed="${favorite}">♡</button>
            <button class="icon-action ${compare ? 'is-active' : ''}" type="button" data-product-action="compare" data-id="${escapeHTML(product.id)}" aria-label="${compare ? 'Karşılaştırmadan çıkar' : 'Karşılaştırmaya ekle'}" aria-pressed="${compare}">⇄</button>
          </div>
        </div>
        <div class="product-body">
          <div class="product-category">${escapeHTML(product.categoryLabel)}</div>
          <h3 class="product-title" data-open-modal="${escapeHTML(product.id)}">${escapeHTML(product.name)}</h3>
          <div class="product-brand">${escapeHTML(product.brand)}</div>
          <p class="product-short">${escapeHTML(product.short)}</p>
          <div class="product-footer">
            <div class="product-price">${formatPrice(product.price)}<small>örnek fiyat</small></div>
            <div class="product-footer-actions">
              <button type="button" class="product-detail-btn" data-open-modal="${escapeHTML(product.id)}">İncele</button>
              <button type="button" class="product-add-btn ${inBuild ? 'in-build' : ''}" data-product-action="add-build" data-id="${escapeHTML(product.id)}">${inBuild ? 'Sistemde ✓' : '+ Sisteme ekle'}</button>
            </div>
          </div>
        </div>
      </article>`;
  }

  function renderCards(container, products) {
    if (!container) return;
    container.innerHTML = products.map(productCard).join('');
  }

  function updateProductActionButtons(productId) {
    const product = productById(productId);
    if (!product) return;
    const favorite = getFavorites().includes(productId);
    const compare = getCompare().includes(productId);
    const inBuild = isProductInBuild(product);

    $$(`[data-id="${CSS.escape(productId)}"][data-product-action="favorite"]`).forEach((button) => {
      button.classList.toggle('is-active', favorite);
      button.setAttribute('aria-pressed', String(favorite));
      button.setAttribute('aria-label', favorite ? 'Favorilerden çıkar' : 'Favorilere ekle');
    });
    $$(`[data-id="${CSS.escape(productId)}"][data-product-action="compare"]`).forEach((button) => {
      button.classList.toggle('is-active', compare);
      button.setAttribute('aria-pressed', String(compare));
      button.setAttribute('aria-label', compare ? 'Karşılaştırmadan çıkar' : 'Karşılaştırmaya ekle');
    });
    // Aynı kategorideki tüm "Sisteme ekle" düğmelerini senkronize et
    PRODUCTS.filter((p) => p.category === product.category).forEach((catProduct) => {
      const selectedNow = isProductInBuild(catProduct);
      $$(`[data-id="${CSS.escape(catProduct.id)}"][data-product-action="add-build"]`).forEach((button) => {
        button.classList.toggle('in-build', selectedNow);
        button.textContent = selectedNow ? 'Sistemde ✓' : '+ Sisteme ekle';
      });
    });
  }

  function openProductModal(productId) {
    const modal = $('#product-modal');
    const title = $('#modal-title');
    const body = $('#modal-body');
    const product = productById(productId);
    if (!modal || !title || !body || !product) return;

    const specsEntries = Object.entries(product.specs || {});
    const inBuild = isProductInBuild(product);
    const isFav = getFavorites().includes(product.id);
    const isComp = getCompare().includes(product.id);

    title.textContent = `${product.brand} ${product.name}`;
    body.innerHTML = `
      <div class="modal-hero">
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.categoryLabel)} görseli" />
        <div>
          <div class="product-category">${escapeHTML(product.categoryLabel)} ${product.badge ? '· ' + escapeHTML(product.badge) : ''}</div>
          <div class="modal-price">${formatPrice(product.price)}</div>
          <p class="product-short" style="margin:0;">${escapeHTML(product.short)}</p>
        </div>
      </div>
      <div class="modal-specs">
        ${specsEntries.map(([key, val]) => `
          <div class="modal-spec-item">
            <small>${escapeHTML(SPEC_LABELS[key] || key)}</small>
            <strong>${escapeHTML(val)}</strong>
          </div>
        `).join('')}
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" data-product-action="add-build" data-id="${escapeHTML(product.id)}">${inBuild ? 'Sistemde Seçili ✓' : '+ Sisteme ekle'}</button>
        <button type="button" class="btn btn-quiet" data-product-action="favorite" data-id="${escapeHTML(product.id)}">${isFav ? '♥ Favorilerde' : '♡ Favorilere ekle'}</button>
        <button type="button" class="btn btn-quiet" data-product-action="compare" data-id="${escapeHTML(product.id)}">${isComp ? '⇄ Karşılaştırmada' : '⇄ Karşılaştır'}</button>
        <a class="btn btn-outline" href="builder.html">Sistem Toplayıcıya Git ↗</a>
      </div>
    `;

    modal.classList.remove('hidden');
  }

  function closeProductModal() {
    const modal = $('#product-modal');
    if (modal) modal.classList.add('hidden');
  }

  function handleProductAction(event) {
    // Karttaki aksiyon butonları (favori, karşılaştır, sisteme ekle)
    const actionBtn = event.target.closest('[data-product-action]');
    if (actionBtn) {
      const { productAction: action, id } = actionBtn.dataset;
      const product = productById(id);
      if (!id || !product) return;

      if (action === 'favorite') {
        const favorites = getFavorites();
        const exists = favorites.includes(id);
        const updated = exists ? favorites.filter((item) => item !== id) : [...favorites, id];
        if (writeStore(STORAGE.favorites, updated)) {
          updateCounters();
          updateProductActionButtons(id);
          showToast(exists ? 'Ürün favorilerinden çıkarıldı.' : 'Ürün favorilerine eklendi.');
          if (page === 'favorites') renderFavorites();
          if (!$('#product-modal')?.classList.contains('hidden')) openProductModal(id);
        }
        return;
      }

      if (action === 'compare') {
        const compare = getCompare();
        const exists = compare.includes(id);
        if (exists) {
          writeStore(STORAGE.compare, compare.filter((item) => item !== id));
          showToast('Ürün karşılaştırma listesinden çıkarıldı.');
        } else if (compare.length >= 3) {
          showToast('En fazla 3 ürünü karşılaştırabilirsin.', 'error');
          return;
        } else {
          writeStore(STORAGE.compare, [...compare, id]);
          showToast('Ürün karşılaştırmaya eklendi.');
        }
        updateCounters();
        updateProductActionButtons(id);
        if (page === 'compare') renderCompare();
        if (!$('#product-modal')?.classList.contains('hidden')) openProductModal(id);
        return;
      }

      if (action === 'add-build') {
        const build = getBuild();
        build[product.category] = product.id;
        if (writeStore(STORAGE.build, build)) {
          updateCounters();
          updateProductActionButtons(id);
          showToast(`${product.name} sistemindeki ${product.categoryLabel} yuvasına eklendi.`);
          if (!$('#product-modal')?.classList.contains('hidden')) openProductModal(id);
        }
        return;
      }
    }

    // Ürün detay modalını aç
    const modalTrigger = event.target.closest('[data-open-modal]');
    if (modalTrigger) {
      openProductModal(modalTrigger.dataset.openModal);
      return;
    }

    // Modal kapatma
    if (event.target.id === 'modal-close' || event.target.id === 'product-modal') {
      closeProductModal();
    }
  }

  function initProductEvents() {
    document.addEventListener('click', handleProductAction);
  }

  /* ---------------------------------------------------------
     5. Ana Sayfa & Ürün Kataloğu
     --------------------------------------------------------- */

  function initHome() {
    const homeProducts = $('#home-products');
    if (homeProducts) {
      const ids = ['cpu-ryzen-7-7800x3d', 'gpu-rtx-5070', 'ram-vengeance-32'];
      renderCards(homeProducts, ids.map(productById).filter(Boolean));
    }
  }

  function initCatalog() {
    const grid = $('#catalog-grid');
    if (!grid) return;

    const search = $('#product-search');
    const category = $('#category-filter');
    const sort = $('#sort-filter');
    const empty = $('#catalog-empty');
    const resultsLabel = $('#results-label');
    const pills = $$('[data-cat-pill]');

    function syncCategoryPills(val) {
      pills.forEach((pill) => {
        pill.classList.toggle('is-active', pill.dataset.catPill === val);
      });
    }

    function updateCatalog() {
      const term = (search?.value || '').trim().toLocaleLowerCase('tr-TR');
      const selectedCategory = category?.value || 'all';
      syncCategoryPills(selectedCategory);

      let filtered = PRODUCTS.filter((product) => {
        const specText = Object.values(product.specs || {}).join(' ');
        const searchable = `${product.name} ${product.brand} ${product.categoryLabel} ${product.short} ${specText}`.toLocaleLowerCase('tr-TR');
        return (selectedCategory === 'all' || product.category === selectedCategory) && searchable.includes(term);
      });

      if (sort?.value === 'price-asc') filtered.sort((a, b) => a.price - b.price);
      if (sort?.value === 'price-desc') filtered.sort((a, b) => b.price - a.price);
      if (sort?.value === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name, 'tr'));

      renderCards(grid, filtered);
      if (resultsLabel) resultsLabel.textContent = `${filtered.length} ürün listeleniyor`;
      if (empty) empty.classList.toggle('hidden', filtered.length !== 0);
      grid.classList.toggle('hidden', filtered.length === 0);
    }

    refreshCatalogFn = updateCatalog;

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        if (category) category.value = pill.dataset.catPill || 'all';
        updateCatalog();
      });
    });

    [search, category, sort].forEach((control) => {
      control?.addEventListener(control === search ? 'input' : 'change', updateCatalog);
    });

    const reset = () => {
      if (search) search.value = '';
      if (category) category.value = 'all';
      if (sort) sort.value = 'featured';
      updateCatalog();
    };

    $('#reset-filters')?.addEventListener('click', reset);
    $('#empty-reset')?.addEventListener('click', reset);

    const total = $('#catalog-total');
    if (total) total.textContent = PRODUCTS.length;
    updateCatalog();
  }

  /* ---------------------------------------------------------
     6. Favoriler & Karşılaştırma Sayfaları
     --------------------------------------------------------- */

  function renderFavorites() {
    const grid = $('#favorites-grid');
    const empty = $('#favorites-empty');
    if (!grid || !empty) return;
    const saved = getFavorites().map(productById).filter(Boolean);
    renderCards(grid, saved);
    grid.classList.toggle('hidden', saved.length === 0);
    empty.classList.toggle('hidden', saved.length !== 0);
    const count = $('#favorites-hero-count');
    if (count) count.textContent = saved.length;
  }

  function initFavorites() {
    renderFavorites();
  }

  function renderCompare() {
    const content = $('#compare-content');
    const empty = $('#compare-empty');
    const notice = $('#compare-notice');
    const clearBtn = $('#clear-compare');
    if (!content || !empty) return;

    const selected = getCompare().map(productById).filter(Boolean).slice(0, 3);
    const heroCount = $('#compare-hero-count');
    if (heroCount) heroCount.textContent = `${selected.length}/3`;
    if (clearBtn) clearBtn.classList.toggle('hidden', selected.length === 0);

    if (selected.length === 0) {
      content.innerHTML = '';
      empty.classList.add('visible');
      if (notice) notice.classList.add('hidden');
      return;
    }

    empty.classList.remove('visible');

    // Farklı kategoriler seçildiyse bilgilendir
    const uniqueCats = new Set(selected.map((p) => p.category));
    if (notice) {
      if (uniqueCats.size > 1) {
        notice.textContent = 'İpucu: Farklı kategorilerden parçalar seçtin. En net teknik kıyas için aynı kategorideki (örneğin 2 işlemci veya 2 ekran kartı) ürünleri karşılaştırabilirsin.';
        notice.classList.remove('hidden');
      } else {
        notice.classList.add('hidden');
      }
    }

    const lowestPrice = selected.length >= 2 ? Math.min(...selected.map((p) => p.price)) : -1;
    const keys = Array.from(new Set(selected.flatMap((product) => Object.keys(product.specs || {}))));

    const rows = [
      ['Kategori', selected.map((product) => ({ text: product.categoryLabel }))],
      ['Marka', selected.map((product) => ({ text: product.brand }))],
      ['Örnek fiyat', selected.map((product) => ({ text: formatPrice(product.price), isBest: product.price === lowestPrice }))],
      ...keys.map((key) => [SPEC_LABELS[key] || key, selected.map((product) => ({ text: product.specs?.[key] || '—' }))])
    ];

    const header = selected.map((product) => `
      <th class="compare-product-head">
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.categoryLabel)} görseli" />
        <strong>${escapeHTML(product.name)}</strong>
        <small>${escapeHTML(product.brand)}</small>
        <button class="compare-remove" type="button" data-remove-compare="${escapeHTML(product.id)}">Listeden çıkar ×</button>
      </th>
    `).join('');

    const body = rows.map(([label, cells]) => `
      <tr>
        <th scope="row">${escapeHTML(label)}</th>
        ${cells.map((cell) => {
          if (label === 'Örnek fiyat') {
            return `<td><span class="compare-price">${escapeHTML(cell.text)}</span>${cell.isBest ? '<span class="best-price-tag">En uygun</span>' : ''}</td>`;
          }
          return `<td>${escapeHTML(cell.text)}</td>`;
        }).join('')}
      </tr>
    `).join('');

    content.innerHTML = `
      <div class="compare-table-wrap">
        <table class="compare-table">
          <thead><tr><th>ÖZELLİK</th>${header}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </div>
    `;
  }

  function initCompare() {
    renderCompare();

    $('#compare-content')?.addEventListener('click', (event) => {
      const button = event.target.closest('[data-remove-compare]');
      if (!button) return;
      const id = button.dataset.removeCompare;
      writeStore(STORAGE.compare, getCompare().filter((item) => item !== id));
      updateCounters();
      renderCompare();
      showToast('Ürün karşılaştırmadan çıkarıldı.');
    });

    $('#clear-compare')?.addEventListener('click', () => {
      writeStore(STORAGE.compare, []);
      updateCounters();
      renderCompare();
      showToast('Karşılaştırma listesi temizlendi.');
    });
  }

  /* ---------------------------------------------------------
     7. Sistem Toplayıcı (Hazır Şablonlar + Watt + Uyumluluk)
     --------------------------------------------------------- */

  function initBuilder() {
    const list = $('#component-list');
    if (!list) return;

    const savedBuild = getBuild();
    const selected = { ...savedBuild };
    let budget = Number(readStore(STORAGE.budget, 100000)) || 100000;
    const budgetInput = $('#budget-input');
    if (budgetInput) budgetInput.value = budget;

    // Hazır sistem şablonlarını çiz
    const presetGrid = $('#preset-grid');
    if (presetGrid && typeof PRESET_BUILDS !== 'undefined') {
      presetGrid.innerHTML = PRESET_BUILDS.map((preset) => `
        <button type="button" class="preset-card" data-preset-id="${escapeHTML(preset.id)}">
          <span>${escapeHTML(preset.tag)}</span>
          <strong>${escapeHTML(preset.title)}</strong>
          <small>${escapeHTML(preset.desc)}</small>
        </button>
      `).join('');

      presetGrid.addEventListener('click', (event) => {
        const card = event.target.closest('[data-preset-id]');
        if (!card) return;
        const preset = PRESET_BUILDS.find((p) => p.id === card.dataset.presetId);
        if (!preset) return;

        Object.keys(selected).forEach((k) => delete selected[k]);
        Object.assign(selected, preset.parts);
        writeStore(STORAGE.build, selected);

        $$('.component-select', list).forEach((select) => {
          select.value = selected[select.dataset.category] || '';
        });

        updateBuildSummary();
        showToast(`"${preset.title}" hazır şablonu yüklendi.`);
      });
    }

    function renderSelectRows() {
      list.innerHTML = CATEGORY_INFO.map((category) => {
        const options = PRODUCTS.filter((product) => product.category === category.key);
        return `
          <div class="component-row" data-component="${category.key}">
            <div class="component-icon" aria-hidden="true">${category.icon}</div>
            <div class="component-info">
              <strong>${escapeHTML(category.label)}</strong>
              <small>${escapeHTML(category.hint)}</small>
            </div>
            <label>
              <span class="sr-only">${escapeHTML(category.label)} seç</span>
              <select class="component-select" data-category="${category.key}">
                <option value="">Bileşen seç...</option>
                ${options.map((product) => `<option value="${product.id}">${escapeHTML(product.name)} — ${formatPrice(product.price)}</option>`).join('')}
              </select>
            </label>
          </div>
        `;
      }).join('');

      $$('.component-select', list).forEach((select) => {
        select.value = selected[select.dataset.category] || '';
        select.addEventListener('change', () => {
          const category = select.dataset.category;
          if (select.value) selected[category] = select.value;
          else delete selected[category];
          writeStore(STORAGE.build, selected);
          updateBuildSummary();
        });
      });
    }

    function updatePowerAndTier(items) {
      const byCat = Object.fromEntries(items.map((item) => [item.category.key, item.product]));
      const cpuPower = byCat.cpu?.power || 0;
      const gpuPower = byCat.gpu?.power || 0;
      const baseOverhead = items.length > 0 ? 110 : 0;
      const estimatedWatt = cpuPower + gpuPower + baseOverhead;
      const psuWatt = byCat.psu?.wattage || 0;

      const wattVal = $('#watt-value');
      const wattFill = $('#watt-fill');
      const tierEl = $('#system-tier');

      if (wattVal) {
        wattVal.textContent = psuWatt > 0 ? `~${estimatedWatt} W / ${psuWatt} W PSU` : `~${estimatedWatt} W`;
      }
      if (wattFill) {
        const maxRef = psuWatt > 0 ? psuWatt : 750;
        const pct = Math.min(100, Math.round((estimatedWatt / maxRef) * 100));
        wattFill.style.width = `${pct}%`;
        wattFill.classList.toggle('is-warn', psuWatt > 0 && estimatedWatt + 90 > psuWatt);
      }
      if (tierEl) {
        if (items.length === 0) {
          tierEl.textContent = 'Profil: Bileşen bekleniyor';
        } else if (byCat.gpu?.id === 'gpu-rtx-5070' || byCat.gpu?.id === 'gpu-rx-7800xt') {
          tierEl.textContent = 'Profil: 1440p Yüksek Performans / Üretkenlik';
        } else if (byCat.gpu?.id === 'gpu-rtx-4060') {
          tierEl.textContent = 'Profil: 1080p Dengeli Oyun & Yayın';
        } else {
          tierEl.textContent = `Profil: Yapılandırılıyor (${items.length}/7 parça)`;
        }
      }
    }

    function updateBuildSummary() {
      const items = CATEGORY_INFO.map((category) => ({
        category,
        product: productById(selected[category.key])
      })).filter((item) => item.product);

      const total = items.reduce((sum, item) => sum + item.product.price, 0);
      const totalNode = $('#build-total');
      if (totalNode) {
        totalNode.innerHTML = `${escapeHTML(formatPrice(total))}`;
      }

      const progressText = $('#build-progress-text');
      if (progressText) progressText.textContent = `${items.length} / ${CATEGORY_INFO.length}`;
      const progress = $('#build-progress');
      if (progress) progress.style.width = `${(items.length / CATEGORY_INFO.length) * 100}%`;

      const selectedNode = $('#summary-selected');
      if (selectedNode) {
        selectedNode.innerHTML = items.length
          ? items.map(({ category, product }) => `
              <div class="summary-line">
                <span>${escapeHTML(category.label)}</span>
                <span title="${escapeHTML(product.name)}">${escapeHTML(product.name)}</span>
              </div>
            `).join('')
          : '<p class="summary-empty">Henüz parça seçilmedi.</p>';
      }

      $$('.component-row', list).forEach((row) => {
        row.classList.toggle('has-selection', Boolean(selected[row.dataset.component]));
      });

      const status = $('#budget-status');
      if (status) {
        status.classList.remove('over', 'under');
        if (total === 0) {
          status.textContent = 'Bütçeni belirle, toplam tutarı takip et.';
        } else if (budget > 0 && total > budget) {
          status.textContent = `Bütçeni ${formatPrice(total - budget)} aşıyorsun.`;
          status.classList.add('over');
        } else if (budget > 0) {
          status.textContent = `Bütçende ${formatPrice(budget - total)} alan kaldı.`;
          status.classList.add('under');
        } else {
          status.textContent = 'Bütçe sınırı girerek toplam tutarı takip edebilirsin.';
        }
      }

      updatePowerAndTier(items);
      updateCompatibility(items);
      updateCounters();
    }

    function updateCompatibility(items) {
      const box = $('#compat-messages');
      const symbol = $('#compat-symbol');
      const subtitle = $('#compat-subtitle');
      if (!box) return;

      const byCategory = Object.fromEntries(items.map((item) => [item.category.key, item.product]));
      const messages = [];
      const cpu = byCategory.cpu;
      const board = byCategory.motherboard;
      const ram = byCategory.ram;
      const gpu = byCategory.gpu;
      const psu = byCategory.psu;
      const caseItem = byCategory.case;

      if (cpu && board) {
        if (cpu.specs.socket === board.specs.socket) {
          messages.push(['ok', `İşlemci ve anakart soketi uyumlu: ${cpu.specs.socket}.`]);
        } else {
          messages.push(['warn', `Soket uyuşmazlığı: işlemci ${cpu.specs.socket}, anakart ${board.specs.socket}.`]);
        }
      }
      if (ram && board) {
        if (ram.memoryType === board.specs.memoryType) {
          messages.push(['ok', `RAM ve anakart bellek türü uyumlu: ${ram.memoryType}.`]);
        } else {
          messages.push(['warn', `Bellek türü uyuşmazlığı: RAM ${ram.memoryType}, anakart ${board.specs.memoryType}.`]);
        }
      }
      if (gpu && caseItem) {
        if (gpu.length <= caseItem.maxGpuLength) {
          messages.push(['ok', `Ekran kartı uzunluğu kasaya uygun (${gpu.length} / ${caseItem.maxGpuLength} mm).`]);
        } else {
          messages.push(['warn', `Ekran kartı kasaya sığmayabilir (${gpu.length} mm kart / ${caseItem.maxGpuLength} mm sınır).`]);
        }
      }
      if (cpu && gpu && psu) {
        const estimated = cpu.power + gpu.power + 200;
        if (psu.wattage >= estimated) {
          messages.push(['ok', `Güç kaynağı kapasitesi temel tahmini karşılıyor (${psu.wattage} W / önerilen ~${estimated} W).`]);
        } else {
          messages.push(['warn', `Güç kaynağı yetersiz olabilir (${psu.wattage} W / önerilen ~${estimated} W).`]);
        }
      }
      if (board && caseItem) {
        const boardForm = board.specs.formFactor;
        const caseForms = caseItem.specs.formFactor;
        const formFits = caseForms.includes('ATX') ? true : boardForm !== 'ATX';
        if (formFits) {
          messages.push(['ok', `Anakart ve kasa form faktörü temel olarak uyumlu (${boardForm}).`]);
        } else {
          messages.push(['warn', 'ATX anakart, seçilen kompakt mATX kasa ile uyumlu olmayabilir.']);
        }
      }

      const warnCount = messages.filter(([type]) => type === 'warn').length;
      if (symbol) {
        symbol.textContent = warnCount > 0 ? '!' : '✓';
        symbol.classList.toggle('is-warn', warnCount > 0);
        symbol.classList.toggle('is-ok', warnCount === 0 && messages.length > 0);
      }
      if (subtitle) {
        if (messages.length === 0) subtitle.textContent = 'Seçim yaptıkça otomatik güncellenir.';
        else if (warnCount > 0) subtitle.textContent = `${warnCount} uyumluluk uyarısı tespit edildi.`;
        else subtitle.textContent = 'Tüm aktif kontroller uyumlu görünüyor.';
      }

      if (!messages.length) {
        messages.push(['neutral', 'Daha fazla parça seçtiğinde mevcut seçimler için kontroller görüntülenir.']);
      }
      box.innerHTML = messages.map(([type, message]) => `<p class="compat-${type}">${escapeHTML(message)}</p>`).join('');
    }

    refreshBuilderFn = () => {
      renderSelectRows();
      updateBuildSummary();
    };

    renderSelectRows();
    updateBuildSummary();

    budgetInput?.addEventListener('input', () => {
      budget = Math.max(0, Number(budgetInput.value) || 0);
      writeStore(STORAGE.budget, budget);
      updateBuildSummary();
    });

    $('#clear-build')?.addEventListener('click', () => {
      Object.keys(selected).forEach((key) => delete selected[key]);
      $$('.component-select', list).forEach((select) => { select.value = ''; });
      writeStore(STORAGE.build, selected);
      updateBuildSummary();
      showToast('Sistem seçimin sıfırlandı.');
    });

    $('#save-build')?.addEventListener('click', () => {
      if (!Object.values(selected).some(Boolean)) {
        showToast('Önce en az bir bileşen seçmelisin.', 'error');
        return;
      }
      writeStore(STORAGE.build, selected);
      showToast('Sistem seçimin bu tarayıcıya kaydedildi.');
    });

    $('#copy-build')?.addEventListener('click', async () => {
      const items = CATEGORY_INFO.map((category) => ({
        category,
        product: productById(selected[category.key])
      })).filter((item) => item.product);
      if (!items.length) {
        showToast('Kopyalamak için önce bileşen seçmelisin.', 'error');
        return;
      }
      const total = items.reduce((sum, item) => sum + item.product.price, 0);
      const summary = `BuildLab Sistem Özeti\n${items.map(({ category, product }) => `${category.label}: ${product.name} — ${formatPrice(product.price)}`).join('\n')}\nToplam: ${formatPrice(total)}\nNot: Örnek proje verisidir.`;
      try {
        await navigator.clipboard.writeText(summary);
        showToast('Sistem özeti panoya kopyalandı.');
      } catch (error) {
        showToast('Pano izni alınamadı. Sistem özetini elle kopyalayabilirsin.', 'error');
      }
    });
  }

  /* ---------------------------------------------------------
     8. İletişim Formu Doğrulama + localStorage Mesaj Geçmişi
     --------------------------------------------------------- */

  function renderSavedMessages() {
    const list = $('#saved-messages-list');
    const count = $('#messages-count');
    if (!list) return;

    const messages = getMessages();
    if (count) count.textContent = messages.length;

    if (!messages.length) {
      list.innerHTML = '<p style="margin:0; font-size:13px; color:var(--muted);">Henüz gönderilmiş demo mesajın yok.</p>';
      return;
    }

    list.innerHTML = messages.map((msg) => `
      <div class="saved-msg-item">
        <div>
          <strong>${escapeHTML(msg.topic)} — ${escapeHTML(msg.name)}</strong>
          <small>${escapeHTML(msg.email)} · ${escapeHTML(msg.date)}</small>
          <p>${escapeHTML(msg.message)}</p>
        </div>
        <button type="button" class="saved-msg-delete" data-delete-msg="${msg.id}">Sil</button>
      </div>
    `).join('');
  }

  function initContact() {
    const form = $('#contact-form');
    if (!form) return;

    const fields = {
      name: $('#contact-name'),
      email: $('#contact-email'),
      topic: $('#contact-topic'),
      message: $('#contact-message'),
      consent: $('#contact-consent')
    };
    const errorNodes = {
      name: $('#name-error'),
      email: $('#email-error'),
      topic: $('#topic-error'),
      message: $('#message-error'),
      consent: $('#consent-error')
    };

    function setError(key, message) {
      const field = fields[key];
      const error = errorNodes[key];
      if (error) error.textContent = message;
      if (field && key !== 'consent') field.classList.toggle('input-invalid', Boolean(message));
      if (field && key === 'consent') field.setAttribute('aria-invalid', String(Boolean(message)));
    }

    function validate() {
      let valid = true;
      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const topic = fields.topic.value;
      const message = fields.message.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      const errors = {
        name: name.length >= 2 ? '' : 'Ad soyad en az 2 karakter olmalı.',
        email: emailPattern.test(email) ? '' : 'Geçerli bir e-posta adresi gir.',
        topic: topic ? '' : 'Lütfen bir konu seç.',
        message: message.length >= 10 ? '' : 'Mesajın en az 10 karakter olmalı.',
        consent: fields.consent.checked ? '' : 'Devam etmek için bilgilendirmeyi onayla.'
      };
      Object.entries(errors).forEach(([key, error]) => {
        setError(key, error);
        if (error) valid = false;
      });
      return valid;
    }

    Object.entries(fields).forEach(([key, field]) => {
      field?.addEventListener('input', () => setError(key, ''));
      field?.addEventListener('change', () => setError(key, ''));
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const success = $('#form-success');
      if (!validate()) {
        const firstInvalid = form.querySelector('.input-invalid') || (fields.consent.checked ? null : fields.consent);
        firstInvalid?.focus();
        if (success) success.classList.add('hidden');
        return;
      }

      const newMsg = {
        id: Date.now(),
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        topic: fields.topic.value,
        message: fields.message.value.trim(),
        date: new Date().toLocaleDateString('tr-TR')
      };
      const updated = [newMsg, ...getMessages()];
      writeStore(STORAGE.messages, updated);
      renderSavedMessages();

      if (success) success.classList.remove('hidden');
      form.reset();
      showToast('Mesajın doğrulandı ve yerel geçmişe kaydedildi.');
    });

    $('#saved-messages-list')?.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-delete-msg]');
      if (!btn) return;
      const id = Number(btn.dataset.deleteMsg);
      const updated = getMessages().filter((m) => m.id !== id);
      writeStore(STORAGE.messages, updated);
      renderSavedMessages();
      showToast('Kayıtlı mesaj silindi.');
    });

    renderSavedMessages();
  }

  /* ---------------------------------------------------------
     9. Başlatma (DOMContentLoaded)
     --------------------------------------------------------- */

  document.addEventListener('DOMContentLoaded', () => {
    loadInitialCurrencyAndRates();
    initShell();
    initCurrencyControls();
    initProductEvents();
    initHome();
    initCatalog();
    initFavorites();
    initCompare();
    initBuilder();
    initContact();
    fetchLiveRates();
  });
})();
