/* =========================================================
   NUDITOS – Personalizador de llaveros y pedidos por WhatsApp
   ---------------------------------------------------------
   👉 Para cambiar el número, los precios, las figuras o los
      colores, edita SOLO la sección CONFIGURACIÓN de abajo.
   ========================================================= */

/* ---------------- CONFIGURACIÓN ---------------- */
const CONFIG = {
  // Número de WhatsApp con código de país (51 = Perú), sin espacios ni "+"
  whatsapp: '51930689370',
  // Cómo se muestra el número en la página
  whatsappTexto: '930 689 370',

  // Precios en soles
  precioBase: 6,          // figura del catálogo
  extraInicial: 2,        // la figura "Inicial" cuesta S/ 6 + 2
  extraNombre: 2,         // nombre en cuentitas
  extraPompon: 1,
  extraCascabel: 1,
  descuentoDesde: 3,      // a partir de cuántos llaveros hay descuento
  descuento: 0.15,        // 15 %
  cantidadMaxima: 20,

  // Figuras disponibles (el "id" debe existir en la función dibujarFigura)
  figuras: [
    { id: 'corazon',  nombre: 'Corazón' },
    { id: 'estrella', nombre: 'Estrella' },
    { id: 'fresa',    nombre: 'Fresa' },
    { id: 'flor',     nombre: 'Flor' },
    { id: 'hongo',    nombre: 'Hongo' },
    { id: 'gatito',   nombre: 'Gatito' },
    { id: 'inicial',  nombre: 'Inicial' }
  ],

  // Colores de hilo disponibles
  colores: [
    { nombre: 'Rosa',     hex: '#E8467C' },
    { nombre: 'Rojo',     hex: '#D93A3A' },
    { nombre: 'Naranja',  hex: '#F28C38' },
    { nombre: 'Amarillo', hex: '#F5B83D' },
    { nombre: 'Menta',    hex: '#3FB8A0' },
    { nombre: 'Verde',    hex: '#4C9A52' },
    { nombre: 'Celeste',  hex: '#5BB4E5' },
    { nombre: 'Azul',     hex: '#3D7BE0' },
    { nombre: 'Lila',     hex: '#8E6CD9' },
    { nombre: 'Marrón',   hex: '#8B5E3C' },
    { nombre: 'Negro',    hex: '#2A2733' },
    { nombre: 'Blanco',   hex: '#FFFFFF' }
  ],

  argollas: [
    { nombre: 'Plateada', hex: '#9A94A8' },
    { nombre: 'Dorada',   hex: '#C9A227' }
  ],

  // Los 3 llaveros que cuelgan en el dibujo de la portada (izquierda, centro, derecha)
  portada: [
    { figura: 'fresa',   color: 'Rojo', detalle: 'Amarillo' },
    { figura: 'gatito',  color: 'Lila', detalle: 'Rosa' },
    { figura: 'corazon', color: 'Rosa', detalle: 'Blanco', pompon: true }
  ],

  // CATÁLOGO: llaveros ya diseñados que se muestran antes del personalizador.
  // - El precio se calcula solo según la figura y los extras.
  // - "etiqueta" es opcional (el sello de la esquina).
  // - "fondo" es el color de fondo de la tarjeta.
  // - "combo" (opcional) es una lista de colores: muestra varios llaveros juntos.
  // Opciones de "diseno": figura, color, detalle, inicial, nombre, pompon, cascabel, argolla.
  catalogo: [
    {
      nombre: 'Corazón Fresita', etiqueta: 'Favorito', fondo: '#FFE3EC',
      descripcion: 'Corazón rosado con pompón. El clásico que combina con todo.',
      diseno: { figura: 'corazon', color: 'Rosa', detalle: 'Blanco', pompon: true }
    },
    {
      nombre: 'Estrella Fugaz', fondo: '#FFF3D6',
      descripcion: 'Estrella amarilla con cascabel y argolla dorada. Suena cuando caminas.',
      diseno: { figura: 'estrella', color: 'Amarillo', detalle: 'Blanco', cascabel: true, argolla: 'Dorada' }
    },
    {
      nombre: 'Michi', etiqueta: 'Nuevo', fondo: '#EFEAFB',
      descripcion: 'Gatito negro con cachetitos rosados y cascabel.',
      diseno: { figura: 'gatito', color: 'Negro', detalle: 'Rosa', cascabel: true }
    },
    {
      nombre: 'Fresa Dulce', fondo: '#FFE5E2',
      descripcion: 'Fresita roja con semillas amarillas. Pequeña y tierna.',
      diseno: { figura: 'fresa', color: 'Rojo', detalle: 'Amarillo' }
    },
    {
      nombre: 'Flor Primavera', fondo: '#F1ECFB',
      descripcion: 'Flor lila con centro amarillo. Ideal para regalar.',
      diseno: { figura: 'flor', color: 'Lila', detalle: 'Amarillo' }
    },
    {
      nombre: 'Hongo del Bosque', fondo: '#E6F4EA',
      descripcion: 'Hongo rojo con manchitas blancas, como de cuento.',
      diseno: { figura: 'hongo', color: 'Rojo', detalle: 'Blanco' }
    },
    {
      nombre: 'Mi Inicial', etiqueta: 'Personalizable', fondo: '#E3F6F1',
      descripcion: 'Tu letra tejida en el color que quieras. Dinos cuál al pedir.',
      diseno: { figura: 'inicial', color: 'Menta', detalle: 'Blanco', inicial: 'M' }
    },
    {
      nombre: 'Combo Mejores Amigas', etiqueta: 'Ahorra 15%', fondo: '#FFF0F5',
      descripcion: '3 flores de colores distintos, una para cada una.',
      combo: ['Rosa', 'Celeste', 'Amarillo'],
      diseno: { figura: 'flor', detalle: 'Blanco' }
    }
  ]
};

// Completa un diseño con los valores por defecto
const completo = (d) => ({
  figura: 'corazon', color: 'Rosa', detalle: 'Blanco', inicial: 'A', nombre: '',
  pompon: false, cascabel: false, argolla: 'Plateada', cantidad: 1, ...d
});

/* ---------------- ESTADO DEL DISEÑO ---------------- */
const diseno = {
  figura: 'corazon',
  color: 'Rosa',
  detalle: 'Blanco',
  inicial: 'A',
  nombre: '',
  pompon: false,
  cascabel: false,
  argolla: 'Plateada',
  cantidad: 1
};

/* ---------------- UTILIDADES ---------------- */
const $ = (sel) => document.querySelector(sel);
const hexDe = (lista, nombre) => (lista.find((c) => c.nombre === nombre) || lista[0]).hex;
// Formato de precio. El espacio especial (\u00A0) evita que "S/" y el número se separen en dos líneas.
const soles = (n) => 'S/\u00A0' + (Number.isInteger(n) ? n : n.toFixed(2));
const enlaceWhatsApp = (texto) => 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(texto);

/* ---------------- DIBUJO DEL LLAVERO (SVG) ---------------- */
// Línea punteada que imita las puntadas del tejido
const puntadas = (forma, cx, cy, escala, color) =>
  forma.replace('/>', ` fill="none" stroke="${color}" stroke-opacity="0.85" stroke-width="3.5" stroke-dasharray="1 7" stroke-linecap="round" transform="translate(${cx} ${cy}) scale(${escala}) translate(${-cx} ${-cy})"/>`);

function dibujarFigura(id, c, d, inicial) {
  switch (id) {
    case 'corazon': {
      const f = '<path d="M100 270 C40 225 30 180 60 160 C80 146 95 155 100 170 C105 155 120 146 140 160 C170 180 160 225 100 270Z"/>';
      return f.replace('/>', ` fill="${c}"/>`) + puntadas(f, 100, 205, 0.78, d);
    }
    case 'estrella': {
      const f = '<polygon points="100,125 117.6,170.7 166.6,173.4 128.5,204.3 141.1,251.6 100,225 58.9,251.6 71.5,204.3 33.4,173.4 82.4,170.7"/>';
      return f.replace('/>', ` fill="${c}" stroke="${c}" stroke-width="10" stroke-linejoin="round"/>`) + puntadas(f, 100, 195, 0.72, d);
    }
    case 'fresa': {
      const f = '<path d="M100 275 C55 250 45 190 70 172 C85 162 115 162 130 172 C155 190 145 250 100 275Z"/>';
      const semillas = [[86, 205], [114, 205], [100, 230], [80, 235], [120, 235], [100, 255]]
        .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="5" fill="${d}"/>`).join('');
      return f.replace('/>', ` fill="${c}"/>`) + semillas +
        '<path d="M68 174 L84 146 L100 166 L116 146 L132 174Z" fill="#2E7D4F"/>';
    }
    case 'flor': {
      const petalos = [[100, 166], [132.3, 189.5], [120, 227.5], [80, 227.5], [67.7, 189.5]];
      return petalos.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="30" fill="${c}"/>`).join('') +
        petalos.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="none" stroke="${d}" stroke-opacity="0.85" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/>`).join('') +
        `<circle cx="100" cy="200" r="22" fill="${d}" stroke="${c}" stroke-width="3"/>`;
    }
    case 'hongo': {
      const sombrero = '<path d="M38 210 C38 140 162 140 162 210Z"/>';
      return '<rect x="76" y="200" width="48" height="60" rx="16" fill="#F6E7CF"/>' +
        sombrero.replace('/>', ` fill="${c}"/>`) + puntadas(sombrero, 100, 185, 0.8, d) +
        `<circle cx="72" cy="188" r="10" fill="${d}"/><circle cx="104" cy="168" r="9" fill="${d}"/><circle cx="132" cy="192" r="11" fill="${d}"/>`;
    }
    case 'gatito':
      return `<polygon points="52,180 58,128 94,158" fill="${c}"/><polygon points="148,180 142,128 106,158" fill="${c}"/>` +
        `<circle cx="100" cy="210" r="58" fill="${c}"/>` +
        `<circle cx="100" cy="210" r="47" fill="none" stroke="${d}" stroke-opacity="0.85" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/>` +
        '<circle cx="80" cy="203" r="6" fill="#24203A"/><circle cx="120" cy="203" r="6" fill="#24203A"/>' +
        `<polygon points="94,218 106,218 100,225" fill="${d}"/>` +
        `<circle cx="66" cy="223" r="8" fill="${d}" opacity="0.7"/><circle cx="134" cy="223" r="8" fill="${d}" opacity="0.7"/>`;
    case 'inicial':
    default:
      return `<circle cx="100" cy="205" r="64" fill="${c}"/>` +
        `<circle cx="100" cy="205" r="52" fill="none" stroke="${d}" stroke-opacity="0.85" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/>` +
        `<text x="100" y="${inicial.length > 1 ? 222 : 226}" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="${inicial.length > 1 ? 50 : 62}" fill="${d}">${escapar(inicial)}</text>`;
  }
}

function escapar(t) {
  return String(t).replace(/[&<>"]/g, (s) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[s]));
}

// Devuelve el dibujo (SVG) de cualquier diseño: lo usan el catálogo y el personalizador
function svgLlavero(dis) {
  const c = hexDe(CONFIG.colores, dis.color);
  const d = hexDe(CONFIG.colores, dis.detalle);
  const argolla = hexDe(CONFIG.argollas, dis.argolla);
  let svg = '';

  // Cadena y argolla
  svg += `<path d="M100 56 L100 170" stroke="${argolla}" stroke-width="5"/>`;
  if (dis.pompon) svg += `<path d="M100 230 L100 296" stroke="${argolla}" stroke-width="3"/>`;
  svg += `<circle cx="100" cy="34" r="22" fill="none" stroke="${argolla}" stroke-width="7"/>`;

  // Cascabel
  if (dis.cascabel) {
    svg += `<path d="M116 46 L126 54" stroke="${argolla}" stroke-width="3"/>` +
      '<circle cx="131" cy="60" r="10" fill="#E3B341" stroke="#B8892A" stroke-width="2"/>' +
      '<path d="M125 62 L137 62" stroke="#8A6516" stroke-width="2"/>';
  }

  // Nombre en cuentitas
  const letras = dis.nombre.split('');
  const inicioX = 100 - (letras.length * 20) / 2;
  letras.forEach((l, i) => {
    const x = inicioX + i * 20 + 1;
    svg += `<rect x="${x}" y="82" width="18" height="18" rx="4" fill="#FFFFFF" stroke="#CFC9DC" stroke-width="1.5"/>` +
      `<text x="${x + 9}" y="95.5" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="11" fill="#24203A">${escapar(l)}</text>`;
  });

  // Figura
  svg += dibujarFigura(dis.figura, c, d, dis.inicial);

  // Pompón
  if (dis.pompon) {
    svg += `<circle cx="100" cy="306" r="16" fill="${c}"/>` +
      `<circle cx="100" cy="306" r="10" fill="none" stroke="${d}" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/>`;
  }
  return svg;
}

function dibujarLlavero() {
  const lienzo = $('#llavero-svg');
  lienzo.innerHTML = svgLlavero(diseno);
  lienzo.setAttribute('aria-label', 'Vista previa: ' + textoResumen().join(', '));
}

/* ---------------- PRECIO ---------------- */
function calcularPrecio(dis = diseno) {
  let unitario = CONFIG.precioBase;
  if (dis.figura === 'inicial') unitario += CONFIG.extraInicial;
  if (dis.nombre) unitario += CONFIG.extraNombre;
  if (dis.pompon) unitario += CONFIG.extraPompon;
  if (dis.cascabel) unitario += CONFIG.extraCascabel;

  let total = unitario * dis.cantidad;
  const conDescuento = dis.cantidad >= CONFIG.descuentoDesde;
  if (conDescuento) total = Math.floor(total * (1 - CONFIG.descuento) * 2) / 2; // redondea a S/ 0.50
  return { unitario, total, conDescuento };
}

/* ---------------- RESUMEN Y WHATSAPP ---------------- */
function nombreFigura() {
  return CONFIG.figuras.find((f) => f.id === diseno.figura).nombre;
}

function textoResumen() {
  const partes = [
    nombreFigura() + (diseno.figura === 'inicial' ? ' "' + diseno.inicial + '"' : ''),
    'color ' + diseno.color,
    'detalle ' + diseno.detalle
  ];
  if (diseno.nombre) partes.push('nombre "' + diseno.nombre + '"');
  if (diseno.pompon) partes.push('pompón');
  if (diseno.cascabel) partes.push('cascabel');
  partes.push('argolla ' + diseno.argolla.toLowerCase());
  return partes;
}

function mensajeDiseno() {
  const p = calcularPrecio();
  return [
    '¡Hola Nuditos! Quiero pedir este llavero:',
    '• Figura: ' + nombreFigura() + (diseno.figura === 'inicial' ? ' (' + diseno.inicial + ')' : ''),
    '• Color principal: ' + diseno.color,
    '• Color de detalle: ' + diseno.detalle,
    diseno.nombre ? '• Nombre en cuentitas: ' + diseno.nombre : null,
    (diseno.pompon || diseno.cascabel) ? '• Extras: ' + [diseno.pompon && 'pompón', diseno.cascabel && 'cascabel'].filter(Boolean).join(' y ') : null,
    '• Argolla: ' + diseno.argolla,
    '• Cantidad: ' + diseno.cantidad,
    '• Total aprox.: ' + soles(p.total)
  ].filter(Boolean).join('\n');
}

/* ---------------- ACTUALIZAR PANTALLA ---------------- */
function actualizar() {
  dibujarLlavero();

  // Botones seleccionados
  document.querySelectorAll('[data-grupo]').forEach((b) => {
    const grupo = b.dataset.grupo;
    const valor = b.dataset.valor;
    const activo = grupo === 'pompon' || grupo === 'cascabel' ? diseno[grupo] : diseno[grupo] === valor;
    b.setAttribute('aria-pressed', activo ? 'true' : 'false');
  });

  $('#nombre-color').textContent = diseno.color;
  $('#nombre-detalle').textContent = diseno.detalle;
  $('#bloque-inicial').hidden = diseno.figura !== 'inicial';

  $('#resumen').innerHTML = textoResumen().map((t) => `<span>${escapar(t)}</span>`).join('');

  const p = calcularPrecio();
  $('#cantidad').textContent = diseno.cantidad;
  $('#precio-total').textContent = soles(p.total);
  $('#precio-nota').textContent = soles(p.unitario) + ' c/u' +
    (p.conDescuento ? ' · ¡15% de descuento aplicado!' : ' · 15% menos desde ' + CONFIG.descuentoDesde + ' unidades');

  $('#pedir-diseno').href = enlaceWhatsApp(mensajeDiseno());
}

/* ---------------- CREAR BOTONES DE OPCIONES ---------------- */
function crearBotones() {
  $('#opciones-figura').innerHTML = CONFIG.figuras.map((f) =>
    `<button type="button" class="chip" data-grupo="figura" data-valor="${f.id}">${f.nombre}</button>`).join('');

  const muestras = (grupo) => CONFIG.colores.map((c) =>
    `<button type="button" class="muestra" data-grupo="${grupo}" data-valor="${c.nombre}" aria-label="${c.nombre}" title="${c.nombre}" style="background:${c.hex}"></button>`).join('');
  $('#opciones-color').innerHTML = muestras('color');
  $('#opciones-detalle').innerHTML = muestras('detalle');

  $('#opciones-argolla').innerHTML = CONFIG.argollas.map((a) =>
    `<button type="button" class="chip" data-grupo="argolla" data-valor="${a.nombre}">${a.nombre}</button>`).join('');

  $('#opciones-extras').innerHTML =
    `<button type="button" class="chip" data-grupo="pompon">Pompón (+${soles(CONFIG.extraPompon)})</button>` +
    `<button type="button" class="chip" data-grupo="cascabel">Cascabel (+${soles(CONFIG.extraCascabel)})</button>`;

  $('#ayuda-nombre').textContent = '(opcional, +' + soles(CONFIG.extraNombre) + ')';
}

/* ---------------- CATÁLOGO ---------------- */
function crearCatalogo() {
  $('#catalogo-lista').innerHTML = CONFIG.catalogo.map((item, i) => {
    const base = completo(item.diseno);
    let dibujos, precio, antes = '';

    if (item.combo) {
      const n = item.combo.length;
      dibujos = item.combo.map((color) =>
        `<svg viewBox="0 0 200 330" aria-hidden="true">${svgLlavero({ ...base, color })}</svg>`).join('');
      precio = n + ' x ' + soles(calcularPrecio({ ...base, cantidad: n }).total);
      antes = soles(calcularPrecio(base).unitario * n);   // precio sin descuento, se muestra tachado
    } else {
      dibujos = `<svg viewBox="0 0 200 330" aria-hidden="true">${svgLlavero(base)}</svg>`;
      precio = soles(calcularPrecio(base).total);
    }

    let mensaje = `¡Hola Nuditos! Quiero el llavero "${item.nombre}" del catálogo (${precio}).`;
    if (base.figura === 'inicial') mensaje += ' Mi inicial es: ';
    else mensaje += ' ¿Para cuándo lo tendrían?';

    return `
      <article class="producto">
        <div class="producto-imagen" style="background:${item.fondo || '#F7F5FB'}">
          ${item.etiqueta ? `<span class="producto-sello">${escapar(item.etiqueta)}</span>` : ''}
          <div class="producto-dibujos${item.combo ? ' es-combo' : ''}" role="img" aria-label="Llavero ${escapar(item.nombre)}">${dibujos}</div>
        </div>
        <div class="producto-info">
          <h3>${escapar(item.nombre)}</h3>
          <div class="producto-precio">${precio}${antes ? ` <s aria-label="antes ${antes}">${antes}</s>` : ''}</div>
          <p>${escapar(item.descripcion)}</p>
          <div class="producto-acciones">
            <a class="boton boton-whatsapp" href="${enlaceWhatsApp(mensaje)}" target="_blank" rel="noopener" aria-label="Lo quiero: ${escapar(item.nombre)}">Lo quiero</a>
            <a class="enlace-personalizar" href="personaliza.html?diseno=${i}" aria-label="Cambiar colores de ${escapar(item.nombre)}">Cambiar colores</a>
          </div>
        </div>
      </article>`;
  }).join('');
}

/* ---------------- PORTADA ---------------- */
// Dibuja los llaveros de CONFIG.portada colgando de una misma argolla
function crearPortada() {
  const items = CONFIG.portada;
  const angulos = [34, 0, -34];        // izquierda, centro, derecha
  let svg = '<circle cx="210" cy="215" r="182" fill="#FFFFFF"/>';
  [0, 2, 1].forEach((k) => {           // el del centro se dibuja al final para que quede encima
    if (!items[k]) return;
    svg += `<g transform="translate(110 30) rotate(${angulos[k]} 100 34)">${svgLlavero(completo(items[k]))}</g>`;
  });
  $('#portada-svg').innerHTML = svg;
}

/* ---------------- ENLACES DE WHATSAPP ---------------- */
// Todos los enlaces con data-whatsapp="mensaje" abren WhatsApp con ese mensaje,
// y los textos con data-whatsapp-texto muestran el número de la CONFIGURACIÓN.
function conectarEnlacesWhatsApp() {
  document.querySelectorAll('[data-whatsapp]').forEach((a) => {
    a.href = enlaceWhatsApp(a.dataset.whatsapp);
  });
  document.querySelectorAll('[data-whatsapp-texto]').forEach((el) => {
    el.textContent = CONFIG.whatsappTexto;
  });
}

// Carga en el personalizador un diseño del catálogo (llega como personaliza.html?diseno=N)
function cargarDesdeCatalogo(i) {
  const item = CONFIG.catalogo[i];
  if (!item) return;
  Object.assign(diseno, completo(item.diseno));
  if (item.combo) {
    diseno.color = item.combo[0];
    diseno.cantidad = item.combo.length;
  }
  $('#campo-nombre').value = diseno.nombre;
  $('#campo-inicial').value = diseno.inicial;
}

/* ---------------- PERSONALIZADOR (solo en personaliza.html) ---------------- */
function iniciarPersonalizador() {
  crearBotones();

  // Clic en cualquier botón de opción
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-grupo]');
    if (!b) return;
    const grupo = b.dataset.grupo;
    if (grupo === 'pompon' || grupo === 'cascabel') diseno[grupo] = !diseno[grupo];
    else diseno[grupo] = b.dataset.valor;
    actualizar();
  });

  $('#campo-inicial').addEventListener('input', (e) => {
    diseno.inicial = (e.target.value.toUpperCase().replace(/[^A-ZÑÁÉÍÓÚ0-9&]/g, '').slice(0, 2)) || 'A';
    actualizar();
  });

  $('#campo-nombre').addEventListener('input', (e) => {
    diseno.nombre = e.target.value.toUpperCase().replace(/[^A-ZÑ0-9♥ ]/g, '').slice(0, 8).trim();
    actualizar();
  });

  $('#menos').addEventListener('click', () => { diseno.cantidad = Math.max(1, diseno.cantidad - 1); actualizar(); });
  $('#mas').addEventListener('click', () => { diseno.cantidad = Math.min(CONFIG.cantidadMaxima, diseno.cantidad + 1); actualizar(); });

  // Diseño al azar
  $('#sorprendeme').addEventListener('click', () => {
    const azar = (lista) => lista[Math.floor(Math.random() * lista.length)];
    diseno.figura = azar(CONFIG.figuras).id;
    diseno.color = azar(CONFIG.colores).nombre;
    do { diseno.detalle = azar(CONFIG.colores).nombre; } while (diseno.detalle === diseno.color);
    diseno.argolla = azar(CONFIG.argollas).nombre;
    actualizar();
  });

  // ¿Viene desde el botón "Cambiar colores" del catálogo?
  const desde = new URLSearchParams(location.search).get('diseno');
  if (desde !== null) cargarDesdeCatalogo(Number(desde));

  actualizar();
}

/* ---------------- FORMULARIO (solo en contacto.html) ---------------- */
function iniciarFormulario() {
  $('#formulario-pedido').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const texto = [
      '¡Hola Nuditos! Quiero hacer un pedido:',
      '• Nombre: ' + f.nombre.value,
      '• Tipo: ' + f.plan.value,
      f.idea.value ? '• Mi idea: ' + f.idea.value : null
    ].filter(Boolean).join('\n');
    window.open(enlaceWhatsApp(texto), '_blank');
  });
}

/* ---------------- MENÚ EN CELULAR ---------------- */
function iniciarMenu() {
  const boton = $('#boton-menu');
  const menu = $('#menu-principal');
  if (!boton || !menu) return;
  boton.addEventListener('click', () => {
    const abierto = boton.getAttribute('aria-expanded') === 'true';
    boton.setAttribute('aria-expanded', abierto ? 'false' : 'true');
    menu.classList.toggle('abierto', !abierto);
  });
}

/* ---------------- INICIO ---------------- */
// Cada página tiene distintas secciones: solo se activa lo que existe en ella.
iniciarMenu();
conectarEnlacesWhatsApp();
if ($('#catalogo-lista')) crearCatalogo();
if ($('#portada-svg')) crearPortada();
if ($('#llavero-svg')) iniciarPersonalizador();
if ($('#formulario-pedido')) iniciarFormulario();

/* ---------------- APARICIÓN SUAVE AL BAJAR ---------------- */
// Los elementos con class="animar" aparecen al llegar a ellos.
(function () {
  const elementos = document.querySelectorAll('.animar');
  if (!('IntersectionObserver' in window)) {
    elementos.forEach((el) => el.classList.add('visible'));
    return;
  }
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observador.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  elementos.forEach((el) => {
    const hermanos = [...el.parentElement.children].filter((h) => h.classList.contains('animar'));
    el.style.setProperty('--retraso', hermanos.indexOf(el) * 90 + 'ms');
    observador.observe(el);
  });
})();

/* ---------------- DIBUJOS EXTRA (comparación y cabeceras) ---------------- */
// Inicio: 4 llaveros iguales "de tienda" contra 4 llaveros únicos del catálogo
(function () {
  const iguales = $('#llaveros-iguales');
  const unicos = $('#llaveros-unicos');
  const svg = (d) => `<svg viewBox="0 0 200 330">${svgLlavero(completo(d))}</svg>`;
  if (iguales) {
    const generico = { figura: 'corazon', color: 'Rosa', detalle: 'Blanco' };
    iguales.innerHTML = [1, 2, 3, 4].map(() => svg(generico)).join('');
  }
  if (unicos) {
    unicos.innerHTML = CONFIG.catalogo.filter((c) => !c.combo).slice(0, 4).map((c) => svg(c.diseno)).join('');
  }
  // Cabeceras: un llavero del catálogo colgando (data-llavero = número en el catálogo)
  document.querySelectorAll('.hero-llavero[data-llavero]').forEach((el) => {
    const item = CONFIG.catalogo[Number(el.dataset.llavero)];
    if (item) el.innerHTML = svgLlavero(completo(item.diseno));
  });
})();
