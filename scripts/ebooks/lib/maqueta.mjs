/**
 * El libro completo en un solo HTML para imprimir con Chromium:
 * portada, página legal, cómo usar la guía, índice, capítulos, anexos y
 * contraportada. Encabezados y números de página van en las cajas de
 * margen de @page; cada capítulo usa su propia página con nombre para
 * llevar su título en el encabezado.
 */
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { esc, enLinea, fechaLarga } from './texto.mjs';

const COMO_USAR = {
  profesionales: [
    ['Lectura citada', 'Cada afirmación lleva su número de referencia, en normas Vancouver; la lista está al final de cada capítulo, con DOI o enlace.'],
    ['Figuras para decidir', 'Tablas, flujos, líneas de tiempo y gráficos con datos de la fuente citada. Se leen solos, sin volver al párrafo.'],
    ['Imágenes de revistas', 'Fotografías clínicas, imágenes diagnósticas y esquemas publicados en revistas científicas de acceso abierto, con su crédito y licencia.'],
    ['Ejemplo y caso', 'Un problema resuelto paso a paso y un caso con la respuesta razonada, también la de las opciones que no son.'],
  ],
  universitarios: [
    ['Antes de empezar', 'Dos preguntas para activar lo que ya sabes. Respóndelas antes de leer.'],
    ['Pausas', 'Entre secciones, una pregunta corta para comprobar que entendiste. Las respuestas están en el solucionario.'],
    ['Ahora tú', 'Un problema parecido al ejemplo resuelto, con pistas. La solución completa está al final.'],
    ['Comprueba y repasa', 'Preguntas de autoevaluación, mapa conceptual, glosario y plan de estudio para preparar parciales.'],
  ],
  estudiantes: [
    ['Conceptos y mapa', 'Las definiciones que más se preguntan y un mapa para ver cómo se relacionan.'],
    ['Figuras clave', 'Las tablas y esquemas que resumen el tema, con su fuente.'],
    ['Errores frecuentes', 'Lo que más se confunde en la práctica y cómo corregirlo.'],
    ['Tarjetas de repaso', 'Tapa la columna derecha, responde en voz alta y comprueba.'],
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

function portada(libro, img) {
  const hero = libro.portada ? `<div class="por-hero"><img src="${esc(img(libro.portada.src))}" alt=""></div>` : '';
  const pendiente = libro.revision && !libro.pendiente ? '' : '<p class="por-preliminar">Edición preliminar · pendiente de revisión editorial</p>';
  return `<section class="portada" style="page: portada">
    <div class="por-arriba"><span class="por-sello">${esc(libro.marca.sello)}</span><span class="por-edicion">${esc(libro.edicion)}</span></div>
    <div class="por-centro">
      <p class="por-coleccion">${esc(libro.coleccion.nombre)}${libro.volumen ? ` · Volumen ${libro.volumen.n} de ${libro.volumen.de}` : ''}</p>
      <h1 class="por-titulo">${esc(libro.titulo)}</h1>
      ${libro.subtitulo ? `<p class="por-subtitulo">${esc(libro.subtitulo)}</p>` : ''}
    </div>
    ${hero}
    <div class="por-abajo">
      <ul class="por-datos">${libro.datosPortada.map(([n, t]) => `<li><strong>${esc(n)}</strong><span>${esc(t)}</span></li>`).join('')}</ul>
      <p class="por-publico">${esc(libro.publicoNombre)}</p>
      ${pendiente}
      <p class="por-sitio">edvanta.co</p>
    </div>
  </section>`;
}

function legal(libro) {
  const rev = libro.revision
    ? `${libro.pendiente ? 'Revisión del texto de origen' : 'Revisión'}: ${esc(libro.revision.nombre)}${libro.revision.profesion ? `, ${esc(libro.revision.profesion.toLowerCase())}` : ''}, ${fechaLarga(libro.revision.fecha)}.${libro.pendiente ? ` Pendiente de su revisión: ${esc(libro.pendiente)}. Esta edición no se vende hasta que la tenga.` : ''}`
    : `Estado: edición preliminar. El texto de origen${libro.fechaTexto ? ` se escribió el ${fechaLarga(libro.fechaTexto)} y` : ''} todavía no tiene la revisión de Karla Hernández, química farmacéutica. Esta edición no se vende hasta que la tenga.`;
  return `<section class="legal" style="page: legal">
    <h2>${esc(libro.titulo)}</h2>
    <p>${esc(libro.edicion)} · ${esc(libro.coleccion.nombre)}${libro.volumen ? `, volumen ${libro.volumen.n} de ${libro.volumen.de}` : ''}.</p>
    <p>Edición del ${fechaLarga(libro.fecha)}. Identificador: ${esc(libro.slug)}.</p>
    <p>${esc(libro.origen)}</p>
    <p>${rev}</p>
    <p>Dirección editorial: Karla Hernández, química farmacéutica clínica de la Universidad del Atlántico, cofundadora de Edvanta.</p>
    <p>Imágenes: figuras de revistas científicas de acceso abierto (CC0, CC BY o CC BY-SA), con su crédito junto a cada imagen y en el anexo de créditos. Las licencias de las imágenes son las de sus autores; el texto y el diseño son de Edvanta.</p>
    <p class="aviso">${libro.publico === 'pacientes' ? AVISO_SALUD : AVISO_PROFESIONAL}</p>
    <p>© ${libro.fecha.slice(0, 4)} Edvanta · Biblioteca Profesional KH. Uso personal. Prohibida su reventa o distribución sin autorización.</p>
    <p>edvanta.co · Barranquilla, Colombia</p>
  </section>`;
}

function comoUsar(libro) {
  return `<section class="como-usar" style="page: cuerpo">
    <p class="cap-kicker">Cómo usar esta guía</p>
    <h1 class="cap-titulo">${esc(libro.edicion)}</h1>
    <p class="entrada">${esc(libro.descripcion)}</p>
    <div class="usos">${COMO_USAR[libro.publico].map(([t, d]) => `<div class="uso"><strong>${esc(t)}</strong><p>${esc(d)}</p></div>`).join('')}</div>
  </section>`;
}

function indice(libro) {
  const fila = (id, etiqueta, titulo, cls = '') => `<li class="toc-f ${cls}"><a href="#${id}"><span class="toc-n">${etiqueta}</span><span class="toc-t">${titulo}</span><span class="toc-p" data-id="${id}">·</span></a></li>`;
  const partes = libro.partes.map((p) => {
    const cabeza = p.unidad && libro.partes.length > 1 ? fila(`unidad-${p.unidad.numero}`, `Unidad ${p.unidad.numero}`, enLinea(p.unidad.titulo), 'toc-unidad') : '';
    return cabeza + p.capitulos.map((c) => fila(`cap-${c.numero}`, libro.publico === 'pacientes' ? String(c.numero).padStart(2, '0') : String(c.numero), enLinea(c.titulo))).join('');
  }).join('');
  const anexos = libro.anexos.map((a) => fila(`anexo-${a.id}`, 'Anexo', esc(a.titulo), 'toc-anexo')).join('');
  return `<section class="indice" style="page: cuerpo"><p class="cap-kicker">Contenido</p><h1 class="cap-titulo">Índice</h1><ol class="toc">${partes}${anexos}</ol></section>`;
}

function divisor(u, libro) {
  return `<section class="divisor" id="unidad-${u.numero}" style="page: divisor"><p class="div-n">Unidad ${u.numero}</p><h1>${enLinea(u.titulo)}</h1><ol>${u.clases.map((c) => `<li><span>${c.n}</span>${enLinea(c.titulo)}</li>`).join('')}</ol><p class="div-col">${esc(libro.coleccion.nombre)}</p></section>`;
}

function contraportada(libro, qr) {
  const otros = libro.hermanos?.length ? `<div class="con-serie"><span class="rotulo">En esta colección</span><ol>${libro.hermanos.map((h) => `<li${h.slug === libro.slug ? ' class="actual"' : ''}>${h.volumen ? `<span>Vol. ${h.volumen.n}</span>` : ''}${esc(h.titulo)}</li>`).join('')}</ol></div>` : '';
  return `<section class="contraportada" style="page: portada">
    <div class="con-cuerpo">
      <p class="por-sello">${esc(libro.marca.sello)}</p>
      <h2>${esc(libro.titulo)}</h2>
      <p>${esc(libro.descripcion)}</p>
      ${otros}
    </div>
    <div class="con-pie">
      <div class="con-qr">${qr}</div>
      <div><strong>${esc(libro.cta.titulo)}</strong><p>${esc(libro.cta.texto)}</p><p class="enlace">${esc(libro.cta.url)}</p></div>
    </div>
  </section>`;
}

/** CSS de las páginas con nombre: el encabezado de cada capítulo. */
function paginas(libro) {
  const corto = cssTexto(recorte(libro.tituloCorto || libro.titulo, 60));
  const reglas = [`@page cuerpo { @top-left { content: ${corto}; } }`, `@page anexo { @top-left { content: ${corto}; } }`];
  if (!libro.continuo) {
    for (const c of libro.capitulos) {
      reglas.push(`@page cap-${c.numero} { @top-left { content: ${cssTexto(`Capítulo ${c.numero} · ${recorte(c.titulo.replace(/\*\*/g, ''), 62)}`)}; } @top-right { content: ${corto}; } }`);
    }
  }
  return reglas.join('\n');
}

/**
 * Evita que una sigla con guion y número se parta al final de línea
 * («GLP-1», «iDPP-4», «PD-L1», «COVID-19»). Solo toca texto: ni etiquetas
 * ni dibujos SVG.
 */
const SIGLA = /(?<![\p{L}\d-])((?:[\p{L}\d]+-)+[\p{L}\d]+)(?![\p{L}\d-])/gu;
const esSigla = (w) => w.split('-').some((p, i) => i > 0 && /^\d/.test(p)) || w.split('-').some((p) => p.length <= 4 && /\p{Lu}/u.test(p) && /^[\p{L}\d]+$/u.test(p) && p === p.toUpperCase());
function sinCortarSiglas(html) {
  return html.split(/(<svg[\s\S]*?<\/svg>|<[^>]+>)/).map((x) => (x.startsWith('<') ? x : x.replace(SIGLA, (w) => (esSigla(w) ? `<span class="nw">${w}</span>` : w)))).join('');
}

export function htmlDelLibro(libro, { raiz, img, qr }) {
  const fuente = (f) => pathToFileURL(path.join(raiz, 'public', 'fuentes', f)).href;
  const css = readFileSync(new URL('../estilos.css', import.meta.url), 'utf8')
    .replaceAll('__INTER__', fuente('inter-latin.woff2')).replaceAll('__INTER_ES__', fuente('inter-es.woff2'))
    .replaceAll('__MANROPE__', fuente('manrope-latin.woff2')).replaceAll('__MANROPE_ES__', fuente('manrope-es.woff2'));
  const m = libro.marca;
  const vars = `:root { --m: ${m.color}; --m-hondo: ${m.hondo}; --m-acento: ${m.acento}; --m-suave: ${m.suave}; }`;
  const cuerpo = libro.partes.map((p) => {
    const div = p.unidad && libro.partes.length > 1 ? divisor(p.unidad, libro) : '';
    const caps = p.capitulos.map((c) => `<article class="capitulo${libro.continuo ? ' continuo' : ''}" id="cap-${c.numero}" style="page: ${libro.continuo ? 'cuerpo' : `cap-${c.numero}`}">${c.html}</article>`).join('');
    return div + caps;
  }).join('');
  const anexos = libro.anexos.map((a) => `<section class="anexo" id="anexo-${a.id}" style="page: anexo"><p class="cap-kicker">Anexo</p><h1 class="cap-titulo">${esc(a.titulo)}</h1>${a.html}</section>`).join('');
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><title>${esc(libro.titulo)}</title>
<meta name="author" content="Edvanta"><meta name="description" content="${esc(libro.descripcion)}">
<style>${vars}\n${css}\n${paginas(libro)}</style></head>
<body class="pub-${libro.publico}">
${sinCortarSiglas(`${portada(libro, img)}
${legal(libro)}
${comoUsar(libro)}
${indice(libro)}
<main>${cuerpo}</main>
${anexos}
${contraportada(libro, qr)}`)}
</body></html>`;
}
