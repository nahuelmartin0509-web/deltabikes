/* =====================================================================
   DELTA BIKES — Motor Compartido (Shell, Navegación, Tarjetas, Carrito,
   Reels, Botón de Arrepentimiento y Estimador de Envíos)
   ===================================================================== */

(function () {
  const CFG = window.STORE_CONFIG;
  const CART_KEY = 'delta_bikes_cart_v2';

  const formatARS = (n) =>
    new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0
    }).format(Math.round(n));

  const transferPrice = (price) => price * (1 - CFG.transferDiscount);
  const installmentPrice = (price) => price / CFG.installments;
  const qrPrice = (price) => transferPrice(price) * (1 + CFG.qrSurcharge);
  const depositPrice = (price) => price * CFG.depositPercent;

  const loadCart = () => {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    } catch {
      return [];
    }
  };

  const saveCart = (cart) => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  };

  let cart = loadCart();

  function activePage() {
    const p = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    return p === '' ? 'index.html' : p;
  }

  /* -------------------- HEADER & FOOTER SHELL -------------------- */
  function renderShell() {
    const page = activePage();
    const isActive = (f) => (page === f ? 'active' : '');

    const headerMount = document.getElementById('siteHeaderMount');
    if (headerMount) {
      headerMount.innerHTML = `
        <div class="marquee-bar" aria-label="Promociones y envíos">
          <div class="marquee-track">
            <span>${Math.round(CFG.transferDiscount * 100)}% OFF con transferencia o depósito</span>
            <span>Hasta ${CFG.installments} cuotas sin interés</span>
            <span>Envíos asegurados a todo el país (Andreani · Vía Cargo · Correo Argentino)</span>
            <span>Armadas y calibradas en nuestro taller de ${CFG.city}</span>
            <span>30% de seña para reservar vehículos eléctricos</span>
            <span>${Math.round(CFG.transferDiscount * 100)}% OFF con transferencia o depósito</span>
            <span>Hasta ${CFG.installments} cuotas sin interés</span>
            <span>Envíos asegurados a todo el país (Andreani · Vía Cargo · Correo Argentino)</span>
            <span>Armadas y calibradas en nuestro taller de ${CFG.city}</span>
            <span>30% de seña para reservar vehículos eléctricos</span>
          </div>
        </div>

        <header class="site-header">
          <div class="container header-inner">
            <a href="index.html" class="brand" aria-label="Delta Bikes Inicio">
              <img src="LOGO/SaveClip.App_933948682_18215024206367764_1403463614910785456_n.png" alt="Logo Delta Bikes" class="brand-logo" />
              <div class="brand-wordmark">
                <span class="brand-title">DELTA <span>BIKES</span></span>
                <span class="brand-sub">Tienda · Eléctrica · Taller</span>
              </div>
            </a>

            <nav class="main-nav" aria-label="Navegación principal">
              <div class="nav-item">
                <a href="tienda.html" class="nav-link ${isActive('tienda.html')}">
                  Tienda
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m6 9 6 6 6-6"/></svg>
                </a>
                <div class="megamenu">
                  <div>
                    <h4>Por Estilo</h4>
                    <a href="tienda.html?estilo=Aventura">Aventura & MTB</a>
                    <a href="tienda.html?estilo=Ciudad">Ciudad & Urbana</a>
                    <a href="electrica.html">Movilidad Eléctrica</a>
                    <a href="tienda.html?estilo=Habilidad">Habilidad / BMX</a>
                  </div>
                  <div>
                    <h4>Marcas</h4>
                    <a href="tienda.html?marca=Venzo">Venzo</a>
                    <a href="tienda.html?marca=Volta">Volta</a>
                    <a href="tienda.html?marca=Zion">Zion</a>
                    <a href="tienda.html?marca=Raleigh">Raleigh</a>
                    <a href="tienda.html?marca=Nordic">Nordic</a>
                  </div>
                  <div>
                    <h4>Categorías</h4>
                    <a href="tienda.html?cat=Bicicletas">Todas las Bicicletas</a>
                    <a href="electrica.html">Motos, E-Bikes & Monopatines</a>
                    <a href="accesorios.html">Accesorios & Repuestos</a>
                    <a href="service.html">Taller & Alquiler</a>
                  </div>
                </div>
              </div>

              <div class="nav-item">
                <a href="electrica.html" class="nav-link electric-link ${isActive('electrica.html')}">⚡ Movilidad Eléctrica</a>
              </div>

              <div class="nav-item">
                <a href="accesorios.html" class="nav-link ${isActive('accesorios.html')}">Accesorios</a>
              </div>

              <div class="nav-item">
                <a href="tienda.html?marca=Venzo" class="nav-link">Marcas</a>
              </div>

              <div class="nav-item">
                <a href="service.html" class="nav-link ${isActive('service.html')}">Taller & Alquiler</a>
              </div>
            </nav>

            <div class="header-actions">
              <button class="icon-btn" id="toggleSearchBtn" aria-label="Buscar en la tienda">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              </button>

              <button class="icon-btn cart-icon-btn" id="openCartBtn" aria-label="Abrir carrito">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                <span class="cart-badge" id="cartBadge">0</span>
              </button>

              <button class="icon-btn mobile-menu-btn" id="mobileMenuBtn" aria-label="Abrir menú">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
              </button>
            </div>
          </div>

          <div class="search-bar-panel" id="searchPanel">
            <div class="container">
              <form class="search-panel-form" id="globalSearchForm">
                <input type="search" id="globalSearchInput" placeholder="Buscar Venzo, Volta, Zion, Raleigh, moto eléctrica, cascos..." aria-label="Buscar productos" />
                <button type="submit" class="btn btn-primary btn-sm">Buscar</button>
              </form>
            </div>
          </div>

          <div class="mobile-nav" id="mobileNav">
            <a href="index.html">Inicio</a>
            <a href="tienda.html">Tienda completa</a>
            <a href="tienda.html?estilo=Aventura">Aventura & MTB</a>
            <a href="tienda.html?estilo=Ciudad">Ciudad & Urbana</a>
            <a href="tienda.html?estilo=Habilidad">Habilidad / BMX</a>
            <a href="electrica.html" class="electric-link">⚡ Movilidad Eléctrica</a>
            <a href="accesorios.html">Accesorios & Repuestos</a>
            <a href="service.html">Taller & Alquiler en Termas</a>
          </div>
        </header>
      `;
    }

    const footerMount = document.getElementById('siteFooterMount');
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <a href="index.html" class="brand" style="margin-bottom: 14px;">
                  <img src="LOGO/SaveClip.App_933948682_18215024206367764_1403463614910785456_n.png" alt="Logo Delta Bikes" class="brand-logo" />
                  <div class="brand-wordmark">
                    <span class="brand-title">DELTA <span>BIKES</span></span>
                    <span class="brand-sub">${CFG.city}, ${CFG.province}</span>
                  </div>
                </a>
                <p style="font-size: 0.86rem; color: var(--text-muted); margin-bottom: 16px; max-width: 340px;">
                  Venta y alquiler de bicicletas, motos eléctricas, e-bikes, monopatines, triciclos y accesorios. Envíos asegurados a toda Argentina.
                </p>
                <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                  <a href="${CFG.instagramUrl}" target="_blank" rel="noopener" class="pay-pill">Instagram ${CFG.instagramHandle}</a>
                  <a href="${CFG.whatsappUrl}" target="_blank" rel="noopener" class="pay-pill">WhatsApp Directo</a>
                </div>
              </div>

              <div class="footer-col">
                <h4>Tienda</h4>
                <ul>
                  <li><a href="tienda.html">Todo el catálogo</a></li>
                  <li><a href="tienda.html?estilo=Aventura">Aventura / MTB</a></li>
                  <li><a href="tienda.html?estilo=Ciudad">Ciudad / Urbana</a></li>
                  <li><a href="tienda.html?estilo=Habilidad">Habilidad / BMX</a></li>
                  <li><a href="electrica.html">Movilidad Eléctrica</a></li>
                  <li><a href="accesorios.html">Accesorios & Repuestos</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Marcas & Taller</h4>
                <ul>
                  <li><a href="tienda.html?marca=Venzo">Venzo</a></li>
                  <li><a href="tienda.html?marca=Volta">Volta</a></li>
                  <li><a href="tienda.html?marca=Zion">Zion</a></li>
                  <li><a href="tienda.html?marca=Raleigh">Raleigh</a></li>
                  <li><a href="tienda.html?marca=Nordic">Nordic</a></li>
                  <li><a href="service.html">Service & Alquiler</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Local & Contacto</h4>
                <ul>
                  <li>📍 ${CFG.address}</li>
                  <li>🕒 ${CFG.hours}</li>
                  <li>✉️ ${CFG.email}</li>
                  <li>🚚 Andreani · Vía Cargo · Correo Argentino</li>
                </ul>
              </div>
            </div>

            <div class="payment-badges">
              <span style="font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted); margin-right: 6px;">Medios de pago:</span>
              <span class="pay-pill">Transferencia 15% OFF</span>
              <span class="pay-pill">Mercado Pago</span>
              <span class="pay-pill">Visa</span>
              <span class="pay-pill">Mastercard</span>
              <span class="pay-pill">Amex</span>
              <span class="pay-pill">Naranja X</span>
              <span class="pay-pill">Cabal</span>
              <span class="pay-pill">Pago Fácil</span>
              <span class="pay-pill">Rapipago</span>
              <span class="pay-pill">QR WhatsApp</span>
            </div>

            <div class="footer-bottom">
              <span>© 2026 Delta Bikes Bicicletería · Maqueta E-Commerce Nacional</span>
              <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
                <a href="https://www.argentina.gob.ar/produccion/defensadelconsumidor" target="_blank" rel="noopener" style="text-decoration: underline;">
                  Defensa de las y los consumidores
                </a>
                <button class="regret-btn" id="openRegretBtn">Botón de arrepentimiento</button>
              </div>
            </div>
          </div>
        </footer>

        <a href="${CFG.whatsappUrl}" target="_blank" rel="noopener" class="whatsapp-float" aria-label="Hablar por WhatsApp">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.406-.469.547-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z"/></svg>
        </a>

        <!-- Cart Drawer -->
        <div class="backdrop drawer-backdrop" id="cartBackdrop" aria-hidden="true">
          <aside class="cart-drawer" role="dialog" aria-modal="true" aria-label="Carrito de compras">
            <div class="cart-head">
              <h3>Tu Carrito</h3>
              <button class="close-x" id="closeCartBtn" aria-label="Cerrar carrito">&times;</button>
            </div>
            <div class="cart-items" id="cartItems"></div>
            <div id="cartUpsellMount"></div>
            <div class="cart-foot">
              <div class="total-line">
                <span>Precio de lista</span>
                <strong id="cartListTotal">$0</strong>
              </div>
              <div class="total-line highlight">
                <span>Transferencia (${Math.round(CFG.transferDiscount * 100)}% OFF)</span>
                <strong id="cartTransferTotal">$0</strong>
              </div>
              <div class="total-line">
                <span>${CFG.installments} cuotas sin interés de</span>
                <strong id="cartCuotasTotal">$0</strong>
              </div>
              <div id="cartFreeShipNote" style="font-size: 0.76rem; color: var(--electric); margin: 8px 0 14px;"></div>
              <button class="btn btn-primary btn-full" id="checkoutWaBtn">Finalizar Pedido por WhatsApp</button>
            </div>
          </aside>
        </div>

        <!-- Reel Modal -->
        <div class="backdrop modal-backdrop" id="reelModal" aria-hidden="true">
          <div class="modal-box reel-modal-box" role="dialog" aria-modal="true" aria-label="Reproductor de Reel">
            <button class="close-x" id="closeReelModal" style="position: absolute; top: 8px; right: 14px; z-index: 5;" aria-label="Cerrar">&times;</button>
            <div id="reelModalBody"></div>
          </div>
        </div>

        <!-- Regret Button Modal (Ley Defensa al Consumidor) -->
        <div class="backdrop modal-backdrop" id="regretModal" aria-hidden="true">
          <div class="modal-box" role="dialog" aria-modal="true" aria-label="Botón de arrepentimiento">
            <button class="close-x" id="closeRegretModal" style="position: absolute; top: 14px; right: 18px;" aria-label="Cerrar">&times;</button>
            <span class="eyebrow">Defensa del Consumidor</span>
            <h2 style="font-size: 2.2rem; margin-bottom: 10px;">Botón de Arrepentimiento</h2>
            <p style="font-size: 0.88rem; color: var(--text-soft); margin-bottom: 18px;">
              Tenés hasta 10 días corridos desde la recepción de tu compra para revocarla sin costo (Res. 424/2020). Dejanos tus datos y te respondemos con tu código de gestión.
            </p>
            <form id="regretForm" style="display: flex; flex-direction: column; gap: 12px;">
              <input type="text" required placeholder="Número de pedido o comprobante" style="padding: 11px 14px; border-radius: 8px; background: var(--bg); border: 1px solid var(--border-strong);" />
              <input type="text" required placeholder="Nombre completo" style="padding: 11px 14px; border-radius: 8px; background: var(--bg); border: 1px solid var(--border-strong);" />
              <input type="email" required placeholder="Correo electrónico" style="padding: 11px 14px; border-radius: 8px; background: var(--bg); border: 1px solid var(--border-strong);" />
              <button type="submit" class="btn btn-primary btn-full">Solicitar revocación</button>
            </form>
          </div>
        </div>

        <div class="toast" id="toast"></div>
      `;
    }

    bindShellEvents();
    updateCartUI();
  }

  /* -------------------- TOAST -------------------- */
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  /* -------------------- PRODUCT CARD RENDERER -------------------- */
  function renderProductCard(p) {
    const detailUrl = `producto.html?slug=${encodeURIComponent(p.slug)}`;
    const badgeClass = p.isElectric ? 'badge-electric' : 'badge-orange';
    const cardClass = p.isElectric ? 'product-card electric-card' : 'product-card';
    const swatches = (p.colors || [])
      .slice(0, 4)
      .map((c) => `<span class="swatch-dot" title="${c.name}" style="background:${c.hex}"></span>`)
      .join('');

    return `
      <article class="${cardClass}">
        <a href="${detailUrl}" class="product-media">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          <div class="card-badges">
            <span class="badge badge-dark">${p.brand}</span>
            ${p.badge ? `<span class="badge ${badgeClass}">${p.badge}</span>` : ''}
          </div>
        </a>
        <div class="product-body">
          <div class="product-meta">
            <span>${p.subCategory || p.category}</span>
            <span>${p.wheelSize || ''}</span>
          </div>
          <a href="${detailUrl}" class="product-title">${p.name}</a>
          ${swatches ? `<div class="swatches">${swatches}</div>` : ''}
          <div class="price-block">
            <div class="price-transfer">${formatARS(transferPrice(p.price))}</div>
            <div class="price-transfer-note">con transferencia (${Math.round(CFG.transferDiscount * 100)}% OFF)</div>
            <div class="price-list-line">Lista <strong>${formatARS(p.price)}</strong> · ${CFG.installments} cuotas s/i de <strong>${formatARS(installmentPrice(p.price))}</strong></div>
          </div>
          ${p.stockNote ? `<div class="stock-urgency">${p.stockNote}</div>` : ''}
          <div class="card-actions">
            <a href="${detailUrl}" class="btn btn-outline btn-sm">${p.isElectric ? 'Ver y reservar' : 'Ver opciones'}</a>
            <button class="btn ${p.isElectric ? 'btn-electric' : 'btn-primary'} btn-sm" data-add-id="${p.id}">+ Carrito</button>
          </div>
        </div>
      </article>
    `;
  }

  /* -------------------- REELS RENDERER -------------------- */
  function renderReels(containerId) {
    const mount = document.getElementById(containerId);
    if (!mount || !window.REELS) return;

    mount.innerHTML = window.REELS.map((r) => {
      if (r.status === 'soon') {
        return `
          <div class="reel-card reel-soon">
            <div class="reel-soon-title">${r.soonTitle || 'PRÓXIMAMENTE'}</div>
            <div class="reel-soon-sub">${r.soonSub || 'Nuevo contenido'}</div>
            <div class="reel-progress"><span style="width:${r.progress || 60}%"></span></div>
          </div>
        `;
      }
      return `
        <button class="reel-card" type="button" data-reel-id="${r.id}" aria-label="Ver reel: ${r.title}">
          <img src="${r.cover}" alt="${r.title}" loading="lazy" />
          <div class="reel-overlay">
            <span class="reel-play-btn">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
            </span>
            <div class="reel-title">${r.title}</div>
            <div class="reel-handle">${r.handle}</div>
          </div>
        </button>
      `;
    }).join('');

    mount.querySelectorAll('[data-reel-id]').forEach((btn) => {
      btn.addEventListener('click', () => openReelModal(btn.dataset.reelId));
    });
  }

  function openReelModal(reelId) {
    const r = (window.REELS || []).find((item) => item.id === reelId);
    const modal = document.getElementById('reelModal');
    const body = document.getElementById('reelModalBody');
    if (!r || !modal || !body) return;

    const targetHref = r.productSlug
      ? `producto.html?slug=${encodeURIComponent(r.productSlug)}`
      : r.customHref || CFG.instagramUrl;

    body.innerHTML = `
      <div class="reel-modal-media">
        ${
          r.videoUrl
            ? `<video src="${r.videoUrl}" poster="${r.cover}" controls autoplay playsinline></video>`
            : `<img src="${r.cover}" alt="${r.title}" />`
        }
      </div>
      <div style="padding: 4px 8px 6px;">
        <h3 style="font-size: 1.65rem; margin-bottom: 4px;">${r.title}</h3>
        <p style="font-size: 0.84rem; color: var(--text-soft); margin-bottom: 14px;">${r.caption || ''}</p>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
          <a href="${targetHref}" class="btn btn-primary btn-sm">${r.ctaLabel || 'Ver producto'}</a>
          <a href="${r.igUrl || CFG.instagramUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Ver en Instagram</a>
        </div>
      </div>
    `;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  /* -------------------- CART OPERATIONS -------------------- */
  function addToCart(id, qty = 1, variant = '') {
    const p = window.PRODUCTS.find((item) => item.id === Number(id));
    if (!p) return;
    const key = `${p.id}|${variant}`;
    const existing = cart.find((c) => c.key === key);
    if (existing) existing.qty += qty;
    else cart.push({ key, id: p.id, qty, variant });
    saveCart(cart);
    updateCartUI();
    showToast(`Agregado: ${p.name}`);
  }

  function updateCartQty(key, delta) {
    const item = cart.find((c) => c.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter((c) => c.key !== key);
    saveCart(cart);
    updateCartUI();
  }

  function removeCartItem(key) {
    cart = cart.filter((c) => c.key !== key);
    saveCart(cart);
    updateCartUI();
  }

  function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    const itemsEl = document.getElementById('cartItems');
    const upsellEl = document.getElementById('cartUpsellMount');
    const listEl = document.getElementById('cartListTotal');
    const transEl = document.getElementById('cartTransferTotal');
    const cuotasEl = document.getElementById('cartCuotasTotal');
    const shipNote = document.getElementById('cartFreeShipNote');

    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    if (badge) badge.textContent = totalQty;
    if (!itemsEl) return;

    if (cart.length === 0) {
      itemsEl.innerHTML = `
        <div style="text-align:center; padding: 48px 14px; color: var(--text-muted);">
          <div style="font-size: 2.2rem; margin-bottom: 10px;">🛒</div>
          <p style="font-weight: 700; color: #fff; margin-bottom: 6px;">Tu carrito está vacío</p>
          <p style="font-size: 0.84rem; margin-bottom: 18px;">Elegí una bicicleta, vehículo eléctrico o accesorio para cotizar al instante.</p>
          <a href="tienda.html" class="btn btn-primary btn-sm">Ir a la Tienda</a>
        </div>
      `;
      if (upsellEl) upsellEl.innerHTML = '';
      if (listEl) listEl.textContent = '$0';
      if (transEl) transEl.textContent = '$0';
      if (cuotasEl) cuotasEl.textContent = '$0';
      if (shipNote) shipNote.textContent = '';
      return;
    }

    let listSum = 0;
    itemsEl.innerHTML = cart
      .map((entry) => {
        const p = window.PRODUCTS.find((x) => x.id === entry.id);
        if (!p) return '';
        listSum += p.price * entry.qty;
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}" />
            <div>
              <div class="cart-item-title">${p.name}</div>
              <div class="cart-item-sub">${entry.variant ? entry.variant + ' · ' : ''}${formatARS(transferPrice(p.price))} transf.</div>
              <div class="cart-qty">
                <button type="button" data-qty-key="${entry.key}" data-delta="-1">-</button>
                <span>${entry.qty}</span>
                <button type="button" data-qty-key="${entry.key}" data-delta="1">+</button>
              </div>
            </div>
            <button type="button" data-remove-key="${entry.key}" style="color:#f87171; font-size:0.76rem; font-weight:700;">Quitar</button>
          </div>
        `;
      })
      .join('');

    // Upsell combo suggestion if kit is not in cart
    const hasKit = cart.some((c) => c.id === 11);
    if (upsellEl) {
      upsellEl.innerHTML = hasKit
        ? ''
        : `
          <div class="cart-upsell">
            <div>
              <strong style="color:#fff;">Completá tu salida</strong><br/>
              Sumá Kit Casco + Guantes + Luces USB
            </div>
            <button class="btn btn-primary btn-sm" id="addUpsellBtn">+ Sumar</button>
          </div>
        `;
      const ub = document.getElementById('addUpsellBtn');
      if (ub) ub.addEventListener('click', () => addToCart(11, 1, 'Combo'));
    }

    itemsEl.querySelectorAll('[data-qty-key]').forEach((b) => {
      b.addEventListener('click', () => updateCartQty(b.dataset.qtyKey, Number(b.dataset.delta)));
    });
    itemsEl.querySelectorAll('[data-remove-key]').forEach((b) => {
      b.addEventListener('click', () => removeCartItem(b.dataset.removeKey));
    });

    if (listEl) listEl.textContent = formatARS(listSum);
    if (transEl) transEl.textContent = formatARS(transferPrice(listSum));
    if (cuotasEl) cuotasEl.textContent = formatARS(installmentPrice(listSum));
    if (shipNote) {
      shipNote.textContent =
        listSum >= CFG.freeShippingThreshold
          ? '✓ Calificás para envío bonificado en accesorios.'
          : `Sumá ${formatARS(CFG.freeShippingThreshold - listSum)} más para envío bonificado en accesorios.`;
    }
  }

  function openCart() {
    const bd = document.getElementById('cartBackdrop');
    if (bd) {
      bd.classList.add('open');
      bd.setAttribute('aria-hidden', 'false');
    }
  }

  function closeCart() {
    const bd = document.getElementById('cartBackdrop');
    if (bd) {
      bd.classList.remove('open');
      bd.setAttribute('aria-hidden', 'true');
    }
  }

  /* -------------------- EVENTS -------------------- */
  function bindShellEvents() {
    const toggleSearch = document.getElementById('toggleSearchBtn');
    const searchPanel = document.getElementById('searchPanel');
    const searchForm = document.getElementById('globalSearchForm');
    const searchInput = document.getElementById('globalSearchInput');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const openCartBtn = document.getElementById('openCartBtn');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartBackdrop = document.getElementById('cartBackdrop');
    const checkoutWaBtn = document.getElementById('checkoutWaBtn');
    const closeReel = document.getElementById('closeReelModal');
    const reelModal = document.getElementById('reelModal');
    const openRegret = document.getElementById('openRegretBtn');
    const closeRegret = document.getElementById('closeRegretModal');
    const regretModal = document.getElementById('regretModal');
    const regretForm = document.getElementById('regretForm');

    if (toggleSearch && searchPanel) {
      toggleSearch.addEventListener('click', () => {
        searchPanel.classList.toggle('open');
        if (searchPanel.classList.contains('open') && searchInput) searchInput.focus();
      });
    }

    if (searchForm && searchInput) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = searchInput.value.trim();
        location.href = q ? `tienda.html?q=${encodeURIComponent(q)}` : 'tienda.html';
      });
    }

    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener('click', () => mobileNav.classList.toggle('open'));
    }

    if (openCartBtn) openCartBtn.addEventListener('click', openCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    if (cartBackdrop) {
      cartBackdrop.addEventListener('click', (e) => {
        if (e.target === cartBackdrop) closeCart();
      });
    }

    if (checkoutWaBtn) {
      checkoutWaBtn.addEventListener('click', () => {
        if (!cart.length) {
          showToast('Agregá al menos un producto al carrito');
          return;
        }
        window.open(CFG.whatsappUrl, '_blank', 'noopener');
        showToast('Abriendo WhatsApp de Delta Bikes...');
      });
    }

    if (closeReel && reelModal) {
      closeReel.addEventListener('click', () => {
        reelModal.classList.remove('open');
        document.getElementById('reelModalBody').innerHTML = '';
      });
      reelModal.addEventListener('click', (e) => {
        if (e.target === reelModal) {
          reelModal.classList.remove('open');
          document.getElementById('reelModalBody').innerHTML = '';
        }
      });
    }

    if (openRegret && regretModal) {
      openRegret.addEventListener('click', () => regretModal.classList.add('open'));
    }
    if (closeRegret && regretModal) {
      closeRegret.addEventListener('click', () => regretModal.classList.remove('open'));
      regretModal.addEventListener('click', (e) => {
        if (e.target === regretModal) regretModal.classList.remove('open');
      });
    }
    if (regretForm && regretModal) {
      regretForm.addEventListener('submit', (e) => {
        e.preventDefault();
        regretModal.classList.remove('open');
        regretForm.reset();
        showToast('Solicitud registrada (demo). Te contactamos por email.');
      });
    }

    // Delegated add-to-cart
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-id]');
      if (!btn) return;
      addToCart(btn.dataset.addId, 1, btn.dataset.variant || '');
    });

    // Global Escape key to close any open modal or drawer
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      document.querySelectorAll('.backdrop.open').forEach((el) => {
        el.classList.remove('open');
        el.setAttribute('aria-hidden', 'true');
      });
      const rmb = document.getElementById('reelModalBody');
      if (rmb) rmb.innerHTML = '';
    });
  }

  /* -------------------- SHIPPING HELPER -------------------- */
  function estimateShipping(cpRaw) {
    const cp = (cpRaw || '').trim();
    if (!cp || cp.length < 4) return 'Ingresá un código postal argentino válido (ej. 4220 o 1425).';
    if (cp.startsWith('4220')) return '✓ Retiro sin cargo en Termas de Río Hondo o envío en el día.';
    if (cp.startsWith('42')) return '✓ Envío en Santiago del Estero: 24–48 hs hábiles ($9.500 aprox. repuestos / expreso bicis).';
    return `✓ Envío nacional asegurado a CP ${cp} por Andreani / Vía Cargo / Correo Argentino (3 a 6 días hábiles).`;
  }

  window.DELTA = {
    formatARS,
    transferPrice,
    installmentPrice,
    qrPrice,
    depositPrice,
    renderShell,
    renderProductCard,
    renderReels,
    addToCart,
    openCart,
    showToast,
    estimateShipping
  };

  document.addEventListener('DOMContentLoaded', renderShell);
})();
