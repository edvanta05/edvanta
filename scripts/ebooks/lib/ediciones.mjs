/**
 * Ediciones por público. Cada una recibe contenido ya verificado y arma
 * el libro: capítulos (HTML), anexos y metadatos. Ninguna escribe texto
 * clínico nuevo; solo elige, ordena y rotula lo que ya existe.
 *
 *   profesionales   guía clínica: lectura completa, figuras, ejemplo, caso razonado
 *   universitarios  guía de estudio: + activación, pausas, práctica, glosario y solucionario
 *   estudiantes     cuaderno de repaso: conceptos, mapa, figuras clave, tarjetas
 *   pacientes       guía para pacientes y cuidadores (guías de condición)
 */
import { conCitas, enLinea, esc, sinCitas, mayus, minuscula } from './texto.mjs';
import { figuraHtml, imagenHtml } from './figuras.mjs';

const LETRAS = 'ABCD';
const SITIO = 'https://edvanta.co';

/** Contexto de un capítulo: citas con prefijo propio y contadores de figuras. */
function capituloCtx(ctx, numero) {
  const pref = `c${numero}`;
  let figuras = 0;
  let imagenes = 0;
  const t = (s) => conCitas(enLinea(s), pref);
  return {
    pref,
    t,
    figura: (f) => figuraHtml(f, f.tipo === 'clave' ? null : `${numero}.${++figuras}`, t, ctx.svg),
    imagen: (m) => { ctx.creditos.push({ capitulo: numero, ...m }); return imagenHtml(m, `${numero}.${++imagenes}`, t, ctx.img(m.src)); },
    cuenta: () => ({ figuras, imagenes }),
  };
}

const revista = (d) => (d.ilustraciones || []).filter((m) => m.tipo === 'revista' && m.credito);

function referencias(d, k, titulo = 'Referencias del capítulo') {
  return `<section class="referencias"><h3>${titulo}</h3><ol>${d.referencias.map((r, i) => `<li id="${k.pref}-ref-${i + 1}">${esc(r.cita)}${r.url ? ` <span class="ref-url">${esc(r.url)}</span>` : ''}</li>`).join('')}</ol></section>`;
}

function opciones(p, t) {
  return `<ol class="opciones">${p.opciones.map((o, i) => `<li><span class="op-letra">${LETRAS[i]}</span><b>${t(o.texto)}</b></li>`).join('')}</ol>`;
}

const correcta = (p) => p.opciones.findIndex((o) => o.correcta);

function secciones(d, k, { pausas = false, acciones = true, solucion = null } = {}) {
  const fotos = revista(d);
  return d.secciones.map((s, i) => {
    const n = i + 1;
    const imgs = fotos.filter((m) => m.despuesDe === n).map(k.imagen).join('');
    const figs = (d.figuras || []).filter((f) => f.despuesDe === n).map(k.figura).join('');
    const pausa = pausas ? (d.pausas || []).filter((p) => p.despuesDe === n).map((p) => {
      solucion?.push({ tipo: 'Pausa', pregunta: p.pregunta, respuesta: `${LETRAS[correcta(p)]}. ${p.opciones[correcta(p)].texto} ${p.opciones[correcta(p)].retro}` });
      return `<aside class="pausa"><span class="rotulo">Pausa</span><p class="pregunta">${k.t(p.pregunta)}</p>${opciones(p, k.t)}<p class="ver-sol">Respuesta en el solucionario.</p></aside>`;
    }).join('') : '';
    const accion = acciones ? (d.acciones || []).filter((a) => a.despuesDe === n).map((a) => accionHtml(a, k)).join('') : '';
    return `<section class="seccion"><h2 class="sec"><span class="sec-n">${k.numero}.${n}</span>${k.t(s.titulo)}</h2>${s.parrafos.map((p) => `<p>${k.t(p)}</p>`).join('')}${imgs}${figs}${pausa}${accion}</section>`;
  }).join('');
}

const accionHtml = (a, k) => `<aside class="accion"><span class="rotulo">En edvanta.co</span><strong>${k.t(a.titulo)}</strong> ${k.t(a.texto)} <span class="enlace">${esc(SITIO + a.ruta)}</span></aside>`;

function ejemplo(d, k) {
  const e = d.ejemploResuelto;
  if (!e) return '';
  return `<section class="ejemplo"><h2 class="bloque-t"><span class="rotulo">Ejemplo resuelto</span>${k.t(e.titulo)}</h2><p class="enunciado">${k.t(e.enunciado)}</p><ol class="pasos">${e.pasos.map((p) => `<li><strong>${k.t(p.titulo)}</strong><p>${k.t(p.accion)}</p><p class="porque"><em>Por qué:</em> ${k.t(p.porque)}</p></li>`).join('')}</ol><p class="conclusion">${k.t(e.conclusion)}</p></section>`;
}

function caso(d, k, { razonado }) {
  const c = d.caso;
  if (!c) return '';
  const ok = correcta(c);
  const respuesta = razonado
    ? `<div class="caso-respuesta"><span class="rotulo">Respuesta razonada</span><p><strong>${LETRAS[ok]}. ${k.t(c.opciones[ok].texto)}</strong> ${k.t(c.opciones[ok].retro)}</p><ul class="por-que-no">${c.opciones.map((o, i) => (i === ok ? '' : `<li><strong>${LETRAS[i]}.</strong> ${k.t(o.retro)}</li>`)).join('')}</ul></div>`
    : '<p class="ver-sol">Respuesta razonada en el solucionario.</p>';
  return `<section class="caso"><h2 class="bloque-t"><span class="rotulo">Caso para decidir</span>${k.t(c.titulo)}</h2><p>${k.t(c.contexto)}</p><p class="pregunta">${k.t(c.pregunta)}</p>${opciones(c, k.t)}${respuesta}</section>`;
}

function errores(d, k) {
  if (!d.errores?.length) return '';
  return `<section class="errores"><h2 class="bloque-t"><span class="rotulo">Errores frecuentes</span>Cómo evitarlos</h2><table class="tabla-errores"><thead><tr><th>Error</th><th>Cómo se corrige</th></tr></thead><tbody>${d.errores.map((e) => `<tr><td>${k.t(e.error)}</td><td>${k.t(e.correccion)}</td></tr>`).join('')}</tbody></table></section>`;
}

const resumen = (d, k, titulo = 'Para llevar') => `<section class="resumen"><h2 class="bloque-t"><span class="rotulo">${titulo}</span></h2><ul>${d.resumen.map((r) => `<li>${k.t(r)}</li>`).join('')}</ul></section>`;

function conceptos(d, k, ctx) {
  if (!d.conceptos?.length) return '';
  return `<section class="conceptos"><h2 class="bloque-t"><span class="rotulo">Conceptos clave</span></h2><div class="tarjetas">${d.conceptos.map((c) => `<div class="tarjeta"><span class="t-icono">${ctx.svg.icono(c.icono, 20)}</span><strong>${k.t(c.termino)}</strong><p>${k.t(c.definicion)}</p></div>`).join('')}</div></section>`;
}

function mapa(d, k, ctx, titulo = 'Mapa del capítulo') {
  if (!d.mapa) return '';
  return `<section class="mapa"><h2 class="bloque-t"><span class="rotulo">${titulo}</span></h2><div class="mapa-centro">${k.t(d.mapa.centro)}</div><div class="mapa-ramas n${d.mapa.ramas.length}">${d.mapa.ramas.map((r) => `<div class="rama"><div class="rama-t"><span class="t-icono">${ctx.svg.icono(r.icono, 18)}</span>${k.t(r.titulo)}</div><ul>${r.nodos.map((n) => `<li>${k.t(n)}</li>`).join('')}</ul></div>`).join('')}</div></section>`;
}

function situacion(d, k) {
  return `<section class="situacion"><span class="rotulo">Situación</span><h2>${k.t(d.gancho.titulo)}</h2><p>${k.t(d.gancho.texto)}</p></section>`;
}

function apertura(c, d, k, unidad, { objetivos = true, curso = null } = {}) {
  const obj = d.objetivo ? `<p class="cap-objetivo">${k.t(d.objetivo)}</p>` : '';
  const lista = objetivos ? `<div class="cap-logros"><span class="rotulo">Al terminar podrás</span><ol>${d.objetivos.map((o) => `<li>${k.t(o)}</li>`).join('')}</ol></div>` : '';
  const nFig = (d.figuras || []).filter((f) => f.tipo !== 'clave').length;
  const nImg = revista(d).length;
  const meta = [`${d.duracion || 20} min de lectura`, `${d.referencias.length} referencias`, `${nFig} ${nFig === 1 ? 'figura' : 'figuras'}`, `${nImg} ${nImg === 1 ? 'imagen' : 'imágenes'}`];
  return `<section class="apertura"><div class="ap-cabeza"><span class="ap-num">${String(c.n).padStart(2, '0')}</span><div class="ap-etq"><span>Capítulo ${c.n}</span>${unidad ? `<em>Unidad ${unidad.numero} · ${enLinea(unidad.titulo)}</em>` : ''}</div></div><h1 class="cap-titulo">${k.t(c.titulo)}</h1><p class="ap-meta">${meta.map((m) => `<span>${m}</span>`).join('')}</p>${obj}${lista}${curso ? enlaceDeClase(c, curso) : ''}</section>`;
}

/** Imagen de portada del capítulo: abre el cuerpo, después de la apertura. */
const imagenDeEntrada = (d, k) => revista(d).filter((m) => m.despuesDe === 0).map(k.imagen).join('');
const cuerpo = (n, partes) => `<div class="cap-cuerpo" style="page: cap-${n}">${partes.join('')}</div>`;

function enlaceDeClase(c, curso) {
  const ruta = c.ruta || `/${curso.slug}`;
  return `<p class="cap-origen">Es la clase ${c.n} del ${esc(curso.titulo)} en el Aula de Edvanta: <span class="enlace">${esc(SITIO + ruta)}</span></p>`;
}

/* ── Ediciones de las clases del Aula ─────────────────────────── */

function capituloProfesional(c, unidad, curso, ctx) {
  const d = c.datos;
  const k = { ...capituloCtx(ctx, c.n), numero: c.n };
  const html = apertura(c, d, k, unidad, { curso }) + cuerpo(c.n, [
    imagenDeEntrada(d, k),
    situacion(d, k),
    secciones(d, k),
    ejemplo(d, k),
    caso(d, k, { razonado: true }),
    errores(d, k),
    resumen(d, k),
    (d.acciones || []).filter((a) => a.despuesDe == null).map((a) => accionHtml(a, k)).join(''),
    referencias(d, k),
  ]);
  return { numero: c.n, titulo: c.titulo, html, ...k.cuenta(), refs: d.referencias.length };
}

function capituloUniversitario(c, unidad, curso, ctx) {
  const d = c.datos;
  const k = { ...capituloCtx(ctx, c.n), numero: c.n };
  const sol = [];
  const activacion = d.activacion?.length ? `<section class="activacion"><h2 class="bloque-t"><span class="rotulo">Antes de empezar</span>¿Qué sabes ya?</h2><ol>${d.activacion.map((a) => { sol.push({ tipo: 'Antes de empezar', pregunta: a.pregunta, respuesta: a.respuesta }); return `<li>${k.t(a.pregunta)}</li>`; }).join('')}</ol><p class="ver-sol">Respóndelas antes de leer y compáralas con el solucionario.</p></section>` : '';
  const p = d.practica;
  const practica = p ? `<section class="practica"><h2 class="bloque-t"><span class="rotulo">Ahora tú</span>${k.t(p.titulo)}</h2><p class="enunciado">${k.t(p.enunciado)}</p><ol>${p.preguntas.map((q) => `<li>${k.t(q)}</li>`).join('')}</ol><div class="pistas"><span class="rotulo">Pistas</span><ol>${p.pistas.map((q) => `<li>${k.t(q)}</li>`).join('')}</ol></div><div class="lineas" aria-hidden="true"></div><p class="ver-sol">Solución en el solucionario.</p></section>` : '';
  if (p) sol.push({ tipo: 'Ahora tú', pregunta: p.titulo, respuesta: p.solucion.join(' ') });
  if (d.caso) { const ok = correcta(d.caso); sol.push({ tipo: 'Caso', pregunta: d.caso.pregunta, respuesta: `${LETRAS[ok]}. ${d.caso.opciones[ok].texto} ${d.caso.opciones[ok].retro}` }); }
  const comprueba = d.comprueba?.length ? `<section class="comprueba"><h2 class="bloque-t"><span class="rotulo">Comprueba lo que aprendiste</span></h2><ol>${d.comprueba.map((q) => { sol.push({ tipo: 'Comprueba', pregunta: q.pregunta, respuesta: q.respuesta }); return `<li>${k.t(q.pregunta)}</li>`; }).join('')}</ol><p class="ver-sol">Respuestas en el solucionario.</p></section>` : '';
  const html = apertura(c, d, k, unidad, { curso }) + cuerpo(c.n, [
    imagenDeEntrada(d, k),
    activacion,
    conceptos(d, k, ctx),
    situacion(d, k),
    secciones(d, k, { pausas: true, solucion: sol }),
    ejemplo(d, k),
    practica,
    caso(d, k, { razonado: false }),
    errores(d, k),
    comprueba,
    mapa(d, k, ctx),
    resumen(d, k, 'En resumen'),
    referencias(d, k),
  ]);
  return { numero: c.n, titulo: c.titulo, html, ...k.cuenta(), refs: d.referencias.length, solucion: sol, conceptos: d.conceptos || [], pref: k.pref, duracion: d.duracion || 20 };
}

function capituloDeRepaso(c, unidad, curso, ctx) {
  const d = c.datos;
  const k = { ...capituloCtx(ctx, c.n), numero: c.n };
  const foto = revista(d)[0];
  const figs = (d.figuras || []).filter((f) => ['tabla', 'esquema', 'flujo', 'clave', 'linea_de_tiempo'].includes(f.tipo)).slice(0, 3);
  const tarjetas = d.comprueba?.length ? `<section class="repaso"><h2 class="bloque-t"><span class="rotulo">Tarjetas de repaso</span>Tapa la columna derecha y responde</h2><table class="tarjetas-repaso"><tbody>${d.comprueba.map((q) => `<tr><td>${k.t(q.pregunta)}</td><td>${k.t(q.respuesta)}</td></tr>`).join('')}</tbody></table></section>` : '';
  const html = `<div class="cap-cuerpo" style="page: uni-${unidad.numero}">` + [
    `<header class="rep-cabeza"><p class="cap-kicker">Capítulo ${c.n} · Unidad ${unidad.numero}</p><h1 class="cap-titulo">${k.t(c.titulo)}</h1></header>`,
    `<div class="cap-logros"><span class="rotulo">Lo que debes saber</span><ol>${d.objetivos.map((o) => `<li>${k.t(o)}</li>`).join('')}</ol></div>`,
    conceptos(d, k, ctx),
    mapa(d, k, ctx, 'Mapa para repasar'),
    foto ? k.imagen(foto) : '',
    figs.map(k.figura).join(''),
    resumen(d, k, 'Lo esencial'),
    errores(d, k),
    tarjetas,
    referencias(d, k, 'Fuentes del capítulo'),
  ].join('') + '</div>';
  return { numero: c.n, titulo: c.titulo, html, ...k.cuenta(), refs: d.referencias.length, conceptos: d.conceptos || [], pref: k.pref, continuo: true };
}

const CAPITULO = { profesionales: capituloProfesional, universitarios: capituloUniversitario, estudiantes: capituloDeRepaso };

/** Anexos de la guía de estudio y del cuaderno. */
function glosario(caps) {
  const todos = caps.flatMap((c) => c.conceptos.map((x) => ({ ...x, capitulo: c.numero, pref: c.pref })));
  const unicos = new Map();
  for (const x of todos) { const key = sinCitas(x.termino).toLowerCase(); if (!unicos.has(key)) unicos.set(key, x); }
  const orden = [...unicos.values()].sort((a, b) => sinCitas(a.termino).localeCompare(sinCitas(b.termino), 'es'));
  return `<dl class="glosario">${orden.map((x) => `<dt>${enLinea(sinCitas(x.termino))} <span class="glo-cap">cap. ${x.capitulo}</span></dt><dd>${enLinea(sinCitas(x.definicion))}</dd>`).join('')}</dl>`;
}

function solucionario(caps) {
  return caps.map((c) => `<section class="sol-cap"><h3>Capítulo ${c.numero} · ${enLinea(c.titulo)}</h3><ol class="sol">${c.solucion.map((s) => `<li><span class="sol-tipo">${s.tipo}</span><p class="sol-p">${enLinea(sinCitas(s.pregunta))}</p><p>${enLinea(sinCitas(s.respuesta))}</p></li>`).join('')}</ol></section>`).join('');
}

function planDeEstudio(caps) {
  const total = caps.reduce((s, c) => s + c.duracion, 0);
  return `<p>Lectura estimada: ${Math.round(total / 6) / 10} horas. Cada capítulo se estudia en tres tiempos: responder «Antes de empezar», leer con las pausas y cerrar con «Comprueba lo que aprendiste» sin mirar el texto. Marca cada paso al cumplirlo.</p><table class="plan"><thead><tr><th>Capítulo</th><th>Lectura</th><th>Antes</th><th>Leído</th><th>Comprobado</th><th>Fecha</th></tr></thead><tbody>${caps.map((c) => `<tr><td><strong>${c.numero}.</strong> ${enLinea(c.titulo)}</td><td>${c.duracion} min</td><td class="caja"></td><td class="caja"></td><td class="caja"></td><td></td></tr>`).join('')}</tbody></table>`;
}

export function creditosHtml(creditos) {
  const vistos = new Set();
  const filas = creditos.filter((m) => { if (vistos.has(m.src)) return false; vistos.add(m.src); return true; });
  return `<p>Las imágenes son figuras publicadas en revistas científicas de acceso abierto, con licencias que permiten su uso con atribución (CC0, CC BY o CC BY-SA). La licencia se leyó en el propio artículo. No se usan imágenes de banco ni imágenes generadas.</p><ol class="creditos">${filas.map((m) => `<li><span class="cr-cap">Cap. ${m.capitulo}</span> ${esc(m.credito.fuente)}. ${esc(m.credito.licencia)}.${m.credito.cambios ? ` ${esc(m.credito.cambios)}` : ''} <span class="ref-url">${esc(m.credito.url)}</span></li>`).join('')}</ol>`;
}

/**
 * Un volumen de las clases del Aula. `unidades` son las unidades que
 * entran (una, o todas si se agrupa por curso).
 */
export function libroDeAula({ publico, curso, unidades, volumen, coleccion, ctx }) {
  ctx.creditos = [];
  const hacer = CAPITULO[publico];
  const partes = unidades.map((u) => ({ unidad: u, capitulos: u.clases.map((c) => hacer(c, u, curso, ctx)) }));
  const caps = partes.flatMap((p) => p.capitulos);
  const anexos = [];
  if (publico === 'universitarios') {
    anexos.push({ id: 'plan', titulo: 'Plan de estudio', html: planDeEstudio(caps) });
    anexos.push({ id: 'glosario', titulo: 'Glosario', html: glosario(caps) });
    anexos.push({ id: 'solucionario', titulo: 'Solucionario', html: solucionario(caps) });
  }
  if (publico === 'estudiantes') anexos.push({ id: 'glosario', titulo: 'Glosario', html: glosario(caps) });
  anexos.push({ id: 'creditos', titulo: 'Créditos de las imágenes', html: creditosHtml(ctx.creditos) });
  return { partes, capitulos: caps, anexos, creditos: ctx.creditos };
}

/* ── Edición para pacientes: guías de condición ───────────────── */

export function libroDePaciente({ g, imagenes, ctx }) {
  ctx.creditos = [];
  const pref = 'p';
  const t = (s) => conCitas(enLinea(s), pref);
  const lista = (items) => `<ul class="lista">${items.map((i) => `<li>${t(i)}</li>`).join('')}</ul>`;
  let nImg = 0;
  let nCap = 0;
  const fotos = (seccion) => imagenes.filter((m) => m.seccion === seccion).map((m) => { ctx.creditos.push({ capitulo: nCap, ...m }); return imagenHtml(m, `${++nImg}`, t, ctx.img(m.src)); }).join('');
  // La lista para la cita abre página: así se puede fotocopiar y llevar a la consulta.
  const NUEVA_PAGINA = new Set([11]);
  const cap = (titulo, cuerpo, seccion) => {
    nCap++;
    return { numero: nCap, titulo, html: `<header class="pac-cabeza"><p class="cap-kicker">${String(nCap).padStart(2, '0')}</p><h1 class="cap-titulo">${esc(titulo)}</h1></header>${cuerpo}${seccion ? fotos(seccion) : ''}`, continuo: true, nuevaPagina: NUEVA_PAGINA.has(nCap) };
  };
  const El = mayus(g.el);
  const capitulos = [
    cap('Lo esencial', `<p class="entrada">${t(g.intro)}</p><div class="esencial"><span class="rotulo">En resumen</span>${lista(g.resumen)}</div>`, 'esencial'),
    cap(`Qué es ${g.el}`, g.queEs.map((p) => `<p>${t(p)}</p>`).join(''), 'queEs'),
    cap('Síntomas y señales de alarma', `<p>${t(g.sintomas.intro)}</p>${lista(g.sintomas.items)}${g.sintomas.nota ? `<p>${t(g.sintomas.nota)}</p>` : ''}<aside class="alarma"><span class="rotulo">Consulta pronto o ve a urgencias si es intenso</span>${lista(g.alarma)}<p class="alarma-123">Si es una emergencia, llama a la línea 123.</p></aside>`, 'sintomas'),
    cap('Causas y factores de riesgo', `${lista(g.riesgo)}${g.prevencion?.length ? `<h2 class="sub">Prevención y detección temprana</h2>${lista(g.prevencion)}` : ''}`, 'riesgo'),
    cap('Cómo se diagnostica', lista(g.diagnostico), 'diagnostico'),
    cap(`Tratamiento de ${g.el}`, `<p>${t(g.tratamientoIntro || 'El tratamiento se decide con el equipo especialista según el tipo, la etapa y la salud general de cada persona. Estas son las opciones principales:')}</p><div class="opciones-tto">${g.tratamiento.map(([n, x]) => `<div class="tto"><strong>${t(n)}</strong><p>${t(x)}</p></div>`).join('')}</div>${g.medicamentosConNombre.length ? `<h2 class="sub">Medicamentos que puedes escuchar en consulta</h2><p>Qué medicamento recibe cada persona lo decide su especialista. Esta guía no da dosis: cada ficha de Edvanta explica para qué sirve el medicamento, cómo se aplica y qué efectos vigilar.</p><div class="medicamentos">${g.medicamentosConNombre.map((m) => `<div class="med-grupo"><strong>${esc(m.grupo)}</strong>${m.nota ? `<p>${esc(m.nota)}</p>` : ''}<ul>${m.items.map((i) => `<li>${esc(i.nombre)}${i.ruta ? ` <span class="enlace">${esc(SITIO + i.ruta)}</span>` : ''}</li>`).join('')}</ul></div>`).join('')}</div>` : ''}`, 'tratamiento'),
    cap('El tratamiento en Colombia', `<p>En Colombia, ${esc(g.el)} se atiende a través de tu EPS y su red de prestadores. Algunas ideas prácticas para que el tratamiento no se interrumpa:</p>${lista([
      'Pide copia de tu historia clínica, de tus resultados y de cada fórmula. Te sirven en cualquier trámite y si cambias de prestador.',
      'Si un medicamento no está en el plan de beneficios, el médico lo formula por MIPRES, la herramienta del Ministerio de Salud para lo que no se financia con la UPC.',
      'Si una autorización o una entrega se demora, pide por escrito el motivo y la fecha probable, y avísale a tu especialista.',
      'Si la EPS no responde, puedes presentar un derecho de petición y, si sigue sin solución, una queja ante la Superintendencia Nacional de Salud. Cuando la demora pone en riesgo tu salud, la acción de tutela protege el derecho a la salud.',
      ...(g.colombia || []),
    ])}`),
    cap(`Vivir con ${g.el}`, lista(g.vivir), 'vivir'),
    cap(`Si cuidas a alguien con ${minuscula(g.nombre)}`, lista(g.cuidadores)),
    cap('Preguntas frecuentes', `<div class="faq">${g.faq.map(([p, r]) => `<div class="faq-item"><strong>${t(p)}</strong><p>${t(r)}</p></div>`).join('')}</div>`),
    cap('Mi lista para la próxima cita', `<p>Márcala antes de entrar a consulta: te ayuda a no olvidar nada importante.</p><ul class="checklist">${[
      'Llevo la lista de todos mis medicamentos, vitaminas y productos naturales.',
      'Anoté mis síntomas de las últimas semanas: cuándo empezaron y qué tan fuertes son.',
      ...(g.checklist || []),
      'Pregunté qué señales de alarma deben hacerme consultar antes de la próxima cita.',
      'Sé cuándo es mi próximo control y qué exámenes debo llevar.',
    ].map((i) => `<li>${t(i)}</li>`).join('')}</ul><h2 class="sub">Mis preguntas y notas</h2><div class="lineas lineas-largas" aria-hidden="true"></div>`),
    cap('Acompañamiento y fuentes', `<p>No tienes que entender todo esto en soledad.</p><ul class="lista"><li><strong>Contigo Alto Costo.</strong> Programa de acompañamiento con químicos farmacéuticos para personas que usan medicamentos de alto costo y sus cuidadores. <span class="enlace">${SITIO}/contigo/alto-costo</span></li>${g.comunidadesConNombre.map((c) => `<li><strong>Comunidad de ${esc(minuscula(c.nombre))}.</strong> ${esc(c.motivo)} <span class="enlace">${esc(SITIO + c.ruta)}</span></li>`).join('')}<li><strong>La guía en línea.</strong> <span class="enlace">${esc(SITIO + g.articulo)}</span></li></ul><p>Edvanta educa y acompaña; no diagnostica, no formula y no reemplaza a tu equipo tratante.</p><section class="referencias"><h3>Fuentes</h3><ol>${g.fuentes.map(([tt, u], i) => `<li id="${pref}-ref-${i + 1}">${esc(tt)}. <span class="ref-url">${esc(u)}</span></li>`).join('')}</ol></section>`),
  ];
  const anexos = ctx.creditos.length ? [{ id: 'creditos', titulo: 'Créditos de las imágenes', html: creditosHtml(ctx.creditos) }] : [];
  return { partes: [{ unidad: null, capitulos }], capitulos, anexos, creditos: ctx.creditos, El, referencias: g.fuentes.length };
}
