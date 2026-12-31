/**
 * De un artículo o una monografía publicados en Edvanta Studio a los
 * objetos que ya usan sus páginas.
 *
 * JavaScript puro: lo usan ArticuloPage, VademecumPagina y el
 * prerender (scripts/lib/contenido-studio.mjs), para que el buscador lea lo
 * mismo que la persona. No importa nada de src/studio.
 */
import { anclaDe } from '../../../api/lib/estudio/ancla.js';
import { esContenidoDeSalud, tieneRevisionClinica } from '../seo/indexabilidad.js';
import { relacionesDe } from './fichas.js';

const sinEtiquetas = (h) => String(h || '').replace(/<\/(p|li|td|th|h[2-6])>/g, ' ').replace(/<[^>]*>/g, '').replace(/\[@\d+\]/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

/** Índice de secciones, preguntas frecuentes y minutos de un documento de Studio. */
export const indiceDeDocumento = (doc) => (doc?.bloques || []).filter((b) => b.tipo === 'encabezado' && b.datos.nivel === '2')
  .map((b) => ({ texto: sinEtiquetas(b.datos.texto), id: anclaDe(b.datos.texto) }))
  .filter((s, i, l) => s.id && l.findIndex((x) => x.id === s.id) === i);

export function faqDeDocumento(doc) {
  const bloques = doc?.bloques || [];
  const propias = bloques.filter((b) => b.tipo === 'faq').flatMap((b) => b.datos.items.map((i) => ({ q: sinEtiquetas(i.pregunta), a: sinEtiquetas(Object.entries(i).find(([k]) => k !== 'pregunta')?.[1]) })));
  // Lo traído del sitio trae sus preguntas como H3 bajo «Preguntas frecuentes».
  const inicio = bloques.findIndex((b) => b.tipo === 'encabezado' && b.datos.nivel === '2' && /^preguntas frecuentes/i.test(b.datos.texto));
  let actual = null;
  if (inicio >= 0) for (const b of bloques.slice(inicio + 1)) {
    if (b.tipo === 'encabezado' && b.datos.nivel === '2') break;
    if (b.tipo === 'encabezado') { actual = { q: sinEtiquetas(b.datos.texto), a: '' }; propias.push(actual); } else if (actual && b.tipo === 'texto') actual.a = `${actual.a} ${sinEtiquetas(b.datos.html)}`.trim();
  }
  return propias.filter((f) => f.q && f.a);
}

const textoDe = (v) => (typeof v === 'string' ? sinEtiquetas(v) : v && typeof v === 'object' ? Object.values(v).map(textoDe).join(' ') : '');
export const minutosDeDocumento = (doc) => Math.max(2, Math.round((doc?.bloques || []).map((b) => textoDe(b.datos)).join(' ').split(/\s+/).filter(Boolean).length / 200));

const fecha = (v) => (v ? String(v).slice(0, 10) : undefined);
const PUBLICO = { paciente: 'pacientes', profesional: 'profesionales' };

/**
 * El artículo que pinta ArticuloPage y escribe el prerender. `art` es el del
 * sitio (o nada, si nació en Studio). `medio` resuelve «medio:<clave>».
 */
export function articuloPublicado(art, c, medio = (s) => s) {
  const revisor = c.revisor || undefined;
  const publico = art?.publico || PUBLICO[c.audiencia];
  return {
    ...art, id: art?.id ?? c.slug,
    slug: c.slug, title: c.titulo, seoTitle: c.seo?.titulo || (art && art.title === c.titulo ? art.seoTitle : c.titulo),
    description: c.resumen || '', seoDescription: c.seo?.descripcion || c.resumen || '',
    category: c.categoria || art?.category || 'Artículos', marca: art?.marca || (c.audiencia === 'paciente' ? 'contigo' : 'edvanta'),
    ...(publico ? { publico } : {}),
    image: c.seo?.imagen || c.portada?.src ? medio(c.portada?.src || c.seo.imagen) : undefined, imageAlt: c.portada?.alt || c.titulo,
    imagenSocial: c.seo?.imagen ? medio(c.seo.imagen) : undefined,
    autor: c.autor || undefined, revisor, revisorUrl: revisor ? c.revisorUrl || undefined : undefined,
    // La segunda firma es del texto del sitio: una versión de Studio no la hereda.
    segundoRevisor: undefined,
    // La última revisión científica registrada en Studio; si no la hay, la que el artículo ya tenía.
    reviewedAt: revisor ? fecha(c.revisadoEn) || art?.reviewedAt : undefined,
    date: art?.date || fecha(c.publicadoEn) || c.actualizado, updated: c.actualizado, keywords: c.etiquetas?.length ? c.etiquetas : art?.keywords,
    readingTime: `${minutosDeDocumento(c.doc)} min`, contenidoPropio: true, canonica: c.seo?.canonica || undefined, indexar: c.seo?.indexar !== false,
    studio: { doc: c.doc, referencias: c.referencias || [], relaciones: relacionesDe(c), relacionados: c.relacionados || [] },
  };
}

/** Quien edita decide si se indexa, pero lo de salud siempre exige su revisión clínica. */
export const robotsDePublicado = (a) => (a.indexar !== false && (!esContenidoDeSalud(a) || tieneRevisionClinica(a)) ? 'index,follow' : 'noindex,follow');

const tabla = (columnas, filas) => ({ tabla: { columnas, filas } });
/** Los campos estructurados de Studio (estructura, jurisdicciones, pacientes) como secciones de la página. */
function seccionesDe(m, medio) {
  // Un bloque sin escribir no se muestra; cada línea de un párrafo es un párrafo.
  let secciones = (m.secciones || []).map((s) => ({ ...s, bloques: s.bloques.flatMap((b) => (typeof b === 'string' ? b.split(/\n+/).map((t) => t.trim()).filter(Boolean) : [b])) }));
  const anteponer = (id, titulo, bloque) => {
    secciones = secciones.some((s) => s.id === id) ? secciones.map((s) => (s.id === id ? { ...s, bloques: [bloque, ...s.bloques] } : s)) : [...secciones, { id, titulo, bloques: [bloque] }];
  };
  const identidad = [['Denominación común internacional (DCI)', m.dci], ['Fórmula', m.formula], ['Peso molecular', m.pesoMolecular], ['Estructura (SMILES)', m.smiles]].filter(([, v]) => v);
  if (m.estructura) anteponer('farmacoquimica', 'Farmacoquímica y estructura química', { imagen: { src: medio(m.estructura.src), alt: m.estructura.alt } });
  if (identidad.length) anteponer('farmacoquimica', 'Farmacoquímica y estructura química', tabla(['Identificación', 'Dato'], identidad));
  if (m.jurisdicciones?.length) anteponer('indicaciones', 'Indicaciones por jurisdicción', tabla(['País', 'Entidad', 'Estado', 'Indicación'], m.jurisdicciones.map((j) => [j.pais, j.entidad, j.estado, j.indicacion])));
  if (m.paraPacientes) secciones = [...secciones, { id: 'para-pacientes', titulo: 'Para explicarle al paciente', bloques: m.paraPacientes.split(/\n{2,}/).map((t) => t.trim()).filter(Boolean) }];
  return secciones;
}

/** La página del vademécum con lo publicado; `p` es la del sitio, si existe. */
export function monografiaPublicada(p, c, medio = (s) => s) {
  const m = c.monografia;
  const enlaces = [...(m.enlaces || [])];
  for (const g of relacionesDe(c)) for (const x of g.items) if (!enlaces.some(([, u]) => u === x.destino)) enlaces.push([x.etiqueta, x.destino]);
  return {
    ...p, ...m, slug: c.slug, actualizado: c.actualizado || m.actualizado, secciones: seccionesDe(m, medio), enlaces,
    // Quitar el revisor en Studio lo quita: no se hereda el del sitio.
    // La segunda firma vale mientras no haya una revisión nueva en Studio.
    segundoRevisor: m.revisor && !c.revisadoEn ? m.segundoRevisor : undefined,
    revisor: m.revisor, revisorUrl: m.revisorUrl, reviewedAt: m.revisor ? fecha(c.revisadoEn) || m.reviewedAt : undefined,
    seo: { titulo: c.seo?.titulo || m.seo?.titulo || m.titulo, descripcion: c.seo?.descripcion || m.seo?.descripcion || m.resumenCorto || m.resumen },
    indexar: c.seo?.indexar !== false, canonica: c.seo?.canonica || undefined,
  };
}

const SITIO = 'https://edvanta.co';
const absoluta = (u) => (/^https?:/.test(u) ? u : `${SITIO}${u}`);
const CLINICOS = new Set(['caso_clinico']);
const ESQUEMA = { guia: 'Article', caso_clinico: 'MedicalWebPage', landing: 'WebPage', recurso: 'WebPage' };
/** Título, descripción, robots y datos estructurados de una página nueva de Studio (/p/<slug>). */
export function seoDePagina(c, medio = (s) => s) {
  const propia = `${SITIO}${c.ruta}`;
  const revisada = Boolean(c.revisor && c.revisadoEn);
  const imagen = absoluta(medio(c.seo?.imagen || c.portada?.src || '') || '/img/og-edvanta.png');
  const descripcion = c.seo?.descripcion || c.resumen || c.titulo;
  const faq = faqDeDocumento(c.doc);
  const persona = (name, url) => ({ '@type': 'Person', name, ...(url ? { url } : {}) });
  return {
    titulo: c.seo?.titulo || `${c.titulo} | Edvanta`, descripcion, imagen, imagenAlt: c.portada?.alt || c.titulo,
    canonica: c.seo?.canonica ? absoluta(c.seo.canonica) : propia,
    // Lo clínico no entra a buscadores sin su revisión, como en el resto del sitio.
    robots: c.seo?.indexar === false || (CLINICOS.has(c.tipo) && !revisada) ? 'noindex,follow' : 'index,follow',
    jsonLd: { '@context': 'https://schema.org', '@graph': [
      {
        '@type': ESQUEMA[c.tipo] || 'WebPage', name: c.titulo, headline: c.titulo, description: descripcion, url: propia, image: imagen, inLanguage: 'es-CO',
        datePublished: fecha(c.publicadoEn) || c.actualizado, dateModified: c.actualizado,
        author: c.autor ? persona(c.autor) : { '@type': 'Organization', name: 'Edvanta', url: SITIO },
        publisher: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
        ...(c.revisor && ESQUEMA[c.tipo] === 'MedicalWebPage' ? { reviewedBy: persona(c.revisor, c.revisorUrl) } : {}),
        ...(revisada && ESQUEMA[c.tipo] === 'MedicalWebPage' ? { lastReviewed: fecha(c.revisadoEn) } : {}),
      },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITIO}/` }, { '@type': 'ListItem', position: 2, name: c.titulo, item: propia }] },
      ...(faq.length ? [{ '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []),
    ] },
  };
}
