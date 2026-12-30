/**
 * Guía de la tiroides de Feliz Sin Tiroides: un libro para pacientes con
 * las páginas de condición de src/data/enfermedades.js, que Karla revisó
 * (REVISION_ENFERMEDADES). El texto es el de cada página, en el orden y
 * con los títulos de la página del sitio; solo se cambian los rótulos de
 * «causas» y «síntomas» donde no aplican (levotiroxina, vivir sin
 * tiroides, nutrición) y se quitan las cifras de dosis entre paréntesis,
 * porque una guía para pacientes no lleva dosis.
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { enLinea, esc } from './texto.mjs';
import { imagenHtml } from './figuras.mjs';
import { creditosHtml } from './ediciones.mjs';
import { sinMarcas } from '../../../src/lib/enfermedades/texto.js';

const SITIO = 'https://edvanta.co';
const ORDEN = ['hipotiroidismo', 'hashimoto', 'levotiroxina', 'hipertiroidismo', 'nodulos-tiroideos', 'cancer-de-tiroides', 'vivir-sin-tiroides', 'salud-metabolica', 'nutricion-tiroidea'];
const ROTULOS = {
  levotiroxina: { causes: 'Cuándo se prescribe', symptoms: 'Qué notarás según la dosis' },
  'vivir-sin-tiroides': { causes: 'Por qué se extirpa la tiroides', symptoms: 'Qué se siente con y sin tratamiento' },
  'nutricion-tiroidea': { causes: 'De dónde vienen los mitos', symptoms: 'Lo que suele pasar' },
};
const UNIDAD = /(?:mg|mcg|µg|ug|UI|mL|ml)(?:\/kg)?(?:\/d[ií]a)?/;
const DOSIS_ENTRE_PARENTESIS = new RegExp(String.raw`\s*\([^()]*\d\s?${UNIDAD.source}[^()]*\)`, 'g');
const sinDosis = (s) => String(s).replace(DOSIS_ENTRE_PARENTESIS, '');

export async function cargarTiroides(raiz) {
  const { enfermedades } = await import(pathToFileURL(path.join(raiz, 'src/data/enfermedades.js')).href);
  const avisos = [];
  const paginas = ORDEN.map((slug) => enfermedades.find((e) => e.slug === slug)).filter(Boolean);
  for (const e of enfermedades) if (!ORDEN.includes(e.slug)) avisos.push(`Guía de la tiroides: la página ${e.slug} no está en ORDEN (scripts/ebooks/lib/tiroides.mjs).`);
  const sinRevision = paginas.filter((p) => !p.revisor || !p.reviewedAt);
  if (sinRevision.length) avisos.push(`Guía de la tiroides: sin revisión anotada, se omiten: ${sinRevision.map((p) => p.slug).join(', ')}`);
  return { paginas: paginas.filter((p) => p.revisor && p.reviewedAt), avisos };
}

/** Revisión del libro: la de las páginas, si es una sola persona. */
export function revisionDePaginas(paginas) {
  const revs = paginas.map((p) => ({ nombre: p.revisor.split(',')[0].trim(), profesion: p.revisor.split(',').slice(1).join(',').trim() || null, fecha: p.reviewedAt }));
  if (!revs.length || new Set(revs.map((r) => r.nombre)).size !== 1) return null;
  return revs.reduce((a, b) => (a.fecha >= b.fecha ? a : b));
}

/**
 * `imagenes`: { slug → [imagen] } con `seccion`: what, causes, symptoms,
 * diagnosis, treatment o followUp (va al final de esa parte).
 */
export function libroDeTiroides({ paginas, imagenes, ctx }) {
  ctx.creditos = [];
  const t = (s) => enLinea(sinDosis(sinMarcas(s)));
  const lista = (items) => `<ul class="lista">${items.map((i) => `<li>${t(i)}</li>`).join('')}</ul>`;
  let nImg = 0;
  let nCap = 0;
  const fotos = (slug, seccion) => (imagenes[slug] || []).filter((m) => m.seccion === seccion).map((m) => {
    ctx.creditos.push({ capitulo: nCap, ...m });
    return imagenHtml(m, `${++nImg}`, (x) => esc(x), ctx.img(m.src));
  }).join('');
  // nCap se incrementa antes de armar el cuerpo, para que los créditos digan su capítulo.
  const cap = (titulo, bajada, cuerpo, nuevaPagina = false) => {
    return { numero: nCap, titulo, html: `<header class="pac-cabeza"><p class="cap-kicker">${String(nCap).padStart(2, '0')}</p><div class="pac-tit"><h1 class="cap-titulo">${esc(titulo)}</h1>${bajada ? `<p class="pac-bajada">${esc(bajada)}</p>` : ''}</div></header>${cuerpo}`, continuo: true, nuevaPagina };
  };
  const capitulos = paginas.map((p) => {
    const r = { causes: 'Causas frecuentes', symptoms: 'Síntomas más comunes', ...(ROTULOS[p.slug] || {}) };
    const i = p.intro;
    nCap++;
    const cuerpo = [
      `<p class="entrada">${t(i.what)}</p>`, fotos(p.slug, 'what'),
      `<h2 class="sub">${esc(r.causes)}</h2>${lista(i.causes)}`, fotos(p.slug, 'causes'),
      `<h2 class="sub">${esc(r.symptoms)}</h2>${lista(i.symptoms)}`, fotos(p.slug, 'symptoms'),
      `<h2 class="sub">¿Cómo se diagnostica?</h2><p>${t(i.diagnosis)}</p>`, fotos(p.slug, 'diagnosis'),
      `<h2 class="sub">Tratamiento</h2><p>${t(i.treatment)}</p>`, fotos(p.slug, 'treatment'),
      `<h2 class="sub">Importancia del seguimiento médico</h2><p>${t(i.followUp)}</p>`, fotos(p.slug, 'followUp'),
      `<h2 class="sub">Errores frecuentes que cometen los pacientes</h2>${lista(i.commonMistakes)}`,
      `<div class="esencial"><span class="rotulo">Qué puedes aprender a gestionar</span><p>${t(i.patientRole)}</p></div>`,
      p.faqs?.length ? `<h2 class="sub">Preguntas frecuentes</h2><div class="faq">${p.faqs.map((f) => `<div class="faq-item"><strong>${t(f.q)}</strong><p>${t(f.a)}</p></div>`).join('')}</div>` : '',
      `<aside class="accion"><span class="rotulo">En edvanta.co</span><strong>${esc(p.name)}</strong> en Feliz Sin Tiroides: la página en línea, artículos y guías. <span class="enlace">${esc(`${SITIO}/enfermedades/${p.slug}`)}</span></aside>`,
    ].join('');
    return cap(p.name, p.shortDesc, cuerpo);
  });
  nCap++;
  capitulos.push(cap('Mi lista para la próxima cita', null, `<p>Márcala antes de entrar a consulta: te ayuda a no olvidar nada importante.</p><ul class="checklist">${[
    'Llevo la lista de todos mis medicamentos, vitaminas y productos naturales.',
    'Anoté mis síntomas de las últimas semanas: cuándo empezaron y qué tan fuertes son.',
    'Llevo mis últimos resultados de TSH y T4 libre, con sus fechas.',
    'Pregunté qué señales de alarma deben hacerme consultar antes de la próxima cita.',
    'Sé cuándo es mi próximo control y qué exámenes debo llevar.',
  ].map((x) => `<li>${esc(x)}</li>`).join('')}</ul><h2 class="sub">Mis preguntas y notas</h2><div class="lineas lineas-largas" aria-hidden="true"></div>`, true));
  const anexos = ctx.creditos.length ? [{ id: 'creditos', titulo: 'Créditos de las imágenes', html: creditosHtml(ctx.creditos) }] : [];
  return { partes: [{ unidad: null, capitulos }], capitulos, anexos, creditos: ctx.creditos, referencias: 0 };
}
