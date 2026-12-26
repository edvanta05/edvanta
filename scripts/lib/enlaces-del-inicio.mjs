/**
 * ============================================================
 *  enlaces-del-inicio.mjs — El HTML estático del inicio y de Contigo
 *
 *  Search Console (26-nov-2026) mostraba 1.594 páginas «Descubiertas:
 *  actualmente sin indexar» y, en las que inspeccionamos, «Página de
 *  referencia: no se ha detectado ninguna». La causa principal: el
 *  inicio, la página con más autoridad, le llegaba a Google sin un solo
 *  enlace (era solo la plantilla de la app), y /contigo tenía 9.
 *
 *  Aquí se arma el contenido que va dentro de <div id="root"> para esas
 *  dos páginas: secciones, todos los cursos propios por área, los grupos
 *  de apoyo y los artículos para pacientes. La app lo reemplaza al cargar;
 *  los buscadores lo leen sin ejecutar JavaScript.
 *
 *  Lo usa scripts/prerenderizar-paginas.mjs.
 * ============================================================
 */

import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as Iconos from 'lucide-react';
import { LAMINAS, MEDIA_MOVIL, TRAZO } from '../../src/data/edvanta/heroInicio.js';

const esc = (t) => String(t ?? '')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const lista = (items) => `<ul>${items.map(([texto, href]) => `<li><a href="${esc(href)}">${esc(texto)}</a></li>`).join('')}</ul>`;

/** Las secciones del sitio que existen y responden 200 (revisadas el 26-nov-2026). */
export const SECCIONES = [
  ['Cursos online con certificado', '/cursos'],
  ['Escuelas', '/escuelas'],
  ['Carreras', '/carreras'],
  ['Rutas de aprendizaje', '/rutas'],
  ['Competencias', '/competencias'],
  ['Artículos', '/articulos'],
  ['Vademécum', '/vademecum'],
  ['Casos clínicos', '/casos-clinicos'],
  ['Exámenes de práctica', '/examenes'],
  ['Grupos de apoyo para pacientes', '/comunidades'],
  ['Edvanta Contigo: salud para pacientes', '/contigo'],
  ['Guías prácticas', '/guias'],
  ['Formación para instituciones', '/instituciones'],
  ['Ofertas', '/ofertas'],
  ['Herramientas', '/herramientas'],
  ['Recursos para estudiantes de Química Farmacéutica', '/recursos-para-estudiantes-de-quimica-farmaceutica'],
  ['Empleo farmacéutico', '/empleo'],
  ['Feliz Sin Tiroides', '/feliz-sin-tiroides'],
];

/** Lee de la API todos los cursos propios publicados (hay más de 60: por público y por área). */
export async function cursosPropios(sitio, { timeoutMs = 8000, api = sitio } = {}) {
  const leer = async (q) => {
    const r = await fetch(`${api}/api/cursos-edvanta?${q}`, {
      signal: AbortSignal.timeout(timeoutMs), headers: { 'User-Agent': 'edvanta-prerender' },
    });
    if (!r.ok) throw new Error(`${q}: ${r.status}`);
    return (await r.json()).data || [];
  };
  const base = [...await leer('limit=60&publico=profesionales'), ...await leer('limit=60&publico=pacientes')];
  const areas = [...new Set(base.map((c) => c.area).filter(Boolean))];
  const porArea = (await Promise.all(areas.map((a) => leer(`limit=60&area=${encodeURIComponent(a)}`).catch(() => [])))).flat();
  const vistos = new Map();
  for (const c of [...base, ...porArea]) if (c?.to && !vistos.has(c.to)) vistos.set(c.to, c);
  return [...vistos.values()];
}

/** Artículos para pacientes, los más recientes primero. */
export function articulosParaPacientes(articulos, n = 30) {
  return articulos
    .filter((a) => a.marca === 'contigo')
    .sort((a, b) => String(b.updated || b.date || '').localeCompare(String(a.updated || a.date || '')))
    .slice(0, n);
}

/** Los tres públicos de la franja superior (PUBLICOS_NAV de src/config/navEdvanta.js). */
export const PUBLICOS_DE_LA_CABECERA = [
  ['Profesionales', '/escuelas'],
  ['Pacientes', '/contigo'],
  ['Instituciones', '/instituciones'],
];

/** Un icono de lucide-react, igual al que dibuja la aplicación. */
const icono = (nombre, clase = 'i') => {
  if (!Iconos[nombre]) throw new Error(`No existe el icono ${nombre} en lucide-react`);
  return renderToStaticMarkup(createElement(Iconos[nombre], { className: clase, 'aria-hidden': 'true' }));
};

/**
 * El encabezado y el carrusel del inicio, en HTML (21-dic-2026; diseño nuevo
 * del 22-dic-2026).
 *
 * La imagen de la primera lámina es el elemento LCP del inicio. Antes solo la
 * dibujaba React, y la aplicación se pide después de pintar
 * (js-despues-de-pintar.mjs): en el celular la descarga empezaba tarde
 * (PageSpeed: LCP de 3,6 a 4,5 s). Ahora el HTML trae la misma imagen, con el
 * mismo srcset y sizes que src/components/Hero.jsx, y el navegador la pide
 * desde el primer byte.
 *
 * Las etiquetas y las clases son las de SiteHeader.jsx, GlobalSearch.jsx y
 * Hero.jsx: así nada salta cuando la aplicación reemplaza este HTML. Lo
 * compara src/__tests__/inicio-nuevo.test.jsx. El buscador ya funciona
 * como formulario; el menú, las sugerencias y el carrito llegan con React.
 */
/**
 * Las precargas del inicio: la imagen de la primera lámina (23-dic-2026).
 *
 * Es el elemento LCP del inicio. Aunque el HTML ya la trae con
 * fetchpriority="high", el navegador no la descubre hasta llegar al
 * cuerpo; anunciada en el encabezado, su descarga empieza unos 70 ms
 * antes. Son dos avisos con el mismo «media» que el <picture>, para que
 * el celular no se baje además la versión de escritorio.
 */
export function precargasDelInicio() {
  const im = LAMINAS[0].imagen;
  return `<link rel="preload" as="image" href="${esc(im.movil)}" media="${MEDIA_MOVIL}" fetchpriority="high">`
    + `<link rel="preload" as="image" href="${esc(im.src)}" imagesrcset="${esc(im.srcSet)}" imagesizes="${esc(im.sizes)}"`
    + ` media="not all and ${MEDIA_MOVIL}" fetchpriority="high">`;
}

export function encabezadoDelInicio(publicoActual = '/escuelas') {
  const publicos = PUBLICOS_DE_LA_CABECERA
    .map(([texto, href]) => `<a${href === publicoActual ? ' class="cur" aria-current="true"' : ''} href="${esc(href)}">${esc(texto)}</a>`).join('');
  return '<div class="pg encabezado">'
    + `<nav class="util" aria-label="Públicos y servicios"><div class="wrap">${publicos}`
    + `<a class="r hm" href="/certificados">${icono('BadgeCheck')}Verificar certificado</a>`
    + `<a class="hm" href="/contacto">${icono('MessageCircle')}Contacto</a></div></nav>`
    + '<header class="bar"><div class="wrap">'
    + '<a class="logo" href="/" aria-label="Edvanta, ir al inicio"><img src="/img/logo-edvanta.svg" width="142" height="77" alt="Edvanta"></a>'
    + `<button class="exp" type="button" aria-expanded="false" aria-controls="menu-explorar">${icono('LayoutGrid')}<span>Explorar</span>${icono('ChevronDown')}</button>`
    + `<form class="sb" role="search" action="/buscar"><div class="fld">${icono('Search')}`
    + '<input type="search" name="q" autocomplete="off" aria-label="Buscar en Edvanta" placeholder="Busca cursos, rutas o temas">'
    + `<button class="go" type="submit" aria-label="Buscar">${icono('ArrowRight')}</button></div></form>`
    + `<a class="ctn" href="/carrito" aria-label="Ver carrito">${icono('ShoppingBag')}</a>`
    + '<a class="log" href="/cuenta">Iniciar sesión</a>'
    + `<a class="btn v" href="/aula">${icono('GraduationCap')}Aula virtual</a>`
    + '</div></header></div>';
}

function lamina(l, i) {
  const im = l.imagen;
  const [antes, lavanda, subrayada] = l.titulo;
  const h = i ? 'h2' : 'h1';
  const fuera = i ? ' tabindex="-1"' : '';
  // Solo la primera trae su imagen; las demás guardan el lugar.
  const foto = i
    ? '<picture><span class="ph"></span></picture>'
    : `<picture><source media="${MEDIA_MOVIL}" srcset="${esc(im.movil)}" width="1000" height="815">`
      + `<img class="ph" src="${esc(im.src)}" srcset="${esc(im.srcSet)}" sizes="${esc(im.sizes)}" width="${im.ancho}" height="${im.alto}" alt="${esc(im.alt)}" fetchpriority="high"></picture>`;
  const botones = l.botones
    .map(([texto, href], n) => `<a class="bt ${n ? 's' : 'p'}" href="${esc(href)}"${fuera}>${esc(texto)}<i>${icono('ArrowRight')}</i></a>`).join('');
  const [iconoFicha, arriba, abajo, destino] = l.ficha;
  return `<div class="sl${i ? '' : ' on'}"${i ? ' aria-hidden="true"' : ''}><div class="ha ${l.fondo}">${foto}`
    + `<div class="wrap"><div class="tx"><span class="ey">${icono(l.antetitulo[0])}${esc(l.antetitulo[1])}</span>`
    + `<${h} class="h1">${esc(antes)}<em>${esc(lavanda)}<span class="sw">${esc(subrayada)}<svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="${TRAZO}"></path></svg></span></em></${h}>`
    + `<p class="ld">${esc(l.texto)}</p><div class="act">${botones}</div></div>`
    + `<a class="fl" href="${esc(destino)}"${fuera}>${icono(iconoFicha)}<span><small>${esc(arriba)}</small><strong>${esc(abajo)}</strong></span>${icono('ArrowRight', 'i go2')}</a>`
    + '</div></div></div>';
}

export function carruselDelInicio() {
  const total = LAMINAS.length;
  const puntos = LAMINAS
    .map((_, i) => `<button class="dt${i ? '' : ' on'}" type="button" aria-label="Portada ${i + 1} de ${total}"${i ? '' : ' aria-current="true"'}></button>`).join('');
  return '<section id="inicio" class="hs" aria-roledescription="carrusel" aria-label="Portadas de Edvanta" data-sin-revelado="">'
    + LAMINAS.map(lamina).join('')
    + '<div class="ctl" role="group" aria-label="Controles de las portadas">'
    + `<button class="ar" type="button" aria-label="Portada anterior">${icono('ChevronLeft')}</button>${puntos}`
    + `<button class="ar" type="button" aria-label="Portada siguiente">${icono('ChevronRight')}</button>`
    + `<button class="ar" type="button" aria-label="Pausar las portadas">${icono('Pause')}</button></div></section>`;
}

/** Cuerpo estático del inicio: encabezado, carrusel y, debajo, los enlaces del sitio. */
export function cuerpoDelInicio({ cursos = [], comunidades = [], articulosPacientes = [] }) {
  const porArea = new Map();
  for (const c of cursos) {
    const area = c.area || c.category || 'Otros cursos';
    if (!porArea.has(area)) porArea.set(area, []);
    porArea.get(area).push(c);
  }
  const bloquesDeCursos = [...porArea.entries()]
    .sort((a, b) => b[1].length - a[1].length)
    .map(([area, cs]) => `<h3>Cursos de ${esc(area.toLowerCase())}</h3>${lista(cs.map((c) => [c.title, c.to]))}`)
    .join('');
  // data-inicio: este <main> lleva las clases del diseño, no los estilos del
  // contenido estático (scripts/lib/contenido-estatico.mjs).
  return `<div class="min-h-screen bg-white">${encabezadoDelInicio()}<main data-inicio><div class="pg">${carruselDelInicio()}
<div class="sec t"><div class="wrap enlaces-del-inicio">
<p>Formación online para químicos farmacéuticos, regentes y auxiliares de farmacia: cursos con certificado verificable, en los que la primera unidad es gratis. Además, artículos de salud revisados por una química farmacéutica, vademécum, casos clínicos tipo parcial, exámenes de práctica y grupos de apoyo gratuitos para pacientes y cuidadores.</p>
<nav aria-label="Secciones de Edvanta">${lista(SECCIONES)}</nav>
${cursos.length ? `<section><h2>Cursos online con certificado</h2>${bloquesDeCursos}<p><a href="/cursos">Ver todos los cursos</a></p></section>` : ''}
${comunidades.length ? `<section><h2>Grupos de apoyo para pacientes y cuidadores</h2>${lista(comunidades.map((c) => [c.titulo, c.ruta]))}<p><a href="/comunidades">Ver todos los grupos de apoyo</a></p></section>` : ''}
${articulosPacientes.length ? `<section><h2>Artículos de salud para pacientes</h2>${lista(articulosPacientes.map((a) => [a.title, `/articulos/${a.slug}`]))}<p><a href="/articulos">Ver todos los artículos</a></p></section>` : ''}
<section><h2>Para estudiar y practicar</h2>${lista([['Casos clínicos tipo parcial', '/casos-clinicos'], ['Exámenes de práctica con respuestas', '/examenes'], ['Vademécum de medicamentos', '/vademecum'], ['Guías prácticas', '/guias']])}</section>
</div></div></div></main></div>`;
}

/**
 * El héroe de /contigo, ya escrito en el HTML.
 *
 * Por qué: la foto de este héroe era el elemento que Google cronometra
 * y la pintaba React, así que el navegador no sabía de ella hasta que
 * la aplicación montaba. En el celular eso costaba 2,7 segundos
 * (medido el 23-dic-2026). Con el héroe en el HTML, la foto se pide
 * desde el primer byte, igual que en el inicio.
 *
 * Las etiquetas y las clases son las de SiteHeader.jsx y de
 * PacientesPg.jsx (Migas, HeroFoto, Antetitulo, Boton, Aviso,
 * Flotante): así nada salta cuando la aplicación reemplaza este HTML.
 * Lo compara src/__tests__/contigo-heroe.test.jsx. Los textos salen de
 * CONTIGO_HEROE, que es el mismo que usa el componente.
 */
export function heroeDeContigo(h, extra = '') {
  const IMG = '/img/pacientes';
  // Las reglas de .pc-migas viven en la hoja de esta ruta, que llega con
  // React: sin ellas las migas se apilaban en tres líneas. El estilo va
  // aquí encima para que se vean en fila desde el primer pintado.
  const EN_FILA = 'display:flex;align-items:center;gap:.35rem;list-style:none;margin:0;padding:0';
  const migas = h.migas.map(([texto, to], i) => `<li style="${EN_FILA}">${i ? icono('ChevronRight') : ''}`
    + (to ? `<a href="${esc(to)}">${esc(texto)}</a>` : `<span aria-current="page">${esc(texto)}</span>`)
    + '</li>').join('');
  const acciones = h.acciones
    .map((a) => `<a class="bt ${esc(a.tono)}" href="${esc(a.href)}">${esc(a.texto)}<i>${icono('ArrowRight')}</i></a>`)
    .join('');
  const fl = h.flotante;
  // data-inicio: este <main> ya trae las clases del diseño, no los
  // estilos del texto pelado (scripts/lib/contenido-estatico.mjs).
  return `<div class="contigo-page min-h-screen bg-white">${encabezadoDelInicio('/contigo')}<main data-inicio><div class="pg bp">`
    + `<nav class="pc-migas" aria-label="Ruta de navegación"><div class="wrap"><ol style="${EN_FILA};gap:.5rem">${migas}</ol></div></nav>`
    + '<section class="ha m" data-sin-revelado=""><picture>'
    + `<source media="(max-width:900px)" srcset="${IMG}/${esc(h.foto)}-movil.webp">`
    + `<img class="ph" src="${IMG}/${esc(h.foto)}.webp"`
    + ` srcset="${IMG}/${esc(h.foto)}-1200.webp 1200w, ${IMG}/${esc(h.foto)}.webp 1920w"`
    + ` sizes="100vw" width="1920" height="815" alt="${esc(h.alt)}" loading="eager" fetchpriority="high" decoding="async">`
    + '</picture><div class="wrap"><div class="tx">'
    + `<span class="ey">${icono('Heart')}${esc(h.eyebrow)}</span>`
    + `<h1 class="h1 md">${esc(h.titulo[0])}<em>${esc(h.titulo[1])}</em></h1>`
    + `<p class="ld">${esc(h.lead)}</p>`
    + `<div class="act">${acciones}</div>`
    + `<ul class="pf"><li>${icono('ShieldCheck')}${esc(h.aviso)}</li></ul>`
    + '</div>'
    + `<a class="fl" href="${esc(fl.to)}">${icono('Download')}`
    + `<span><small>${esc(fl.arriba)}</small><strong>${esc(fl.texto)}</strong></span>${icono('ArrowRight', 'i go2')}</a>`
    + '</div></section>'
    + (extra ? `<div class="sec t"><div class="wrap enlaces-del-inicio">${extra}</div></div>` : '')
    + '</div></main></div>';
}

/**
 * Las precargas de /contigo: la foto del héroe, con el mismo «media»
 * que su <picture>, para que el celular no se baje la de escritorio.
 */
export function precargasDeContigo(h) {
  const IMG = '/img/pacientes';
  return `<link rel="preload" as="image" href="${IMG}/${esc(h.foto)}-movil.webp" media="(max-width:900px)" fetchpriority="high">`
    + `<link rel="preload" as="image" href="${IMG}/${esc(h.foto)}.webp"`
    + ` imagesrcset="${IMG}/${esc(h.foto)}-1200.webp 1200w, ${IMG}/${esc(h.foto)}.webp 1920w" imagesizes="100vw"`
    + ' media="not all and (max-width:900px)" fetchpriority="high">';
}

/** Lo que se suma al cuerpo estático de /contigo: grupos de apoyo y artículos. */
export function extraDeContigo({ comunidades = [], articulosPacientes = [] }) {
  return `${comunidades.length ? `<h2>Grupos de apoyo gratuitos</h2>${lista(comunidades.map((c) => [c.titulo, c.ruta]))}` : ''}${articulosPacientes.length ? `<h2>Artículos para pacientes</h2>${lista(articulosPacientes.map((a) => [a.title, `/articulos/${a.slug}`]))}` : ''}`;
}

/**
 * Fotos que mandan en la pantalla de algunas páginas y que React pinta
 * cuando ya montó: el navegador no sabe de ellas hasta ese momento, así
 * que llegan tarde y marcan el LCP.
 *
 * La lista es corta a propósito. Solo entra una página cuando se midió
 * que su LCP ES esa foto; precargar donde el LCP es texto hace daño: en
 * /guias y /sobre-edvanta la prueba del 23-dic-2026 pasó de 390 ms a
 * 4.880 ms, porque la foto le quitaba red al texto y encima se volvía
 * ella misma el elemento más grande.
 *
 * /contigo, que era su primer caso, pasó a traer su héroe entero en el
 * HTML (heroeDeContigo), que es mejor todavía.
 *
 * Escuelas (25-dic-2026, celular lento, 2 rondas): en estas tres el LCP
 * es la foto del héroe, que React pintaba a los 4,6–5,1 s; con la
 * precarga, a los 4,0 s, sin mover el primer pintado (0,71 s). En
 * calidad y producción, y en marketing, el LCP es un párrafo que ya
 * trae el HTML: no se precarga.
 */
export const FOTOS_QUE_LLEGAN_TARDE = {
  '/escuelas/asuntos-regulatorios': { src: '/img/escuelas/regulatorios.webp' },
  '/escuelas/salud-y-farmacia-clinica': { src: '/img/escuelas/salud.webp' },
  '/escuelas/habilidades-blandas': { src: '/img/escuelas/habilidades-blandas.webp' },
};

/** El <link rel=preload> de una ruta, o cadena vacía si no está en la lista. */
export function precargaDeFotoTardia(ruta) {
  const foto = FOTOS_QUE_LLEGAN_TARDE[ruta];
  if (!foto) return '';
  const esc = (t) => String(t ?? '').replaceAll('&', '&amp;').replaceAll('"', '&quot;');
  const media = foto.media ? ` media="${esc(foto.media)}"` : '';
  return `<link rel="preload" as="image" href="${esc(foto.src)}"${media} fetchpriority="high">`;
}
