/**
 * Figuras de las clases dibujadas para el PDF: los mismos datos que el
 * aula (api/lib/experiencia-piezas.js), con un diseño de libro.
 * Todo es texto real en HTML o SVG: nada de imágenes con texto dentro.
 */
import { esc } from './texto.mjs';

const TONO = { normal: 'normal', bien: 'bien', alerta: 'alerta', alto: 'alto' };

function tabla(f, t) {
  return `<div class="tabla-marco"><table class="tabla"><thead><tr>${f.columnas.map((c) => `<th scope="col">${t(c)}</th>`).join('')}</tr></thead><tbody>${f.filas.map((fila) => `<tr>${fila.map((c, i) => (i ? `<td>${t(c)}</td>` : `<th scope="row">${t(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function flujo(f, t) {
  return `<ol class="flujo">${f.preguntas.map((p, i) => `<li class="flujo-paso"><div class="flujo-pregunta"><span class="flujo-n">${i + 1}</span><b>${t(p.pregunta)}</b></div><div class="flujo-respuestas">${p.respuestas.map((r) => `<div class="flujo-r tono-${TONO[r.tono] || 'normal'}"><span class="flujo-cuando">${t(r.cuando)}</span><span class="flujo-hacer">${t(r.hacer)}${r.sigue ? ' <em class="flujo-sigue">→ sigue al paso ' + (i + 2) + '</em>' : ''}</span></div>`).join('')}</div></li>`).join('')}</ol>`;
}

function lineaDeTiempo(f, t) {
  return `<ol class="linea">${f.hitos.map((m) => `<li class="hito tono-${TONO[m.tono] || 'normal'}"><span class="hito-cuando">${t(m.cuando)}</span><div class="hito-cuerpo"><strong>${t(m.titulo)}</strong>${m.texto ? `<p>${t(m.texto)}</p>` : ''}</div></li>`).join('')}</ol>`;
}

/** Barras horizontales en SVG; con intervalo, punto y bigotes. */
function grafico(f, t) {
  const conIntervalo = f.barras.some((b) => b.min !== undefined);
  const valores = f.barras.flatMap((b) => [b.valor, b.max ?? b.valor, b.min ?? b.valor, 0]);
  if (f.referencia) valores.push(f.referencia.valor);
  const min = Math.min(...valores);
  const max = Math.max(...valores);
  const ancho = 300;
  const x = (v) => ((v - min) / (max - min || 1)) * ancho;
  const fila = 30;
  const alto = f.barras.length * fila + 8;
  const cuerpo = f.barras.map((b, i) => {
    const y = i * fila + 15;
    const color = `var(--tono-${TONO[b.tono] || 'normal'})`;
    const barra = conIntervalo
      ? `<line x1="${x(b.min)}" x2="${x(b.max)}" y1="${y}" y2="${y}" stroke="${color}" stroke-width="2.4"/><line x1="${x(b.min)}" x2="${x(b.min)}" y1="${y - 6}" y2="${y + 6}" stroke="${color}" stroke-width="2"/><line x1="${x(b.max)}" x2="${x(b.max)}" y1="${y - 6}" y2="${y + 6}" stroke="${color}" stroke-width="2"/><circle cx="${x(b.valor)}" cy="${y}" r="5.5" fill="${color}"/>`
      : `<rect x="${Math.min(x(0), x(b.valor))}" y="${y - 9}" width="${Math.max(1.5, Math.abs(x(b.valor) - x(0)))}" height="18" rx="3" fill="${color}"/>`;
    return `<g>${barra}</g>`;
  }).join('');
  const cero = min < 0 && max > 0 ? `<line x1="${x(0)}" x2="${x(0)}" y1="0" y2="${alto}" stroke="#9aa8bd" stroke-dasharray="3 3"/>` : '';
  const ref = f.referencia ? `<line x1="${x(f.referencia.valor)}" x2="${x(f.referencia.valor)}" y1="0" y2="${alto}" stroke="var(--tono-alerta)" stroke-dasharray="4 3"/>` : '';
  const etiquetas = f.barras.map((b) => `<li><span class="g-etq">${t(b.etiqueta)}</span><span class="g-val">${t(b.rotulo)}</span></li>`).join('');
  return `<div class="grafico"><ul class="g-etiquetas">${etiquetas}</ul><svg class="g-svg" viewBox="-8 0 ${ancho + 16} ${alto}" width="100%" height="${alto}" preserveAspectRatio="none" aria-hidden="true">${cero}${ref}${cuerpo}</svg></div><p class="g-eje">${t(f.eje)}${f.referencia ? ` Línea punteada: ${t(f.referencia.texto)}.` : ''}</p>`;
}

function esquema(f, t, svg) {
  const nodos = f.nodos.map((n) => `<div class="nodo tono-${TONO[n.tono] || 'normal'}"><div class="nodo-dibujo">${n.dibujo ? svg.dibujo(n.dibujo) : svg.icono(n.icono, 30)}</div><div class="nodo-cuerpo"><strong>${t(n.titulo)}</strong>${n.efecto ? `<span class="nodo-efecto">${t(n.efecto)}</span>` : ''}<p>${t(n.texto)}</p></div></div>`).join('');
  return `${f.origen ? `<div class="esquema-origen">${t(f.origen)}</div>` : ''}<div class="esquema n${f.nodos.length}">${nodos}</div>${f.resultado ? `<div class="esquema-resultado">${t(f.resultado)}</div>` : ''}`;
}

function clave(f, t) {
  const rotulo = { idea: 'Idea clave', alerta: 'Alerta', dato: 'Dato para recordar' }[f.variante] || 'Idea clave';
  return `<div class="clave clave-${esc(f.variante)}"><span class="clave-rotulo">${rotulo}</span>${f.dato ? `<span class="clave-dato">${t(f.dato)}</span>` : ''}<p>${t(f.texto)}</p></div>`;
}

/**
 * Una figura con su número («Figura 10.3»), título, cuerpo, nota y fuente.
 * `t` escapa y enlaza las citas del capítulo.
 */
export function figuraHtml(f, numero, t, svg) {
  if (f.tipo === 'clave') return clave(f, t);
  const cuerpo = { tabla, flujo, linea_de_tiempo: lineaDeTiempo, grafico, esquema }[f.tipo](f, t, svg);
  const pie = [f.nota && `<p class="fig-nota">${t(f.nota)}</p>`, f.fuente && `<p class="fig-fuente">Fuente: ${t(f.fuente)}</p>`].filter(Boolean).join('');
  return `<figure class="figura fig-${f.tipo}"><figcaption><span class="fig-n">Figura ${numero}</span>${t(f.titulo)}</figcaption>${cuerpo}${pie}</figure>`;
}

/** Imagen de revista con su pie y el crédito completo (autores, licencia, cambios). */
export function imagenHtml(m, numero, t, src) {
  const c = m.credito;
  const credito = c ? `<span class="img-credito">Imagen: ${esc(c.fuente)}. ${esc(c.licencia)}.${c.cambios ? ` ${esc(c.cambios)}` : ''} <span class="img-url">${esc(c.url)}</span></span>` : '';
  // Las apaisadas van a todo el ancho con el pie debajo; las demás, más
  // estrechas y con el pie al lado: no empujan el texto a la página siguiente.
  const apaisada = m.ancho / m.alto >= 1.6;
  // Ancho máximo según la resolución del archivo: nunca por debajo de 130 ppp impresos.
  const mm = Math.round((m.ancho / 130) * 25.4);
  return `<figure class="imagen ${apaisada ? 'apaisada' : 'lateral'}"><img src="${esc(src)}" alt="${esc(m.alt)}" width="${m.ancho}" height="${m.alto}" style="--mmw:${mm}mm"><figcaption><span class="fig-n">Imagen ${numero}</span>${t(m.pie)}${credito}</figcaption></figure>`;
}
