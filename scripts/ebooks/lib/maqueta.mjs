/**
 * El libro completo en un solo HTML para imprimir con Chromium.
 *
 * Dos salidas con el mismo diseño (formato 17 × 24 cm):
 *   digital   cubierta, portada, créditos, cómo usar, índice, capítulos,
 *             anexos, colofón y contracubierta; márgenes iguales.
 *   imprenta  el interior para la imprenta: portadilla, página de la
 *             colección, portada, créditos…; márgenes espejo, capítulos
 *             y unidades en página impar (pdf.mjs inserta las páginas en
 *             blanco) y total múltiplo de 4. La cubierta va aparte.
 *
 * Encabezados y folios van en las cajas de margen de @page: en página
 * par el título del libro, en impar el del capítulo; las aperturas,
 * divisores y preliminares no llevan encabezado.
 */
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { esc, enLinea, fechaLarga } from './texto.mjs';
import { frente, contra, logo } from './cubierta.mjs';

const COMO_USAR = {
  profesionales: [
    ['Lectura citada', 'Cada afirmación lleva su número de referencia, en normas Vancouver; la lista está al final de cada capítulo, con DOI o enlace.'],
    ['Figuras para decidir', 'Tablas, flujos, líneas de tiempo y gráficos con datos de la fuente citada. Se leen solos, sin volver al párrafo.'],
    ['Imágenes de revistas', 'Imágenes diagnósticas, microscopía y esquemas publicados en revistas científicas de acceso abierto, con su crédito y licencia.'],
    ['Ejemplo y caso', 'Un problema resuelto paso a paso y un caso con la respuesta razonada, también la de las opciones que no son.'],
  ],
  universitarios: [
    ['Antes de empezar', 'Dos preguntas para activar lo que ya sabes. Respóndelas antes de leer.'],
    ['Pausas', 'Entre secciones, una pregunta corta para comprobar que entendiste. Las respuestas están en el solucionario.'],
    ['Ahora tú', 'Un problema parecido al ejemplo resuelto, con pistas y espacio para escribir. La solución completa está al final.'],
    ['Comprueba y repasa', 'Preguntas de autoevaluación, mapa conceptual, glosario y plan de estudio para preparar parciales.'],
  ],
  estudiantes: [
    ['Conceptos y mapa', 'Las definiciones que más se preguntan y un mapa para ver cómo se relacionan.'],
    ['Figuras clave', 'Las tablas y esquemas que resumen el tema, con su fuente.'],
    ['Errores frecuentes', 'Lo que más se confunde en la práctica y cómo corregirlo.'],
    ['Tarjetas de repaso', 'Tapa la columna derecha, responde en voz alta y comprueba.'],
  ],
  vademecum: [
    ['Panorama y monografías', 'Cada parte abre con el panorama del grupo terapéutico; después, una monografía por principio activo, siempre en el mismo orden de secciones.'],
    ['Ficha y datos clave', 'Al comienzo de cada monografía: clase, código ATC, marcas, vías y una tabla con lo esencial para consultar de un vistazo.'],
    ['Lectura citada', 'Ficha técnica, guías y estudios citados con su número; la lista está al final de cada monografía, con enlace.'],
    ['Índice de medicamentos', 'Al final, todos los principios activos y marcas en orden alfabético, con la página de su monografía.'],
  ],
  casos: [
    ['Presentación y datos', 'Cada caso abre con la historia del paciente y una tabla con sus datos: lo que tendrías en la mano en la farmacia o el servicio.'],
    ['Preguntas', 'Selección múltiple, completar y relacionar, como en un parcial. Resuélvelas antes de pasar la página.'],
    ['Claves del caso', 'Lo que hay que llevarse, con su referencia, al final de cada caso.'],
    ['Solucionario', 'Al final del libro, la respuesta de cada pregunta con la explicación razonada y la cita que la respalda.'],
  ],
  biblioteca: [
    ['Un artículo por capítulo', 'Cada capítulo es un artículo completo, con sus secciones numeradas, tablas, casos clínicos y listas de chequeo.'],
    ['Lectura citada', 'Los números volados remiten a las referencias del final de cada capítulo, con su dirección para consultarlas.'],
    ['Imágenes de revistas', 'Cuando un artículo trata un tema que se ve en una imagen de revista científica, la imagen va con un pie que explica qué mirar.'],
    ['En línea', 'Cada capítulo da la dirección del artículo en edvanta.co, donde se actualiza.'],
  ],
  examenes: [
    ['Un examen por tema', 'Diez preguntas de selección múltiple con una sola respuesta correcta, como en un parcial.'],
    ['Primero resuelve', 'Responde todo el examen antes de mirar el solucionario: así sabes qué repasar.'],
    ['Solucionario', 'Al final del libro, cada respuesta con su explicación y la fuente que la respalda.'],
    ['Para ampliar', 'Cada examen remite al curso, la guía y el vademécum de edvanta.co sobre el tema.'],
  ],
  pacientes: [
    ['Lenguaje claro', 'Explicaciones sin tecnicismos. Cuando aparece una palabra médica, se explica.'],
    ['Señales de alarma', 'Un recuadro dice cuándo consultar pronto o ir a urgencias.'],
    ['Sin dosis', 'Esta guía no indica dosis ni cambios de tratamiento: eso lo decide tu equipo tratante.'],
    ['Para la consulta', 'Una lista para marcar antes de cada cita y espacio para tus preguntas.'],
  ],
};

const AVISO_SALUD = 'Contenido educativo. No reemplaza la consulta, el diagnóstico ni la indicación de tu médico o de tu químico farmacéutico. No cambies ni suspendas un tratamiento por lo que leas aquí.';
const AVISO_PROFESIONAL = 'Material de formación para profesionales y estudiantes. Las decisiones sobre un paciente se toman con su historia clínica, la ficha técnica vigente y las guías locales; ninguna figura reemplaza el juicio clínico.';

const recorte = (t, n) => (t.length <= n ? t : `${t.slice(0, t.lastIndexOf(' ', n - 1))}…`);
const cssTexto = (t) => `"${String(t).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, ' ')}"`;
const llano = (t) => String(t).replace(/\*\*/g, '');
// La aprobación de Karla para publicar (plan.mjs) quita la marca de edición preliminar.
const preliminar = (libro) => !libro.aprobacion && (!libro.revision || libro.pendiente);
const logoColor = (libro) => logo({ tinta: libro.marca.hondo, medio: libro.marca.color, acento: libro.marca.acento });

/* ── Preliminares ─────────────────────────────────────────── */

function portadilla(libro) {
  return `<section class="preliminar portadilla"><h1>${esc(libro.titulo)}</h1><p>${esc(libro.coleccion.nombre)}${libro.volumen ? ` · Volumen ${libro.volumen.n}` : ''}</p></section>`;
}

function paginaDeSerie(libro) {
  const lista = libro.hermanos?.length > 1
    ? `<span class="rotulo">En esta colección</span><ol>${libro.hermanos.map((h) => `<li${h.slug === libro.slug ? ' class="actual"' : ''}><span>${h.volumen ? `Vol. ${h.volumen.n}` : '·'}</span><b>${esc(h.titulo)}</b></li>`).join('')}</ol>`
    : '';
  return `<section class="preliminar serie-pag">${lista}</section>`;
}

function titular(libro) {
  const v = libro.volumen;
  return `<section class="preliminar titular" id="titular">
    <div class="tit-sello">${logoColor(libro)}<span>${esc(libro.marca.sello)}</span></div>
    <p class="tit-col">${esc(libro.coleccion.nombre)}</p>
    <h1>${esc(libro.titulo)}</h1>
    ${libro.subtitulo ? `<p class="tit-sub">${esc(libro.subtitulo)}</p>` : ''}
    <div class="tit-filete"></div>
    <p class="tit-edicion">${esc(libro.edicion)}${v ? `<br>Volumen ${v.n} de ${v.de}` : ''}<br>${esc(libro.publicoNombre)}</p>
    <p class="tit-pie">Edvanta · Biblioteca Profesional KH<br>Barranquilla, Colombia · ${libro.fecha.slice(0, 4)}</p>
  </section>`;
}

function legal(libro, modo) {
  const ap = libro.aprobacion;
  const aprobada = ap ? `Aprobación para publicación: ${esc(ap.nombre)}, ${esc(ap.profesion.toLowerCase())}, ${fechaLarga(ap.fecha)}.` : '';
  const rev = ap
    ? (libro.revision ? `Revisión del texto de origen: ${esc(libro.revision.nombre)}${libro.revision.profesion ? `, ${esc(libro.revision.profesion.toLowerCase())}` : ''}, ${fechaLarga(libro.revision.fecha)}. ${aprobada}` : aprobada)
    : libro.revision
    ? `${libro.pendiente ? 'Revisión del texto de origen' : 'Revisión'}: ${esc(libro.revision.nombre)}${libro.revision.profesion ? `, ${esc(libro.revision.profesion.toLowerCase())}` : ''}, ${fechaLarga(libro.revision.fecha)}.${libro.pendiente ? ` Pendiente de su revisión: ${esc(libro.pendiente)}. Esta edición no se vende hasta que la tenga.` : ''}`
    : `Estado: edición preliminar. El texto de origen${libro.fechaTexto ? ` se escribió el ${fechaLarga(libro.fechaTexto)} y` : ''} todavía no tiene la revisión de Karla Hernández, química farmacéutica. Esta edición no se vende hasta que la tenga.`;
  return `<section class="preliminar legal">
    <p class="leg-titulo">${esc(libro.titulo)}</p>
    <p>${esc(libro.edicion)} · ${esc(libro.coleccion.nombre)}${libro.volumen ? `, volumen ${libro.volumen.n} de ${libro.volumen.de}` : ''}.</p>
    <p>Edición del ${fechaLarga(libro.fecha)}. Identificador: ${esc(libro.slug)}${modo === 'imprenta' ? ' · interior para imprenta' : ''}.</p>
    <p>${esc(libro.origen)}</p>
    <p class="${preliminar(libro) ? 'preliminar-aviso' : ''}">${rev}</p>
    <p>Dirección editorial: Karla Hernández, química farmacéutica clínica de la Universidad del Atlántico, cofundadora de Edvanta.</p>
    <p>Imágenes: figuras de revistas científicas de acceso abierto (CC0, CC BY o CC BY-SA), con su crédito junto a cada imagen y en el anexo de créditos. Las licencias de las imágenes son las de sus autores; el texto y el diseño son de Edvanta.</p>
    ${libro.portada?.credito ? `<p>Cubierta: detalle de la imagen de ${esc(libro.portada.credito.fuente)}. ${esc(libro.portada.credito.licencia)}. ${libro.plantilla ? 'Recorte de Edvanta' : 'Recorte y duotono de Edvanta'}.</p>` : ''}
    <p>Formato 17 × 24 cm. Compuesto en Source Serif 4${libro.plantilla ? ', Manrope y Caveat Brush' : ' y Manrope'} (SIL Open Font License).</p>
    <p class="aviso">${libro.publico === 'pacientes' ? AVISO_SALUD : AVISO_PROFESIONAL}</p>
    <p>© ${libro.fecha.slice(0, 4)} Edvanta · Biblioteca Profesional KH. Uso personal. Prohibida su reventa o distribución sin autorización.</p>
    <p>edvanta.co · Barranquilla, Colombia</p>
  </section>`;
}

function comoUsar(libro) {
  return `<section class="preliminar como-usar" id="como-usar">
    <p class="cap-kicker">Cómo usar este libro</p>
    <h1 class="cap-titulo">${esc(libro.edicion)}</h1>
    <p class="entrada">${esc(libro.descripcion)}</p>
    <div class="usos">${COMO_USAR[libro.obra || libro.publico].map(([t, d]) => `<div class="uso"><strong>${esc(t)}</strong><p>${esc(d)}</p></div>`).join('')}</div>
  </section>`;
}

function indice(libro) {
  const fila = (id, etiqueta, titulo, cls = '') => `<li class="toc-f ${cls}"><a href="#${id}"><span class="toc-n">${etiqueta}</span><span class="toc-t"><b>${titulo}</b></span><span class="toc-p" data-id="${id}">·</span></a></li>`;
  const partes = libro.partes.map((p) => {
    const cabeza = p.unidad && libro.partes.length > 1 ? fila(`unidad-${p.unidad.numero}`, `${p.unidad.etiqueta || 'Unidad'} ${p.unidad.numero}`, enLinea(p.unidad.titulo), 'toc-unidad') : '';
    return cabeza + p.capitulos.map((c) => fila(`cap-${c.numero}`, libro.publico === 'pacientes' ? String(c.numero).padStart(2, '0') : String(c.numero), enLinea(c.titulo))).join('');
  }).join('');
  const anexos = libro.anexos.map((a) => fila(`anexo-${a.id}`, 'Anexo', esc(a.titulo), 'toc-anexo')).join('');
  return `<section class="preliminar indice" id="indice"><p class="cap-kicker">Contenido</p><h1 class="cap-titulo">Índice</h1><ol class="toc">${partes}${anexos}</ol></section>`;
}

function divisor(u, libro) {
  return `<section class="divisor" id="unidad-${u.numero}"><p class="div-n">${esc(u.etiqueta || 'Unidad')}</p><p class="div-num">${String(u.numero).padStart(2, '0')}</p><h1>${enLinea(u.titulo)}</h1><ol>${u.clases.map((c) => `<li><span>${c.n}</span><b>${enLinea(c.titulo)}</b></li>`).join('')}</ol><p class="div-col">${esc(libro.coleccion.nombre)}${libro.volumen ? ` · Volumen ${libro.volumen.n}` : ''}</p></section>`;
}

function colofon(libro) {
  return `<section class="colofon" id="colofon">${logoColor(libro)}<p>Este libro forma parte de la Biblioteca Edvanta. Se compuso en Source Serif 4 y Manrope, en formato de 17 × 24 cm, a partir del contenido citado de ${libro.fuenteNombre || (libro.publico === 'pacientes' ? 'Edvanta Contigo' : 'las clases del Aula de Edvanta')}. Edición del ${fechaLarga(libro.fecha)}, Barranquilla, Colombia.</p></section>`;
}

/* ── Reglas de página ─────────────────────────────────────── */

const CAJA = {
  cabeza: 'font: 600 6.2pt var(--sans); letter-spacing: .16em; text-transform: uppercase; color: #5a5a5a; vertical-align: bottom; padding-bottom: 7mm;',
  folio: 'font: 700 7.8pt var(--sans); color: var(--m-hondo); vertical-align: top; padding-top: 8mm; font-variant-numeric: lining-nums;',
};

function cabezas(nombre, verso, recto) {
  return `@page ${nombre}:left { @top-left { content: ${cssTexto(verso)}; ${CAJA.cabeza} } @bottom-left { content: counter(page); ${CAJA.folio} } }
@page ${nombre}:right { @top-right { content: ${cssTexto(recto)}; ${CAJA.cabeza} } @bottom-right { content: counter(page); ${CAJA.folio} } }`;
}
function soloFolio(nombre) {
  return `@page ${nombre}:left { @bottom-left { content: counter(page); ${CAJA.folio} } }
@page ${nombre}:right { @bottom-right { content: counter(page); ${CAJA.folio} } }`;
}

/** Cabeza de página de un capítulo: lo que va antes de los dos puntos, si el título es largo. */
const cabezaDe = (titulo) => { const t = llano(titulo); const corto = t.split(/:\s/)[0]; return t.length > 44 && corto.length >= 12 ? corto : t; };

/** Cada capítulo abre página (bibliotecas de artículos): puede tener su propia cabeza sin forzar saltos. */
const capitulosAbrenPagina = (libro) => libro.capitulos.length > 0 && libro.capitulos.every((c) => c.nuevaPagina);

function paginas(libro, modo) {
  const corto = recorte(libro.tituloCorto || libro.titulo, 58);
  const r = [
    '@page { size: 170mm 240mm; margin: 20mm 19mm 22mm 19mm; }',
    modo === 'imprenta'
      ? '@page :left { margin-left: 16mm; margin-right: 22mm; } @page :right { margin-left: 22mm; margin-right: 16mm; }'
      : '',
    '@page portada { margin: 0; }',
    soloFolio('apertura'),
    cabezas('cuerpo', corto, libro.publico === 'pacientes' ? libro.edicion : corto),
  ];
  for (const p of libro.partes) {
    if (libro.publico === 'estudiantes' && p.unidad) r.push(cabezas(`uni-${p.unidad.numero}`, corto, `Unidad ${p.unidad.numero} · ${recorte(llano(p.unidad.titulo), 56)}`));
  }
  if (libro.obra || (libro.publico === 'pacientes' && capitulosAbrenPagina(libro))) {
    for (const c of libro.capitulos) r.push(cabezas(`cap-${c.numero}`, corto, recorte(cabezaDe(c.titulo), 60)));
  } else if (libro.publico === 'profesionales' || libro.publico === 'universitarios') {
    for (const c of libro.capitulos) r.push(cabezas(`cap-${c.numero}`, corto, `${c.numero} · ${recorte(cabezaDe(c.titulo), 60)}`));
  }
  for (const a of libro.anexos) r.push(cabezas(`anexo-${a.id}`, corto, a.titulo));
  return r.join('\n');
}

/* ── Siglas que no se parten ──────────────────────────────── */

/**
 * Evita que una sigla con guion y número se parta al final de línea
 * («GLP-1», «iDPP-4», «PD-L1», «COVID-19»). Solo toca texto: ni etiquetas
 * ni dibujos SVG.
 */
const SIGLA = /(?<![\p{L}\d-])((?:[\p{L}\d]+-)+[\p{L}\d]+)(?![\p{L}\d-])/gu;
const esSigla = (w) => w.split('-').some((p, i) => i > 0 && /^\d/.test(p)) || w.split('-').some((p) => p.length <= 4 && /\p{Lu}/u.test(p) && /^[\p{L}\d]+$/u.test(p) && p === p.toUpperCase());
/**
 * Las direcciones web se cortan donde se cortan en un libro: después de una
 * barra o antes de un punto, guion, signo de interrogación, igual o &; nunca
 * en medio de una palabra ni dentro de «https://».
 */
function urlsPartibles(html) {
  return html.replace(/(<span class="(?:ref-url|img-url|enlace)">)([^<]+)(<\/span>)/g, (_, a, u, z) => {
    const m = u.match(/^(https?:\/\/)?(.*)$/s);
    const resto = m[2].replace(/(\/+)(?=.)/g, '$1<wbr>').replace(/(?<=[^\s/>])([.?#=_~-]|&amp;)(?=.)/g, '<wbr>$1');
    return a + (m[1] || '') + resto + z;
  });
}
function sinCortarSiglas(html) {
  return html.split(/(<svg[\s\S]*?<\/svg>|<[^>]+>)/).map((x) => (x.startsWith('<') ? x : x.replace(SIGLA, (w) => (esSigla(w) ? `<span class="nw">${w}</span>` : w)))).join('');
}

/* ── El libro ─────────────────────────────────────────────── */

const FUENTES = new URL('../fuentes/', import.meta.url);

export function estilosBase() {
  const f = (n) => pathToFileURL(new URL(n, FUENTES).pathname).href;
  const base = readFileSync(new URL('../estilos.css', import.meta.url), 'utf8').replace(/__F_([\w-]+)__/g, (_, n) => f(`${n}.woff2`));
  // Pruebas de diseño: EBOOK_CSS_EXTRA apunta a una hoja que se añade al final (p. ej., otra tipografía).
  return process.env.EBOOK_CSS_EXTRA ? `${base}\n${readFileSync(process.env.EBOOK_CSS_EXTRA, 'utf8')}` : base;
}
export const estilosCubierta = () => readFileSync(new URL('../cubierta.css', import.meta.url), 'utf8');
/** Variables de color del libro; con plantilla de área, además sus colores y la hoja juvenil. */
export const variablesDeMarca = (libro) => {
  const m = libro.marca;
  const base = `:root { --m: ${m.color}; --m-hondo: ${m.hondo}; --m-acento: ${m.acento}; --m-suave: ${m.suave}; --cub-acento: ${libro.cubierta.acento}; }`;
  const p = libro.plantilla;
  if (!p) return base;
  return `${base}
:root { --a-fondo: ${p.fondo}; --a-hondo: ${p.hondo}; --a-resaltado: ${p.resaltado}; --a-tinta: ${p.tinta}; --a-suave: ${p.suave}; --a-mano: ${p.mano}; --a-cinta: ${p.cinta};
  --m: ${p.fondo}; --m-hondo: ${p.hondo}; --m-acento: ${p.fondo}; --m-suave: ${p.suave}; --cub-acento: ${p.resaltado}; }`;
};
/** Hoja de la plantilla juvenil (va después de la base y la de cubierta). */
export const estilosPlantilla = (libro) => {
  if (!libro.plantilla) return '';
  const f = (n) => pathToFileURL(new URL(n, FUENTES).pathname).href;
  return readFileSync(new URL('../juvenil.css', import.meta.url), 'utf8').replace(/__F_([\w-]+)__/g, (_, n) => f(`${n}.woff2`));
};

/**
 * Plantilla juvenil: el resaltador va detrás de la parte principal del título
 * de cada capítulo (antes de los dos puntos; si no hay, la última palabra).
 */
function conResaltador(html) {
  return html.replace(/(<h1 class="cap-titulo">)([^<]+)(<\/h1>)/g, (_, a, t, z) => {
    const i = t.indexOf(': ');
    if (i > 0) return `${a}<span class="resalta">${t.slice(0, i)}</span>${t.slice(i)}${z}`;
    const j = t.trimEnd().lastIndexOf(' ');
    return j > 0 ? `${a}${t.slice(0, j + 1)}<span class="resalta">${t.slice(j + 1)}</span>${z}` : `${a}<span class="resalta">${t}</span>${z}`;
  });
}

/**
 * HTML del libro. `rectos` (ids que deben abrir en página impar, en orden)
 * y `sondas` (ids cuyo número de página se necesita) los usa pdf.mjs.
 */
export function htmlDelLibro(libro, { img, portada, qr, modo = 'digital' }) {
  const rectos = ['como-usar', 'indice'];
  const cuerpo = libro.partes.map((p) => {
    let div = '';
    if (p.unidad && libro.partes.length > 1) { div = divisor(p.unidad, libro); rectos.push(`unidad-${p.unidad.numero}`); }
    const caps = p.capitulos.map((c) => {
      // En el vademécum las monografías empiezan página, pero no siempre impar: serían decenas de blancas.
      if (!libro.obra && (libro.publico === 'profesionales' || libro.publico === 'universitarios')) rectos.push(`cap-${c.numero}`);
      const clases = ['capitulo', libro.continuo ? 'continuo' : '', c.nuevaPagina ? 'nueva-pagina' : ''].filter(Boolean).join(' ');
      const estilo = libro.publico !== 'pacientes' ? '' : capitulosAbrenPagina(libro) ? ` style="page: cap-${c.numero}"` : ' style="page: cuerpo"';
      return `<article class="${clases}" id="cap-${c.numero}"${estilo}>${c.html}</article>`;
    }).join('');
    return div + caps;
  }).join('');
  const anexos = libro.anexos.map((a) => { rectos.push(`anexo-${a.id}`); return `<section class="anexo" id="anexo-${a.id}" style="page: anexo-${a.id}"><p class="cap-kicker">Anexo</p><h1 class="cap-titulo">${esc(a.titulo)}</h1>${a.html}</section>`; }).join('');
  const imprenta = modo === 'imprenta';
  const delante = imprenta
    ? [portadilla(libro), paginaDeSerie(libro), titular(libro), legal(libro, modo), comoUsar(libro), indice(libro)]
    : [`<div style="page: portada">${frente(libro, portada)}</div>`, titular(libro), legal(libro, modo), comoUsar(libro), indice(libro)];
  const detras = imprenta ? [colofon(libro)] : [colofon(libro), `<div style="page: portada; break-before: page">${contra(libro, qr)}</div>`];
  const toc = [...libro.partes.flatMap((p) => [...(p.unidad && libro.partes.length > 1 ? [`unidad-${p.unidad.numero}`] : []), ...p.capitulos.map((c) => `cap-${c.numero}`)]), ...libro.anexos.map((a) => `anexo-${a.id}`)];
  const sondas = [...new Set([...rectos, ...toc, 'colofon'])];
  const nav = `<nav class="sondas" style="position:absolute; left:0; top:0; z-index:-1">${sondas.map((id) => `<a href="#${id}" style="display:block; font-size:1px; line-height:1px; color:transparent">.</a>`).join('')}</nav>`;
  const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><title>${esc(libro.titulo)}</title>
<meta name="author" content="Edvanta"><meta name="description" content="${esc(libro.descripcion)}">
<style>${variablesDeMarca(libro)}
${estilosBase()}
${estilosCubierta()}
${estilosPlantilla(libro)}
${paginas(libro, modo)}</style></head>
<body class="pub-${libro.publico} modo-${modo}${libro.obra ? ` obra-${libro.obra}` : ''}${libro.plantilla ? ` plantilla-juvenil area-${libro.plantilla.clave}` : ''}">
${nav}
${sinCortarSiglas(urlsPartibles((libro.plantilla ? conResaltador : (x) => x)(`${delante.join('\n')}
<main>${cuerpo}</main>
${anexos}
${detras.join('\n')}`)))}
</body></html>`;
  return { html, rectos: imprenta ? rectos : [], sondas };
}
