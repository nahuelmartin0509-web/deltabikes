const PRODUCTS = [
  {
    id: 1,
    name: 'Bicicleta MTB Nordic X3.0 R29 (Negro / Flúor)',
    category: 'Bicicletas',
    price: 489900,
    badge: '6 Cuotas S/I',
    image: 'CATALOGO/SaveClip.App_476347917_1150125873270883_7291584996204525789_n.jpg',
    short: 'Cuadro de aluminio liviano, rodado 29, 21 velocidades y frenos a disco mecánicos.',
    specs: [
      'Rodado 29 con cubiertas MTB de alto agarre',
      'Cuadro de aluminio Nordic X3.0 con cableado interno',
      'Transmisión de 21 velocidades SLP',
      'Horquilla con suspensión delantera',
      'Frenos a disco mecánicos delantero y trasero'
    ]
  },
  {
    id: 2,
    name: 'Bicicleta MTB Nordic X3.0 R29 (Blanco / Rojo)',
    category: 'Bicicletas',
    price: 489900,
    badge: 'Más Vendida',
    image: 'CATALOGO/SaveClip.App_476923727_1150125929937544_8431805859247239153_n.jpg',
    short: 'Edición Blanco Perlado. Ideal para ciudad, ripio y senderos con máxima estabilidad.',
    specs: [
      'Rodado 29 con llantas doble pared de aluminio',
      'Cuadro de aluminio hidroformado talle M / L',
      '21 velocidades con cambios indexados',
      'Suspensión delantera de largo recorrido',
      'Entrega calibrada y lista para rodar'
    ]
  },
  {
    id: 3,
    name: 'Moto Eléctrica Urbana SK8 / Keen',
    category: 'Motos Eléctricas',
    price: 1150000,
    badge: 'Cero Nafta ⚡',
    image: 'CATALOGO/SaveClip.App_502613006_18156068191367764_7778396831417020343_n.jpg',
    short: 'Movilidad 100% eléctrica con canasto delantero, espejos, luces LED y asiento doble.',
    specs: [
      'Motor eléctrico silencioso de bajo consumo',
      'Autonomía urbana de hasta 45 km por carga',
      'Canasto delantero metálico + respaldo trasero',
      'Iluminación LED completa, guiños y bocina',
      'Disponible en color Negro y Rojo'
    ]
  },
  {
    id: 4,
    name: 'Monopatín Eléctrico Delta Pro 500W',
    category: 'Monopatines',
    price: 649000,
    badge: 'Plegable',
    image: 'CATALOGO/monopatin-electrico-delta.jpg',
    short: 'Compacto, plegable en 3 segundos y con batería de litio de carga rápida.',
    specs: [
      'Motor brushless 500W (hasta 32 km/h)',
      'Autonomía de 35 a 40 km según terreno',
      'Ruedas antipinchazos de 10 pulgadas',
      'Display digital con 3 modos de conducción',
      'Freno a disco trasero + freno regenerativo'
    ]
  },
  {
    id: 5,
    name: 'Triciclo Eléctrico Cargo & Paseo',
    category: 'Triciclos Eléctricos',
    price: 1480000,
    badge: 'Estabilidad Total',
    image: 'CATALOGO/triciclo-electrico-delta.jpg',
    short: 'Máximo confort y equilibrio en 3 ruedas con amplio canasto trasero y marcha atrás.',
    specs: [
      'Motor 650W con diferencial trasero y reversa',
      'Asiento ergonómico acolchado con respaldo',
      'Amplia cesta trasera portaobjetos',
      'Suspensión reforzada y freno de estacionamiento',
      'Ideal para ciudad, paseos y compras diarias'
    ]
  },
  {
    id: 6,
    name: 'Kit Seguridad MTB: Casco + Guantes + Luces LED',
    category: 'Accesorios',
    price: 84900,
    badge: 'Combo Promo',
    image: 'CATALOGO/kit-casco-guantes-luces.jpg',
    short: 'Combo completo para salir equipado: casco ventilado, guantes antideslizantes y luces USB.',
    specs: [
      'Casco MTB In-Mold regulable con visera',
      'Guantes cortos acolchados con gel antideslizante',
      'Set de luz delantera y trasera recargables por USB',
      'Compatible con bicicletas, monopatines y motos',
      'Envío gratis en compras superiores a $120.000'
    ]
  }
];

const state = {
  category: 'Todos',
  search: '',
  sort: 'featured',
  cart: JSON.parse(localStorage.getItem('delta_bikes_cart') || '[]')
};

const formatARS = (num) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0
  }).format(num);

const productsGrid = document.getElementById('productsGrid');
const resultsCount = document.getElementById('resultsCount');
const clearFiltersBtn = document.getElementById('clearFiltersBtn');
const filterPills = document.querySelectorAll('.pill');
const sortSelect = document.getElementById('sortSelect');
const headerSearch = document.getElementById('headerSearch');
const cartBadge = document.getElementById('cartBadge');
const cartDrawerBackdrop = document.getElementById('cartDrawerBackdrop');
const cartItemsEl = document.getElementById('cartItems');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const cartTransferEl = document.getElementById('cartTransfer');
const cartCuotasEl = document.getElementById('cartCuotas');
const productModal = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');
const toastEl = document.getElementById('toast');

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

function getFilteredProducts() {
  let list = PRODUCTS.filter((p) => {
    const matchCat = state.category === 'Todos' || p.category === state.category;
    const q = state.search.trim().toLowerCase();
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.short.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (state.sort === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  }
  return list;
}

function renderProducts() {
  const list = getFilteredProducts();
  resultsCount.textContent = `Mostrando ${list.length} ${list.length === 1 ? 'producto' : 'productos'}`;
  clearFiltersBtn.classList.toggle('hidden', state.category === 'Todos' && !state.search.trim());

  if (list.length === 0) {
    productsGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; background: #fff; border-radius: 14px; border: 1px solid #e5e7eb;">
        <h3 style="margin-bottom: 8px;">No encontramos productos con ese criterio</h3>
        <p style="color: #6b7280; margin-bottom: 16px;">Probá limpiando los filtros o escribiendo otra búsqueda.</p>
        <button class="btn btn-primary" onclick="resetFilters()">Ver todo el catálogo</button>
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = list
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-media">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          <span class="product-tag">${p.category}</span>
          ${p.badge ? `<span class="product-badge-promo">${p.badge}</span>` : ''}
        </div>
        <div class="product-body">
          <h3 class="product-title">${p.name}</h3>
          <p class="product-short">${p.short}</p>
          <div class="product-pricing">
            <div class="price-main">${formatARS(p.price)}</div>
            <div class="price-cuotas">6 cuotas sin interés de ${formatARS(Math.round(p.price / 6))}</div>
          </div>
          <div class="product-actions">
            <button class="btn-card-outline" onclick="openProductModal(${p.id})">Ver detalle</button>
            <button class="btn-card-add" onclick="addToCart(${p.id})">Agregar</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

function setCategory(cat) {
  state.category = cat;
  filterPills.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === cat);
  });
  renderProducts();
}

window.resetFilters = function () {
  state.category = 'Todos';
  state.search = '';
  headerSearch.value = '';
  sortSelect.value = 'featured';
  state.sort = 'featured';
  setCategory('Todos');
};

filterPills.forEach((btn) => {
  btn.addEventListener('click', () => setCategory(btn.dataset.filter));
});

document.querySelectorAll('[data-category], [data-footer-cat]').forEach((el) => {
  el.addEventListener('click', () => {
    const cat = el.dataset.category || el.dataset.footerCat;
    setCategory(cat);
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
  });
});

headerSearch.addEventListener('input', (e) => {
  state.search = e.target.value;
  renderProducts();
});

sortSelect.addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderProducts();
});

clearFiltersBtn.addEventListener('click', window.resetFilters);

// Modal Logic
window.openProductModal = function (id) {
  const p = PRODUCTS.find((item) => item.id === id);
  if (!p) return;

  modalBody.innerHTML = `
    <div class="modal-body-grid">
      <img src="${p.image}" alt="${p.name}" class="modal-img" />
      <div>
        <span class="eyebrow">${p.category}</span>
        <h2 id="modalTitle" style="font-size: 1.6rem; margin-bottom: 10px;">${p.name}</h2>
        <div class="price-main" style="margin-bottom: 4px;">${formatARS(p.price)}</div>
        <div class="price-cuotas" style="margin-bottom: 14px;">
          6 cuotas sin interés de ${formatARS(Math.round(p.price / 6))} • 10% OFF transf: ${formatARS(Math.round(p.price * 0.9))}
        </div>
        <p style="color: #4b5563; font-size: 0.94rem;">${p.short}</p>
        <ul class="modal-specs">
          ${p.specs.map((s) => `<li>${s}</li>`).join('')}
        </ul>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <button class="btn btn-primary" style="flex: 1;" onclick="addToCart(${p.id}); closeModal();">
            Agregar al carrito
          </button>
          <a href="https://wa.me/message/T2E2MSMTSZFHD1" target="_blank" rel="noopener" class="btn btn-accent">
            Consultar
          </a>
        </div>
      </div>
    </div>
  `;

  productModal.classList.add('open');
  productModal.setAttribute('aria-hidden', 'false');
};

window.closeModal = function () {
  productModal.classList.remove('open');
  productModal.setAttribute('aria-hidden', 'true');
};

document.getElementById('closeModalBtn').addEventListener('click', window.closeModal);
productModal.addEventListener('click', (e) => {
  if (e.target === productModal) window.closeModal();
});

// Cart Logic
function saveCart() {
  localStorage.setItem('delta_bikes_cart', JSON.stringify(state.cart));
}

window.addToCart = function (id) {
  const existing = state.cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast('Producto agregado al carrito');
};

window.updateQty = function (id, delta) {
  const item = state.cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== id);
  }
  saveCart();
  renderCart();
};

window.removeFromCart = function (id) {
  state.cart = state.cart.filter((i) => i.id !== id);
  saveCart();
  renderCart();
};

function renderCart() {
  const totalItems = state.cart.reduce((sum, i) => sum + i.qty, 0);
  cartBadge.textContent = totalItems;

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div style="text-align: center; padding: 40px 10px; color: #6b7280;">
        <p style="font-size: 2rem; margin-bottom: 8px;">🛒</p>
        <p style="font-weight: 600;">Tu carrito está vacío</p>
        <p style="font-size: 0.85rem; margin-top: 4px;">Agregá bicicletas, vehículos eléctricos o accesorios para cotizar tu compra.</p>
      </div>
    `;
    cartSubtotalEl.textContent = '$0';
    cartTransferEl.textContent = '$0';
    cartCuotasEl.textContent = '$0';
    return;
  }

  let subtotal = 0;
  cartItemsEl.innerHTML = state.cart
    .map((entry) => {
      const p = PRODUCTS.find((prod) => prod.id === entry.id);
      if (!p) return '';
      subtotal += p.price * entry.qty;
      return `
        <div class="cart-item">
          <img src="${p.image}" alt="${p.name}" />
          <div>
            <div class="cart-item-title">${p.name}</div>
            <div class="cart-item-price">${formatARS(p.price)} c/u</div>
            <div class="qty-controls">
              <button class="qty-btn" onclick="updateQty(${p.id}, -1)">-</button>
              <span>${entry.qty}</span>
              <button class="qty-btn" onclick="updateQty(${p.id}, 1)">+</button>
            </div>
          </div>
          <button class="cart-remove" onclick="removeFromCart(${p.id})">Quitar</button>
        </div>
      `;
    })
    .join('');

  cartSubtotalEl.textContent = formatARS(subtotal);
  cartTransferEl.textContent = formatARS(Math.round(subtotal * 0.9));
  cartCuotasEl.textContent = formatARS(Math.round(subtotal / 6));
}

function openCart() {
  cartDrawerBackdrop.classList.add('open');
  cartDrawerBackdrop.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  cartDrawerBackdrop.classList.remove('open');
  cartDrawerBackdrop.setAttribute('aria-hidden', 'true');
}

document.getElementById('openCartBtn').addEventListener('click', openCart);
document.getElementById('closeCartBtn').addEventListener('click', closeCart);
cartDrawerBackdrop.addEventListener('click', (e) => {
  if (e.target === cartDrawerBackdrop) closeCart();
});

// Shipping estimator
document.getElementById('calcShippingBtn').addEventListener('click', () => {
  const cp = document.getElementById('postalCodeInput').value.trim();
  const out = document.getElementById('shippingResult');
  if (!cp) {
    out.textContent = 'Ingresá un código postal válido.';
    return;
  }
  if (cp.startsWith('4220')) {
    out.textContent = '✓ Retiro sin cargo en Termas de Río Hondo o envío en el día.';
  } else {
    out.textContent = `✓ Envío asegurado a CP ${cp} en 3 a 5 días hábiles ($18.500 aprox. o gratis en accesorios > $120.000).`;
  }
});

// WhatsApp Checkout
document.getElementById('checkoutWhatsappBtn').addEventListener('click', () => {
  if (state.cart.length === 0) {
    showToast('Agregá al menos un producto al carrito');
    return;
  }
  window.open('https://wa.me/message/T2E2MSMTSZFHD1', '_blank', 'noopener');
  showToast('Redirigiendo a WhatsApp de Delta Bikes...');
});

// Mobile Menu
const mainNav = document.getElementById('mainNav');
document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

// Init
renderProducts();
renderCart();
