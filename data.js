/* =====================================================================
   DELTA BIKES — Catálogo Central, Marcas, Aventuras y Entregas
   Para agregar productos, marcas o cambiar precios/descuentos, editá solo
   este archivo. Todo el sitio (Inicio, Tienda, Eléctrica, Accesorios y
   Ficha de Producto) se actualiza automáticamente.
   ===================================================================== */

window.STORE_CONFIG = {
  brandName: 'Delta Bikes',
  city: 'Termas de Río Hondo',
  province: 'Santiago del Estero',
  address: 'Zona Centro, Termas de Río Hondo, Sgo. del Estero',
  hours: 'Lun a Sáb: 9:00 a 13:00 y 17:00 a 21:00 hs',
  whatsappUrl: 'https://wa.me/message/T2E2MSMTSZFHD1',
  instagramUrl: 'https://www.instagram.com/deltabikess/',
  instagramHandle: '@deltabikess',
  email: 'consultas@deltabikes.com.ar',
  transferDiscount: 0.15,       // 15% OFF con transferencia o depósito
  installments: 6,              // 6 cuotas sin interés
  qrSurcharge: 0.20,            // +20% sobre transferencia para pago con QR
  depositPercent: 0.30,         // 30% seña para reservar vehículos eléctricos
  freeShippingThreshold: 180000 // Envío gratis en accesorios superando $180.000
};

window.BRANDS = [
  {
    name: 'Venzo',
    slug: 'Venzo',
    tagline: 'MTB & Competición',
    style: 'italic-bold',
    logo: '' // Opcional: 'MARCAS/venzo.png'
  },
  {
    name: 'Volta',
    slug: 'Volta',
    tagline: 'Urban & E-Bikes',
    style: 'geometric',
    logo: '' // Opcional: 'MARCAS/volta.png'
  },
  {
    name: 'Zion',
    slug: 'Zion',
    tagline: 'BMX & Habilidad',
    style: 'sharp',
    logo: '' // Opcional: 'MARCAS/zion.png'
  },
  {
    name: 'Raleigh',
    slug: 'Raleigh',
    tagline: 'Clásicos & Trail',
    style: 'classic',
    logo: '' // Opcional: 'MARCAS/raleigh.png'
  },
  {
    name: 'Nordic',
    slug: 'Nordic',
    tagline: 'Stock en Local',
    style: 'condensed',
    logo: '' // Opcional: 'MARCAS/nordic.png'
  }
];

window.ADVENTURES = [
  {
    slug: 'Aventura',
    title: 'Aventura',
    eyebrow: 'MTB • Trail • Ripio',
    desc: 'Dominá senderos, tierra y montaña con suspensión y frenos a disco.',
    image: 'AVENTURA/aventura.jpg',
    accent: 'orange',
    href: 'tienda.html?estilo=Aventura'
  },
  {
    slug: 'Ciudad',
    title: 'Ciudad',
    eyebrow: 'Urbana • Paseo • Diario',
    desc: 'Movete liviano, ágil y cómodo por la ciudad o la costanera.',
    image: 'AVENTURA/ciudad.jpg',
    accent: 'amber',
    href: 'tienda.html?estilo=Ciudad'
  },
  {
    slug: 'Eléctrico',
    title: 'Eléctrico',
    eyebrow: 'Motos • E-Bikes • Monopatines',
    desc: 'Cero nafta, silencioso y con autonomía para todo el día.',
    image: 'AVENTURA/electrico.jpg',
    accent: 'cyan',
    href: 'electrica.html'
  },
  {
    slug: 'Habilidad',
    title: 'Habilidad',
    eyebrow: 'BMX • Stunt • Freestyle',
    desc: 'Geometría ágil, cuadros reforzados y control total para trucos.',
    image: 'CATALOGO/bici-zion-bmx.jpg',
    accent: 'orange',
    href: 'tienda.html?estilo=Habilidad'
  }
];

window.ACCESSORY_SUBCATEGORIES = [
  {
    slug: 'Cascos',
    title: 'Cascos & Protección',
    image: 'CATALOGO/kit-casco-guantes-luces.jpg',
    href: 'accesorios.html?sub=Cascos'
  },
  {
    slug: 'Luces',
    title: 'Luces LED USB',
    image: 'CATALOGO/acc-luces-led.jpg',
    href: 'accesorios.html?sub=Luces'
  },
  {
    slug: 'Seguridad',
    title: 'Candados & Seguridad',
    image: 'CATALOGO/acc-candado-ulock.jpg',
    href: 'accesorios.html?sub=Seguridad'
  },
  {
    slug: 'Herramientas',
    title: 'Infladores & Taller',
    image: 'CATALOGO/acc-inflador-kit.jpg',
    href: 'accesorios.html?sub=Herramientas'
  },
  {
    slug: 'Cubiertas',
    title: 'Cubiertas & Cámaras',
    image: 'BANNERS/banner-accesorios.jpg',
    href: 'accesorios.html?sub=Cubiertas'
  }
];

window.DELIVERIES = [
  {
    image: 'CATALOGO/SaveClip.App_476347917_1150125873270883_7291584996204525789_n.jpg',
    label: 'Entregada en el local · Termas',
    product: 'Nordic X3.0 R29 Negro/Flúor',
    date: 'Lista en showroom',
    igUrl: 'https://www.instagram.com/deltabikess/'
  },
  {
    image: 'CATALOGO/SaveClip.App_502613006_18156068191367764_7778396831417020343_n.jpg',
    label: 'Salida lista · Movilidad Eléctrica',
    product: 'Moto Eléctrica Urbana SK8',
    date: 'Termas de Río Hondo',
    igUrl: 'https://www.instagram.com/deltabikess/'
  },
  {
    image: 'CATALOGO/SaveClip.App_476923727_1150125929937544_8431805859247239153_n.jpg',
    label: 'Entrega calibrada · Showroom',
    product: 'Nordic X3.0 R29 Blanco/Rojo',
    date: 'Diciembre 2026',
    igUrl: 'https://www.instagram.com/deltabikess/'
  }
];

window.PRODUCTS = [
  {
    id: 1,
    slug: 'venzo-loki-evo-r29',
    name: 'Venzo Loki Evo R29 21V',
    brand: 'Venzo',
    category: 'Bicicletas',
    styles: ['Aventura'],
    wheelSize: 'R29',
    price: 650000,
    badge: 'Nuevo Modelo',
    stockNote: '¡Solo quedan 2 en stock!',
    featured: true,
    isElectric: false,
    isNew: true,
    colors: [
      { name: 'Negro / Naranja', hex: '#ff5a00' },
      { name: 'Azul Mate', hex: '#2563eb' },
      { name: 'Negro Full', hex: '#18181b' }
    ],
    sizes: [
      { label: 'S', inStock: true },
      { label: 'M', inStock: true },
      { label: 'L', inStock: true },
      { label: 'XL', inStock: false }
    ],
    image: 'CATALOGO/bici-venzo-mtb.jpg',
    gallery: [
      'CATALOGO/bici-venzo-mtb.jpg',
      'AVENTURA/aventura.jpg',
      'BANNER SERVICES/SaveClip.App_538860193_1337368561213279_485948798962770984_n.jpg_876ca2d0 (1).jpg'
    ],
    short: 'Cuadro aluminio 6061 hidroformado, transmisión Shimano 21V y frenos a disco hidráulicos.',
    description: 'La Venzo Loki Evo R29 combina geometría deportiva y componentes confiables para quienes buscan subir de nivel en senderos, tierra y ruta. Se entrega armada, calibrada y lista para rodar desde nuestro taller en Termas de Río Hondo o embalada con envío asegurado a todo el país.',
    specs: [
      ['Cuadro', 'Aluminio 6061 hidroformado con cableado interno'],
      ['Rodado', '29" con llantas doble pared de aluminio'],
      ['Transmisión', 'Shimano Tourney 21 velocidades (3x7)'],
      ['Horquilla', 'Suspensión delantera con regulación y bloqueo'],
      ['Frenos', 'Disco hidráulico 160 mm delantero y trasero'],
      ['Cubiertas', 'MTB 29x2.20 de alto agarre']
    ]
  },
  {
    id: 2,
    slug: 'volta-viggo-urbana-r28',
    name: 'Volta Viggo Urbana R28 8V',
    brand: 'Volta',
    category: 'Bicicletas',
    styles: ['Ciudad'],
    wheelSize: 'R28',
    price: 720000,
    badge: 'Urbana Top',
    stockNote: 'Stock disponible',
    featured: true,
    isElectric: false,
    colors: [
      { name: 'Grafito / Teal', hex: '#0d9488' },
      { name: 'Negro Mate', hex: '#27272a' }
    ],
    sizes: [
      { label: 'S', inStock: true },
      { label: 'M', inStock: true },
      { label: 'L', inStock: true }
    ],
    image: 'CATALOGO/bici-volta-urbana.jpg',
    gallery: [
      'CATALOGO/bici-volta-urbana.jpg',
      'AVENTURA/ciudad.jpg'
    ],
    short: 'Híbrida rápida y minimalista para moverte en ciudad con postura ergonómica.',
    description: 'Diseñada para desplazamientos diarios y paseos largos por asfalto o costanera. Cuadro liviano de aluminio, cubiertas lisas de baja resistencia y frenos a disco precisos para frenar bajo cualquier clima.',
    specs: [
      ['Cuadro', 'Aluminio ultraliviano geometría urbana'],
      ['Rodado', '28" / 700x38c rodado rápido'],
      ['Transmisión', 'Shimano Altus 8 velocidades'],
      ['Frenos', 'Disco hidráulico'],
      ['Peso aprox.', '12,4 kg']
    ]
  },
  {
    id: 3,
    slug: 'zion-street-pro-bmx-r20',
    name: 'Zion Street Pro BMX R20',
    brand: 'Zion',
    category: 'Bicicletas',
    styles: ['Habilidad'],
    wheelSize: 'R20',
    price: 540000,
    badge: 'Freestyle',
    stockNote: '¡Última unidad!',
    featured: true,
    isElectric: false,
    colors: [
      { name: 'Negro / Cromo', hex: '#d4d4d8' },
      { name: 'Negro / Naranja', hex: '#ff5a00' }
    ],
    sizes: [
      { label: '20.5"', inStock: true },
      { label: '21"', inStock: false }
    ],
    image: 'CATALOGO/bici-zion-bmx.jpg',
    gallery: [
      'CATALOGO/bici-zion-bmx.jpg'
    ],
    short: 'Cuadro reforzado para street y skatepark, mazas a rulemanes y pegs incluidos.',
    description: 'Pensada para saltos, manuales, grind y trucos urbanos. La Zion Street Pro trae palancas 3 piezas en Cr-Mo, cubierta ancha de calle y dirección integrada para máxima resistencia.',
    specs: [
      ['Cuadro', 'Acero Hi-Ten / refuerzos en caja y frente'],
      ['Rodado', '20" con aros doble pared'],
      ['Palancas', '3 piezas tubulares Cr-Mo'],
      ['Mazas', 'Driver 9T a rulemanes sellados'],
      ['Extras', 'Incluye par de pegs de acero']
    ]
  },
  {
    id: 4,
    slug: 'raleigh-mojave-2-r29',
    name: 'Raleigh Mojave 2.0 R29 21V',
    brand: 'Raleigh',
    category: 'Bicicletas',
    styles: ['Aventura', 'Ciudad'],
    wheelSize: 'R29',
    price: 685000,
    badge: 'Clásica',
    stockNote: 'Stock disponible',
    featured: true,
    isElectric: false,
    colors: [
      { name: 'Azul Acero', hex: '#1d4ed8' },
      { name: 'Gris Plata', hex: '#9ca3af' }
    ],
    sizes: [
      { label: 'S', inStock: true },
      { label: 'M', inStock: true },
      { label: 'L', inStock: true },
      { label: 'XL', inStock: true }
    ],
    image: 'BANNER PRINCIPAL/Diseño_web_de_banner_profesional_76fc5fad.jpg',
    gallery: [
      'BANNER PRINCIPAL/Diseño_web_de_banner_profesional_76fc5fad.jpg',
      'AVENTURA/aventura.jpg'
    ],
    short: 'La clásica MTB todo terreno con excelente reventa y durabilidad comprobada.',
    description: 'Raleigh Mojave 2.0 es el estándar argentino de polivalencia: rinde igual de bien en caminos rurales de ripio como en el uso urbano diario. Respaldo de repuestos y service garantizado.',
    specs: [
      ['Cuadro', 'Aluminio Raleigh hidroformado'],
      ['Rodado', '29"'],
      ['Transmisión', 'Shimano 21 velocidades'],
      ['Horquilla', 'Suspensión Suntour con regulación'],
      ['Frenos', 'Disco mecánico']
    ]
  },
  {
    id: 5,
    slug: 'nordic-x30-r29-negro-fluor',
    name: 'Nordic X3.0 R29 (Negro / Flúor)',
    brand: 'Nordic',
    category: 'Bicicletas',
    styles: ['Aventura'],
    wheelSize: 'R29',
    price: 489900,
    badge: 'Stock en Local',
    stockNote: 'Entrega inmediata',
    featured: true,
    isElectric: false,
    colors: [
      { name: 'Negro / Flúor', hex: '#bef264' },
      { name: 'Blanco / Rojo', hex: '#ef4444' }
    ],
    sizes: [
      { label: 'M', inStock: true },
      { label: 'L', inStock: true }
    ],
    image: 'CATALOGO/SaveClip.App_476347917_1150125873270883_7291584996204525789_n.jpg',
    gallery: [
      'CATALOGO/SaveClip.App_476347917_1150125873270883_7291584996204525789_n.jpg',
      'CATALOGO/SaveClip.App_476923727_1150125929937544_8431805859247239153_n.jpg'
    ],
    short: 'Relación precio-calidad imbatible en rodado 29 con frenos a disco y 21 velocidades.',
    description: 'Unidad real exhibida en nuestro salón de Termas de Río Hondo. Lista para salir andando hoy mismo o ser despachada en caja a todo el país.',
    specs: [
      ['Cuadro', 'Aluminio Nordic X3.0'],
      ['Rodado', '29" con cubiertas MTB'],
      ['Transmisión', '21 velocidades SLP'],
      ['Horquilla', 'Suspensión delantera'],
      ['Frenos', 'Disco mecánico delantero y trasero']
    ]
  },
  {
    id: 6,
    slug: 'nordic-x30-r29-blanco-rojo',
    name: 'Nordic X3.0 R29 (Blanco / Rojo)',
    brand: 'Nordic',
    category: 'Bicicletas',
    styles: ['Ciudad', 'Aventura'],
    wheelSize: 'R29',
    price: 489900,
    badge: 'Más Vendida',
    stockNote: 'Entrega inmediata',
    featured: false,
    isElectric: false,
    colors: [
      { name: 'Blanco / Rojo', hex: '#f8fafc' },
      { name: 'Negro / Flúor', hex: '#bef264' }
    ],
    sizes: [
      { label: 'S', inStock: true },
      { label: 'M', inStock: true },
      { label: 'L', inStock: false }
    ],
    image: 'CATALOGO/SaveClip.App_476923727_1150125929937544_8431805859247239153_n.jpg',
    gallery: [
      'CATALOGO/SaveClip.App_476923727_1150125929937544_8431805859247239153_n.jpg',
      'CATALOGO/SaveClip.App_476347917_1150125873270883_7291584996204525789_n.jpg'
    ],
    short: 'Edición Blanco Perlado. Ideal para ciudad, paseos y caminos de ripio.',
    description: 'Misma confiabilidad de la línea Nordic X3.0 en una estética limpia y llamativa. Se entrega con revisión de ajuste y garantía escrita.',
    specs: [
      ['Cuadro', 'Aluminio hidroformado Nordic X3.0'],
      ['Rodado', '29" llantas doble pared'],
      ['Transmisión', '21 velocidades indexadas'],
      ['Frenos', 'Disco mecánico'],
      ['Uso recomendado', 'Ciudad / Ripio liviano']
    ]
  },

  /* ================= MOVILIDAD ELÉCTRICA ================= */
  {
    id: 7,
    slug: 'moto-electrica-sk8-keen',
    name: 'Moto Eléctrica Urbana SK8 / Keen',
    brand: 'Delta Bikes',
    category: 'Movilidad Eléctrica',
    subCategory: 'Motos Eléctricas',
    styles: ['Eléctrico', 'Ciudad'],
    wheelSize: 'Eléctrico',
    price: 1150000,
    badge: 'Cero Nafta ⚡',
    stockNote: '¡Reservá con 30% de seña!',
    featured: true,
    isElectric: true,
    electricSpecs: {
      tipo: 'Moto / Bici-Moto',
      autonomia: 'Hasta 45 km',
      velocidad: '35 km/h',
      carga: '6–7 hs',
      potencia: '500W',
      pesoMax: '120 kg',
      licencia: 'No requiere'
    },
    colors: [
      { name: 'Negro Brillante', hex: '#111827' },
      { name: 'Rojo Intenso', hex: '#dc2626' }
    ],
    sizes: [{ label: 'Único', inStock: true }],
    image: 'CATALOGO/SaveClip.App_502613006_18156068191367764_7778396831417020343_n.jpg',
    gallery: [
      'CATALOGO/SaveClip.App_502613006_18156068191367764_7778396831417020343_n.jpg',
      'AVENTURA/electrico.jpg'
    ],
    short: 'Asiento doble con respaldo, canasto metálico, luces LED, guiños y bocina. Foto real.',
    description: 'La opción más práctica para moverte en Termas de Río Hondo y cualquier ciudad sin gastar en combustible. Se carga en cualquier enchufe hogareño de 220V e incluye espejos, canasto delantero y respaldo trasero.',
    specs: [
      ['Motor', 'Electric brushless 500W silencioso'],
      ['Autonomía', 'Hasta 45 km por carga'],
      ['Velocidad Máx.', '35 km/h'],
      ['Tiempo de carga', '6 a 7 hs en toma 220V'],
      ['Equipamiento', 'Canasto, espejos, doble asiento, luces LED y alarma'],
      ['Garantía', 'Service y repuestos en Delta Bikes']
    ]
  },
  {
    id: 8,
    slug: 'ebike-volta-trail-350w',
    name: 'Bicicleta Eléctrica Volta E-Trail 350W',
    brand: 'Volta',
    category: 'Movilidad Eléctrica',
    subCategory: 'E-Bikes',
    styles: ['Eléctrico', 'Aventura', 'Ciudad'],
    wheelSize: 'R29',
    price: 1690000,
    badge: 'E-Bike Litio',
    stockNote: '¡Solo quedan 2 en stock!',
    featured: true,
    isElectric: true,
    electricSpecs: {
      tipo: 'E-Bike MTB',
      autonomia: 'Hasta 65 km',
      velocidad: '32 km/h',
      carga: '4–5 hs',
      potencia: '350W Litio',
      pesoMax: '125 kg',
      licencia: 'No requiere'
    },
    colors: [
      { name: 'Negro / Cyan', hex: '#00d4ff' },
      { name: 'Grafito Mate', hex: '#374151' }
    ],
    sizes: [
      { label: 'M', inStock: true },
      { label: 'L', inStock: true }
    ],
    image: 'BANNERS/banner-electrica.jpg',
    gallery: [
      'BANNERS/banner-electrica.jpg',
      'AVENTURA/electrico.jpg'
    ],
    short: 'Batería de litio integrada al cuadro, pedaleo asistido de 5 niveles y frenos hidráulicos.',
    description: 'Llegá más lejos y sin esfuerzo a las subidas. La batería extraíble de litio queda oculta dentro del cuadro con look deportivo y carga rápida desde casa o la oficina.',
    specs: [
      ['Motor', 'Rear Hub Brushless 350W'],
      ['Batería', 'Litio 36V 10.4Ah integrada y extraíble'],
      ['Autonomía', '50 a 65 km en modo asistido'],
      ['Rodado', '29" con frenos hidráulicos'],
      ['Display', 'LCD con velocidad, odómetro y 5 niveles']
    ]
  },
  {
    id: 9,
    slug: 'monopatin-electrico-delta-pro-500w',
    name: 'Monopatín Eléctrico Delta Pro 500W',
    brand: 'Delta Bikes',
    category: 'Movilidad Eléctrica',
    subCategory: 'Monopatines',
    styles: ['Eléctrico', 'Ciudad'],
    wheelSize: 'Eléctrico',
    price: 649000,
    badge: 'Plegable',
    stockNote: 'Stock disponible',
    featured: false,
    isElectric: true,
    electricSpecs: {
      tipo: 'Monopatín',
      autonomia: 'Hasta 38 km',
      velocidad: '32 km/h',
      carga: '4–5 hs',
      potencia: '500W',
      pesoMax: '110 kg',
      licencia: 'No requiere'
    },
    colors: [{ name: 'Negro / Naranja', hex: '#ff5a00' }],
    sizes: [{ label: 'Único', inStock: true }],
    image: 'CATALOGO/monopatin-electrico-delta.jpg',
    gallery: ['CATALOGO/monopatin-electrico-delta.jpg'],
    short: 'Plegado en 3 segundos, cubiertas de 10" antipinchazos y display digital.',
    description: 'Ideal para ir al trabajo, facultad o guardar en el baúl del auto. Liviano, potente y con doble frenado (disco trasero + electrónico regenerativo).',
    specs: [
      ['Motor', '500W brushless'],
      ['Autonomía', '35–38 km por carga'],
      ['Ruedas', '10 pulgadas antipinchazos'],
      ['Plegado', 'Sistema rápido en 3 segundos'],
      ['Frenos', 'Disco trasero + regenerativo']
    ]
  },
  {
    id: 10,
    slug: 'triciclo-electrico-cargo-650w',
    name: 'Triciclo Eléctrico Cargo & Paseo 650W',
    brand: 'Delta Bikes',
    category: 'Movilidad Eléctrica',
    subCategory: 'Triciclos Eléctricos',
    styles: ['Eléctrico', 'Ciudad'],
    wheelSize: 'Eléctrico',
    price: 1480000,
    badge: 'Estabilidad Total',
    stockNote: '¡Reservá con 30% de seña!',
    featured: false,
    isElectric: true,
    electricSpecs: {
      tipo: 'Triciclo',
      autonomia: 'Hasta 50 km',
      velocidad: '28 km/h',
      carga: '6–8 hs',
      potencia: '650W',
      pesoMax: '160 kg',
      licencia: 'No requiere'
    },
    colors: [
      { name: 'Gris Grafito / Naranja', hex: '#ff5a00' },
      { name: 'Negro Mate', hex: '#18181b' }
    ],
    sizes: [{ label: 'Único', inStock: true }],
    image: 'CATALOGO/triciclo-electrico-delta.jpg',
    gallery: ['CATALOGO/triciclo-electrico-delta.jpg'],
    short: 'Equilibrio total en 3 ruedas, marcha atrás, asiento con respaldo y amplio canasto.',
    description: 'Máxima seguridad y comodidad para paseos diarios, adultos mayores o traslado de compras. Incluye freno de estacionamiento y suspensión reforzada.',
    specs: [
      ['Motor', '650W con diferencial trasero y reversa'],
      ['Autonomía', '45–50 km'],
      ['Capacidad', 'Hasta 160 kg de carga total'],
      ['Canasto', 'Cesta trasera reforzada de gran volumen'],
      ['Seguridad', 'Freno de estacionamiento y luces LED']
    ]
  },

  /* ================= ACCESORIOS ================= */
  {
    id: 11,
    slug: 'kit-casco-guantes-luces-mtb',
    name: 'Kit Seguridad: Casco + Guantes + Luces',
    brand: 'Raleigh',
    category: 'Accesorios',
    subCategory: 'Cascos',
    styles: ['Aventura', 'Ciudad', 'Habilidad'],
    wheelSize: 'Accesorios',
    price: 84900,
    badge: 'Combo Promo',
    stockNote: 'Stock disponible',
    featured: true,
    isElectric: false,
    colors: [{ name: 'Negro / Naranja', hex: '#ff5a00' }],
    sizes: [
      { label: 'M (54-58cm)', inStock: true },
      { label: 'L (58-62cm)', inStock: true }
    ],
    image: 'CATALOGO/kit-casco-guantes-luces.jpg',
    gallery: ['CATALOGO/kit-casco-guantes-luces.jpg'],
    short: 'Combo esencial para salir equipado: casco In-Mold regulable, guantes con gel y luces USB.',
    description: 'Ahorrá llevando el combo completo de seguridad. Compatible con bicicletas MTB, urbanas, BMX y monopatines eléctricos.',
    specs: [
      ['Casco', 'Construcción In-Mold con visera y ajuste dial'],
      ['Guantes', 'Cortos respirables con palma acolchada'],
      ['Luces', 'Set delantera + trasera recargables por USB'],
      ['Ahorro', '15% más barato que comprar por separado']
    ]
  },
  {
    id: 12,
    slug: 'candado-ulock-acero-linga',
    name: 'Candado U-Lock Acero Templado + Linga',
    brand: 'Venzo',
    category: 'Accesorios',
    subCategory: 'Seguridad',
    styles: ['Ciudad', 'Eléctrico'],
    wheelSize: 'Accesorios',
    price: 46500,
    badge: 'Alta Seguridad',
    stockNote: 'Stock disponible',
    featured: false,
    isElectric: false,
    colors: [{ name: 'Negro Mate', hex: '#18181b' }],
    sizes: [{ label: 'Único', inStock: true }],
    image: 'CATALOGO/acc-candado-ulock.jpg',
    gallery: ['CATALOGO/acc-candado-ulock.jpg'],
    short: 'Arco de acero endurecido 14mm + cable trenzado y soporte para cuadro.',
    description: 'Protección real para estacionar tu bici o monopatín en vía pública. Incluye 2 llaves de seguridad y soporte de montaje rápido.',
    specs: [
      ['Material', 'Acero templado de 14 mm anti-corte'],
      ['Extra', 'Cable trenzado de 1,2 m para rueda'],
      ['Incluye', '2 llaves + soporte al cuadro']
    ]
  },
  {
    id: 13,
    slug: 'inflador-pie-multiherramienta',
    name: 'Inflador de Pie Aluminio + Multiherramienta',
    brand: 'Venzo',
    category: 'Accesorios',
    subCategory: 'Herramientas',
    styles: ['Aventura', 'Ciudad', 'Habilidad'],
    wheelSize: 'Accesorios',
    price: 58900,
    badge: 'Taller en Casa',
    stockNote: 'Stock disponible',
    featured: false,
    isElectric: false,
    colors: [{ name: 'Negro / Naranja', hex: '#ff5a00' }],
    sizes: [{ label: 'Único', inStock: true }],
    image: 'CATALOGO/acc-inflador-kit.jpg',
    gallery: ['CATALOGO/acc-inflador-kit.jpg'],
    short: 'Inflador con manómetro hasta 160 PSI + multiherramienta compacta de acero.',
    description: 'Compatible con pico Presta y Schrader. La dupla ideal para mantener la presión correcta de tus cubiertas y ajustar tornillería en segundos.',
    specs: [
      ['Presión máx.', '160 PSI con manómetro analógico'],
      ['Válvulas', 'Cabezal dual Presta / Schrader'],
      ['Herramienta', 'Llaves Allen, destornilladores y Torx']
    ]
  },
  {
    id: 14,
    slug: 'set-luces-led-usb-cnc',
    name: 'Set Luces LED USB CNC (Delantera + Trasera)',
    brand: 'Volta',
    category: 'Accesorios',
    subCategory: 'Luces',
    styles: ['Ciudad', 'Eléctrico', 'Aventura'],
    wheelSize: 'Accesorios',
    price: 32900,
    badge: 'USB-C',
    stockNote: '¡Solo quedan 3!',
    featured: false,
    isElectric: false,
    colors: [{ name: 'Negro Aluminio', hex: '#18181b' }],
    sizes: [{ label: 'Único', inStock: true }],
    image: 'CATALOGO/acc-luces-led.jpg',
    gallery: ['CATALOGO/acc-luces-led.jpg'],
    short: 'Potente luz frontal de 600 lúmenes + baliza trasera roja resistente al agua IPX5.',
    description: 'Visibilidad total en ciudad y ruta nocturna. Carga rápida USB-C, 5 modos de destello y sujeción universal de silicona.',
    specs: [
      ['Potencia', '600 lúmenes frontal / LED COB trasero'],
      ['Autonomía', 'Hasta 8 hs en modo destello'],
      ['Resistencia', 'Aluminio CNC IPX5 lluvia']
    ]
  },
  {
    id: 15,
    slug: 'par-cubiertas-mtb-29-tubeless',
    name: 'Par de Cubiertas MTB 29x2.20 Tubeless',
    brand: 'Raleigh',
    category: 'Accesorios',
    subCategory: 'Cubiertas',
    styles: ['Aventura', 'Habilidad'],
    wheelSize: 'R29',
    price: 96000,
    badge: 'Pack x2',
    stockNote: 'Stock disponible',
    featured: false,
    isElectric: false,
    colors: [{ name: 'Negro', hex: '#111827' }],
    sizes: [{ label: '29x2.20', inStock: true }],
    image: 'BANNERS/banner-accesorios.jpg',
    gallery: ['BANNERS/banner-accesorios.jpg'],
    short: 'Taco agresivo de excelente tracción en tierra, ripio y barro con bajo peso.',
    description: 'Pack de 2 cubiertas rodado 29 preparadas para uso con cámara o tubeless. Compuesto durable pensado para caminos del norte argentino.',
    specs: [
      ['Medida', '29 x 2.20'],
      ['Compuesto', 'Doble compuesto de agarre y durabilidad'],
      ['Presentación', 'Incluye 2 cubiertas']
    ]
  }
];
