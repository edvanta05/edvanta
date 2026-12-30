/**
 * El cuerpo que leen los buscadores en las seis páginas de la Escuela de
 * Marketing. Sale de los mismos datos que pinta la aplicación
 * (src/data/edvanta/escuelaMarketing.js): texto completo y enlaces reales.
 */
import * as M from '../../src/data/edvanta/escuelaMarketing.js';

const esc = (t) => String(t ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const texto = (t) => esc(t).replace(/\[(\d)\]/g, '<sup>$1</sup>');
const h2 = (t) => `<h2>${esc(Array.isArray(t) ? t.join(' ') : t)}</h2>`;
const p = (t) => (t ? `<p>${texto(t)}</p>` : '');
const a = (ruta, t) => `<a href="${ruta}">${esc(t)}</a>`;
const lista = (items, tipo = 'ul') => `<${tipo}>${items.map((x) => `<li>${x}</li>`).join('')}</${tipo}>`;
/** Los elementos {t, d}: el nombre en negrita y su explicación. */
const pares = (items, tipo) => lista(items.map((x) => `<strong>${esc(x.t)}</strong>: ${texto(x.d)}`), tipo);
const seccion = (bloque, contenido) => `<section>${h2(bloque.titulo)}${p(bloque.texto)}${contenido}</section>`;
const moleculas = () => lista(M.CURSOS_POR_MOLECULA.map((c) => `${a(c.ruta, `Curso de ${c.nombre} para visitadores médicos`)}: ${esc(c.para)}`));

const CUERPOS = {
  escuela: () => [
    `<section>${h2(M.SIN_RESPALDO.titulo)}${p(M.SIN_RESPALDO.texto)}${p(M.SIN_RESPALDO.clave)}</section>`,
    `<section>${h2(M.FRASE_ANOTADA.titulo)}<p>${esc(M.FRASE_ANOTADA.partes.map((x) => x.t).join(' '))} <sup>2</sup></p>${lista(M.FRASE_ANOTADA.partes.map((x) => `<strong>${esc(x.nota)}</strong>: ${esc(x.dato)} ${esc(x.regla)}`))}${p(`${M.FRASE_ANOTADA.mala} ${M.FRASE_ANOTADA.porque}`)}</section>`,
    seccion(M.RECORRIDO, lista(M.RECORRIDO.pasos.map((x) => `${esc(x.cuando)}: ${a(`${M.rutaMarketing(x.pagina)}${x.ancla ? `#${x.ancla}` : ''}`, x.titulo)}. ${esc(x.texto)}`))),
    seccion(M.INSERTO, `${pares(M.INSERTO.partes)}${p(M.INSERTO.pie)}`),
    `<section id="cursos">${h2(M.CURSOS_ESCUELA.titulo)}${p(M.CURSOS_ESCUELA.texto)}${lista(M.CURSOS_ESCUELA.items.map((c) => `${a(c.ruta, c.titulo)}: ${esc(c.texto)}`))}<h3>${esc(M.CURSOS_ESCUELA.moleculas.titulo)}</h3>${p(M.CURSOS_ESCUELA.moleculas.texto)}${moleculas()}</section>`,
  ],
  lanzamientos: () => [
    `<section>${h2('Un stand de congreso, por partes')}${pares(M.STAND)}</section>`,
    seccion(M.DECISIONES, pares(M.DECISIONES.items, 'ol')),
    `<section id="agenda">${h2(M.AGENDA.titulo)}<p>Agenda de ejemplo.</p>${lista(M.AGENDA.items.map((x) => `<strong>${esc(x.hora)}, ${esc(x.t)}</strong>: ${esc(x.d)}`), 'ol')}</section>`,
    ...M.ENCUENTROS.map((x) => `<section>${h2(x.t)}${p(x.d)}</section>`),
    seccion(M.CONCURSOS, `${lista(M.CONCURSOS.reglas.map(esc))}<p>${a(M.CONCURSOS.ruta, M.CONCURSOS.ver)}</p><h3>${esc(M.CONCURSOS.puntajeTitulo)}</h3>${lista(M.CONCURSOS.puntaje.map(([n, t]) => `${n} puntos: ${esc(t)}`))}`),
  ],
  materiales: () => [
    seccion(M.LECTORES, M.LECTORES.items.map((x) => `<h3>${esc(x.t)}: ${esc(x.pieza)}</h3><p>${esc(x.d)} ${esc(x.extension)}.</p>${lista(x.busca.map(esc))}`).join('')),
    seccion(M.PESO_DE_LA_FUENTE, pares(M.PESO_DE_LA_FUENTE.niveles, 'ol')),
    seccion(M.VERSIONES, pares(M.VERSIONES.items, 'ol')),
    seccion(M.CATALOGO_DE_PIEZAS, `${M.CATALOGO_DE_PIEZAS.grupos.map((g) => `<h3>${esc(g.t)}</h3>${lista(g.piezas.map(([t, d]) => `${esc(t)} (${esc(d)})`))}`).join('')}${p(M.CATALOGO_DE_PIEZAS.nota)}`),
  ],
  visitadores: () => [
    `<section id="cursos-por-molecula">${h2(M.NUEVE_CURSOS.titulo)}${p(M.NUEVE_CURSOS.texto)}${moleculas()}</section>`,
    `<section>${h2(`${M.SEGURIDAD_MINIMA.cifra} ${M.SEGURIDAD_MINIMA.titulo}`)}${p(M.SEGURIDAD_MINIMA.texto)}${p(M.SEGURIDAD_MINIMA.clave)}</section>`,
    seccion(M.SIMULADOR, M.SIMULADOR.preguntas.map((x) => {
      const bien = x.r.find((r) => r.v === 'si');
      return `<h3>${esc(x.q)}</h3><p>${esc(bien.t)} ${esc(bien.d)}</p>`;
    }).join('')),
    `<section>${h2('El curso de tu producto')}${M.CURSO_DE_PRODUCTO.unidades.map((u) => `<h3>${esc(u.t)}</h3>${lista(u.clases.map((c) => esc(c.replace('{producto}', 'tu producto'))))}`).join('')}${p(M.CURSO_DE_PRODUCTO.nota)}</section>`,
    seccion(M.FORMATOS, lista(M.FORMATOS.items.map(esc))),
    seccion(M.PASOS_DE_LA_VISITA, pares(M.PASOS_DE_LA_VISITA.items, 'ol')),
    seccion(M.AULA_PRIVADA, `${pares(M.AULA_PRIVADA.items)}<p>${a(M.AULA_PRIVADA.ruta, 'Aula privada para equipos de visita médica')}</p>`),
  ],
  linkedin: () => [
    `<section>${h2('Lo que logró un perfil del sector')}${lista(M.CIFRAS_LINKEDIN.items.map(([n, t]) => `<strong>${esc(n)}</strong> ${esc(t)}`))}${p(M.CIFRAS_LINKEDIN.fuente)}</section>`,
    seccion(M.CUAL_VIAJO_MAS, M.CUAL_VIAJO_MAS.preguntas.map((x) => `<h3>${esc(x.q)}</h3>${lista(x.o.map((o) => `${esc(o.t)}: ${esc(o.n)}`))}${p(x.r)}`).join('')),
    seccion(M.ALCANCE_POR_FORMATO, lista(M.ALCANCE_POR_FORMATO.barras.map(([t, n]) => `${esc(t)}: ${esc(n)}`))),
    seccion(M.PIEZAS_LINKEDIN, pares(M.PIEZAS_LINKEDIN.items)),
    seccion(M.PERFIL_LINKEDIN, pares(M.PERFIL_LINKEDIN.items, 'ol')),
    seccion(M.CONSTANCIA, pares(M.CONSTANCIA.items)),
  ],
  automatizacion: () => [
    `<section>${h2('De qué fuentes sale cada pieza')}${lista(M.DEMOSTRACION.fuentes.map((x) => `<strong>${esc(x.fuente)}</strong>: ${esc(x.t)}. ${esc(x.d)}`))}<h3>Qué se revisa antes de tu aprobación</h3>${lista(M.DEMOSTRACION.revision.map(esc))}</section>`,
    seccion(M.QUE_TRABAJA_POR_TI, pares(M.QUE_TRABAJA_POR_TI.items)),
    `<section>${h2('El sitio web de tu producto')}${p(M.SITIO_DE_PRODUCTO.texto)}${lista(M.SITIO_DE_PRODUCTO.items.map(esc))}</section>`,
    seccion(M.IA_RESPONSABLE, `<h3>${esc(M.IA_RESPONSABLE.tablaTitulo)}</h3>${lista(M.IA_RESPONSABLE.tabla.map(([k, v]) => `<strong>${esc(k)}</strong>: ${esc(v)}`))}`),
  ],
};

/** @param {object} pagina una de PAGINAS_ESCUELA_MARKETING */
export function contenidoEscuelaMarketing(pagina) {
  const refs = M.referenciasDe(pagina);
  return `<main><h1>${esc(pagina.titulo.join(' '))}</h1>${p(pagina.lead)}`
    + `<nav aria-label="Escuela de Marketing">${lista(M.PAGINAS_ESCUELA_MARKETING.filter((x) => x !== pagina).map((x) => a(x.ruta, x.menu)))}</nav>`
    + CUERPOS[pagina.id]().join('')
    + `<section id="pedir">${h2(M.PROPUESTA.titulo)}${p(M.PROPUESTA.texto)}<p><a href="mailto:contacto@edvanta.co">contacto@edvanta.co</a></p></section>`
    + (refs.length ? `<section>${h2('Referencias')}${lista(refs.map((r) => `${esc(r.texto)} <a href="${esc(r.url)}">doi:${esc(r.doi)}</a>`), 'ol')}</section>` : '')
    + '</main>';
}
