/**
 * ============================================================
 *  correo-diseno.js — El estilo de los correos de Edvanta
 *
 *  Diseño entregado por la dueña (rediseño de correos, dic-2026).
 *  Reemplaza la banda azul y las tarjetas con borde del 19-nov-2026:
 *
 *   · 640 px sobre un lila muy claro, sin tarjetas ni marcos;
 *   · una portada de color por correo (lila, menta, marino, ciruela o
 *     blanco) con el logo, un titular grande, una frase y UN botón;
 *   · debajo, una foto o la portada del curso a todo el ancho;
 *   · el contenido en filas separadas por una línea fina;
 *   · botones redondos y enlaces subrayados en verde azulado.
 *
 *  Se conserva del estilo anterior la franja «Tus opciones con Edvanta»
 *  (pedido de la dueña, 19-nov-2026), ahora en filas, y la firma de Karla
 *  en los correos que son una carta.
 *
 *  Lo usan los correos automáticos (correos-embudo.js), las campañas, los
 *  correos de compra y de la guía gratis y los de venta
 *  (scripts/generar-correos.mjs): cambiar aquí cambia todos.
 *
 *  HTML de correo: tablas y estilos en línea; sin degradados, sombras ni
 *  imágenes de fondo. Las imágenes son PNG o JPG con dirección absoluta
 *  (Outlook no abre WebP). Letras: Manrope e Inter si el equipo las tiene;
 *  si no, Segoe UI o Arial. No se descargan de ningún servidor.
 *
 *  MODO OSCURO. Las portadas de color se quedan como son; los paneles
 *  blancos, el pie y sus textos se oscurecen (clases e-*). La portada
 *  blanca pasa a lila para que el logo se siga leyendo.
 * ============================================================
 */

import { PROMOCION, promoActiva } from './promocion.js';

export const COLOR = {
  fondo: '#ECEAF4',
  blanco: '#FFFFFF',
  suave: '#F3F1FA',
  lila: '#ECE8F8',
  menta: '#E2F3F2',
  mentaClara: '#E9F6F5',
  marino: '#152D60',
  ciruela: '#443E6E',
  titulo: '#152D60',
  texto: '#33455F',
  gris: '#55667C',
  linea: '#D9D7E6',
  turquesa: '#1F666C',
  azul: '#1F666C',
  whatsapp: '#1F666C',
};

const TITULOS = "font-family:Manrope,'Segoe UI',Helvetica,Arial,sans-serif;";
const SANS = "font-family:Inter,'Segoe UI',Roboto,'Helvetica Neue',Helvetica,Arial,sans-serif;";

export const WA_NUMERO_CORREO = '573006332244';
const waDe = (mensaje) => `https://wa.me/${WA_NUMERO_CORREO}?text=${encodeURIComponent(mensaje)}`;

export const esc = (v) => String(v ?? '')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
export const conUtm = (url, campana, contenido) => {
  // Lo que va después de # debe quedar al final: los parámetros van antes.
  const [base, ancla] = String(url).split('#');
  return `${base}${base.includes('?') ? '&' : '?'}utm_source=correo&utm_medium=email&utm_campaign=${campana}&utm_content=${contenido}${ancla ? `#${ancla}` : ''}`;
};

const tabla = (filas, estilo = '') => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"${estilo ? ` style="${estilo}"` : ''}>${filas}</table>`;

/* ── Texto ──────────────────────────────────────────────────── */

export const etiqueta = (t, { centro = false } = {}) => `<p class="e-l" style="margin:0 0 8px;${SANS}font-size:15px;line-height:22px;font-weight:600;color:${COLOR.turquesa};${centro ? 'text-align:center;' : ''}">${t}</p>`;
export const titular = (t, { centro = false } = {}) => `<h2 class="e-t" style="margin:0 0 14px;${TITULOS}font-size:28px;line-height:34px;font-weight:700;letter-spacing:-0.6px;color:${COLOR.titulo};${centro ? 'text-align:center;' : ''}">${t}</h2>`;
export const subtitulo = (t) => `<h3 class="e-t" style="margin:0 0 8px;${TITULOS}font-size:20px;line-height:27px;font-weight:700;letter-spacing:-0.3px;color:${COLOR.titulo};">${t}</h3>`;
export const parrafo = (t, extra = '') => `<p class="e-p" style="margin:0 0 20px;${SANS}font-size:17px;line-height:27px;color:${COLOR.texto};${extra}">${t}</p>`;
/** El saludo con el nombre. Sin nombre no hay saludo: nada de «Hola, colega». */
export const saludo = (nombre) => (String(nombre ?? '').trim()
  ? `<p class="e-t" style="margin:0 0 16px;${SANS}font-size:17px;line-height:27px;font-weight:600;color:${COLOR.titulo};">Hola, ${esc(nombre)}:</p>`
  : '');
export const nota = (t) => `<p class="e-g" style="margin:20px 0 0;${SANS}font-size:15px;line-height:23px;color:${COLOR.gris};">${t}</p>`;
export const destacado = (t) => `<strong class="e-t" style="color:${COLOR.titulo};font-weight:600;">${t}</strong>`;
/** Un enlace dentro de un párrafo. */
export const enlaceEnTexto = (texto, url) => `<a class="e-l" href="${esc(url)}" target="_blank" style="color:${COLOR.turquesa};font-weight:600;text-decoration:underline;">${texto}</a>`;

/** Frase clave, en un bloque de color suave. */
export const cita = (t) => tabla(`<tr>
  <td class="e-menta e-t" bgcolor="${COLOR.mentaClara}" style="padding:20px 24px;background:${COLOR.mentaClara};border-radius:16px;${TITULOS}font-size:19px;line-height:28px;font-weight:600;letter-spacing:-0.2px;color:${COLOR.titulo};">${t}</td></tr>`, 'margin:4px 0 24px;');

/** Separador: una línea fina. */
export const divisor = () => tabla(`<tr>
  <td class="e-ln" style="border-top:1px solid ${COLOR.linea};font-size:0;line-height:0;">&nbsp;</td></tr>`, 'margin:28px 0 24px;');

/** Lista: una fila por idea, separadas por una línea fina. */
export const lista = (items) => tabla(items.map((t) => `<tr>
    <td class="e-p e-ln" style="padding:16px 0;border-top:1px solid ${COLOR.linea};${SANS}font-size:17px;line-height:26px;color:${COLOR.texto};">${t}</td></tr>`).join(''), 'margin:0 0 20px;');

/**
 * Filas con título, un texto opcional debajo y algo a la derecha (una
 * duración o un enlace). El texto va como HTML ya escapado.
 * @param items [{ titulo, texto?, dato?, enlace?: { texto, url, para } }]
 */
export const filas = (items) => tabla(items.map((f) => `<tr>
    <td class="e-t e-ln" valign="top" style="padding:16px 12px 16px 0;border-top:1px solid ${COLOR.linea};${SANS}font-size:16px;line-height:25px;font-weight:600;color:${COLOR.titulo};">${f.titulo}${f.texto ? `<span class="e-p" style="display:block;padding-top:2px;font-weight:400;color:${COLOR.texto};">${f.texto}</span>` : ''}</td>
    <td class="e-g e-ln" valign="top" align="right" style="padding:16px 0;border-top:1px solid ${COLOR.linea};${SANS}font-size:15px;line-height:25px;color:${COLOR.gris};white-space:nowrap;">${f.enlace ? `<a class="e-l" href="${esc(f.enlace.url)}" target="_blank"${f.enlace.para ? ` aria-label="${esc(f.enlace.para)}"` : ''} style="display:inline-block;padding:10px 0 10px 12px;margin:-10px 0;color:${COLOR.turquesa};font-weight:600;text-decoration:underline;">${f.enlace.texto}</a>` : (f.dato || '&nbsp;')}</td></tr>`).join(''), 'margin:0 0 20px;');

/** Pasos numerados. @param items [{ titulo, texto }] (HTML ya escapado) */
export const pasos = (items) => tabla(items.map((p, i) => `<tr>
    <td class="e-l e-ln" width="46" valign="top" style="width:46px;padding:16px 0;border-top:1px solid ${COLOR.linea};${TITULOS}font-size:23px;line-height:26px;font-weight:700;color:${COLOR.turquesa};">${i + 1}</td>
    <td class="e-p e-ln" valign="top" style="padding:16px 0;border-top:1px solid ${COLOR.linea};${SANS}font-size:16px;line-height:26px;color:${COLOR.texto};">${destacado(`${p.titulo}.`)} ${p.texto}</td></tr>`).join(''), 'margin:0 0 24px;');

/** Bloque suave para un dato, un paso o una recomendación. */
export const recuadro = (html) => tabla(`<tr><td class="e-suave" bgcolor="${COLOR.suave}" style="background:${COLOR.suave};border-radius:18px;padding:24px 26px;">${html}</td></tr>`, 'margin:0 0 24px;');

/** Un precio en grande y, si de verdad rigió, el de lista tachado al lado. */
export const precioConLista = (precio, precioLista) => `<p style="margin:0 0 8px;"><span class="e-t" style="${TITULOS}font-size:40px;line-height:48px;font-weight:700;letter-spacing:-1px;color:${COLOR.titulo};">${precio}</span>${precioLista ? `&nbsp;&nbsp;<span class="e-g" style="${SANS}font-size:17px;line-height:26px;color:${COLOR.gris};">Precio de lista: <s>${precioLista}</s></span>` : ''}</p>`;

/* ── Acciones ───────────────────────────────────────────────── */

const ESTILO_BOTON = {
  principal: { fondo: COLOR.turquesa, texto: '#FFFFFF' },
  oferta: { fondo: COLOR.turquesa, texto: '#FFFFFF' },
  marino: { fondo: COLOR.marino, texto: '#FFFFFF' },
  whatsapp: { fondo: COLOR.whatsapp, texto: '#FFFFFF' },
  claro: { fondo: '#FFFFFF', texto: COLOR.marino },
  contorno: { fondo: '#FFFFFF', texto: COLOR.marino, borde: COLOR.marino },
};

/** Botón redondo. Variantes: principal, marino, claro (sobre fondo oscuro), contorno y whatsapp. */
export const boton = (texto, url, { variante = 'principal', ancho = false, centro = false } = {}) => {
  const e = ESTILO_BOTON[variante] || ESTILO_BOTON.principal;
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0"${centro ? ' align="center"' : ''} style="margin:8px ${centro ? 'auto' : '0'} 6px;${ancho ? 'width:100%;' : ''}"><tr>
  <td align="center" bgcolor="${e.fondo}" style="background:${e.fondo};border-radius:40px;${e.borde ? `border:1px solid ${e.borde};` : ''}mso-padding-alt:16px 32px;">
    <a href="${esc(url)}" target="_blank" style="display:block;padding:16px 32px;${SANS}font-size:17px;line-height:22px;font-weight:600;color:${e.texto};text-decoration:none;border-radius:40px;">${texto}</a>
  </td></tr></table>`;
};

export const enlace = (texto, url, { centro = false } = {}) => `<p style="margin:10px 0 0;${centro ? 'text-align:center;' : ''}${SANS}font-size:17px;line-height:26px;"><a class="e-l" href="${esc(url)}" target="_blank" style="display:inline-block;padding:9px 0;color:${COLOR.turquesa};font-weight:600;text-decoration:underline;">${texto}</a></p>`;

/* ── Bloques ────────────────────────────────────────────────── */

/** Portada de una guía, centrada sobre un fondo suave. */
export const portada = (src, href, alt = 'Portada de la guía') => tabla(`<tr>
  <td class="e-suave" align="center" bgcolor="${COLOR.suave}" style="background:${COLOR.suave};border-radius:18px;padding:28px;">
    <a href="${esc(href)}" target="_blank"><img src="${esc(src)}" width="220" alt="${esc(alt)}" style="display:block;width:220px;max-width:100%;height:auto;border:0;"></a>
  </td></tr>`, 'margin:4px 0 24px;');

/**
 * El beneficio vigente: la cifra y el cupón.
 * Se apaga solo al vencer (promocion.js).
 */
export const beneficio = (siteUrl, campana, contenido, { titulo = 'Beneficio vigente' } = {}) => (promoActiva() ? tabla(`<tr><td class="e-menta" bgcolor="${COLOR.mentaClara}" style="background:${COLOR.mentaClara};border-radius:18px;padding:26px;">
  ${etiqueta(`${titulo}, hasta el ${PROMOCION.fechaTexto}`)}
  ${titular(`${PROMOCION.porcentaje}&nbsp;% de descuento`)}
  ${parrafo(`En todas las guías, con el cupón ${destacado(PROMOCION.codigo)}.`, 'margin:0;')}
  ${enlace('Ver las guías con descuento', conUtm(`${siteUrl}/ofertas`, campana, contenido))}
</td></tr>`, 'margin:6px 0 26px;') : '');

/** Dos caminos lado a lado (se apilan en el celular). */
export const dosCaminos = (a, b) => tabla(`<tr>
  ${[a, b].map((c, i) => `<td class="col" width="50%" valign="top" style="padding:0 ${i ? 0 : 6}px 12px ${i ? 6 : 0}px;">
    ${tabla(`<tr><td class="e-suave" bgcolor="${COLOR.suave}" style="background:${COLOR.suave};border-radius:18px;padding:22px;">
      ${etiqueta(c.etiqueta)}${subtitulo(c.titulo)}${parrafo(c.texto, 'margin:0;')}${enlace(c.accion, c.url)}
    </td></tr>`)}</td>`).join('')}
</tr>`, 'margin:4px 0 24px;');

/** P. D.: la última línea, separada por una línea fina. */
export const posdata = (t) => tabla(`<tr><td class="e-p e-ln" style="border-top:1px solid ${COLOR.linea};padding:18px 0 0;${SANS}font-size:16px;line-height:26px;color:${COLOR.texto};">
  ${destacado('P. D.')}&nbsp; ${t}</td></tr>`, 'margin:26px 0 0;');

/** Banda de color a todo el ancho, con una imagen a la izquierda si la hay. */
export const banda = ({ imagen = null, alt = '', url = null, html }) => {
  const foto = imagen ? `<img src="${esc(imagen)}" width="150" alt="${esc(alt)}" style="display:block;width:150px;max-width:100%;height:auto;border:0;border-radius:6px;">` : '';
  return `<tr><td class="px e-menta" bgcolor="${COLOR.mentaClara}" style="background:${COLOR.mentaClara};padding:34px 48px;">${tabla(`<tr>
    ${foto ? `<td class="col" width="174" valign="middle" style="width:174px;padding:0 24px 0 0;">${url ? `<a href="${esc(url)}" target="_blank">${foto}</a>` : foto}</td>` : ''}
    <td class="col" valign="middle">${html}</td></tr>`)}</td></tr>`;
};

/** Dos cifras lado a lado: la de antes y la de después. */
export const dosCifras = ([a, b]) => tabla(`<tr>
  ${[[a, COLOR.ciruela, '24px 0 0 24px'], [b, COLOR.turquesa, '0 24px 24px 0']].map(([c, color, radio]) => `<td class="c" width="50%" valign="top" bgcolor="${color}" style="background:${color};border-radius:${radio};padding:26px 28px;">
    <p class="cifra" style="margin:0 0 4px;${TITULOS}font-size:50px;line-height:56px;font-weight:700;letter-spacing:-1.5px;color:#FFFFFF;">${c.cifra}</p>
    <p style="margin:0;${SANS}font-size:16px;line-height:24px;color:#FFFFFF;">${c.texto}</p></td>`).join('')}
</tr>`, 'margin:26px 0 0;');

/** Barra de avance: un segmento por clase (o por grupo, en cursos largos). */
export const segmentos = (vas, total) => {
  if (!(total > 0) || !(vas > 0)) return '';
  const n = Math.min(total, 40);
  const llenos = Math.min(n, Math.max(1, Math.round((vas / total) * n)));
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 26px;"><tr>${Array.from({ length: n }, (_, i) => `<td height="26" bgcolor="${i < llenos ? '#A9DBDE' : '#3A4D80'}" style="height:26px;background:${i < llenos ? '#A9DBDE' : '#3A4D80'};border-right:2px solid ${COLOR.marino};font-size:0;line-height:0;">&nbsp;</td>`).join('')}</tr></table>`;
};

/**
 * La tutora virtual del curso (avatares.js), en los correos de ese curso.
 * Siempre con su rol a la vista: no firma ni se presenta como docente.
 */
export function tarjetaTutora(siteUrl, { nombre, foto, curso, url }) {
  return `<table role="presentation" class="e-tutora" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:32px 0 0;border-top:1px solid ${COLOR.linea};border-bottom:1px solid ${COLOR.linea};"><tr>
  <td width="88" valign="middle" style="padding:20px 0;"><img src="${siteUrl}${foto}" width="72" height="72" alt="" style="display:block;border-radius:36px;border:0;"></td>
  <td valign="middle" style="padding:20px 0;">
    <p class="e-t" style="margin:0;${SANS}font-size:17px;line-height:24px;font-weight:600;color:${COLOR.titulo};">${esc(nombre)}</p>
    <p class="e-g" style="margin:0 0 4px;${SANS}font-size:14px;line-height:21px;color:${COLOR.gris};">Tutora virtual${curso ? ` de ${esc(curso)}` : ' del curso'}</p>
    <p class="e-p" style="margin:0;${SANS}font-size:15px;line-height:22px;color:${COLOR.texto};">Resuelve tus dudas dentro del aula. <a class="e-l" href="${esc(url)}" style="color:${COLOR.turquesa};text-decoration:underline;">Hacerle una pregunta</a></p>
  </td></tr></table>`;
}

function firma(siteUrl, despedida) {
  return `<p class="e-p" style="margin:32px 0 14px;${SANS}font-size:17px;line-height:26px;color:${COLOR.texto};">${despedida}</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
  <td width="64" valign="middle"><img src="${siteUrl}/img/karla-real.jpg" width="48" height="48" alt="" style="display:block;border-radius:24px;border:0;"></td>
  <td valign="middle">
    <p class="e-t" style="margin:0;${SANS}font-size:16px;line-height:23px;font-weight:600;color:${COLOR.titulo};">Karla Hernández</p>
    <p class="e-g" style="margin:0;${SANS}font-size:14px;line-height:21px;color:${COLOR.gris};">Química farmacéutica clínica, Universidad del Atlántico</p>
  </td></tr></table>`;
}

/**
 * La franja fija «Tus opciones»: estudiar con certificado y escribir por
 * WhatsApp. Va en todos los correos (pedido de la dueña, 19-nov-2026).
 * `certificado: null` quita esa fila cuando el correo ya es sobre eso.
 */
export function franjaOpciones(sitio, campana, contenido, { certificado = {}, whatsapp = {} } = {}) {
  const cert = certificado && {
    titulo: 'Estudia con certificado',
    texto: 'Certificado de aprobación de Edvanta, verificable con código y QR, con revisión de tus actividades.',
    accion: 'Estudiar con certificado',
    url: `${sitio}/cursos`,
    ...certificado,
  };
  const wa = {
    titulo: 'Habla con nosotros',
    texto: 'Te orientamos por WhatsApp sobre cursos, certificados y pagos, en horario hábil.',
    accion: 'Escribir por WhatsApp',
    url: waDe('Hola, equipo Edvanta. Quiero información sobre los cursos con certificado.'),
    ...whatsapp,
  };
  const fila = (c, url) => `<tr><td class="e-p e-ln" style="padding:16px 0 10px;border-top:1px solid ${COLOR.linea};${SANS}font-size:16px;line-height:25px;color:${COLOR.texto};">
      ${destacado(c.titulo)}<br>${c.texto}<br><a class="e-l" href="${esc(url)}" target="_blank" style="display:inline-block;padding:9px 0;color:${COLOR.turquesa};font-weight:600;text-decoration:underline;">${c.accion}</a></td></tr>`;
  return `<tr><td class="px e-panel" bgcolor="#FFFFFF" style="background:#FFFFFF;padding:8px 48px 34px;">
    ${subtitulo('Tus opciones con Edvanta')}
    ${tabla(`${cert ? fila(cert, conUtm(cert.url, campana, `${contenido}-opciones`)) : ''}${fila(wa, wa.url)}`, 'margin:6px 0 0;')}
  </td></tr>`;
}

/* ── La portada del correo ──────────────────────────────────── */

const TONOS = {
  lila: { fondo: COLOR.lila, titulo: COLOR.marino, texto: COLOR.texto, antes: COLOR.turquesa, boton: 'principal', logo: 'color' },
  menta: { fondo: COLOR.menta, titulo: COLOR.marino, texto: COLOR.texto, antes: COLOR.turquesa, boton: 'principal', logo: 'color' },
  blanco: { fondo: '#FFFFFF', titulo: COLOR.marino, texto: COLOR.texto, antes: COLOR.turquesa, boton: 'principal', logo: 'color' },
  marino: { fondo: COLOR.marino, titulo: '#FFFFFF', texto: '#DFE4F4', antes: '#A9DBDE', boton: 'claro', logo: 'claro' },
  ciruela: { fondo: COLOR.ciruela, titulo: '#FFFFFF', texto: '#E2DEEF', antes: '#A9DBDE', boton: 'claro', logo: 'claro' },
};

/** Tamaño del titular según su largo: los nombres de curso no caben a 46 px. */
function medidaDelTitular(html) {
  const largo = String(html).replace(/<[^>]+>/g, '').replace(/&\w+;/g, ' ').length;
  if (largo <= 48) return ['h-g', 44, 50];
  if (largo <= 72) return ['h-m', 36, 43];
  return ['h-p', 30, 38];
}

/**
 * La portada de color: logo, titular, frase y botón.
 * @param portadaDe {
 *   tono, antes?, titulo, texto?, cifra? (precio en grande),
 *   extra? (HTML entre la frase y el botón), accion?: { texto, url, variante? },
 *   centro?, lateral?: { src, alt, url } (imagen a la derecha) }
 */
function portadaDelCorreo(h, { sitio, campana, contenido }) {
  const t = TONOS[h.tono] || TONOS.lila;
  const [clase, px, alto] = medidaDelTitular(h.titulo || '');
  const al = h.centro ? 'text-align:center;' : '';
  const interior = [
    h.antes ? `<p style="margin:0 0 ${h.cifra ? 2 : 10}px;${SANS}font-size:17px;line-height:26px;font-weight:600;color:${t.antes};${al}">${h.antes}</p>` : '',
    h.cifra ? `<h1 class="big" style="margin:0 0 14px;${TITULOS}font-size:104px;line-height:110px;font-weight:700;letter-spacing:-4px;color:${t.titulo};${al}">${h.cifra}</h1>` : '',
    h.titulo ? `<h1 class="${clase}" style="margin:0 0 16px;${TITULOS}font-size:${px}px;line-height:${alto}px;font-weight:700;letter-spacing:-1.2px;color:${t.titulo};${al}">${h.titulo}</h1>` : '',
    h.previo || '',
    h.texto ? `<p style="margin:0;${SANS}font-size:17px;line-height:27px;color:${t.texto};${al}">${h.texto}</p>` : '',
    h.extra || '',
    h.accion ? `<div style="font-size:0;line-height:20px;height:20px;">&nbsp;</div>${boton(h.accion.texto, h.accion.url, { variante: h.accion.variante || t.boton, centro: h.centro })}` : '',
  ].join('');
  const cuerpo = h.lateral ? tabla(`<tr>
      <td class="col" width="60%" valign="top" style="padding:0 20px 0 0;">${interior}</td>
      <td class="col lado" width="40%" valign="middle" align="center"><a href="${esc(h.lateral.url)}" target="_blank"><img src="${esc(h.lateral.src)}" width="208" alt="${esc(h.lateral.alt)}" style="display:block;width:208px;max-width:100%;height:auto;border:0;"></a></td>
    </tr>`) : interior;
  const clases = `px${t.fondo === '#FFFFFF' ? ' e-blanco' : ''}`;
  return `<tr><td class="${clases}" align="${h.centro ? 'center' : 'left'}" bgcolor="${t.fondo}" style="background:${t.fondo};padding:30px 48px 26px;">
    <a href="${esc(conUtm(sitio, campana, contenido))}" target="_blank"><img src="${sitio}/img/correos/logo-edvanta-${t.logo}.png" width="124" height="67" alt="Edvanta" style="display:${h.centro ? 'inline-block' : 'block'};width:124px;height:67px;border:0;${SANS}font-size:22px;font-weight:700;color:${t.titulo};"></a></td></tr>
  <tr><td class="${clases}" bgcolor="${t.fondo}" style="background:${t.fondo};padding:8px 48px 44px;">${cuerpo}</td></tr>`;
}

const imagenAncha = ({ src, alt = '', url }, titulo = COLOR.titulo) => {
  const img = `<img src="${esc(src)}" width="640" alt="${esc(alt)}" style="display:block;width:100%;max-width:640px;height:auto;border:0;${SANS}font-size:15px;line-height:24px;color:${titulo};">`;
  return `<tr><td class="e-panel" bgcolor="#FFFFFF" style="background:#FFFFFF;font-size:0;line-height:0;">${url ? `<a href="${esc(url)}" target="_blank">${img}</a>` : img}</td></tr>`;
};

/* ── Celular y modo oscuro ──────────────────────────────────── */

const OSCURO = [
  ['e-fondo', 'background', '#0F1730'],
  ['e-panel', 'background', '#172340'],
  ['e-blanco', 'background', COLOR.lila],
  ['e-suave', 'background', '#22305A'],
  ['e-menta', 'background', '#183B45'],
  ['e-pie', 'background', '#121B36'],
  ['e-t', 'color', '#F2F4FC'],
  ['e-p', 'color', '#D3DAED'],
  ['e-g', 'color', '#B4BFD8'],
  ['e-l', 'color', '#9AD6DA'],
  ['e-ln', 'border-color', '#3A4870'],
];
const reglasOscuras = OSCURO.map(([c, p, v]) => `.${c}{${p}:${v}!important}`).join('');
// Outlook en la web marca con estos atributos lo que él mismo oscurece.
const reglasOutlook = OSCURO.filter(([, p]) => p !== 'border-color')
  .map(([c, p, v]) => `[data-ogs${p === 'color' ? 'c' : 'b'}] .${c}{${p}:${v}!important}`).join('');

const ESTILOS = `:root{color-scheme:light dark;supported-color-schemes:light dark}
@media (max-width:600px){.px{padding-left:24px!important;padding-right:24px!important}.col{display:block!important;width:100%!important;padding-right:0!important;padding-left:0!important;box-sizing:border-box}.col+.col{padding-top:22px!important}.lado img{margin:0 auto}.c{padding:20px 18px!important}.cifra{font-size:36px!important;line-height:42px!important;letter-spacing:-1px!important}.h-g{font-size:34px!important;line-height:39px!important}.h-m{font-size:30px!important;line-height:36px!important}.h-p{font-size:26px!important;line-height:33px!important}.big{font-size:72px!important;line-height:78px!important;letter-spacing:-3px!important}}
@media (prefers-color-scheme:dark){${reglasOscuras}}
${reglasOutlook}`;

/**
 * El correo completo.
 * @param hero la portada de color (ver portadaDelCorreo).
 * @param encabezado [antetítulo, título]: la forma corta, con `tono`.
 * @param imagen { src, alt, url? } a todo el ancho, debajo de la portada.
 * @param bandas filas de tabla a todo el ancho después del cuerpo (banda()).
 * @param firmado si cierra con la despedida y la firma de Karla (las cartas).
 * @param marketing si es un correo de novedades o de venta (lleva enlace de baja).
 * @param motivo por qué le llega este correo, en texto plano. Debe ser
 *   verdad para quien lo recibe.
 * @param tutora la tutora virtual del curso ({ nombre, foto, curso, url }), en los correos de un curso.
 * @param opciones textos y enlaces de la franja «Tus opciones» ({ certificado, whatsapp }).
 */
export function cartaCorreo({
  siteUrl, asunto, pre, hero, encabezado, tono = 'lila', imagen = null, cuerpo = '', bandas = '', campana, contenido, marketing = false, tutora = null,
  firmado = true, despedida = 'Cordialmente,', bajaUrl, opciones = {},
  motivo = marketing ? 'Recibes este correo porque pediste novedades de Edvanta.' : 'Recibes este correo por algo que hiciste en edvanta.co.',
}) {
  const sitio = String(siteUrl || 'https://edvanta.co').replace(/\/+$/, '');
  const h = hero || (encabezado ? { tono, antes: encabezado[0], titulo: encabezado[1] } : { tono, titulo: esc(asunto) });
  const interior = `${cuerpo}${tutora ? tarjetaTutora(sitio, tutora) : ''}${firmado ? firma(sitio, despedida) : ''}`;
  const delPie = `color:${COLOR.turquesa};text-decoration:underline;`;

  return `<!doctype html>
<html lang="es" xmlns="http://www.w3.org/1999/xhtml"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="x-apple-disable-message-reformatting"><meta name="format-detection" content="telephone=no,date=no,address=no,email=no"><meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark"><title>${esc(asunto)}</title>
<!--[if mso]><style>*{font-family:Arial,sans-serif!important}table{border-collapse:collapse}</style><![endif]-->
<style>${ESTILOS}</style></head>
<body class="e-fondo" style="margin:0;padding:0;background:${COLOR.fondo};-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${esc(pre)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" class="e-fondo" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${COLOR.fondo}" style="background:${COLOR.fondo};"><tr><td align="center">
<table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:640px;">
  ${portadaDelCorreo(h, { sitio, campana, contenido })}
  ${imagen?.src ? imagenAncha(imagen) : ''}
  ${interior ? `<tr><td class="px e-panel" bgcolor="#FFFFFF" style="background:#FFFFFF;padding:40px 48px 40px;">${interior}</td></tr>` : ''}
  ${bandas}
  ${bandas ? `<tr><td class="e-panel" height="28" bgcolor="#FFFFFF" style="background:#FFFFFF;height:28px;font-size:0;line-height:0;">&nbsp;</td></tr>` : ''}
  ${franjaOpciones(sitio, campana, contenido, opciones)}
  <tr><td class="px e-pie" bgcolor="${COLOR.suave}" style="background:${COLOR.suave};padding:30px 48px 38px;">
    <p class="e-g" style="margin:0 0 8px;${SANS}font-size:14px;line-height:22px;color:${COLOR.gris};">Edvanta S.A.S., educación farmacéutica. Medellín, Colombia.</p>
    <p class="e-g" style="margin:0 0 8px;${SANS}font-size:14px;line-height:22px;color:${COLOR.gris};">Certificados verificables en <a class="e-l" href="${sitio}/certificados" style="${delPie}">edvanta.co/certificados</a>.</p>
    <p class="e-g" style="margin:0;${SANS}font-size:14px;line-height:22px;color:${COLOR.gris};">${esc(motivo)} ${marketing ? `<a class="e-l" href="${esc(bajaUrl || `${sitio}/contacto?asunto=baja`)}" style="${delPie}">Dejar de recibir estos correos</a>. ` : ''}<a class="e-l" href="${sitio}/tratamiento-de-datos" style="${delPie}">Tratamiento de datos</a>.</p>
  </td></tr>
</table></td></tr></table></body></html>`;
}
