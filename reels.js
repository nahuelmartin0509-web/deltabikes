/* =====================================================================
   DELTA BIKES — Material de Redes / Reels (Carrusel vertical 9:16)
   ---------------------------------------------------------------------
   CÓMO SUMAR O EDITAR UN REEL:
   1. Subí tu portada vertical (9:16) a la carpeta /REELS/ (ej: reel-4.jpg)
   2. Si tenés el video corto descargado (< 8 MB), subilo también (ej: reel-4.mp4)
   3. Agregá o editá un bloque dentro de window.REELS abajo:
      - status: 'live'  -> tarjeta con foto + botón Play
      - status: 'soon'  -> tarjeta oscura "PRÓXIMAMENTE" / "SE VIENE"
      - videoUrl: ruta al .mp4 local (opcional; si queda vacío muestra portada + link IG)
      - igUrl: enlace directo al Reel en Instagram
      - productSlug: slug del producto de data.js para mostrar botón "Ver producto"
   ===================================================================== */

window.REELS = [
  {
    id: 'r1',
    status: 'live',
    title: 'Venzo Loki Evo en acción',
    caption: 'Así se siente bajar tierra y sendero con rodado 29 y frenos hidráulicos.',
    handle: '@deltabikess',
    cover: 'REELS/reel-1.jpg',
    videoUrl: '', // Ej: 'REELS/reel-1.mp4'
    igUrl: 'https://www.instagram.com/deltabikess/',
    productSlug: 'venzo-loki-evo-r29',
    ctaLabel: 'Ver bici'
  },
  {
    id: 'r2',
    status: 'soon',
    soonTitle: 'PRÓXIMAMENTE',
    soonSub: 'Nuevo ingreso Volta',
    progress: 72
  },
  {
    id: 'r3',
    status: 'soon',
    soonTitle: 'SE VIENE',
    soonSub: 'Unboxing Zion BMX',
    progress: 48
  },
  {
    id: 'r4',
    status: 'live',
    title: 'Movilidad Eléctrica en Termas',
    caption: 'Cero nafta, carga en 220V y autonomía para recorrer toda la ciudad.',
    handle: '@deltabikess',
    cover: 'REELS/reel-2.jpg',
    videoUrl: '',
    igUrl: 'https://www.instagram.com/deltabikess/',
    productSlug: 'moto-electrica-sk8-keen',
    ctaLabel: 'Ver eléctrica'
  },
  {
    id: 'r5',
    status: 'live',
    title: 'Service Profesional en Taller',
    caption: 'Regulación fina de cambios, purgado hidráulico y revisión eléctrica.',
    handle: '@deltabikess',
    cover: 'BANNER SERVICES/SaveClip.App_538860193_1337368561213279_485948798962770984_n.jpg_876ca2d0 (1).jpg',
    videoUrl: '',
    igUrl: 'https://www.instagram.com/deltabikess/',
    productSlug: '',
    customHref: 'service.html',
    ctaLabel: 'Pedir turno'
  },
  {
    id: 'r6',
    status: 'live',
    title: 'Entrega lista en el local',
    caption: 'Otra bici que sale calibrada y rodando desde Delta Bikes.',
    handle: '@deltabikess',
    cover: 'CATALOGO/SaveClip.App_476347917_1150125873270883_7291584996204525789_n.jpg',
    videoUrl: '',
    igUrl: 'https://www.instagram.com/deltabikess/',
    productSlug: 'nordic-x30-r29-negro-fluor',
    ctaLabel: 'Ver Nordic'
  }
];
