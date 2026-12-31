/**
 * ============================================================
 *  prerenderizar-paginas.mjs — Páginas fijas con su título ya escrito
 *
 *  Corre después de compilar (postbuild), detrás del de artículos.
 *  Escribe un .html por página con su título, descripción, canonical,
 *  metadatos para redes y datos estructurados, para que los buscadores
 *  y las redes (que no ejecutan JavaScript) vean cada página como es:
 *
 *    dist/herramientas/<slug>.html            cada herramienta
 *    dist/articulos/categoria/<slug>.html     cada categoría de artículos
 *    dist/curso-de-….html                     los cursos en vivo
 *
 *  nginx los sirve por su dirección ($uri.html). La aplicación se monta
 *  encima igual que en cualquier otra página.
 *
 *  También ordena dist/sitemap.xml: quita las direcciones viejas de
 *  cursos (ahora viven en /sitemap-cursos.xml, que arma la API) y agrega
 *  estas páginas con su dirección vigente.
 * ============================================================
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { conContenidoEstatico } from './lib/contenido-estatico.mjs';
import { URGENCIA_CORTA, htmlDeAviso } from '../src/lib/salud/normasPacientes.js';
import { ebookEsDePacientes, guiaEsDePacientes, llevaAvisoEnElPie } from '../src/lib/salud/paginasDeSalud.js';
import { faqDeTextoDePortada, htmlDeTextoDePortada, textoDePortada } from '../src/data/edvanta/textosDePortada.js';
import { GRUPOS, fechaDeFuentes } from './lib/fecha-de-fuentes.mjs';
import { recortarDescripcion, tituloCorto } from '../api/lib/meta-seo.js';
import { TIENDA_DE_EBOOKS, descripcionSeoDeEbook, tituloSeoDeEbook } from '../src/lib/nombreDeEbook.js';
import { mezclarArticulos, mezclarFichas, mezclarVademecum } from './lib/contenido-studio.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// DIST_DIR permite compilar en otra carpeta (pruebas sin tocar dist/).
const dist = process.env.DIST_DIR ? path.resolve(process.env.DIST_DIR) : path.join(raiz, 'dist');
const SITIO = 'https://edvanta.co';
const importar = (rel) => import(pathToFileURL(path.join(raiz, rel)).href);

const { articulos } = await importar('src/data/articulos.js');
// Lo publicado en Edvanta Studio se mezcla antes de importar seo-rutas-fijas, que arma las páginas al cargarse.
const deStudio = mezclarArticulos(articulos) + mezclarVademecum(await importar('src/data/vademecum/index.js')) + await mezclarFichas();
if (deStudio) console.log(`Edvanta Studio: ${deStudio} contenidos publicados en las páginas`);
const { HERRAMIENTAS } = await importar('src/data/edvanta/herramientas.js');
const { PRODUCTOS } = await importar('src/data/edvanta/productos.js');
const { ESCUELA_MARKETING, PROGRAMAS_MARKETING, SERVICIOS_MARKETING } = await importar('src/data/edvanta/marketing.js');
const { PAGINAS_ESCUELA_MARKETING, fotoMarketing, jsonLdDePagina, rutaMarketing } = await importar('src/data/edvanta/escuelaMarketing.js');
const { contenidoEscuelaMarketing } = await importar('scripts/lib/contenido-escuela-marketing.mjs');
const { DIRECCIONES_ANTIGUAS } = await importar('src/data/edvanta/direcciones.js');
const { nombreDeCurso, slugify } = await importar('src/lib/slug.js');
const { RUTAS_FIJAS } = await importar('scripts/seo-rutas-fijas.mjs');
/** Cuándo cambió por última vez el contenido de las páginas fijas. */
const FECHA_DE_PAGINAS_FIJAS = fechaDeFuentes();
const {
  contenidoCategoria, contenidoHerramienta, contenidoReto, contenidoRetos, contenidoServicioMarketing,
} = await importar('scripts/lib/contenido-paginas-fijas.mjs');
const { categoriaIndexable, puedeIndexarse } = await importar('src/lib/seo/indexabilidad.js');
const { metaDeCategoria } = await importar('src/lib/seo/titulos.js');

const { COMUNIDADES } = await importar('src/data/comunidadesSalud.js');
const {
  articulosParaPacientes, cuerpoDelInicio, cursosPropios, extraDeContigo, heroeDeContigo,
  precargaDeFotoTardia, precargasDeContigo, precargasDelInicio, datosDeCursosDelInicio,
} = await importar('scripts/lib/enlaces-del-inicio.mjs');
const {
  cargarGrafoProfesional, contenidoCarreras, contenidoCompetencias, contenidoRutas,
} = await importar('scripts/lib/contenido-grafo-profesional.mjs');
const { cargarCatalogoDeCursos, contenidoCatalogo } = await importar('scripts/lib/contenido-catalogo.mjs');
const { baseDeApi } = await importar('scripts/lib/base-de-api.mjs');
const { estaPodada } = await importar('src/data/seo/podaPorRendimiento.js');
const articulosPacientes = articulosParaPacientes(articulos, 30);

const plantilla = readFileSync(path.join(dist, 'index.html'), 'utf8');

const esc = (t) => String(t ?? '')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/**
 * idioma   otro idioma que el de la plantilla (es-CO): cambia <html lang>
 *          y og:locale. Lo usan las páginas de Edvanta Brasil (pt-BR).
 * alternos { hreflang: ruta } de las versiones en otros idiomas; la propia
 *          página se agrega sola con su idioma.
 */
function pagina({ titulo, descripcion, canonical, imagen = `${SITIO}/img/og-edvanta.png`, jsonLd = [], cuerpo = '', robots = null, idioma = null, alternos = null, precargas = '', deSalud = false }) {
  // Nada sale de aquí pasado de largo: 60 y 155 caracteres (23-dic-2026).
  const t = esc(tituloCorto(titulo));
  const d = esc(recortarDescripcion(descripcion));
  let html = plantilla
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${d}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${t}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${d}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${canonical}$2`)
    .replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${imagen}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${t}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${d}$2`)
    .replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${imagen}$2`);
  // Poda por rendimiento (12-dic-2026): cero impresiones y página delgada → noindex.
  if (estaPodada(canonical)) robots = 'noindex,follow';
  if (robots) {
    html = html.replace(/<meta name="robots"[^>]*>/, `<meta name="robots" content="${esc(robots)}" />`);
  }
  if (idioma) {
    html = html
      .replace(/<html lang="[^"]*"/, `<html lang="${esc(idioma)}"`)
      .replace(/(<meta property="og:locale" content=")[^"]*(")/, `$1${esc(idioma.replace('-', '_'))}$2`);
  }
  if (alternos) {
    const enlaces = Object.entries({ ...(idioma ? { [idioma]: canonical } : {}), ...alternos })
      .map(([lang, href]) => `    <link rel="alternate" hreflang="${esc(lang)}" href="${esc(href.startsWith('http') ? href : `${SITIO}${href}`)}" />`);
    html = html.replace('</head>', `${enlaces.join('\n')}\n  </head>`);
  }
  // 23-dic-2026: las portadas que llegaban a Google con menos de cincuenta
  // palabras llevan su texto editorial, el mismo que pinta <TextoDePortada />,
  // con sus preguntas frecuentes también en los datos estructurados.
  const ruta = canonical.replace(SITIO, '') || '/';
  // La foto que manda en la pantalla, cuando React la pinta tarde: se
  // pide desde el HTML para que no espere a que monte la aplicación.
  const precarga = precargas || precargaDeFotoTardia(ruta);
  if (precarga) html = html.replace('</head>', `${precarga}</head>`);
  const texto = textoDePortada(ruta);
  const faq = faqDeTextoDePortada(texto);
  const todos = faq ? [...jsonLd, faq] : jsonLd;
  const scripts = todos.map((j) => `    <script type="application/ld+json" data-prerender>${JSON.stringify(j).replaceAll('</', '<\\/')}</script>`).join('\n');
  if (scripts) html = html.replace('</head>', `${scripts}\n  </head>`);
  const portada = htmlDeTextoDePortada(texto);
  // El aviso de salud, el mismo que pinta <AvisoDeSalud />.
  const aviso = cuerpo && (deSalud || llevaAvisoEnElPie(ruta)) ? htmlDeAviso() : '';
  const fin = cuerpo.lastIndexOf('</main>');
  const conAviso = fin < 0 ? `${cuerpo}${aviso}` : `${cuerpo.slice(0, fin)}${aviso}${cuerpo.slice(fin)}`;
  if (cuerpo || portada) html = conContenidoEstatico(html, `${conAviso}${portada}`);
  return html;
}

const migas = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
});

const escribir = (rel, html) => {
  const destino = path.join(dist, rel);
  mkdirSync(path.dirname(destino), { recursive: true });
  writeFileSync(destino, html);
};

const enSitemap = [];

/* ── Herramientas ─────────────────────────────────────────── */

for (const h of HERRAMIENTAS) {
  const canonical = `${SITIO}/herramientas/${h.slug}`;
  const titulo = h.seo?.title || `${h.nav} | Edvanta`;
  const descripcion = h.seo?.description || h.tagline;
  escribir(`herramientas/${h.slug}.html`, pagina({
    titulo,
    descripcion,
    canonical,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: h.h1,
        applicationCategory: 'BusinessApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        url: canonical,
        ...(FECHA_DE_PAGINAS_FIJAS ? { dateModified: FECHA_DE_PAGINAS_FIJAS } : {}),
      },
      migas([['Inicio', `${SITIO}/`], ['Herramientas', `${SITIO}/herramientas`], [h.nav, canonical]]),
    ],
    cuerpo: `<main><h1>${esc(h.h1)}</h1><p>${esc(h.tagline)}</p>${contenidoHerramienta(h)}<p><a href="${esc(h.cta.to)}">${esc(h.cta.label)}</a></p></main>`,
  }));
  enSitemap.push({ ruta: `/herramientas/${h.slug}`, prioridad: '0.7' });
}

/* ── Ebooks (tienda y página de cada ebook) ─────────────────── */
// nginx no tiene respaldo a index.html para direcciones sin .html: estas
// páginas existen porque se escriben aquí (dist/ebooks.html y dist/ebooks/<slug>.html).
{
  const { EBOOKS, COLECCIONES_EBOOKS } = await importar('src/data/ebooks/catalogo.js');
  const PUBLICO = { profesionales: 'químicos farmacéuticos', universitarios: 'universitarios de Química Farmacéutica', estudiantes: 'técnicos y tecnólogos en farmacia', pacientes: 'pacientes y cuidadores' };
  const venta = EBOOKS.filter((e) => ['aprobado', 'revisado'].includes(e.estado) && e.precio);
  const col = Object.fromEntries(COLECCIONES_EBOOKS.map((c) => [c.slug, c]));
  const nombre = (e) => (e.volumen && !e.titulo.startsWith(col[e.coleccion].nombre) ? `${col[e.coleccion].nombre} · Vol. ${e.volumen.n}: ${e.titulo}` : e.titulo);
  const pesos = (n) => `$${Number(n).toLocaleString('es-CO')}`;
  for (const e of venta) {
    const c = col[e.coleccion];
    const canonical = `${SITIO}/ebooks/${e.slug}`;
    const hermanos = c.ebooks.filter((s) => s !== e.slug).map((s) => venta.find((x) => x.slug === s)).filter(Boolean);
    const indice = (e.indice || []).map((p) => `${p.unidad ? `<h3>${esc(p.unidad)}</h3>` : ''}<ol>${p.capitulos.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>`).join('');
    escribir(`ebooks/${e.slug}.html`, pagina({
      titulo: tituloSeoDeEbook(e, c),
      descripcion: descripcionSeoDeEbook(e),
      canonical,
      imagen: `${SITIO}${e.portada}`,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Book',
          name: nombre(e),
          description: e.descripcion,
          image: `${SITIO}${e.portada}`,
          url: canonical,
          inLanguage: 'es',
          bookFormat: 'https://schema.org/EBook',
          ...(e.paginas ? { numberOfPages: e.paginas } : {}),
          author: { '@type': 'Organization', name: 'Edvanta · Biblioteca Profesional KH', url: SITIO },
          editor: { '@type': 'Person', name: 'Karla Hernández' },
          publisher: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
          isPartOf: { '@type': 'BookSeries', name: c.nombre },
          audience: { '@type': 'Audience', audienceType: PUBLICO[e.publico] },
          offers: { '@type': 'Offer', price: String(e.precio), priceCurrency: e.moneda || 'COP', availability: 'https://schema.org/InStock', url: canonical, seller: { '@type': 'Organization', name: 'Edvanta' } },
        },
        migas([['Inicio', `${SITIO}/`], ['Ebooks', `${SITIO}/ebooks`], [nombre(e), canonical]]),
      ],
      deSalud: ebookEsDePacientes(e),
      cuerpo: `<main><p>${esc(e.edicion)} · ${esc(c.nombre)}${e.volumen ? ` · Volumen ${e.volumen.n} de ${e.volumen.de}` : ''}</p><h1>${esc(e.titulo)}</h1>${e.subtitulo ? `<p>${esc(e.subtitulo)}</p>` : ''}`
        + `<p>Para ${esc(PUBLICO[e.publico])}. ${esc(e.descripcion)}</p><p><strong>${pesos(e.precio)} ${esc(e.moneda || 'COP')}</strong> · ebook en PDF · ${e.paginas} páginas. Pago con Mercado Pago; el PDF llega al correo al aprobarse el pago.</p>`
        + `<h2>Índice</h2>${indice}`
        + (hermanos.length ? `<h2>Otros volúmenes de ${esc(c.nombre)}</h2><ul>${hermanos.map((h) => `<li><a href="/ebooks/${esc(h.slug)}">${esc(h.titulo)}</a></li>`).join('')}</ul>` : '')
        + `<p><a href="/ebooks">Ver todos los ebooks de Edvanta</a></p></main>`,
    }));
    enSitemap.push({ ruta: `/ebooks/${e.slug}`, prioridad: '0.6', fecha: e.generadoEl });
  }
  const porArea = new Map();
  for (const e of venta) porArea.set(e.area, [...(porArea.get(e.area) || []), e]);
  escribir('ebooks.html', pagina({
    titulo: TIENDA_DE_EBOOKS.titulo,
    descripcion: TIENDA_DE_EBOOKS.descripcion(venta.length),
    canonical: `${SITIO}/ebooks`,
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Ebooks de Edvanta', url: `${SITIO}/ebooks`, mainEntity: { '@type': 'ItemList', numberOfItems: venta.length, itemListElement: venta.slice(0, 30).map((e, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITIO}/ebooks/${e.slug}`, name: e.titulo })) } },
      migas([['Inicio', `${SITIO}/`], ['Ebooks', `${SITIO}/ebooks`]]),
    ],
    cuerpo: `<main><h1>${TIENDA_DE_EBOOKS.encabezado.join(' ')}</h1><p>${TIENDA_DE_EBOOKS.entrada} Pago con Mercado Pago y descarga en tu correo.</p>`
      + [...porArea.entries()].map(([area, lista]) => `<h2>${esc(area)}</h2><ul>${lista.map((e) => `<li><a href="/ebooks/${esc(e.slug)}">${esc(nombre(e))}</a> · ${pesos(e.precio)} COP</li>`).join('')}</ul>`).join('')
      + '</main>',
  }));
  enSitemap.push({ ruta: '/ebooks', prioridad: '0.8' });
}

/* ── Categorías de artículos ──────────────────────────────── */

const categorias = new Map();
for (const a of articulos) {
  const slug = slugify(a.category);
  if (!slug) continue;
  const c = categorias.get(slug) || { slug, lista: [], nombres: new Map(), fecha: '' };
  c.lista.push(a);
  c.nombres.set(a.category, (c.nombres.get(a.category) || 0) + 1);
  const f = a.updated || a.date || '';
  if (f > c.fecha) c.fecha = f;
  categorias.set(slug, c);
}
// Las categorías con menos de 3 artículos indexables siguen enlazando
// (noindex,follow), pero no van al sitemap (indexabilidad.js).
for (const c of categorias.values()) {
  const nombre = [...c.nombres.entries()].sort((x, y) => y[1] - x[1])[0][0];
  const canonical = `${SITIO}/articulos/categoria/${c.slug}`;
  const n = c.lista.length;
  const delgada = !categoriaIndexable(c.lista);
  escribir(`articulos/categoria/${c.slug}.html`, pagina({
    titulo: metaDeCategoria(nombre, n).titulo,
    descripcion: metaDeCategoria(nombre, n).descripcion,
    canonical,
    robots: delgada ? 'noindex,follow' : null,
    jsonLd: [
      // La fecha de la categoría es la de su artículo más reciente: así el mapa
      // del sitio puede llevar un lastmod verdadero (23-dic-2026).
      { '@context': 'https://schema.org', '@type': 'CollectionPage', name: `Artículos de ${nombre}`, url: canonical, publisher: { '@type': 'Organization', name: 'Edvanta' }, ...(c.fecha ? { dateModified: String(c.fecha).slice(0, 10) } : {}) },
      migas([['Inicio', `${SITIO}/`], ['Artículos', `${SITIO}/articulos`], [nombre, canonical]]),
    ],
    cuerpo: `<main><h1>Artículos de ${esc(nombre.toLowerCase())}</h1>${contenidoCategoria(nombre, c.lista)}</main>`,
  }));
  if (!delgada) enSitemap.push({ ruta: `/articulos/categoria/${c.slug}`, prioridad: '0.6', fecha: c.fecha });
}

/* ── Cursos en vivo ───────────────────────────────────────── */

/**
 * El HTML del curso en vivo con lo que ya dice su ficha (productos.js): para
 * quién es, qué resuelve, formato, temario y aclaraciones. Antes llegaba solo
 * el título y el objetivo (44 palabras), y Search Console no indexaba la
 * página del producto destacado del sitio (24-dic-2026).
 */
function cuerpoDeCursoEnVivo(p) {
  const lista = (xs) => `<ul>${xs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const f = p.formato || {};
  return [
    '<main>',
    `<h1>${esc(p.nombre)}</h1>`,
    `<p>${esc(p.objetivo)}</p>`,
    p.dirigidoA ? `<h2>Para quién es</h2><p>${esc(p.dirigidoA)}</p>` : '',
    p.necesidad ? `<h2>Qué resuelve</h2><p>${esc(p.necesidad)}</p>` : '',
    `<h2>Cómo es el curso</h2><p>${esc([p.tipoTexto, p.modalidad, f.duracion, f.encuentros].filter(Boolean).join('. '))}.</p>`,
    f.incluye?.length ? `<h3>Incluye</h3>${lista(f.incluye)}` : '',
    p.temario?.length ? `<h2>Temario</h2><ol>${p.temario.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>` : '',
    p.aclaraciones?.length ? `<h2>Antes de inscribirte</h2>${lista(p.aclaraciones)}` : '',
    p.docente ? `<p>Docente: ${esc(p.docente.nombre)}, ${esc(String(p.docente.profesion || '').toLowerCase())}${p.docente.ciudad ? ` (${esc(p.docente.ciudad)})` : ''}.</p>` : '',
    `<p>Fecha de inicio: ${esc(p.fechaInicio || 'por confirmar')}. Valor del curso: ${p.precio == null ? 'por confirmar' : esc(String(p.precio))}.</p>`,
    p.accion?.etiqueta ? `<p><a href="#registro">${esc(p.accion.etiqueta)}</a></p>` : '',
    '</main>',
  ].join('');
}

for (const p of PRODUCTOS.filter((x) => x.tipo === 'curso_en_vivo' && x.to?.startsWith('/curso-'))) {
  const canonical = `${SITIO}${p.to}`;
  const nombre = nombreDeCurso(p.nombre.split(':')[0].trim());
  escribir(`${p.to.slice(1)}.html`, pagina({
    titulo: `${nombre} | Edvanta`,
    descripcion: `${p.tipoTexto} para ${p.dirigidoA.charAt(0).toLowerCase()}${p.dirigidoA.slice(1)} ${p.formato.duracion}, ${p.formato.encuentros.toLowerCase()}.`,
    canonical,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: p.nombre,
        description: p.objetivo,
        inLanguage: 'es',
        url: canonical,
        provider: { '@type': 'Organization', name: 'Edvanta', sameAs: SITIO },
        ...(FECHA_DE_PAGINAS_FIJAS ? { dateModified: FECHA_DE_PAGINAS_FIJAS } : {}),
      },
      migas([['Inicio', `${SITIO}/`], ['Cursos', `${SITIO}/cursos`], [nombre, canonical]]),
    ],
    imagen: p.imagen ? `${SITIO}${p.imagen}` : undefined,
    cuerpo: cuerpoDeCursoEnVivo(p),
  }));
  enSitemap.push({ ruta: p.to, prioridad: '0.9' });
}

/* ── Páginas de venta de guías y registro para LinkedIn ──── */

const { GUIAS_VENTA, MARCAS, datosDeGuia, esCurso, faqDeGuia, guiasRelacionadas, metaDeGuia, preguntasDeGuia } = await importar('src/data/guiasVenta.js');
/** Cuándo cambió por última vez el contenido de las guías de venta. */
const FECHA_DE_GUIAS = fechaDeFuentes(GRUPOS.guias);
const { seoDeGuia } = await importar('src/data/seoGuias.js');
const { articulosDeGuia } = await importar('src/data/articulosDeGuia.js');
/**
 * Guías y artículos de Feliz Sin Tiroides, enlazados en el HTML de sus tres
 * portadas (/feliz-sin-tiroides, /contigo/tiroides y sus guías). Llegaban con
 * 38 a 73 palabras y sin un solo enlace a las 21 guías ni a los 70 artículos
 * que Google tiene sin descubrir (24-dic-2026). Solo títulos y bajadas que ya
 * están en los datos: no se escribe texto nuevo.
 */
const GUIAS_FST = GUIAS_VENTA.filter((g) => g.marca === 'fst');
const ARTICULOS_FST = articulos
  .filter((a) => a.marca === 'fst' && puedeIndexarse(a))
  .sort((x, y) => String(y.updated || y.date || '').localeCompare(String(x.updated || x.date || '')));
const listaDeGuiasFst = () => `<h2>Guías de Feliz Sin Tiroides</h2><ul>${GUIAS_FST.map((g) => `<li><a href="/guia/${esc(g.slug)}">${esc(g.titulo)}</a>${g.bajada ? `: ${esc(g.bajada)}` : ''}</li>`).join('')}</ul>`;
const listaDeArticulosFst = (n = ARTICULOS_FST.length) => `<h2>Artículos para pacientes con condiciones de la tiroides</h2><ul>${ARTICULOS_FST.slice(0, n).map((a) => `<li><a href="/articulos/${esc(a.slug)}">${esc(a.title)}</a></li>`).join('')}</ul>`;

// El precio del JSON-LD también se ve en la página.
const precioVisible = (o) => (o ? `<p>Precio en Hotmart para Colombia: $${Number(o.price).toLocaleString('es-CO')} ${o.priceCurrency}.</p>` : '');
for (const g of GUIAS_VENTA) {
  const canonical = `${SITIO}/guia/${g.slug}`;
  const marca = MARCAS[g.marca];
  const meta = metaDeGuia(g);
  const seo = seoDeGuia(g.slug);
  const lecturas = articulosDeGuia(g.slug, 6);
  const preguntas = preguntasDeGuia(g);
  escribir(`guia/${g.slug}.html`, pagina({
    titulo: meta.titulo,
    descripcion: meta.descripcion,
    canonical,
    imagen: g.portada ? `${SITIO}${g.portada}` : `${SITIO}/img/og-edvanta.png`,
    jsonLd: [
      // Con el precio verificado de Hotmart (preciosGuias.js), igual que la página.
      // dateModified = último cambio de los datos de las guías: antes iban al
      // mapa del sitio sin lastmod (23-dic-2026).
      { ...datosDeGuia(g, { canonical, sitio: SITIO }), ...(FECHA_DE_GUIAS ? { dateModified: FECHA_DE_GUIAS } : {}) },
      faqDeGuia(g),
      migas([['Inicio', `${SITIO}/`], [marca.nombre, `${SITIO}${marca.inicio}`], [g.titulo, canonical]]),
    ],
    deSalud: guiaEsDePacientes(g),
    cuerpo: `<main><h1>${esc(g.h1)}</h1><p>${esc(g.bajada)}</p>${g.aviso ? `<p>${esc(g.aviso)}</p>` : ''}<h2>¿Te pasa esto?</h2><ul>${g.dolores.map((d) => `<li>${esc(d)}</li>`).join('')}</ul><h2>Al terminar podrás</h2><ul>${g.logros.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>${g.incluye ? `<h2>Qué incluye</h2>${g.incluye.map(([b, it]) => `<h3>${esc(b)}</h3><ul>${it.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}` : ''}<h2>Para quién es</h2><ul>${g.paraQuien.map((p) => `<li>${esc(p)}</li>`).join('')}</ul><p>Formato: ${esc(g.formato)}.</p>${precioVisible(datosDeGuia(g, { canonical, sitio: SITIO }).offers)}<p><a href="${esc(g.venta || g.pago)}">Ver en Hotmart</a></p>${marca.autora ? `<h2>Quién la escribió</h2><p>${esc(marca.autora)}</p>` : ''}${seo ? `<h2>${esCurso(g) ? 'El curso' : 'La guía'}, en pocas palabras</h2><p>${esc(seo.respuesta)}</p>` : ''}${lecturas.length ? `<h3>Empieza gratis: artículos sobre este tema</h3><ul>${lecturas.map((a) => `<li><a href="/articulos/${a.slug}">${esc(a.title)}</a></li>`).join('')}</ul>` : ''}<h2>Preguntas frecuentes</h2>${preguntas.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}${guiasRelacionadas(g, 4).length ? `<h2>Otras guías</h2><ul>${guiasRelacionadas(g, 4).map((r) => `<li><a href="/guia/${r.slug}">${esc(r.titulo)}</a></li>`).join('')}</ul>` : ''}<p><a href="/guias">Ver todas las guías</a></p></main>`,
  }));
  enSitemap.push({ ruta: `/guia/${g.slug}`, prioridad: '0.8' });
}

// Páginas de registro para LinkedIn (/unete/…): sin índice ni sitemap,
// pero con título e imagen para que la vista previa de LinkedIn se vea bien.
const { UNETE } = await importar('src/data/embudoLinkedin.js');
for (const [publico, u] of Object.entries(UNETE)) {
  const canonical = `${SITIO}/unete/${publico}`;
  escribir(`unete/${publico}.html`, pagina({
    titulo: `${u.titulo} | Edvanta`,
    descripcion: u.bajada,
    canonical,
    imagen: `${SITIO}${u.og}`,
    robots: 'noindex,follow',
    cuerpo: `<main><h1>${esc(u.titulo)}</h1><p>${esc(u.bajada)}</p></main>`,
  }));
}


// Landing de TikTok Ads (/coleccion): sin índice ni sitemap. Lleva el texto
// escrito para que la revisión del anuncio la lea sin ejecutar JavaScript.
{
  const { COLECCION, GRUPOS, GUIAS, INCLUYE, LIMITE, META_COLECCION, PREGUNTAS } = await importar('src/data/coleccion.js');
  escribir('coleccion.html', pagina({
    titulo: META_COLECCION.titulo,
    descripcion: META_COLECCION.descripcion,
    canonical: `${SITIO}/coleccion`,
    imagen: `${SITIO}${META_COLECCION.imagen}`,
    robots: 'noindex,follow',
    cuerpo: `<main><h1>Tu tiroides, explicada por una química farmacéutica que vive sin la suya</h1><p>${esc(COLECCION.nombre)}: 11 guías digitales. Precio: ${esc(COLECCION.precio)} ${esc(COLECCION.moneda)}, un solo pago. ${COLECCION.garantiaDias} días de garantía.</p><p><a href="${esc(COLECCION.pago)}">Comprar en Hotmart</a></p>${GRUPOS.map((g) => `<h2>${esc(g.titulo)}</h2><ul>${g.guias.map((k) => `<li>${esc(GUIAS[k].titulo)}: ${esc(GUIAS[k].texto)}</li>`).join('')}</ul>`).join('')}<h2>Qué incluye</h2><ul>${INCLUYE.map((t) => `<li>${esc(t)}</li>`).join('')}</ul><p>${esc(LIMITE)}</p><h2>Antes de comprar</h2>${PREGUNTAS.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}<p>Lo escribe y responde por él Karla Hernández, química farmacéutica clínica. ${URGENCIA_CORTA}</p><p>Edvanta S.A.S., NIT 902.120.527-6, Medellín, Colombia. <a href="/descargo-medico">Aviso médico</a> · <a href="/privacidad">Privacidad</a> · <a href="/terminos">Términos</a> · <a href="/reembolsos">Reembolsos</a></p></main>`,
  }));
}

// La vitrina de guías (/ofertas): con la oferta vigente en el título mientras dure.
{
  const { PROMOCION, promoActiva } = await importar('src/data/promocion.js');
  const conOferta = promoActiva();
  escribir('ofertas.html', pagina({
    titulo: conOferta ? `Ofertas: ${PROMOCION.porcentaje} % en guías para químicos farmacéuticos y pacientes | Edvanta` : 'Guías para químicos farmacéuticos y pacientes | Edvanta',
    descripcion: conOferta
      ? `${PROMOCION.porcentaje} % de descuento con el cupón ${PROMOCION.codigo} hasta el ${PROMOCION.fechaTexto}: guías de IA con Claude, calidad, farmacia clínica y salud tiroidea.`
      : 'Guías de IA con Claude, calidad, farmacia clínica y salud tiroidea, escritas por una química farmacéutica clínica.',
    canonical: `${SITIO}/ofertas`,
    imagen: `${SITIO}/img/unete/og-guias.jpg`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Guías y cursos digitales de Edvanta',
        description: 'Guías y cursos digitales para químicos farmacéuticos y para pacientes.',
        url: `${SITIO}/ofertas`,
        publisher: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
        ...(FECHA_DE_GUIAS ? { dateModified: FECHA_DE_GUIAS } : {}),
      },
      migas([['Inicio', `${SITIO}/`], ['Guías', `${SITIO}/guias`], ['Ofertas', `${SITIO}/ofertas`]]),
    ],
    // Cada guía con su respuesta corta, por marca: la vitrina reparte enlaces y contexto.
    cuerpo: `<main><h1>Guías que te ahorran horas</h1><p>Para químicos farmacéuticos y para pacientes. Guías y cursos digitales escritos por una química farmacéutica clínica. Se compran en Hotmart y el acceso llega al correo.</p>${Object.entries(MARCAS).map(([clave, m]) => `<h2>${esc(m.sello)}</h2><ul>${GUIAS_VENTA.filter((g) => g.marca === clave).map((g) => `<li><a href="/guia/${g.slug}">${esc(g.titulo)}</a>: ${esc(seoDeGuia(g.slug)?.respuesta || g.bajada)}</li>`).join('')}</ul>`).join('')}</main>`,
  }));
  enSitemap.push({ ruta: '/ofertas', prioridad: '0.8' });
}

/* ── Sitemap ──────────────────────────────────────────────── */

/* ── Escuela de Marketing y servicios ────────────────────── */

for (const p of PAGINAS_ESCUELA_MARKETING) {
  const esPortada = p.id === 'escuela';
  const html = pagina({
    titulo: p.seoTitulo,
    descripcion: p.descripcion,
    canonical: `${SITIO}${p.ruta}`,
    imagen: `${SITIO}${esPortada ? ESCUELA_MARKETING.imagen : fotoMarketing(p.foto).src}`,
    jsonLd: jsonLdDePagina(p, { fecha: FECHA_DE_PAGINAS_FIJAS }),
    cuerpo: contenidoEscuelaMarketing(p),
  });
  escribir(`${p.ruta.slice(1)}.html`, html);
  // La escuela tiene carpeta propia: este index evita un 403 al abrirla
  // con barra final. Ella ya figura en el sitemap base; no se duplica aquí.
  if (esPortada) escribir(`${p.ruta.slice(1)}/index.html`, html);
  else enSitemap.push({ ruta: p.ruta, prioridad: '0.8' });
}

// Programas en desarrollo: se prerenderizan para que una recarga directa
// tenga contenido y noindex, pero no entran al sitemap ni al índice. Los
// cursos ya abiertos no: su página es la del curso, y la aplicación lleva
// allá a quien abra su dirección vieja de programa.
for (const p of PROGRAMAS_MARKETING.filter((x) => !x.abierto)) {
  const ruta = `/escuelas/${ESCUELA_MARKETING.slug}/programas/${p.slug}`;
  const canonical = `${SITIO}${ruta}`;
  escribir(`${ruta.slice(1)}.html`, pagina({
    titulo: `${p.nombre} | Programa en desarrollo | Edvanta`,
    descripcion: `${p.resultado} Programa propuesto de la Escuela de Marketing y Comunicación Farmacéutica.`,
    canonical,
    robots: 'noindex,follow',
    cuerpo: `<main><h1>${esc(p.nombre)}</h1><p>${esc(p.resumen)}</p><p><strong>Programa en desarrollo:</strong> sin fecha, matrícula ni certificado confirmados.</p></main>`,
    jsonLd: [migas([
      ['Inicio', `${SITIO}/`],
      ['Escuelas', `${SITIO}/escuelas`],
      ['Marketing y Comunicación', `${SITIO}${rutaMarketing('escuela')}`],
      [p.nombre, canonical],
    ])],
  }));
}

const rutaHubMarketing = '/empresas/marketing';
const canonicalHubMarketing = `${SITIO}${rutaHubMarketing}`;
const htmlHubMarketing = pagina({
  titulo: 'Marketing y comunicación para empresas del sector salud | Edvanta',
  descripcion: 'Estrategia, comunicación científica, materiales, contenidos, campañas y formación de equipos. Servicios de Edvanta para empresas del sector farmacéutico y de la salud.',
  canonical: canonicalHubMarketing,
  imagen: `${SITIO}/img/escuelas/marketing.webp`,
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Marketing y comunicación para empresas',
      description: 'Servicios de estrategia, comunicación científica, materiales, contenidos y formación para empresas del sector salud.',
      url: canonicalHubMarketing,
      publisher: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
      ...(FECHA_DE_PAGINAS_FIJAS ? { dateModified: FECHA_DE_PAGINAS_FIJAS } : {}),
    },
    migas([['Inicio', `${SITIO}/`], ['Instituciones', `${SITIO}/instituciones`], ['Marketing y comunicación', canonicalHubMarketing]]),
  ],
  cuerpo: `<main><h1>Marketing y comunicación para empresas</h1><p>Soluciones para comunicar mejor la ciencia, bajo propuesta.</p><ul>${SERVICIOS_MARKETING.map((s) => `<li><a href="/empresas/marketing/${s.slug}">${esc(s.nombre)}</a></li>`).join('')}</ul></main>`,
});
escribir('empresas/marketing.html', htmlHubMarketing);
// La carpeta de servicios existe: también se deja un index para que
// /empresas/marketing/ no termine en un 403 del servidor.
escribir('empresas/marketing/index.html', htmlHubMarketing);
enSitemap.push({ ruta: rutaHubMarketing, prioridad: '0.8' });

for (const s of SERVICIOS_MARKETING) {
  const ruta = `/empresas/marketing/${s.slug}`;
  const canonical = `${SITIO}${ruta}`;
  escribir(`${ruta.slice(1)}.html`, pagina({
    titulo: `${s.nombre} para empresas | Edvanta`,
    descripcion: s.necesidad,
    canonical,
    imagen: `${SITIO}/img/escuelas/marketing.webp`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: s.nombre,
        description: s.necesidad,
        serviceType: s.nombre,
        url: canonical,
        provider: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
        ...(FECHA_DE_PAGINAS_FIJAS ? { dateModified: FECHA_DE_PAGINAS_FIJAS } : {}),
      },
      migas([['Inicio', `${SITIO}/`], ['Instituciones', `${SITIO}/instituciones`], ['Marketing y comunicación', canonicalHubMarketing], [s.nombre, canonical]]),
    ],
    cuerpo: `<main><h1>${esc(s.nombre)}</h1><p>${esc(s.necesidad)}</p>${contenidoServicioMarketing(s)}<p><a href="/empresas/marketing">Ver todos los servicios</a></p></main>`,
  }));
  enSitemap.push({ ruta, prioridad: '0.7' });
}

/* ── Edvanta Contigo ─────────────────────────────────────── */

const { CONTIGO, CONTIGO_HEROE, CONTIGO_RUTAS, CONTIGO_RIESGO } = await importar('src/data/edvanta/contigo.js');
const rutaTiroidesContigo = '/contigo/tiroides';
const canonicalTiroidesContigo = `${SITIO}${rutaTiroidesContigo}`;
const avisoContigo = `<p>${CONTIGO_RIESGO.map((r) => esc(r)).join(' ')}</p>`;

const htmlContigoHome = pagina({
  titulo: 'Edvanta Contigo | Acompañamiento educativo en salud',
  descripcion: CONTIGO.lead,
  canonical: `${SITIO}/contigo`,
  imagen: `${SITIO}${CONTIGO.imagen}`,
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: CONTIGO.nombre,
      description: CONTIGO.lead,
      url: `${SITIO}/contigo`,
      publisher: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
      ...(FECHA_DE_PAGINAS_FIJAS ? { dateModified: FECHA_DE_PAGINAS_FIJAS } : {}),
    },
    migas([['Inicio', `${SITIO}/`], ['Edvanta Contigo', `${SITIO}/contigo`]]),
  ],
  // El héroe va escrito en el HTML, con las clases del diseño: su foto
  // era lo que Google cronometraba y la pintaba React. Debajo, los
  // enlaces de siempre para los buscadores. El <h1> lo pone el héroe.
  cuerpo: heroeDeContigo(
    CONTIGO_HEROE,
    `<p>${esc(CONTIGO.lead)}</p><ul>${CONTIGO_RUTAS.map((r) => `<li><a href="${esc(r.to)}">${esc(r.nombre)}</a> — ${esc(r.texto)}</li>`).join('')}</ul><p><a href="/contigo/tiroides">Salud tiroidea</a> · <a href="/mi-cuidado">Mi cuidado</a> · <a href="/contigo/planes">Planes</a></p>${extraDeContigo({ comunidades: COMUNIDADES, articulosPacientes })}${avisoContigo}`,
  ),
  precargas: precargasDeContigo(CONTIGO_HEROE),
});
escribir('contigo.html', htmlContigoHome);
escribir('contigo/index.html', htmlContigoHome);
enSitemap.push({ ruta: '/contigo', prioridad: '0.9' });

const htmlRutasContigo = pagina({
  titulo: 'Rutas de salud de Edvanta Contigo | Edvanta',
  descripcion: 'Seis rutas educativas por condición. Salud tiroidea está disponible y las demás están en lista de interés.',
  canonical: `${SITIO}/contigo/rutas`,
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Rutas de salud de Edvanta Contigo',
      url: `${SITIO}/contigo/rutas`,
      publisher: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
      ...(FECHA_DE_PAGINAS_FIJAS ? { dateModified: FECHA_DE_PAGINAS_FIJAS } : {}),
    },
    migas([['Inicio', `${SITIO}/`], ['Edvanta Contigo', `${SITIO}/contigo`], ['Rutas', `${SITIO}/contigo/rutas`]]),
  ],
  cuerpo: `<main><h1>Rutas de salud</h1><ul>${CONTIGO_RUTAS.map((r) => `<li><a href="${esc(r.to)}">${esc(r.nombre)}</a> — ${esc(r.texto)} ${r.estado === 'disponible' ? '(Disponible)' : '(En lista de interés)'}</li>`).join('')}</ul>${avisoContigo}</main>`,
});
escribir('contigo/rutas.html', htmlRutasContigo);
enSitemap.push({ ruta: '/contigo/rutas', prioridad: '0.8' });

// Contigo Alto Costo: en noindex y fuera del sitemap hasta la revisión
// legal y clínica del programa (ver docs/pacientes/README.md).
const { ALTO_COSTO, CONDICIONES_ALTO_COSTO } = await importar('src/data/edvanta/contigoAltoCosto.js');
const htmlAltoCosto = pagina({
  titulo: 'Contigo Alto Costo: acompañamiento para pacientes | Edvanta',
  descripcion: 'Programa gratuito de Edvanta para pacientes y cuidadores con artritis reumatoide, cáncer, enfermedad renal, hemofilia, hepatitis C, VIH o enfermedades huérfanas.',
  canonical: `${SITIO}/contigo/alto-costo`,
  imagen: `${SITIO}${ALTO_COSTO.imagen}`,
  robots: 'noindex,follow',
  jsonLd: [migas([['Inicio', `${SITIO}/`], ['Edvanta Contigo', `${SITIO}/contigo`], ['Alto costo', `${SITIO}/contigo/alto-costo`]])],
  cuerpo: `<main><h1>${esc(ALTO_COSTO.titulo)}</h1><p>${esc(ALTO_COSTO.lead)}</p><ul>${ALTO_COSTO.ofrece.map((o) => `<li><strong>${esc(o.titulo)}</strong>: ${esc(o.texto)}</li>`).join('')}</ul><p>Condiciones: ${CONDICIONES_ALTO_COSTO.map((c) => esc(c.nombre)).join(', ')}.</p><ul>${ALTO_COSTO.promesas.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>${avisoContigo}</main>`,
});
escribir('contigo/alto-costo.html', htmlAltoCosto);
escribir('contigo/alto-costo/index.html', htmlAltoCosto);

const htmlTiroidesContigo = pagina({
  titulo: 'Salud tiroidea: hipotiroidismo, Hashimoto y levotiroxina | Edvanta Contigo',
  descripcion: 'Ruta educativa de salud tiroidea: comprende tu condición, organiza tu tratamiento y prepara tus consultas. Educación clara, no reemplaza a tu equipo de salud.',
  canonical: canonicalTiroidesContigo,
  imagen: `${SITIO}${CONTIGO_RUTAS.find((r) => r.slug === 'tiroides')?.imagen || CONTIGO.imagen}`,
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Salud tiroidea',
      description: 'Ruta educativa sobre hipotiroidismo, Hashimoto, vivir sin tiroides y levotiroxina.',
      url: canonicalTiroidesContigo,
      publisher: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
      ...(FECHA_DE_PAGINAS_FIJAS ? { dateModified: FECHA_DE_PAGINAS_FIJAS } : {}),
    },
    migas([['Inicio', `${SITIO}/`], ['Edvanta Contigo', `${SITIO}/contigo`], ['Salud tiroidea', canonicalTiroidesContigo]]),
  ],
  cuerpo: `<main><h1>Salud tiroidea</h1><p>Hipotiroidismo, Hashimoto, vivir sin tiroides y cómo tomar la levotiroxina.</p><p><a href="/contigo/tiroides/guias">Ver guías de salud tiroidea</a></p><p>La ruta educativa no diagnostica, no cambia dosis y no reemplaza a tu médico.</p>${listaDeArticulosFst(20)}<p><a href="/contigo/tiroides/guias">Ver las ${GUIAS_FST.length} guías de salud tiroidea</a></p>${avisoContigo}</main>`,
});
escribir('contigo/tiroides.html', htmlTiroidesContigo);
escribir('contigo/tiroides/index.html', htmlTiroidesContigo);
enSitemap.push({ ruta: rutaTiroidesContigo, prioridad: '0.9' });

const htmlGuiasContigo = pagina({
  titulo: 'Guías de salud tiroidea | Edvanta Contigo',
  descripcion: 'Guías y recursos prácticos de Feliz Sin Tiroides para comprender el hipotiroidismo, Hashimoto y el uso de la levotiroxina.',
  canonical: `${SITIO}/contigo/tiroides/guias`,
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Guías de salud tiroidea',
      url: `${SITIO}/contigo/tiroides/guias`,
      publisher: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
      ...(FECHA_DE_PAGINAS_FIJAS ? { dateModified: FECHA_DE_PAGINAS_FIJAS } : {}),
    },
    migas([['Inicio', `${SITIO}/`], ['Edvanta Contigo', `${SITIO}/contigo`], ['Salud tiroidea', canonicalTiroidesContigo], ['Guías', `${SITIO}/contigo/tiroides/guias`]]),
  ],
  cuerpo: `<main><h1>Guías de salud tiroidea</h1><p>Material educativo para leer en casa y llevar a tu consulta. No sustituye la valoración de tu equipo de salud.</p><p><a href="/feliz-sin-tiroides">Ver Feliz Sin Tiroides</a> · <a href="/contigo/tiroides">Volver a la ruta</a></p>${listaDeGuiasFst()}</main>`,
});
escribir('contigo/tiroides/guias.html', htmlGuiasContigo);
enSitemap.push({ ruta: '/contigo/tiroides/guias', prioridad: '0.8' });

const htmlProfesionalesContigo = pagina({
  titulo: 'Red profesional de Edvanta Contigo | Edvanta',
  descripcion: 'La red de profesionales verificados está en preparación. Conoce cómo funcionará, qué requisitos tendrá y cómo dejar tu interés.',
  canonical: `${SITIO}/contigo/profesionales`,
  robots: 'noindex,follow',
  jsonLd: [
    migas([['Inicio', `${SITIO}/`], ['Edvanta Contigo', `${SITIO}/contigo`], ['Red profesional', `${SITIO}/contigo/profesionales`]]),
  ],
  cuerpo: `<main><h1>Red profesional</h1><p>Estamos preparando la vinculación de profesionales verificados. Todavía no hay agendas ni reservas activas.</p><p><a href="/contigo/red-profesional">Conocer el proceso de vinculación</a></p></main>`,
});
escribir('contigo/profesionales.html', htmlProfesionalesContigo);

const htmlRedContigo = pagina({
  titulo: 'Red de profesionales de Edvanta Contigo | Edvanta',
  descripcion: 'Proceso de vinculación para profesionales de salud: requisitos, verificación y activación de agenda. La red está en preparación.',
  canonical: `${SITIO}/contigo/red-profesional`,
  robots: 'noindex,follow',
  jsonLd: [
    migas([['Inicio', `${SITIO}/`], ['Edvanta Contigo', `${SITIO}/contigo`], ['Red profesional', `${SITIO}/contigo/red-profesional`]]),
  ],
  cuerpo: `<main><h1>Red de profesionales de Edvanta Contigo</h1><p>La vinculación está en preparación. Ningún perfil se publica ni recibe pacientes automáticamente.</p><p><a href="/contigo/red-profesional/postulacion">Enviar solicitud de vinculación</a></p></main>`,
});
escribir('contigo/red-profesional.html', htmlRedContigo);
escribir('contigo/red-profesional/index.html', htmlRedContigo);

const htmlPlanesContigo = pagina({
  titulo: 'Planes de Edvanta Contigo | Edvanta',
  descripcion: 'Planes propuestos de Edvanta Contigo. Los precios son de prueba y los servicios todavía no se pueden pagar.',
  canonical: `${SITIO}/contigo/planes`,
  robots: 'noindex,follow',
  cuerpo: `<main><h1>Planes de Edvanta Contigo</h1><p>Propuesta de planes con precios de prueba. Esta versión no procesa cobros ni reservas.</p><p><a href="/contigo">Volver a Edvanta Contigo</a></p></main>`,
});
escribir('contigo/planes.html', htmlPlanesContigo);

// Páginas de utilidad y rutas en preparación: noindex y sin sitemap.
for (const r of CONTIGO_RUTAS.filter((x) => x.estado !== 'disponible')) {
  const ruta = `/contigo/${r.slug}/interes`;
  escribir(`${ruta.slice(1)}.html`, pagina({
    titulo: `${r.nombre}: ruta en preparación | Edvanta Contigo`,
    descripcion: r.texto,
    canonical: `${SITIO}${ruta}`,
    robots: 'noindex,follow',
    cuerpo: `<main><h1>${esc(r.nombre)}: una ruta en preparación</h1><p>${esc(r.texto)}</p><p><a href="/contigo/rutas">Ver las rutas</a></p></main>`,
  }));
}

const paginasUtilidadContigo = [
  {
    ruta: '/mi-cuidado',
    titulo: 'Mi cuidado | Edvanta Contigo',
    descripcion: 'Tu espacio para organizar medicamentos, documentos y preguntas. Las herramientas se abren en Feliz Sin Tiroides.',
    cuerpo: `<main><h1>Mi cuidado</h1><p>Un punto de entrada a tus herramientas privadas de salud tiroidea.</p><p><a href="/fst-app">Entrar o crear mi cuenta</a></p></main>`,
  },
  {
    ruta: '/mi-cuidado/plan',
    titulo: 'Mi plan | Edvanta Contigo',
    descripcion: 'Los acuerdos del acompañamiento profesional aparecerán aquí cuando el servicio esté habilitado.',
    cuerpo: `<main><h1>Mi plan todavía no está disponible</h1><p><a href="/contigo/profesionales">Conocer la red profesional</a></p></main>`,
  },
  {
    ruta: '/mi-cuidado/suscripcion',
    titulo: 'Mi suscripción | Edvanta Contigo',
    descripcion: 'La membresía todavía no está habilitada. No hay cobros ni renovaciones activas.',
    cuerpo: `<main><h1>La membresía todavía no está habilitada</h1><p><a href="/contigo/planes">Ver planes propuestos</a></p></main>`,
  },
  {
    ruta: '/contigo/servicios/consulta-farmaceutica/reservar',
    titulo: 'Consulta farmacéutica | Reservas en preparación | Edvanta Contigo',
    descripcion: 'La consulta farmacéutica individual es una propuesta en preparación. No hay agenda ni pagos habilitados.',
    cuerpo: `<main><h1>Consulta farmacéutica individual</h1><p>Reservas no habilitadas. El precio mostrado es un ejemplo, no un cobro activo.</p><p><a href="/contigo/profesionales">Volver a la red profesional</a></p></main>`,
  },
  {
    ruta: '/contigo/red-profesional/postulacion',
    titulo: 'Postulación a la red profesional | Edvanta Contigo',
    descripcion: 'Envía tu solicitud para la red de profesionales de Edvanta Contigo. La solicitud pasa por revisión.',
    cuerpo: `<main><h1>Enviar mi solicitud de vinculación</h1><p>La solicitud no habilita atención automáticamente.</p><p><a href="/contigo/red-profesional">Conocer el proceso</a></p></main>`,
  },
  {
    ruta: '/profesional/agenda',
    titulo: 'Agenda profesional | Edvanta Contigo',
    descripcion: 'La agenda de los profesionales se habilitará después de la verificación y vinculación.',
    cuerpo: `<main><h1>Agenda profesional</h1><p>La agenda se habilitará después de la verificación y vinculación.</p></main>`,
  },
  {
    ruta: '/profesional/pacientes',
    titulo: 'Mis pacientes | Edvanta Contigo',
    descripcion: 'Los casos asignados y autorizados aparecerán aquí cuando la red profesional esté operativa.',
    cuerpo: `<main><h1>Mis pacientes</h1><p>Los casos asignados y autorizados aparecerán aquí cuando la red esté operativa.</p></main>`,
  },
  {
    ruta: '/operacion/contigo',
    titulo: 'Operación de Edvanta Contigo | Edvanta',
    descripcion: 'La gestión de contenidos, cupos, pagos y permisos se habilitará con la operación del piloto.',
    cuerpo: `<main><h1>Operación de Edvanta Contigo</h1><p>La gestión se habilitará con la operación del piloto.</p></main>`,
  },
];

for (const p of paginasUtilidadContigo) {
  const html = pagina({
    titulo: p.titulo,
    descripcion: p.descripcion,
    canonical: `${SITIO}${p.ruta}`,
    robots: 'noindex,follow',
    cuerpo: p.cuerpo,
  });
  escribir(`${p.ruta.slice(1)}.html`, html);
  if (p.ruta === '/mi-cuidado') escribir('mi-cuidado/index.html', html);
}

/* ── Rutas públicas fijas: HTML propio, canonical y migas ─── */

const tipoSchema = (tipo) => tipo || 'WebPage';

/* ── Retos FST: su contenido vive en la base y se lee de la API pública ── */

/**
 * Los retos (y sus 7 días) se administran en la base de datos. Al compilar
 * se leen de la API pública del sitio; si no responde, las páginas quedan
 * como antes (título y descripción) y la compilación sigue.
 */
async function cargarRetos() {
  const leer = async (ruta) => {
    const r = await fetch(`${baseDeApi()}${ruta}`, { signal: AbortSignal.timeout(8000), headers: { 'User-Agent': 'edvanta-prerender' } });
    if (!r.ok) throw new Error(`${ruta}: ${r.status}`);
    return r.json();
  };
  try {
    const { challenges = [] } = await leer('/api/academia/retos');
    const detalle = {};
    for (const c of challenges) {
      try { detalle[c.slug] = await leer(`/api/academia/retos/${encodeURIComponent(c.slug)}`); } catch { /* sin días */ }
    }
    return { challenges, detalle };
  } catch (e) {
    console.warn(`Retos FST: no se pudo leer la API (${e.message}); se prerenderizan sin días.`);
    return null;
  }
}

const retosApi = await cargarRetos();
if (retosApi) {
  for (const r of RUTAS_FIJAS) {
    if (r.ruta === '/academia/retos') r.contenido = contenidoRetos(retosApi.challenges);
    const m = /^\/academia\/retos\/([a-z0-9-]+)$/.exec(r.ruta);
    const d = m && retosApi.detalle[m[1]];
    if (d?.challenge) r.contenido = contenidoReto(d.challenge, d.days);
  }
  console.log(`Retos FST: ${retosApi.challenges.length} retos, ${Object.keys(retosApi.detalle).length} con sus días`);
}

// Hubs del grafo profesional: la lista de sus páginas (scripts/lib/contenido-grafo-profesional.mjs).
const grafoProfesional = await cargarGrafoProfesional(SITIO, { api: baseDeApi() });
const contenidoDeHub = {
  '/carreras': contenidoCarreras(grafoProfesional.carreras),
  '/rutas': contenidoRutas(grafoProfesional.rutas),
  '/competencias': contenidoCompetencias(grafoProfesional.competencias),
};
for (const r of RUTAS_FIJAS) {
  if (contenidoDeHub[r.ruta]) r.contenido = `${contenidoDeHub[r.ruta]}${r.contenido || ''}`;
  // La portada de Feliz Sin Tiroides: sus guías y sus artículos.
  if (r.ruta === '/feliz-sin-tiroides') r.contenido = `${listaDeGuiasFst()}${listaDeArticulosFst()}${r.contenido || ''}`;
}

// /cursos con el enlace a cada ficha del sitemap (scripts/lib/contenido-catalogo.mjs).
const catalogo = await cargarCatalogoDeCursos(SITIO, { api: baseDeApi() });
if (catalogo.length) {
  const rutaCursos = RUTAS_FIJAS.find((r) => r.ruta === '/cursos');
  if (rutaCursos) rutaCursos.contenido = `${contenidoCatalogo(catalogo)}${rutaCursos.contenido || ''}`;
  console.log(`Catálogo de /cursos: ${catalogo.length} fichas enlazadas`);
} else {
  console.warn('Catálogo de /cursos: la API no respondió; queda sin la lista de fichas.');
}
console.log(`Grafo profesional: ${grafoProfesional.carreras.length} carreras, ${grafoProfesional.rutas.length} rutas y ${grafoProfesional.competencias.length} competencias en sus hubs`);

for (const r of RUTAS_FIJAS) {
  const canonical = `${SITIO}${r.ruta}`;
  const h1 = r.h1 || String(r.titulo).split(' | ')[0];
  const seccion = r.seccion || 'Edvanta';
  const enlaces = (r.enlaces || []).map(([nombre, to]) => `<li><a href="${esc(to)}">${esc(nombre)}</a></li>`).join('');
  // Las páginas en otro idioma (Edvanta Brasil) traen su propio inicio y textos.
  const [inicio, inicioUrl] = r.inicio || ['Inicio', '/'];
  const cuerpo = `<main><nav aria-label="Ruta de navegación"><a href="${esc(inicioUrl)}">${esc(inicio)}</a> › ${esc(seccion)}</nav><h1>${esc(h1)}</h1>${r.sinBajada ? '' : `<p>${esc(r.descripcion)}</p>`}${r.contenido || ''}${enlaces ? `<ul>${enlaces}</ul>` : ''}<p><a href="${esc(inicioUrl)}">${esc(r.volver || 'Volver al inicio')}</a></p></main>`;
  const grafo = [
    {
      '@context': 'https://schema.org',
      '@type': tipoSchema(r.tipo),
      name: h1,
      description: r.descripcion,
      url: canonical,
      inLanguage: r.idioma || 'es-CO',
      isPartOf: { '@type': 'WebSite', name: 'Edvanta', url: SITIO },
      publisher: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
      ...(r.audience ? { audience: r.audience } : {}),
      ...(r.mainEntity ? { mainEntity: r.mainEntity } : {}),
      ...(r.reviewedBy ? { reviewedBy: r.reviewedBy } : {}),
      ...(r.relatedLink?.length ? { relatedLink: r.relatedLink } : {}),
      // Páginas con fecha (vademécum, comunidades, casos…): autor y fecha de
      // actualización para E-E-A-T; también la usa el sitemap como lastmod
      // (chequeo GEO/SEO, 2-dic-2026). La revisora va en reviewedBy.
      ...(r.fecha ? {
        dateModified: String(r.fecha).slice(0, 10),
        author: r.autor || { '@type': 'Organization', name: 'Edvanta', url: SITIO },
      } : FECHA_DE_PAGINAS_FIJAS ? {
        // Sin fecha propia: la del último commit que tocó los datos y los
        // scripts de los que sale esta página (scripts/lib/fecha-de-fuentes.mjs).
        // Antes 241 direcciones iban al sitemap sin lastmod (23-dic-2026).
        dateModified: FECHA_DE_PAGINAS_FIJAS,
        author: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
      } : {}),
    },
    migas([[inicio, `${SITIO}${inicioUrl}`], [seccion, `${SITIO}${r.seccionUrl || '/'}`], [h1, canonical]]),
  ];
  // Cada bloque va en su propio <script>: sin @context, Google lo ignora
  // (pasó con el FAQPage de recursos para estudiantes y la Person del perfil).
  if (r.extraJsonLd) grafo.push(...r.extraJsonLd.map((j) => ({ '@context': 'https://schema.org', ...j })));
  const html = pagina({
    titulo: r.titulo,
    descripcion: r.descripcion,
    canonical,
    // Imagen para compartir propia de la ruta (p. ej. la cabecera de una comunidad).
    ...(r.imagen ? { imagen: `${SITIO}${r.imagen}` } : {}),
    jsonLd: grafo,
    robots: r.robots || null,
    cuerpo,
    idioma: r.idioma || null,
    alternos: r.alternos || null,
  });
  escribir(`${r.ruta.slice(1)}.html`, html);
  escribir(`${r.ruta.slice(1)}/index.html`, html);
  enSitemap.push({ ruta: r.ruta, prioridad: r.prioridad || '0.6', fecha: r.fecha || null });
}

const html404 = pagina({
  titulo: 'Página no encontrada | Edvanta',
  descripcion: 'La dirección no existe o cambió de lugar. Vuelve al inicio o busca contenido de Edvanta.',
  canonical: `${SITIO}/404`,
  robots: 'noindex,follow',
  jsonLd: [migas([['Inicio', `${SITIO}/`], ['Página no encontrada', `${SITIO}/404`]])],
  cuerpo: '<main><h1>Página no encontrada</h1><p>La dirección no existe o cambió de lugar.</p><p><a href="/">Volver al inicio</a> · <a href="/articulos">Ver artículos</a> · <a href="/cursos">Ver cursos</a></p></main>',
});
escribir('404.html', html404);

const rutaSitemap = path.join(dist, 'sitemap.xml');
const rutaSitemapBase = path.join(raiz, 'public', 'sitemap.xml');
if (existsSync(rutaSitemapBase)) {
  const actual = existsSync(rutaSitemap) ? readFileSync(rutaSitemap, 'utf8') : '';
  if (!actual || /<sitemapindex\b/.test(actual)) {
    writeFileSync(rutaSitemap, readFileSync(rutaSitemapBase, 'utf8'));
  }
}
if (existsSync(rutaSitemap)) {
  let xml = readFileSync(rutaSitemap, 'utf8');
  // Fuera: las fichas de curso por su dirección vieja (las vigentes salen en
  // /sitemap-cursos.xml) y toda dirección que ahora redirige.
  const viejas = new Set(DIRECCIONES_ANTIGUAS.map((d) => `${SITIO}${d.antigua}`));
  xml = xml.split('\n').filter((linea) => {
    const loc = /<loc>([^<]+)<\/loc>/.exec(linea)?.[1];
    if (!loc) return true;
    if (viejas.has(loc)) return false;
    if (/^https:\/\/edvanta\.co\/cursos\/(?!coursera$|udemy$|edutin$)[^/]+$/.test(loc)) return false;
    if (/^https:\/\/edvanta\.co\/herramientas\/[^/]+$/.test(loc)) return false;
    if (/^https:\/\/edvanta\.co\/articulos\/categoria\//.test(loc)) return false;
    // Carreras, rutas y competencias salen de la base: /sitemap-profesional.xml.
    if (/^https:\/\/edvanta\.co\/(carreras|rutas|competencias)\/[^/]+$/.test(loc)) return false;
    return true;
  }).join('\n');
  const lineas = enSitemap.map((u) => `  <url><loc>${SITIO}${u.ruta}</loc>${u.fecha ? `<lastmod>${u.fecha}</lastmod>` : ''}<priority>${u.prioridad}</priority></url>`);
  xml = xml.replace('</urlset>', `  <!-- Herramientas, categorías y cursos en vivo (generado al compilar) -->\n${lineas.join('\n')}\n</urlset>`);
  writeFileSync(rutaSitemap, xml);
}

console.log(`Páginas fijas prerenderizadas: ${enSitemap.length} (herramientas, categorías, cursos en vivo, marketing y Contigo)`);

// ── Inicio con contenido y enlaces para los buscadores ─────────────
// dist/index.html es la plantilla de la app y el respaldo de rutas
// internas: no se toca. El inicio estático va en dist/inicio.html y nginx
// lo sirve solo para «/» (location = /). Ver scripts/lib/enlaces-del-inicio.mjs.
let cursosDelInicio = [];
try {
  cursosDelInicio = await cursosPropios(SITIO, { api: baseDeApi() });
} catch (e) {
  console.warn(`Inicio: no se pudo leer la API de cursos (${e.message}); va sin la lista de cursos.`);
}
const cuerpoInicio = cuerpoDelInicio({ cursos: cursosDelInicio, comunidades: COMUNIDADES, articulosPacientes });
// La foto de la portada se anuncia en el encabezado: es el elemento que
// Google cronometra y así su descarga arranca antes. Los cursos van también
// como datos, al final, para que la aplicación dibuje las filas de una vez.
const inicioHtml = conContenidoEstatico(plantilla, cuerpoInicio)
  .replace('</head>', `${precargasDelInicio()}</head>`)
  .replace('</body>', () => `${datosDeCursosDelInicio(cursosDelInicio)}</body>`);
writeFileSync(path.join(dist, 'inicio.html'), inicioHtml);
console.log(`Inicio estático: ${cursosDelInicio.length} cursos, ${COMUNIDADES.length} grupos de apoyo y ${articulosPacientes.length} artículos enlazados`);
