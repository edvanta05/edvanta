/**
 * El texto completo de una ruta por condición (/contigo/diabetes…) para el
 * HTML del servidor: lo mismo que muestra ContigoCondicion.jsx, sin las
 * piezas interactivas. Sale de src/data/edvanta/condiciones/.
 */
import { ALBUMINA, ETAPAS_RENALES, RANGOS_PRESION, RUTAS_CONSULTADAS } from '../../src/data/edvanta/condiciones/index.js';
import { tieneRevisionClinica } from '../../src/lib/seo/indexabilidad.js';

const esc = (t) => String(t ?? '')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const lista = (items, fila = (x) => esc(x)) => `<ul>${items.map((x) => `<li>${fila(x)}</li>`).join('')}</ul>`;
const articulo = ([t, s]) => `<a href="/articulos/${s}">${esc(t)}</a>`;

const HERRAMIENTA = {
  escala: (h) => h.pruebas.map((p) => `<h3>${esc(p.nombre)}</h3><p>${esc(p.explica)}</p>${lista(p.zonas, (z) => `<strong>${esc(z.nombre)}.</strong> ${esc(z.texto)}`)}`).join(''),
  renal: () => `<h3>Categorías de la filtración</h3>${lista([...ETAPAS_RENALES].reverse(), (e) => `<strong>${e.id} (desde ${e.desde} ml/min): ${esc(e.nombre)}.</strong> ${esc(e.texto)}`)}<h3>Albúmina en orina</h3>${lista(ALBUMINA, (a) => esc(a.nombre))}`,
  presion: () => lista(RANGOS_PRESION, (r) => `<strong>${esc(r.nombre)}${r.sis ? ` (desde ${r.sis}/${r.dia} mmHg)` : ''}.</strong> ${esc(r.texto)}`),
  semaforo: (h) => `${lista(h.niveles, (n) => `<strong>${esc(n.nombre)}.</strong> ${esc(n.texto)}`)}`,
  informe: (h) => lista(h.terminos, (t) => `<strong>${esc(t.nombre)}.</strong> ${esc(t.texto)}`),
};

export function cuerpoDeCondicion(c, ruta) {
  const h = c.herramienta;
  return `<main><p>${esc(ruta.condicion)}</p><h1>${esc(c.h1.join(''))}</h1><p>${esc(c.lead)}</p>`
    + `<h2>Lo esencial en un minuto</h2>${c.claves.map((k) => `<h3>${esc(k.titulo)}</h3><p>${esc(k.texto)}</p>`).join('')}`
    + `<h2>${esc(h.titulo)}</h2><p>${esc(h.texto)}</p>${HERRAMIENTA[h.tipo](h)}<p>${esc(h.nota)}</p>`
    + `<h2>${esc(c.explora.titulo)}</h2>${c.explora.items.map((x) => `<h3>${esc(x.nombre)}</h3><p>${esc(x.resumen)}</p>${lista(x.puntos)}${x.to ? `<p><a href="${x.to}">${esc(x.enlace)}</a></p>` : ''}`).join('')}`
    + `<h2>${esc(c.practica.titulo)}</h2>${c.practica.variantes.map((v) => `<h3>${esc(v.nombre)}</h3><ol>${v.pasos.map((p) => `<li><strong>${esc(p.titulo)}.</strong> ${esc(p.texto)}</li>`).join('')}</ol>`).join('')}<p>${esc(c.practica.aviso)}</p>`
    + `<h2>Señales que no esperan</h2><p>${esc(c.alarma.texto)}</p>${lista(c.alarma.items)}`
    + `<h2>¿Verdad o mito?</h2>${c.mitos.map((m) => `<h3>${esc(m.frase)}</h3><p>${m.cierto ? 'Es verdad.' : 'Es un mito.'} ${esc(m.explica)}</p>`).join('')}`
    + `<h2>Preguntas para tu consulta</h2>${lista(c.consulta)}`
    + `<h2>Conoce tus medicamentos</h2>${c.medicamentos.map((g) => `<h3>${esc(g.nombre)}</h3><p>${esc(g.que)}</p>${lista(g.items, articulo)}`).join('')}`
    + `<h2>Sigue leyendo</h2>${lista(c.articulos, articulo)}`
    + `<h2>Preguntas frecuentes</h2>${c.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}`
    + `<h2>Fuentes y revisión</h2><p>${tieneRevisionClinica(c) ? `Revisión clínica: ${esc(c.revisor)}, ${c.reviewedAt}.` : 'La revisión clínica completa de esta página está en curso.'} Fuentes consultadas el ${RUTAS_CONSULTADAS}.</p>${lista(c.fuentes, (f) => `<a href="${esc(f.url)}">${esc(f.nombre)}</a>`)}`
    + `<p>Esta página educa y no reemplaza una consulta. En una emergencia, llama al 123.</p><p>${c.comunidades.map((s) => `<a href="/comunidades/${s}">Comunidad: ${esc(s.replaceAll('-', ' '))}</a>`).join(' · ')}</p><p><a href="/contigo/rutas">Ver las otras rutas</a></p></main>`;
}
