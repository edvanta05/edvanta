/**
 * Cubiertas de la Biblioteca Edvanta: frente, lomo y contracubierta.
 *
 * El PDF digital usa el frente como primera página y la contracubierta
 * como última. La cubierta de imprenta une las tres piezas en un pliego
 * con 3 mm de sangrado y marcas de corte; el lomo se calcula con el
 * número de páginas del interior y el grosor del papel (plan.mjs,
 * IMPRENTA).
 */
import { readFileSync } from 'node:fs';
import { esc } from './texto.mjs';

const LOGO = readFileSync(new URL('../../../public/img/logo-edvanta.svg', import.meta.url), 'utf8').trim();

/** Logo de Edvanta en vector, con los colores que se pidan. */
export function logo({ tinta = '#152d60', medio = '#9691bc', acento = '#459ea4' } = {}) {
  return LOGO.replaceAll('#152d60', tinta).replaceAll('#9691bc', medio).replaceAll('#459ea4', acento);
}
export const logoBlanco = (acento = '#7fd0d4') => logo({ tinta: '#ffffff', medio: 'rgba(255,255,255,.62)', acento });
/** Solo el símbolo (sin la palabra), para el lomo. */
export const simbolo = (acento = '#7fd0d4') => logoBlanco(acento).replace(/<g[\s\S]*<\/g>/, '').replace('viewBox="0 0 170 92"', 'viewBox="47 0 74 51"');

const dos = (n) => String(n).padStart(2, '0');
const claseTitulo = (t) => (t.length > 96 ? 'muy-largo' : t.length > 62 ? 'largo' : '');
// La aprobación de Karla para publicar (plan.mjs) quita la marca de edición preliminar.
const preliminar = (libro) => !libro.aprobacion && (!libro.revision || libro.pendiente);

/* ── Plantilla juvenil: dibujos de fondo en vector (rayos, puntos, papel rasgado) ── */
function patron(clave, tipo, tinta) {
  const W = 176, H = 246; // 170 × 240 mm con 3 mm de sangrado
  const svg = (cuerpo) => `<svg class="cj-patron" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">${cuerpo}</svg>`;
  const puntos = (y0, color, op) => {
    let c = '';
    for (let y = y0 + 4; y < H; y += 6) for (let x = 4; x < W; x += 6) c += `<circle cx="${x}" cy="${y}" r=".55"/>`;
    return `<g fill="${color}" fill-opacity="${op}">${c}</g>`;
  };
  if (clave === 'pacientes') {
    // Borde rasgado: zigzag irregular pero fijo (siempre el mismo dibujo).
    let borde = `M0 ${H} L0 150`;
    for (let x = 0, i = 0; x <= W; x += 3.2, i++) borde += ` L${x.toFixed(1)} ${(150 + ((i * 37) % 7) * 0.45 - 1.2).toFixed(2)}`;
    borde += ` L${W} ${H} Z`;
    return svg(`<path d="${borde}" fill="#ece7fb"/>${puntos(152, tinta, 0.22).replace('<g ', `<g clip-path="url(#cj-papel)" `)}<clipPath id="cj-papel"><path d="${borde}"/></clipPath>`);
  }
  if (tipo === 'rayos') {
    const cx = 128, cy = 190, n = 30; let r = '';
    for (let i = 0; i < n; i += 2) {
      const a1 = (i / n) * 2 * Math.PI, a2 = ((i + 1) / n) * 2 * Math.PI;
      r += `<path d="M${cx} ${cy} L${(cx + 400 * Math.cos(a1)).toFixed(1)} ${(cy + 400 * Math.sin(a1)).toFixed(1)} L${(cx + 400 * Math.cos(a2)).toFixed(1)} ${(cy + 400 * Math.sin(a2)).toFixed(1)} Z"/>`;
    }
    return svg(`<g fill="#ffffff" fill-opacity=".075">${r}</g>`);
  }
  if (tipo === 'puntos') return svg(puntos(0, '#ffffff', 0.14));
  return '';
}
/** Título de cubierta con la última palabra (o las dos últimas, si la última es corta) resaltada. */
function tituloResaltado(t) {
  const p = t.trim().split(' ');
  const n = p.length > 2 && p.at(-1).length <= 4 ? 2 : 1;
  return `${esc(p.slice(0, -n).join(' '))} <span class="cj-resalta">${esc(p.slice(-n).join(' '))}</span>`;
}
function frenteJuvenil(libro, portada) {
  const p = libro.plantilla, v = libro.volumen;
  const marca = p.clave === 'pacientes' ? logo({ tinta: p.hondo, medio: '#9691bc', acento: '#459ea4' }) : logoBlanco(p.resaltado);
  const etiqueta = `${libro.edicion}${v ? ` · Vol. ${v.n}` : ''}`;
  return `<section class="cub cub-frente juvenil area-${p.clave}">
    ${patron(p.clave, p.patron, p.hondo)}
    <div class="cj-logo">${marca}</div>
    <span class="cj-etiqueta">${esc(etiqueta)}</span>
    <div class="cj-texto">
      <p class="cj-col">${esc(libro.coleccion.nombre)}</p>
      <h1 class="cj-titulo ${claseTitulo(libro.titulo)}">${tituloResaltado(libro.titulo)}</h1>
      ${libro.subtitulo ? `<p class="cj-sub">${esc(libro.subtitulo)}</p>` : ''}
    </div>
    ${portada ? `<div class="cj-foto"><img src="${esc(portada)}" alt=""></div>` : ''}
    <div class="cj-nota">${esc(libro.publicoNombre)}${v ? `<small>Volumen ${v.n} de ${v.de}</small>` : ''}</div>
    <div class="cj-pie"><span class="cj-boton">edvanta.co &rarr;</span>${preliminar(libro) ? '<span class="cj-preliminar">Edición preliminar</span>' : ''}</div>
  </section>`;
}

export function frente(libro, portada) {
  if (libro.plantilla) return frenteJuvenil(libro, portada);
  const v = libro.volumen;
  return `<section class="cub cub-frente">
    <div class="cf-banda">${logoBlanco(libro.cubierta.acento)}<span class="cf-edicion">${esc(libro.edicion)}</span></div>
    <div class="cf-filete"></div>
    <div class="cf-texto">
      <p class="cf-col">${esc(libro.coleccion.nombre)}</p>
      ${v ? `<div class="cf-vol"><span>Volumen</span><strong>${dos(v.n)}</strong><span>de ${dos(v.de)}</span></div>` : ''}
      <h1 class="cf-titulo ${claseTitulo(libro.titulo)}">${esc(libro.titulo)}</h1>
      ${libro.subtitulo ? `<p class="cf-sub">${esc(libro.subtitulo)}</p>` : ''}
    </div>
    ${portada ? `<div class="cf-imagen"><img src="${esc(portada)}" alt=""></div>` : ''}
    <div class="cf-pie">
      <p class="cf-publico"><small>${esc(libro.marca.sello)}</small>${esc(libro.publicoNombre)}${preliminar(libro) ? '<span class="cf-preliminar">Edición preliminar</span>' : ''}</p>
      <span class="cf-sitio">edvanta.co</span>
    </div>
  </section>`;
}

export function contra(libro, qr) {
  const v = libro.volumen;
  const serie = libro.hermanos?.length > 1 ? `<div class="cc-serie"><span class="cc-etq">En esta colección</span><ol>${libro.hermanos.map((h) => `<li${h.slug === libro.slug ? ' class="actual"' : ''}><span>${h.volumen ? `Vol. ${h.volumen.n}` : '·'}</span><b>${esc(h.titulo)}</b></li>`).join('')}</ol></div>` : '';
  return `<section class="cub cub-contra">
    <div class="cc-texto">
      <p class="cc-col">${esc(libro.coleccion.nombre)}${v ? ` · Volumen ${v.n} de ${v.de}` : ''}</p>
      <h2 class="cc-titulo">${esc(libro.titulo)}</h2>
      <p class="cc-desc">${esc(libro.descripcion)}</p>
      ${serie}
    </div>
    <div class="cc-marca">${logoBlanco(libro.cubierta.acento)}<p>Edvanta · Biblioteca Profesional KH<br>Barranquilla, Colombia · edvanta.co${preliminar(libro) ? '<br><span class="cc-estado">Edición preliminar · pendiente de revisión editorial</span>' : ''}</p></div>
    <div class="cc-pie">
      <div class="cc-qr">${qr}</div>
      <div class="cc-cta"><strong>${esc(libro.cta.titulo)}</strong><p>${esc(libro.cta.texto)}</p><p class="cc-url">${esc(libro.cta.url)}</p></div>
    </div>
  </section>`;
}

export function lomo(libro, ancho) {
  if (ancho < 4) return `<section class="lomo" style="width:${ancho}mm"></section>`;
  const letra = Math.min(10, Math.max(5, ancho * 0.9)).toFixed(1);
  const v = libro.volumen;
  const conColeccion = ancho >= 8 && (libro.titulo.length + libro.coleccion.nombre.length) < 105;
  return `<section class="lomo" style="width:${ancho}mm; --lomo-letra:${letra}pt">
    ${v && ancho >= 9 ? `<div class="lomo-vol"><small>Vol.</small>${v.n}</div>` : '<div style="height:9mm"></div>'}
    <div class="lomo-texto"><span class="lomo-titulo">${esc(libro.titulo)}</span>${conColeccion ? `<span class="lomo-col">${esc(libro.coleccion.nombre)}</span>` : ''}</div>
    ${ancho >= 7 ? `<div class="lomo-marca">${simbolo(libro.cubierta.acento)}</div>` : '<div style="height:9mm"></div>'}
  </section>`;
}

/** Ancho del lomo en mm: hojas × grosor del papel + cartulina. */
export function anchoDeLomo(paginas, imprenta) {
  return Math.round(((paginas / 2) * imprenta.grosorHojaMm + imprenta.cartulinaMm) * 10) / 10;
}

/**
 * Pliego de cubierta para imprenta: contracubierta | lomo | frente, con
 * sangrado y marcas de corte en un margen técnico de 10 mm.
 */
export function htmlCubierta(libro, { estilos, portada, qr, paginas, imprenta }) {
  const S = imprenta.sangrado;
  const M = 10;
  const L = anchoDeLomo(paginas, imprenta);
  const W = 170 * 2 + L;
  const H = 240;
  const x0 = M + S;
  const y0 = M + S;
  const corte = [];
  const largo = 6;
  const sep = S + 1;
  for (const x of [x0, x0 + W]) {
    corte.push(`<i class="marca-corte" style="left:${x - 0.1}mm; top:${y0 - sep - largo}mm; width:.2mm; height:${largo}mm"></i>`);
    corte.push(`<i class="marca-corte" style="left:${x - 0.1}mm; top:${y0 + H + sep}mm; width:.2mm; height:${largo}mm"></i>`);
  }
  for (const y of [y0, y0 + H]) {
    corte.push(`<i class="marca-corte" style="left:${x0 - sep - largo}mm; top:${y - 0.1}mm; width:${largo}mm; height:.2mm"></i>`);
    corte.push(`<i class="marca-corte" style="left:${x0 + W + sep}mm; top:${y - 0.1}mm; width:${largo}mm; height:.2mm"></i>`);
  }
  // Pliegues del lomo, arriba y abajo.
  for (const x of [x0 + 170, x0 + 170 + L]) {
    corte.push(`<i class="marca-corte" style="left:${x - 0.1}mm; top:${y0 - sep - 4}mm; width:.2mm; height:4mm"></i>`);
    corte.push(`<i class="marca-corte" style="left:${x - 0.1}mm; top:${y0 + H + sep}mm; width:.2mm; height:4mm"></i>`);
  }
  const encuadernacion = paginas >= imprenta.paginasParaRustica ? 'rústica pegada (lomo cuadrado)' : 'grapado al caballete';
  const nota = `${libro.slug} · cubierta · formato cortado 170 × 240 mm · lomo ${L} mm (${paginas} páginas en ${imprenta.papel}) · sangrado ${S} mm · ${encuadernacion}`;
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><title>Cubierta · ${esc(libro.titulo)}</title>
<style>${estilos}
@page { size: ${W + 2 * (M + S)}mm ${H + 2 * (M + S)}mm; margin: 0; }
html, body { margin: 0; }
.pliego { width: ${W + 2 * (M + S)}mm; height: ${H + 2 * (M + S)}mm; }
.pliego .cub-frente { overflow: visible; }
.pliego .cub-frente .cf-imagen { right: -${S}mm; }
</style></head>
<body><div class="pliego">
  <div class="pliego-fondo" style="left:${M}mm; top:${M}mm; width:${W + 2 * S}mm; height:${H + 2 * S}mm"></div>
  <div style="position:absolute; left:${x0}mm; top:${y0}mm">${contra(libro, qr)}</div>
  <div style="position:absolute; left:${x0 + 170}mm; top:${y0}mm">${lomo(libro, L)}</div>
  <div style="position:absolute; left:${x0 + 170 + L}mm; top:${y0}mm">${frente(libro, portada)}</div>
  ${corte.join('')}
  <p class="pliego-nota" style="left:${x0}mm; top:${y0 + H + S + 3}mm; margin:0">${esc(nota)}</p>
</div></body></html>`;
}

export { anchoDeLomo as lomoMm };
