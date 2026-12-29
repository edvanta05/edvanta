/**
 * ============================================================
 *  html.js — El documento de Studio como HTML
 *
 *  Un solo dibujante para la vista previa, la página pública, la clase
 *  del aula y el HTML que leen los buscadores. No usa JavaScript para
 *  funcionar: lo que se despliega son <details>. Todo texto se escapa;
 *  el HTML con formato llega ya limpio desde leerDocumento.
 *
 *  Los estilos están en src/styles/studio-documento.css (prefijo .sd-).
 * ============================================================
 */
import { BLOQUES } from './bloques.js';
import { mapearTextos, videoDe } from './documento.js';
import { numerar } from './citas.js';
import { anclaDe } from './ancla.js';

export const esc = (t) => String(t ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const CITA = /\[(\d{1,3}(?:[-,]\d{1,3})*)\]/g;
/** [1,3-5] en un HTML ya seguro → superíndice con enlace a cada fuente. */
const conCitas = (html, refs) => (refs ? html.replace(CITA, (todo, dentro) => {
  const partes = dentro.split(',');
  if (partes.some((p) => Number(p.split('-')[0]) > refs)) return todo;
  return `<sup class="sd-cita">[${partes.map((p) => `<a href="#ref-${p.split('-')[0]}">${p}</a>`).join(',')}]</sup>`;
}) : html);

export { anclaDe };

// ── Diagramas en SVG ────────────────────────────────────────
/** Parte un texto en renglones de ancho aproximado. */
function renglones(t, ancho, max = 5) {
  const salida = [''];
  for (const p of String(t).split(/\s+/)) {
    if (salida[salida.length - 1] && (salida[salida.length - 1] + ' ' + p).length > ancho) salida.push(p);
    else salida[salida.length - 1] = `${salida[salida.length - 1]} ${p}`.trim();
  }
  if (salida.length > max) { salida.length = max; salida[max - 1] = `${salida[max - 1].slice(0, ancho - 1)}…`; }
  return salida;
}
const textoSvg = (x, y, lineas, { ancla = 'middle', clase = '', alto = 17 } = {}) => `<text x="${x}" y="${y - ((lineas.length - 1) * alto) / 2}" text-anchor="${ancla}" dominant-baseline="middle" class="${clase}">${lineas.map((l, i) => `<tspan x="${x}"${i ? ` dy="${alto}"` : ''}>${esc(l)}</tspan>`).join('')}</text>`;
const svg = (w, h, titulo, dentro) => `<div class="sd-lienzo" tabindex="0" role="group" aria-label="${esc(titulo)}"><svg viewBox="0 0 ${Math.round(w)} ${Math.round(h)}" width="${Math.round(w)}" height="${Math.round(h)}" role="img" aria-label="${esc(titulo)}" xmlns="http://www.w3.org/2000/svg">${dentro}</svg></div>`;
const sinMarca = (t) => String(t || '').replace(/\s*\[@?\d[\d,@\[\] -]*\]/g, '');

function flujo(d) {
  const nodos = d.nodos.filter((n) => n.id && n.texto);
  const con = d.conexiones.filter((c) => nodos.some((n) => n.id === c.de) && nodos.some((n) => n.id === c.a));
  if (!nodos.length) return '';
  // Nivel de cada paso: la distancia más corta desde los inicios. Un ciclo
  // (volver a un paso anterior) no lo mueve de sitio.
  const nivel = new Map();
  const conEntrada = new Set(con.map((c) => c.a));
  const inicios = nodos.filter((n) => !conEntrada.has(n.id));
  let cola = (inicios.length ? inicios : [nodos[0]]).map((n) => n.id);
  cola.forEach((id) => nivel.set(id, 0));
  while (cola.length) {
    const sig = [];
    for (const id of cola) for (const c of con) if (c.de === id && !nivel.has(c.a)) { nivel.set(c.a, nivel.get(id) + 1); sig.push(c.a); }
    cola = sig;
  }
  nodos.forEach((n) => { if (!nivel.has(n.id)) nivel.set(n.id, Math.max(0, ...nivel.values()) + 1); });
  const filas = [];
  nodos.forEach((n) => { (filas[nivel.get(n.id)] ||= []).push(n); });
  const W = 210; const H = 66; const DX = 40; const DY = 52;
  const cols = Math.max(...filas.filter(Boolean).map((f) => f.length));
  const ancho = Math.max(320, cols * W + (cols - 1) * DX + 80);
  const pos = new Map();
  let y = 14;
  for (const f of filas.filter(Boolean)) {
    const total = f.length * W + (f.length - 1) * DX;
    f.forEach((n, i) => pos.set(n.id, { x: (ancho - total) / 2 + i * (W + DX), y }));
    y += H + DY;
  }
  const flechas = con.map((c) => {
    const a = pos.get(c.de); const b = pos.get(c.a);
    let trazo; let ex; let ey;
    if (b.y > a.y) {
      const x1 = a.x + W / 2; const y1 = a.y + H; const x2 = b.x + W / 2; const y2 = b.y - 4; const m = y2 - DY / 2;
      trazo = `M${x1} ${y1}V${m}H${x2}V${y2}`; ex = x2; ey = m - 7;
      if (x1 === x2) { ex = x1 + 6; ey = (y1 + y2) / 2; }
    } else if (b.y === a.y) {
      const derecha = b.x > a.x;
      const x1 = derecha ? a.x + W : a.x; const x2 = derecha ? b.x - 4 : b.x + W + 4;
      trazo = `M${x1} ${a.y + H / 2}H${x2}`; ex = (x1 + x2) / 2; ey = a.y + H / 2 - 9;
    } else {
      const lado = 18;
      trazo = `M${a.x} ${a.y + H / 2}H${lado}V${b.y + H / 2}H${b.x - 4}`; ex = lado + 6; ey = a.y + H / 2 - 9;
    }
    return `<path d="${trazo}" class="sd-flecha" marker-end="url(#sd-punta)"/>${c.texto ? `<text x="${ex}" y="${ey}" class="sd-etq">${esc(sinMarca(c.texto))}</text>` : ''}`;
  }).join('');
  const cajas = nodos.map((n) => {
    const { x, y: t } = pos.get(n.id);
    const forma = n.tipo === 'decision'
      ? `<path d="M${x + 14} ${t}H${x + W - 14}L${x + W} ${t + H / 2}L${x + W - 14} ${t + H}H${x + 14}L${x} ${t + H / 2}Z" class="sd-nodo sd-decision"/>`
      : `<rect x="${x}" y="${t}" width="${W}" height="${H}" rx="${n.tipo === 'inicio' || n.tipo === 'fin' ? H / 2 : 12}" class="sd-nodo sd-${n.tipo}"/>`;
    return forma + textoSvg(x + W / 2, t + H / 2, renglones(sinMarca(n.texto), 26, 3), { clase: `sd-t sd-t-${n.tipo}` });
  }).join('');
  const alternativa = con.map((c) => `${nodos.find((n) => n.id === c.de).texto} → ${c.texto ? `(${c.texto}) ` : ''}${nodos.find((n) => n.id === c.a).texto}`);
  return svg(ancho, y - DY + 14, d.titulo || 'Diagrama de flujo', `<defs><marker id="sd-punta" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L8 4L0 8Z" class="sd-punta"/></marker></defs>${flechas}${cajas}`)
    + `<details class="sd-alt"><summary>Leer el diagrama como texto</summary><ul>${alternativa.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></details>`;
}

function ishikawa(d) {
  const cats = d.categorias.filter((c) => c.nombre);
  if (!cats.length) return '';
  const pares = Math.ceil(cats.length / 2);
  const paso = 250; const ancho = pares * paso + 260; const eje = 200;
  const fin = pares * paso + 30;
  const huesos = cats.map((c, i) => {
    const col = Math.floor(i / 2); const arriba = i % 2 === 0;
    const xb = 200 + col * paso; const xt = xb - 80; const yt = arriba ? 44 : 2 * eje - 44;
    const causas = c.causas.filter(Boolean).slice(0, 5).map((t, k) => {
      const f = (k + 1) / 6.2; const cy = yt + (eje - yt) * f; const cx = xt + (xb - xt) * f;
      return `<path d="M${cx} ${cy}H${cx - 14}" class="sd-hueso-f"/><text x="${cx + 8}" y="${cy + 4}" class="sd-causa">${esc(renglones(sinMarca(t), 27, 1)[0])}</text>`;
    }).join('');
    return `<path d="M${xt} ${yt}L${xb} ${eje}" class="sd-hueso"/><rect x="${xt - 78}" y="${arriba ? yt - 32 : yt + 4}" width="156" height="28" rx="14" class="sd-cat"/>${textoSvg(xt, arriba ? yt - 18 : yt + 18, renglones(c.nombre, 22, 1), { clase: 'sd-cat-t' })}${causas}`;
  }).join('');
  return svg(ancho, eje * 2, `Diagrama de Ishikawa: ${d.problema}`, `<path d="M20 ${eje}H${fin}" class="sd-espina"/>${huesos}<rect x="${fin}" y="${eje - 46}" width="210" height="92" rx="14" class="sd-efecto"/>${textoSvg(fin + 105, eje, renglones(sinMarca(d.problema), 24, 4), { clase: 'sd-efecto-t' })}`)
    + `<details class="sd-alt"><summary>Leer el diagrama como texto</summary><dl>${cats.map((c) => `<dt>${esc(c.nombre)}</dt><dd>${c.causas.filter(Boolean).map(esc).join('; ')}</dd>`).join('')}</dl></details>`;
}

const nivelRiesgo = (n) => (n >= 15 ? ['critico', 'Crítico'] : n >= 10 ? ['alto', 'Alto'] : n >= 5 ? ['medio', 'Medio'] : ['bajo', 'Bajo']);
function matriz(d) {
  const riesgos = d.riesgos.filter((r) => r.riesgo && r.probabilidad && r.impacto);
  const celdas = [5, 4, 3, 2, 1].map((p) => `<tr><th scope="row">${p}</th>${[1, 2, 3, 4, 5].map((im) => {
    const dentro = riesgos.map((r, i) => (r.probabilidad === p && r.impacto === im ? `R${i + 1}` : null)).filter(Boolean);
    return `<td class="sd-r-${nivelRiesgo(p * im)[0]}">${dentro.map((x) => `<b>${x}</b>`).join(' ')}</td>`;
  }).join('')}</tr>`).join('');
  return `<div class="sd-matriz"><table aria-label="Mapa de calor: probabilidad por impacto"><thead><tr><th scope="col">Prob. \\ Imp.</th>${[1, 2, 3, 4, 5].map((n) => `<th scope="col">${n}</th>`).join('')}</tr></thead><tbody>${celdas}</tbody></table></div>
<div class="sd-tabla"><table><thead><tr><th scope="col">Riesgo</th><th scope="col">Nivel</th><th scope="col">Control</th></tr></thead><tbody>${riesgos.map((r, i) => { const [k, n] = nivelRiesgo(r.probabilidad * r.impacto); return `<tr><td><b>R${i + 1}.</b> ${esc(r.riesgo)}</td><td><span class="sd-nivel sd-r-${k}">${n} (${r.probabilidad * r.impacto})</span></td><td>${esc(r.control)}</td></tr>`; }).join('')}</tbody></table></div>`;
}

function mapa(d) {
  const ramas = d.ramas.filter((r) => r.titulo);
  return `<div class="sd-mapa"><p class="sd-mapa-c">${esc(d.centro)}</p><ul>${ramas.map((r) => `<li><strong>${esc(r.titulo)}</strong><ul>${r.nodos.filter(Boolean).map((n) => `<li>${esc(n)}</li>`).join('')}</ul></li>`).join('')}</ul></div>`;
}

const cifra = (n) => new Intl.NumberFormat('es-CO', { maximumFractionDigits: 3 }).format(n);
function grafico(d) {
  const p = d.puntos.filter((x) => x.nombre && Number.isFinite(x.valor));
  if (p.length < 2) return '';
  const u = d.unidad ? ` ${d.unidad}` : '';
  const max = Math.max(0, ...p.map((x) => x.valor)); const min = Math.min(0, ...p.map((x) => x.valor));
  const rango = max - min || 1;
  let cuerpo;
  if (d.forma === 'lineas') {
    const w = Math.max(560, p.length * 80); const h = 300; const x = (i) => 50 + (i * (w - 100)) / (p.length - 1); const y = (v) => 30 + ((max - v) / rango) * (h - 90);
    cuerpo = svg(w, h, d.titulo, `<path d="M40 ${y(0)}H${w - 30}" class="sd-eje"/><polyline points="${p.map((q, i) => `${x(i)},${y(q.valor)}`).join(' ')}" class="sd-linea"/>${p.map((q, i) => `<circle cx="${x(i)}" cy="${y(q.valor)}" r="4.5" class="sd-punto"/><text x="${x(i)}" y="${y(q.valor) - 12}" text-anchor="middle" class="sd-valor">${esc(cifra(q.valor))}</text>${textoSvg(x(i), h - 26, renglones(q.nombre, 12, 2), { clase: 'sd-cat-eje', alto: 14 })}`).join('')}`);
  } else {
    const h = p.length * 40 + 16; const w = 680; const x0 = 210 + ((0 - min) / rango) * 380;
    cuerpo = svg(w, h, d.titulo, `${p.map((q, i) => { const l = (Math.abs(q.valor) / rango) * 380; const x = q.valor < 0 ? x0 - l : x0; const y = 12 + i * 40; return `${textoSvg(200, y + 13, renglones(q.nombre, 26, 2), { ancla: 'end', clase: 'sd-cat-eje', alto: 14 })}<rect x="${x}" y="${y}" width="${Math.max(2, l)}" height="26" rx="5" class="sd-barra"/><text x="${x0 + (q.valor < 0 ? 0 : l) + 8}" y="${y + 17}" class="sd-valor">${esc(cifra(q.valor) + u)}</text>`; }).join('')}<path d="M${x0} 4V${h - 6}" class="sd-eje"/>`);
  }
  return `${cuerpo}<details class="sd-alt"><summary>Ver los datos</summary><table><tbody>${p.map((q) => `<tr><th scope="row">${esc(q.nombre)}</th><td>${esc(cifra(q.valor) + u)}</td></tr>`).join('')}</tbody></table></details>`;
}

// ── Bloques ─────────────────────────────────────────────────
const TONOS = { info: 'Información', consejo: 'Consejo', importante: 'Importante', advertencia: 'Advertencia', peligro: 'Alerta clínica' };
const externo = (u) => (/^https?:\/\//i.test(u) && !/^https:\/\/(www\.)?edvanta\.co(\/|$)/i.test(u) ? ' target="_blank" rel="noopener noreferrer"' : '');

function bloqueHtml(b, { medio, formula, refs }) {
  const d = b.datos;
  const T = (t) => conCitas(esc(t).replaceAll('\n', '<br>'), refs);
  const R = (h) => conCitas(h || '', refs);
  const cab = d.titulo ? `<p class="sd-titulo">${T(d.titulo)}</p>` : '';
  const pie = d.fuente ? `<p class="sd-fuente">Fuente: ${T(d.fuente)}</p>` : '';
  const figura = (clase, dentro) => (dentro ? `<figure class="sd-fig ${clase}">${d.titulo ? `<figcaption class="sd-titulo">${T(d.titulo)}</figcaption>` : ''}${dentro}${pie}</figure>` : '');
  const img = (x) => (x.src ? `<img src="${esc(medio(x.src))}" alt="${esc(x.alt)}" loading="lazy" decoding="async">` : '');
  switch (b.tipo) {
    case 'texto': return `<div class="sd-texto">${R(d.html)}</div>`;
    case 'encabezado': return d.texto ? `<h${d.nivel} id="${esc(anclaDe(d.texto))}">${T(d.texto)}</h${d.nivel}>` : '';
    case 'tabla': return `<figure class="sd-fig">${d.titulo ? `<figcaption class="sd-titulo">${T(d.titulo)}</figcaption>` : ''}<div class="sd-tabla" tabindex="0"><table><thead><tr>${d.columnas.map((c) => `<th scope="col">${T(c)}</th>`).join('')}</tr></thead><tbody>${d.filas.map((f) => `<tr>${f.map((c) => `<td>${T(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${pie}</figure>`;
    case 'glosario': return `<section class="sd-caja">${cab}<dl class="sd-glosario">${d.items.map((x) => `<div><dt>${T(x.termino)}</dt><dd>${T(x.definicion)}</dd></div>`).join('')}</dl></section>`;
    case 'acordeon': return `<section class="sd-acordeon">${cab}${d.items.map((x) => `<details><summary>${T(x.titulo)}</summary><div>${R(x.html)}</div></details>`).join('')}</section>`;
    case 'faq': return `<section class="sd-acordeon sd-faq">${d.titulo ? `<h2 id="${esc(anclaDe(d.titulo))}">${T(d.titulo)}</h2>` : ''}${d.items.map((x) => `<details><summary>${T(x.pregunta)}</summary><div>${R(x.html)}</div></details>`).join('')}</section>`;
    case 'imagen': return d.src ? `<figure class="sd-fig">${img(d)}${d.pie ? `<figcaption class="sd-pie">${T(d.pie)}</figcaption>` : ''}</figure>` : '';
    case 'galeria': return `<section>${cab}<div class="sd-galeria">${d.items.filter((x) => x.src).map((x) => `<figure>${img(x)}${x.pie ? `<figcaption class="sd-pie">${T(x.pie)}</figcaption>` : ''}</figure>`).join('')}</div></section>`;
    case 'video': { const v = videoDe(d.url); return v ? `<figure class="sd-fig"><div class="sd-video"><iframe src="${esc(v.src)}" title="${esc(d.titulo)}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><figcaption class="sd-pie">${T(d.titulo)}</figcaption>${d.transcripcion ? `<details class="sd-alt"><summary>Transcripción</summary><div>${R(d.transcripcion)}</div></details>` : ''}</figure>` : ''; }
    case 'audio': return d.src ? `<figure class="sd-fig sd-caja">${cab}<audio controls preload="none" src="${esc(medio(d.src))}"></audio>${d.transcripcion ? `<details class="sd-alt"><summary>Transcripción</summary><div>${R(d.transcripcion)}</div></details>` : ''}</figure>` : '';
    case 'archivo': return d.src ? `<p class="sd-archivo"><a href="${esc(medio(d.src))}" download><strong>${T(d.titulo)}</strong><span>Descargar</span></a>${d.descripcion ? `<small>${T(d.descripcion)}</small>` : ''}</p>` : '';
    case 'formula': return `<figure class="sd-fig sd-formula">${formula(d.latex)}${d.descripcion ? `<figcaption class="sd-pie">${T(d.descripcion)}</figcaption>` : ''}</figure>`;
    case 'flujo': return figura('sd-dia', flujo(d));
    case 'ishikawa': return `<figure class="sd-fig sd-dia">${ishikawa(d)}${pie}</figure>`;
    case 'matriz_riesgo': return figura('', matriz(d));
    case 'mapa': return `<figure class="sd-fig">${mapa(d)}</figure>`;
    case 'grafico': return figura('sd-dia', grafico(d));
    case 'linea_tiempo': return `<figure class="sd-fig">${d.titulo ? `<figcaption class="sd-titulo">${T(d.titulo)}</figcaption>` : ''}<ol class="sd-tiempo">${d.hitos.map((h) => `<li><span>${T(h.cuando)}</span><div><strong>${T(h.titulo)}</strong>${h.texto ? `<p>${T(h.texto)}</p>` : ''}</div></li>`).join('')}</ol>${pie}</figure>`;
    case 'alerta': return `<aside class="sd-alerta sd-a-${d.tono}"><p class="sd-alerta-t">${T(d.titulo || TONOS[d.tono])}</p><div>${R(d.html)}</div></aside>`;
    case 'caso': return `<section class="sd-caja sd-caso"><p class="sd-rotulo">Caso clínico</p>${cab}<div>${R(d.html)}</div>${d.preguntas.map((q, i) => `<details><summary>${i + 1}. ${T(q.pregunta)}</summary><div>${R(q.html)}</div></details>`).join('')}</section>`;
    case 'pregunta': return `<section class="sd-caja sd-pregunta"><p class="sd-rotulo">Comprueba lo que aprendiste</p><p class="sd-titulo">${T(d.pregunta)}</p><div class="sd-opciones">${d.opciones.map((o, i) => `<details class="${o.correcta ? 'sd-bien' : 'sd-mal'}"><summary>${String.fromCharCode(65 + i)}. ${T(o.texto)}</summary><p><strong>${o.correcta ? 'Correcta.' : 'No es la mejor opción.'}</strong> ${T(o.retro)}</p></details>`).join('')}</div>${d.explicacion ? `<details class="sd-alt"><summary>Ver la explicación</summary><p>${T(d.explicacion)}</p></details>` : ''}</section>`;
    case 'memoria': return `<section>${cab}<div class="sd-memoria">${d.items.map((x) => `<details><summary>${T(x.frente)}</summary><p>${T(x.reverso)}</p></details>`).join('')}</div></section>`;
    case 'tarjetas': return `<section>${d.titulo ? `<h2 id="${esc(anclaDe(d.titulo))}">${T(d.titulo)}</h2>` : ''}<div class="sd-tarjetas">${d.items.map((x) => `<div class="sd-caja"><p class="sd-titulo">${x.url ? `<a href="${esc(x.url)}"${externo(x.url)}>${T(x.titulo)}</a>` : T(x.titulo)}</p>${x.texto ? `<p>${T(x.texto)}</p>` : ''}</div>`).join('')}</div></section>`;
    case 'hero': return `<section class="sd-hero"><div><p class="sd-hero-t">${T(d.titulo)}</p>${d.texto ? `<p>${T(d.texto)}</p>` : ''}${d.boton && d.url ? `<a class="sd-boton" href="${esc(d.url)}"${externo(d.url)}>${T(d.boton)}</a>` : ''}</div>${img(d)}</section>`;
    case 'boton': return d.url && d.texto ? `<p class="sd-accion"><a class="sd-boton${d.tono === 'secundario' ? ' sd-boton-s' : ''}" href="${esc(d.url)}"${externo(d.url)}>${T(d.texto)}</a></p>` : '';
    case 'testimonio': return `<figure class="sd-caja sd-testimonio"><blockquote>${T(d.texto)}</blockquote><figcaption><strong>${T(d.autor)}</strong>${d.cargo ? ` · ${T(d.cargo)}` : ''}</figcaption></figure>`;
    case 'separador': return '<hr>';
    default: return '';
  }
}

/**
 * @param medio    (src) => dirección pública del archivo
 * @param formula  (latex) => MathML; sin él, se muestra el LaTeX
 * @param referencias  [{ id, cita, url }] en el orden en que se citan; las
 *                     marcas [@id] del texto se escriben aquí como [n].
 */
export function htmlDeDocumento(doc, { medio = (s) => s, formula = (l) => `<code>${esc(l)}</code>`, referencias = [], conReferencias = true } = {}) {
  const ctx = { medio, formula, refs: referencias.length };
  const numeroDe = new Map(referencias.map((r, i) => [r.id, i + 1]));
  const conBloques = { bloques: (doc?.bloques || []).filter((b) => BLOQUES[b.tipo]) };
  const cuerpo = mapearTextos(conBloques, (t) => numerar(t, numeroDe)).bloques.map((b) => bloqueHtml(b, ctx)).filter(Boolean).join('\n');
  return `<div class="sd-doc">${cuerpo}${conReferencias ? htmlDeReferencias(referencias) : ''}</div>`;
}

/** Si la cita ya trae escrita la dirección, el enlace es esa; si no, va al final. */
function citaConEnlace({ cita, url }) {
  const texto = esc(cita);
  if (!url) return texto;
  const a = (dentro) => (!/^https?:\/\//i.test(url) ? dentro : `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${dentro}</a>`);
  return texto.includes(esc(url)) ? texto.replace(esc(url), () => a(esc(url))) : `${texto} ${a('Ver la fuente')}`;
}
export function htmlDeReferencias(referencias) {
  if (!referencias?.length) return '';
  return `<section class="sd-referencias" aria-labelledby="referencias"><h2 id="referencias">Referencias</h2><ol>${referencias.map((r, i) => `<li id="ref-${i + 1}">${citaConEnlace(r)}</li>`).join('')}</ol></section>`;
}
