/**
 * Casos clínicos de farmacoterapia: un volumen por área con los casos de
 * src/data/casosClinicos/, tal como Karla los aprobó (revision.js). Cada
 * caso trae objetivos, presentación, datos, preguntas de selección
 * múltiple, completar y relacionar, las claves y sus referencias. Las
 * respuestas razonadas van al final del volumen, en el solucionario, para
 * que el caso se pueda resolver antes de mirarlas.
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { conCitas, enLinea, esc, fechaLarga } from './texto.mjs';
import { imagenHtml } from './figuras.mjs';
import { creditosHtml } from './ediciones.mjs';

const SITIO = 'https://edvanta.co';
const LETRAS = 'ABCDEFGH';

export async function cargarCasos(raiz) {
  const m = await import(pathToFileURL(path.join(raiz, 'src/data/casosClinicos/index.js')).href);
  return { areas: m.AREAS, casosDelArea: m.casosDelArea };
}

/** Columna derecha de «relacionar» en orden alfabético: así no coincide con la izquierda. */
function ordenDeRelacionar(pares) {
  const derecha = pares.map(([, d], i) => ({ d, i })).sort((a, b) => a.d.localeCompare(b.d, 'es'));
  return { derecha, clave: pares.map((_, i) => derecha.findIndex((x) => x.i === i)) };
}

function pregunta(p, i, k) {
  const n = `<span class="cc-n">${i + 1}</span>`;
  if (p.tipo === 'opcion') {
    return `<li class="cc-p">${n}<div><p class="pregunta">${k.t(p.enunciado)}</p><ol class="opciones">${p.opciones.map((o, j) => `<li><span class="op-letra">${LETRAS[j]}</span><b>${k.t(o)}</b></li>`).join('')}</ol></div></li>`;
  }
  if (p.tipo === 'completar') {
    const enunciado = k.t(p.enunciado).replace(/_{2,}/g, '<span class="cc-blanco"></span>');
    return `<li class="cc-p">${n}<div><p class="pregunta">${enunciado}</p>${p.pista ? `<p class="cc-pista">Pista: ${k.t(p.pista)}</p>` : ''}</div></li>`;
  }
  if (p.tipo === 'relacionar') {
    const { derecha } = ordenDeRelacionar(p.pares);
    return `<li class="cc-p">${n}<div><p class="pregunta">${k.t(p.enunciado)}</p><div class="cc-rel"><ol class="cc-rel-a">${p.pares.map(([a], j) => `<li><span>${j + 1}</span>${k.t(a)}</li>`).join('')}</ol><ol class="cc-rel-b">${derecha.map((x, j) => `<li><span>${LETRAS[j].toLowerCase()}</span>${k.t(x.d)}</li>`).join('')}</ol></div></div></li>`;
  }
  return '';
}

function respuesta(p, i, k) {
  let r = '';
  if (p.tipo === 'opcion') r = `${LETRAS[p.correcta]}. ${k.t(p.opciones[p.correcta])}`;
  else if (p.tipo === 'completar') r = k.t(p.respuestas[0]);
  else if (p.tipo === 'relacionar') { const { clave } = ordenDeRelacionar(p.pares); r = clave.map((c, j) => `${j + 1}-${LETRAS[c].toLowerCase()}`).join(', '); }
  return `<li><span class="cc-n">${i + 1}</span><div><strong>${r}</strong> <span class="cc-exp">${k.t(p.explicacion)}</span></div></li>`;
}

/** `imagenes`: { slug del caso → [imagen] }; van tras las claves del caso. */
export function libroDeCasos({ casos, imagenes, ctx }) {
  ctx.creditos = [];
  let nImg = 0;
  const capitulos = casos.map((c, idx) => {
    const numero = idx + 1;
    const k = { pref: `k${numero}`, t: (s) => conCitas(enLinea(s), `k${numero}`) };
    const fotos = (imagenes[c.slug] || []).map((m) => { ctx.creditos.push({ capitulo: numero, ...m }); return imagenHtml(m, `${numero}.${++nImg}`, k.t, ctx.img(m.src)); }).join('');
    const html = `<div class="cap-cuerpo cc" style="page: cap-${numero}">
      <header class="vad-cabeza"><p class="cap-kicker">Caso ${numero} · ${esc(c.nivel)} · ${c.minutos} minutos</p><h1 class="cap-titulo">${esc(c.enfermedad)}</h1></header>
      <div class="cap-logros"><span class="rotulo">Al resolverlo podrás</span><ol>${c.objetivos.map((o) => `<li>${k.t(o)}</li>`).join('')}</ol></div>
      <section class="cc-presentacion"><span class="rotulo">Presentación</span><p>${k.t(c.presentacion)}</p></section>
      ${c.datos?.length ? `<table class="tabla vad-datos cc-datos"><tbody>${c.datos.map(([a, b]) => `<tr><th>${k.t(a)}</th><td>${k.t(b)}</td></tr>`).join('')}</tbody></table>` : ''}
      <section class="seccion"><h2 class="sec"><span class="sec-n">${numero}.1</span>Preguntas</h2><p class="cc-indica">${c.preguntas.length} preguntas. Las respuestas razonadas están en el solucionario, al final del libro.</p><ol class="cc-preguntas">${c.preguntas.map((p, i) => pregunta(p, i, k)).join('')}</ol></section>
      <section class="resumen"><h2 class="bloque-t"><span class="rotulo">Claves del caso</span></h2><ul>${c.claves.map((x) => `<li>${k.t(x)}</li>`).join('')}</ul></section>
      ${fotos}
      ${c.enlaces?.length ? `<aside class="accion"><span class="rotulo">Más en edvanta.co</span><strong>El caso interactivo, con nota de 0 a 5.</strong> <span class="enlace">${esc(`${SITIO}/casos-clinicos/${c.slug}`)}</span><br>${c.enlaces.map(([t, r, tipo]) => `<strong>${esc(t)}</strong>${tipo ? ` (${esc(tipo.toLowerCase())})` : ''} <span class="enlace">${esc(SITIO + r)}</span>`).join('<br>')}</aside>` : ''}
      <section class="referencias"><h3>Referencias</h3><ol>${c.referencias.map((r, i) => `<li id="${k.pref}-ref-${i + 1}">${esc(r.texto || '').replace(/(https?:\/\/\S+)/g, '<span class="ref-url">$1</span>')}${r.url && !(r.texto || '').includes(r.url) ? ` <span class="ref-url">${esc(r.url)}</span>` : ''}</li>`).join('')}</ol></section>
    </div>`;
    return { numero, titulo: c.enfermedad, html, refs: c.referencias.length, preguntas: c.preguntas.length, caso: c, k };
  });
  const solucionario = capitulos.map((cap) => `<section class="cc-sol"><h3 class="cc-sol-t"><span class="cc-sol-n">Caso ${cap.numero}</span><b>${esc(cap.titulo)}</b><span class="cc-sol-pag">p. <span class="toc-p" data-id="cap-${cap.numero}">·</span></span></h3><ol class="cc-respuestas">${cap.caso.preguntas.map((p, i) => respuesta(p, i, cap.k)).join('')}</ol></section>`).join('');
  const anexos = [
    { id: 'solucionario', titulo: 'Solucionario', html: `<p>Las respuestas de cada caso, con la explicación y su referencia. Los números de cita remiten a las referencias del caso.</p>${solucionario}` },
    { id: 'creditos', titulo: 'Créditos de las imágenes', html: creditosHtml(ctx.creditos) },
  ];
  const revisiones = casos.map((c) => c.reviewedAt).filter(Boolean).sort();
  return {
    partes: [{ unidad: null, capitulos }], capitulos, anexos, creditos: ctx.creditos,
    referencias: capitulos.reduce((s, c) => s + c.refs, 0),
    preguntas: capitulos.reduce((s, c) => s + c.preguntas, 0),
    ultimaRevision: revisiones.at(-1) || null,
    fechaTextoRevision: revisiones.at(-1) ? fechaLarga(revisiones.at(-1)) : null,
  };
}

/* ── Exámenes de práctica ─────────────────────────────────── */

/** Quita las frases que solo valen en la página web (puntaje, enlaces). */
export const paraImprimir = (p) => p.split(/(?<=\.)\s+/).filter((f) => !/puntaje|enlaza|Responde las \d+ preguntas/i.test(f)).join(' ');

/** `imagenes`: { slug del examen → [imagen] }; van tras las preguntas. */
export function libroDeExamenes({ examenes, imagenes, ctx }) {
  ctx.creditos = [];
  let nImg = 0;
  const corto = (e) => e.titulo.replace(/^Examen (avanzado )?de /, '').replace(/^./, (c) => c.toUpperCase());
  const repetidos = new Set(examenes.map(corto).filter((t, i, a) => a.indexOf(t) !== i));
  const capitulos = examenes.map((e, idx) => {
    const numero = idx + 1;
    const k = { pref: `k${numero}`, t: (s) => enLinea(s) };
    const titulo = repetidos.has(corto(e)) ? e.titulo : corto(e);
    const fotos = (imagenes[e.slug] || []).map((m) => { ctx.creditos.push({ capitulo: numero, ...m }); return imagenHtml(m, `${numero}.${++nImg}`, k.t, ctx.img(m.src)); }).join('');
    const intro = e.introduccion.map(paraImprimir).filter(Boolean);
    const enlaces = [e.curso && ['Curso', e.curso], e.guia && ['Guía', e.guia], ...(e.vademecum || []).map((v) => ['Vademécum', v])].filter(Boolean);
    const html = `<div class="cap-cuerpo cc" style="page: cap-${numero}">
      <header class="vad-cabeza"><p class="cap-kicker">Examen ${numero} · ${esc(e.categoria)} · ${esc(e.duracion)}</p><h1 class="cap-titulo">${esc(titulo)}</h1></header>
      ${intro.length ? `<p class="entrada">${k.t(intro[0])}</p>${intro.slice(1).map((p) => `<p>${k.t(p)}</p>`).join('')}` : ''}
      <div class="ex-temas"><span class="rotulo">Temas</span>${e.temas.map((x) => `<span class="ex-tema">${esc(x)}</span>`).join('')}</div>
      <section class="seccion"><h2 class="sec"><span class="sec-n">${numero}.1</span>Preguntas</h2><p class="cc-indica">${e.preguntas.length} preguntas de selección múltiple, una sola respuesta correcta. Las respuestas razonadas están en el solucionario, al final del libro.</p><ol class="cc-preguntas">${e.preguntas.map((p, i) => pregunta({ ...p, tipo: 'opcion' }, i, k)).join('')}</ol></section>
      ${fotos}
      <aside class="accion"><span class="rotulo">Más en edvanta.co</span><strong>El examen en línea, con puntaje.</strong> <span class="enlace">${esc(SITIO + (e.ruta || `/examenes/${e.slug}`))}</span><br>${enlaces.map(([tipo, v]) => `<strong>${esc(v.nombre)}</strong> (${tipo.toLowerCase()}) <span class="enlace">${esc(SITIO + v.ruta)}</span>`).join('<br>')}</aside>
      <section class="referencias"><h3>Fuentes</h3><ol>${(e.fuentes || []).map((r) => `<li>${esc(r.texto || '')}${r.url ? ` <span class="ref-url">${esc(r.url)}</span>` : ''}</li>`).join('')}</ol></section>
    </div>`;
    return { numero, titulo: e.titulo, html, refs: (e.fuentes || []).length, preguntas: e.preguntas.length, examen: e, k };
  });
  const solucionario = capitulos.map((cap) => `<section class="cc-sol"><h3 class="cc-sol-t"><span class="cc-sol-n">Examen ${cap.numero}</span><b>${esc(cap.titulo)}</b><span class="cc-sol-pag">p. <span class="toc-p" data-id="cap-${cap.numero}">·</span></span></h3><ol class="cc-respuestas">${cap.examen.preguntas.map((p, i) => `<li><span class="cc-n">${i + 1}</span><div><strong>${LETRAS[p.correcta]}. ${cap.k.t(p.opciones[p.correcta])}</strong> <span class="cc-exp">${cap.k.t(p.explicacion)}</span>${p.fuente ? ` <span class="ex-fuente">${esc(p.fuente)}</span>` : ''}</div></li>`).join('')}</ol></section>`).join('');
  const anexos = [
    { id: 'solucionario', titulo: 'Solucionario', html: `<p>La respuesta correcta de cada pregunta, con la explicación y la fuente que la respalda.</p>${solucionario}` },
    { id: 'creditos', titulo: 'Créditos de las imágenes', html: creditosHtml(ctx.creditos) },
  ];
  return {
    partes: [{ unidad: null, capitulos }], capitulos, anexos, creditos: ctx.creditos,
    referencias: capitulos.reduce((s, c) => s + c.refs, 0),
    preguntas: capitulos.reduce((s, c) => s + c.preguntas, 0),
  };
}
