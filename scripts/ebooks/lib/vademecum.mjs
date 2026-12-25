/**
 * Vademécum Edvanta: volúmenes de consulta a partir del vademécum del
 * sitio (src/data/vademecum/). Cada volumen reúne uno o dos grupos
 * terapéuticos: el panorama del grupo y sus monografías, con el texto tal
 * como lo revisó Karla (REVISION_VADEMECUM). No se escribe texto clínico:
 * solo se compone para el libro (ficha de identidad, datos clave,
 * secciones, referencias e índice de medicamentos y marcas).
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { conCitas, enLinea, esc, fechaLarga } from './texto.mjs';
import { imagenHtml } from './figuras.mjs';
import { creditosHtml } from './ediciones.mjs';

const SITIO = 'https://edvanta.co';
const FAMILIAS = [
  ['inmunoterapia', 'inmunoterapia', 'INMUNOTERAPIA'],
  ['hormonoterapia', 'hormonoterapia', 'HORMONOTERAPIA'],
  ['dirigidaParenteral', 'dirigidaParenteral', 'DIRIGIDA_PARENTERAL'],
  ['dirigidaOral', 'dirigidaOral', 'DIRIGIDA_ORAL'],
  ['quimioterapia', 'quimioterapia', 'QUIMIOTERAPIA'],
  ['soporte', 'soporte', 'SOPORTE'],
];

export async function cargarVademecum(raiz) {
  const url = (p) => pathToFileURL(path.join(raiz, p)).href;
  const v = await import(url('src/data/vademecum/index.js'));
  const familias = {};
  for (const [clave, archivo, exportado] of FAMILIAS) {
    const mod = await import(url(`src/data/vademecum/altoCosto/${archivo}.js`));
    familias[clave] = new Set(mod[exportado].map((x) => x.slug));
  }
  return { grupos: v.GRUPOS_VADEMECUM, monografiasDelGrupo: v.monografiasDelGrupo, familias };
}

/** Revisión anotada en una página del vademécum: { nombre, profesion, fecha } o null. */
export function revisionDePagina(p) {
  if (!p.revisor || !p.reviewedAt) return null;
  const [nombre, ...resto] = p.revisor.split(',');
  return { nombre: nombre.trim(), profesion: resto.join(',').trim() || null, fecha: p.reviewedAt };
}

/* ── Bloques del vademécum → HTML de libro ───────────────────── */

function bloque(b, k, icono) {
  if (typeof b === 'string') return `<p>${k.t(b)}</p>`;
  if (b.lista) return `<ul>${b.lista.map((x) => `<li>${k.t(x)}</li>`).join('')}</ul>`;
  if (b.subtitulo) return `<h3 class="vad-sub">${k.t(b.subtitulo)}</h3>`;
  if (b.tabla) {
    const { columnas, filas } = b.tabla;
    return `<div class="vad-tabla"><table class="tabla"><thead><tr>${columnas.map((c) => `<th>${k.t(c)}</th>`).join('')}</tr></thead><tbody>${filas.map((f) => `<tr>${f.map((c) => `<td>${k.t(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  if (b.pasos) return `<ol class="vad-pasos">${b.pasos.map((x) => `<li>${k.t(x)}</li>`).join('')}</ol>`;
  if (b.alerta) {
    const a = b.alerta;
    return `<aside class="clave ${a.tono === 'alto' ? 'clave-alto' : 'clave-alerta'}"><span class="clave-rotulo">${a.tono === 'alto' ? 'Precaución importante' : 'Atención'}</span><strong class="vad-alerta-t">${k.t(a.titulo)}</strong><p class="vad-alerta-p">${k.t(a.texto)}</p></aside>`;
  }
  if (b.claves) return `<div class="tarjetas vad-claves">${b.claves.map((c) => `<div class="tarjeta"><span class="t-icono">${icono(c.icono, 18)}</span><strong>${k.t(c.titulo)}</strong><p>${k.t(c.texto)}</p></div>`).join('')}</div>`;
  if (b.mapa) {
    const m = b.mapa;
    return `<div class="mapa vad-mapa"><div class="mapa-centro">${k.t(m.centro)}</div><div class="mapa-ramas n${m.ramas.length === 3 || m.ramas.length >= 5 ? 3 : 2}">${m.ramas.map((r) => `<div class="rama"><div class="rama-t"><span class="t-icono">${icono(r.icono, 16)}</span>${k.t(r.titulo)}</div><ul>${r.nodos.map((n) => `<li>${k.t(n)}</li>`).join('')}</ul></div>`).join('')}</div></div>`;
  }
  if (b.triangulo || b.ciclo) {
    const x = b.triangulo || b.ciclo;
    const items = x.vertices || x.pasos;
    return `<figure class="figura vad-esquema"><figcaption>${k.t(x.titulo)}</figcaption><p class="vad-centro">${k.t(x.centro)}</p><ol class="pasos">${items.map((i) => `<li><strong>${k.t(i.titulo)}</strong><p>${k.t(i.texto)}</p></li>`).join('')}</ol></figure>`;
  }
  if (b.barras) {
    const g = b.barras;
    const max = Math.max(...g.datos.map((d) => d.valor)) || 1;
    const unidad = (v) => (Array.isArray(g.unidad) ? (v === 1 ? g.unidad[0] : g.unidad[1]) : g.unidad || '');
    return `<figure class="figura vad-barras"><figcaption>${k.t(g.titulo)}</figcaption><table class="barras"><tbody>${g.datos.map((d) => `<tr><th>${k.t(d.etiqueta)}</th><td><span class="barra" style="width:${Math.max(2, Math.round((d.valor / max) * 100))}%"></span></td><td class="barra-v">${String(d.valor).replace('.', ',')} ${esc(unidad(d.valor))}</td></tr>`).join('')}</tbody></table>${g.nota ? `<p class="fig-nota">${k.t(g.nota)}</p>` : ''}</figure>`;
  }
  if (b.quiz) {
    const q = b.quiz;
    const ok = q.opciones.findIndex((o) => o.correcta);
    return `<aside class="pausa vad-quiz"><span class="rotulo">Pon a prueba lo leído</span><p class="pregunta">${k.t(q.pregunta)}</p><ol class="opciones">${q.opciones.map((o, i) => `<li><span class="op-letra">${'ABCD'[i]}</span><b>${k.t(o.texto)}</b></li>`).join('')}</ol><p class="vad-respuesta"><strong>Respuesta: ${'ABCD'[ok]}.</strong> ${k.t(q.opciones[ok].retro)}</p>${q.opciones.some((o, i) => i !== ok && o.retro) ? `<ul class="por-que-no">${q.opciones.map((o, i) => (i === ok || !o.retro ? '' : `<li><strong>${'ABCD'[i]}.</strong> ${k.t(o.retro)}</li>`)).join('')}</ul>` : ''}</aside>`;
  }
  if (b.cta) {
    const c = b.cta;
    return `<aside class="accion"><span class="rotulo">${esc(c.etiqueta || 'En edvanta.co')}</span><strong>${k.t(c.titulo)}.</strong> ${k.t(c.texto)} <span class="enlace">${esc(c.url.startsWith('http') ? c.url : SITIO + c.url)}</span></aside>`;
  }
  return '';
}

function referenciasDe(p, k) {
  return `<section class="referencias"><h3>Referencias</h3><ol>${p.referencias.map((r, i) => {
    const texto = r.texto || r.cita || '';
    const conUrl = r.url && !texto.includes(r.url) ? ` <span class="ref-url">${esc(r.url)}</span>` : '';
    return `<li id="${k.pref}-ref-${i + 1}">${esc(texto).replace(/(https?:\/\/\S+)/g, '<span class="ref-url">$1</span>')}${conUrl}</li>`;
  }).join('')}</ol></section>`;
}

function datosClave(p, k) {
  // Clase y código ATC ya están bajo el título y en la ficha: no se repiten.
  const filas = (p.datosClave || []).filter(([k]) => !/^(clase|c[oó]digo atc|atc)$/i.test(String(k).trim()));
  if (!filas.length) return '';
  return `<table class="tabla vad-datos"><tbody>${filas.map(([a, b]) => `<tr><th>${k.t(a)}</th><td>${k.t(b)}</td></tr>`).join('')}</tbody></table>`;
}

function secciones(p, k, n, imagenesEn, icono) {
  return p.secciones.map((s, i) => `<section class="seccion"><h2 class="sec"><span class="sec-n">${n}.${i + 1}</span>${k.t(s.titulo)}</h2>${s.bloques.map((b) => bloque(b, k, icono)).join('')}${imagenesEn(s.id)}</section>`).join('');
}

/**
 * Un volumen. `grupos`: [{ grupo, monografias }] en orden; `imagenes`:
 * { slug de página → [imagen] } con `seccion` (id de la sección tras la
 * que va; 'inicio' para después de los datos clave).
 */
export function libroDeVademecum({ grupos, imagenes, ctx }) {
  ctx.creditos = [];
  const icono = ctx.svg.icono;
  let n = 0;
  const capitulo = (p, esGrupo) => {
    n++;
    const numero = n;
    const k = { pref: `v${numero}`, t: (s) => conCitas(enLinea(s), `v${numero}`) };
    let nImg = 0;
    const propias = (imagenes[p.slug] || []);
    const puestas = new Set();
    const imagenesEn = (id) => propias.filter((m) => m.seccion === id).map((m) => {
      puestas.add(m.src);
      ctx.creditos.push({ capitulo: numero, ...m });
      return imagenHtml(m, `${numero}.${++nImg}`, k.t, ctx.img(m.src));
    }).join('');
    const inicio = imagenesEn('inicio');
    const cuerpo = secciones(p, k, numero, imagenesEn, icono);
    // Las que apuntan a una sección que el texto no tiene van al final, antes de las referencias.
    const resto = propias.filter((m) => !puestas.has(m.src)).map((m) => { ctx.creditos.push({ capitulo: numero, ...m }); return imagenHtml(m, `${numero}.${++nImg}`, k.t, ctx.img(m.src)); }).join('');
    const ficha = esGrupo ? '' : `<dl class="vad-ficha">${[
      ['Código ATC', p.atc], ['Marcas', (p.marcas || []).join(', ')], ['Vías', (p.vias || []).join(', ')], ['Actualizada', p.actualizado ? fechaLarga(p.actualizado) : ''],
    ].filter(([, v]) => v).map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
    const cabeza = `<header class="vad-cabeza"><p class="cap-kicker">${esGrupo ? 'Panorama del grupo' : `Monografía ${numero}`}</p><h1 class="cap-titulo">${esc(p.nombre)}</h1>${esGrupo ? '' : `<p class="vad-clase">${esc(p.clase || '')}</p>`}</header>`;
    const mecanismo = !esGrupo && p.mecanismo ? `<p class="vad-mecanismo"><span class="rotulo">Mecanismo</span>${k.t(p.mecanismo)}</p>` : '';
    const enlaces = p.enlaces?.length ? `<aside class="accion"><span class="rotulo">Más en edvanta.co</span>${p.enlaces.map(([t, r]) => `<strong>${esc(t)}</strong> <span class="enlace">${esc(SITIO + r)}</span>`).join('<br>')}</aside>` : '';
    const html = `<div class="cap-cuerpo vad" style="page: cap-${numero}">${cabeza}${ficha}${mecanismo}<p class="entrada">${k.t(p.resumen)}</p>${datosClave(p, k)}${inicio}${cuerpo}${resto}${enlaces}${referenciasDe(p, k)}</div>`;
    return { numero, titulo: p.nombre, html, marcas: p.marcas || [], clase: p.clase || '', esGrupo, refs: p.referencias.length, figuras: 0, imagenes: nImg };
  };
  const partes = grupos.map((g, i) => {
    const capitulos = [capitulo(g.grupo, true), ...g.monografias.map((m) => capitulo(m, false))];
    return { unidad: grupos.length > 1 ? { numero: i + 1, etiqueta: 'Parte', titulo: g.grupo.nombre, clases: capitulos.map((c) => ({ n: c.numero, titulo: c.titulo })) } : null, capitulos };
  });
  const capitulos = partes.flatMap((p) => p.capitulos);
  const anexos = [
    { id: 'medicamentos', titulo: 'Índice de medicamentos y marcas', html: indiceDeMedicamentos(capitulos) },
    { id: 'creditos', titulo: 'Créditos de las imágenes', html: creditosHtml(ctx.creditos) },
  ];
  const tablas = grupos.flatMap((g) => [g.grupo, ...g.monografias]).reduce((s, p) => s + p.secciones.reduce((t, x) => t + x.bloques.filter((b) => b && b.tabla).length, 0), 0);
  return { partes, capitulos, anexos, creditos: ctx.creditos, referencias: capitulos.reduce((s, c) => s + c.refs, 0), monografias: capitulos.filter((c) => !c.esGrupo).length, tablas };
}

/** Índice alfabético: cada principio activo y cada marca, con la página de su monografía. */
function indiceDeMedicamentos(caps) {
  const entradas = [];
  for (const c of caps) {
    if (c.esGrupo) continue;
    entradas.push({ clave: c.titulo, html: `<strong>${esc(c.titulo)}</strong> <span class="im-clase">${esc(c.clase)}</span>`, id: `cap-${c.numero}` });
    for (const m of c.marcas) entradas.push({ clave: m, html: `${esc(m)} <span class="im-clase">→ ${esc(c.titulo)}</span>`, id: `cap-${c.numero}` });
  }
  entradas.sort((a, b) => a.clave.localeCompare(b.clave, 'es', { sensitivity: 'base' }));
  return `<p>Principios activos en negrita; las marcas remiten a su principio activo. Las marcas son las que cita cada monografía y no son una lista completa de lo que se vende en Colombia.</p><ul class="indice-med">${entradas.map((e) => `<li><a href="#${e.id}"><span class="im-t">${e.html}</span><span class="toc-p" data-id="${e.id}">·</span></a></li>`).join('')}</ul>`;
}
