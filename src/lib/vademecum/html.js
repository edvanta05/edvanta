/**
 * ============================================================
 *  vademecum/html.js — El vademécum en HTML y en datos estructurados
 *
 *  Lo usan el prerender (scripts/seo-rutas-fijas.mjs), que escribe el
 *  texto completo en el HTML para los buscadores, y las pruebas. La
 *  aplicación pinta lo mismo con componentes (VademecumPagina.jsx).
 *
 *  Una página es un grupo terapéutico o la monografía de un medicamento:
 *    secciones: [{ id, titulo, destacado?, bloques }]
 *    bloques:   'párrafo' | { subtitulo } | { lista } | { pasos }
 *               | { tabla: { columnas, filas } } | { nota }
 *               Visuales (src/components/vademecum/Visuales.jsx), que aquí
 *               se escriben como texto equivalente para los buscadores:
 *               { mapa } | { triangulo } | { ciclo } | { barras } | { claves }
 *               | { alerta } | { quiz } | { cta }
 *  Las citas van en el texto como [1], [2,3] o [1-3] y apuntan a la
 *  lista de referencias de la página (formato Vancouver).
 * ============================================================
 */

import { partesDe } from './orden.js';

export const SITIO = 'https://edvanta.co';

/** Lo que toda monografía de medicamento debe traer, en este orden. */
export const SECCIONES_DE_MONOGRAFIA = [
  'farmacoquimica', 'farmacodinamia', 'farmacocinetica', 'indicaciones', 'posologia',
  'contraindicaciones-y-advertencias', 'interacciones', 'reacciones-adversas',
  'embarazo-y-lactancia', 'evidencia', 'regulacion', 'atencion-farmaceutica',
  'experiencia-farmacoterapeutica',
];

export const RE_CITA = /\[(\d+(?:\s*[,–-]\s*\d+)*)\]/g;

const esc = (t) => String(t ?? '')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** Los números que cita un texto: «[2,4-6]» → [2, 4, 5, 6]. */
/** Unidad de una barra: acepta 'mg' o ['semana', 'semanas']. */
function unidadBarra(unidad, valor) {
  if (!unidad) return '';
  return ` ${Array.isArray(unidad) ? (valor === 1 ? unidad[0] : unidad[1]) : unidad}`;
}

export function numerosDeCita(grupo) {
  return grupo.split(',').flatMap((parte) => {
    const [a, b] = parte.split(/[–-]/).map((n) => Number(n.trim()));
    if (!b) return [a];
    return Array.from({ length: b - a + 1 }, (_, i) => a + i);
  });
}

/** Todos los textos de una página, para buscar citas y enlaces. */
export function textosDe(pagina) {
  const textos = [pagina.resumen, ...(pagina.datosClave || []).flat()];
  for (const s of pagina.secciones || []) {
    for (const b of s.bloques || []) {
      if (typeof b === 'string') textos.push(b);
      else if (b.subtitulo) textos.push(b.subtitulo);
      else if (b.nota) textos.push(b.nota);
      else if (b.lista || b.pasos) textos.push(...(b.lista || b.pasos));
      else if (b.tabla) textos.push(...b.tabla.columnas, ...b.tabla.filas.flat());
      else textos.push(...textosDeVisual(b));
    }
  }
  return textos.filter(Boolean).map(String);
}

/** Los textos de un bloque visual (mapa, triángulo, ciclo, barras, claves, alerta, quiz o cta). */
export function textosDeVisual(b) {
  if (b.mapa) return [b.mapa.centro, ...b.mapa.ramas.flatMap((r) => [r.titulo, ...r.nodos])];
  if (b.triangulo) return [b.triangulo.titulo, b.triangulo.centro, ...b.triangulo.vertices.flatMap((v) => [v.titulo, v.texto])];
  if (b.ciclo) return [b.ciclo.titulo, b.ciclo.centro, ...b.ciclo.pasos.flatMap((x) => [x.titulo, x.texto])];
  if (b.barras) return [b.barras.titulo, b.barras.nota, ...b.barras.datos.flatMap((d) => [d.etiqueta, d.texto])];
  if (b.claves) return b.claves.flatMap((c) => [c.titulo, c.texto]);
  if (b.alerta) return [b.alerta.titulo, b.alerta.texto];
  if (b.quiz) return [b.quiz.pregunta, ...b.quiz.opciones.flatMap((o) => [o.texto, o.retro])];
  if (b.cta) return [b.cta.titulo, b.cta.texto];
  return [];
}

/** Los números de referencia citados en la página, sin repetir. */
export function citasDe(pagina) {
  const n = new Set();
  for (const t of textosDe(pagina)) for (const [, g] of t.matchAll(RE_CITA)) numerosDeCita(g).forEach((x) => n.add(x));
  return [...n].sort((a, b) => a - b);
}

/** Texto escapado con sus citas como superíndices que llevan a la referencia. */
export function conCitas(texto) {
  return esc(texto).replace(RE_CITA, (m, g) => `<sup><a href="#ref-${numerosDeCita(g)[0]}">${m}</a></sup>`);
}

function htmlDeBloque(b) {
  if (typeof b === 'string') return `<p>${conCitas(b)}</p>`;
  if (b.subtitulo) return `<h3>${conCitas(b.subtitulo)}</h3>`;
  if (b.nota) return `<p><strong>${conCitas(b.nota)}</strong></p>`;
  if (b.lista) return `<ul>${b.lista.map((t) => `<li>${conCitas(t)}</li>`).join('')}</ul>`;
  if (b.pasos) return `<ol>${b.pasos.map((t) => `<li>${conCitas(t)}</li>`).join('')}</ol>`;
  if (b.imagen) return `<figure><img src="${esc(b.imagen.src)}" alt="${esc(b.imagen.alt)}" loading="lazy"></figure>`;
  if (b.mapa) {
    const ramas = b.mapa.ramas.map((r) => `<li><strong>${conCitas(r.titulo)}</strong><ul>${r.nodos.map((x) => `<li>${conCitas(x)}</li>`).join('')}</ul></li>`).join('');
    return `<figure><figcaption>Mapa conceptual: ${conCitas(b.mapa.centro)}</figcaption><ul>${ramas}</ul></figure>`;
  }
  if (b.triangulo) {
    const v = b.triangulo.vertices.map((x) => `<li><strong>${conCitas(x.titulo)}:</strong> ${conCitas(x.texto)}</li>`).join('');
    return `<figure><figcaption>${conCitas(b.triangulo.titulo || b.triangulo.centro)}</figcaption><p>${conCitas(b.triangulo.centro)}</p><ul>${v}</ul></figure>`;
  }
  if (b.ciclo) {
    const pasos = b.ciclo.pasos.map((x) => `<li><strong>${conCitas(x.titulo)}:</strong> ${conCitas(x.texto)}</li>`).join('');
    return `<figure><figcaption>${conCitas(b.ciclo.titulo || b.ciclo.centro)}</figcaption><ol>${pasos}</ol></figure>`;
  }
  if (b.barras) {
    const filas = b.barras.datos.map((d) => `<tr><td>${conCitas(d.etiqueta)}</td><td>${esc(d.valor)}${esc(unidadBarra(b.barras.unidad, d.valor))}</td><td>${conCitas(d.texto || '')}</td></tr>`).join('');
    return `<figure><figcaption>${conCitas(b.barras.titulo)}</figcaption><table><tbody>${filas}</tbody></table>${b.barras.nota ? `<p>${conCitas(b.barras.nota)}</p>` : ''}</figure>`;
  }
  if (b.claves) return `<ul>${b.claves.map((c) => `<li><strong>${conCitas(c.titulo)}:</strong> ${conCitas(c.texto)}</li>`).join('')}</ul>`;
  if (b.alerta) return `<aside><p><strong>${conCitas(b.alerta.titulo)}</strong></p><p>${conCitas(b.alerta.texto)}</p></aside>`;
  if (b.quiz) {
    const correcta = b.quiz.opciones.find((o) => o.correcta);
    return `<section><h3>Ponte a prueba</h3><p>${conCitas(b.quiz.pregunta)}</p><ol>${b.quiz.opciones.map((o) => `<li>${conCitas(o.texto)}</li>`).join('')}</ol>${correcta ? `<p>Respuesta: ${conCitas(correcta.texto)}. ${conCitas(correcta.retro)}</p>` : ''}</section>`;
  }
  if (b.cta) return `<p><a href="${esc(b.cta.url)}">${esc(b.cta.titulo)}</a>: ${esc(b.cta.texto)}</p>`;
  if (b.tabla) {
    const cab = b.tabla.columnas.map((c) => `<th>${conCitas(c)}</th>`).join('');
    const filas = b.tabla.filas.map((f) => `<tr>${f.map((c) => `<td>${conCitas(c)}</td>`).join('')}</tr>`).join('');
    return `<table><thead><tr>${cab}</tr></thead><tbody>${filas}</tbody></table>`;
  }
  return '';
}

/** Texto que acompaña las clases abiertas en el vademécum (HTML y React). */
export const TEXTO_CLASES_VADEMECUM = 'Clases abiertas de los cursos de Edvanta para profesionales de la salud, verificadas por Karla Hernández, química farmacéutica. Se ven sin registro. En el curso completo guardas tu avance, presentas las evaluaciones y obtienes tu certificado verificable.';

/**
 * Las clases gratuitas que enseñan lo mismo que la página y sus cursos
 * (api/lib/enlaces-de-salud.js): { clases: [{ titulo, ruta, curso }], cursos }.
 */
export function htmlDeClases({ clases = [], cursos = [] } = {}) {
  if (!clases.length && !cursos.length) return '';
  const lista = clases.map((c) => `<li><a href="${esc(c.ruta)}">${esc(c.titulo)}</a>${c.curso ? ` · ${esc(c.curso.nombre)}` : ''}</li>`).join('');
  const completos = cursos.map((c) => `<a href="${esc(c.ruta)}">${esc(c.nombre)}</a>`).join(', ');
  return `<section id="clases"><h2>Apréndelo en clase</h2><p>${esc(TEXTO_CLASES_VADEMECUM)}</p>${lista ? `<ul>${lista}</ul>` : ''}${completos ? `<p>Cursos completos: ${completos}.</p>` : ''}</section>`;
}

/** Cuerpo HTML de una página del vademécum (sin el h1, que pone el prerender). */
/**
 * El resumen de la página, partido en párrafos.
 *
 * 23-dic-2026. El HTML del prerender abría con la tabla de datos clave:
 * la primera frase que leían Google y los asistentes era «Clase:
 * Biguanida». El resumen ya estaba escrito y verificado en cada
 * monografía, y la aplicación lo muestra bajo el título, pero no
 * llegaba al HTML. Aquí se imprime tal cual, sin cambiar una palabra;
 * si pasa de unas 70 palabras se corta entre oraciones, para que la
 * respuesta citable quede en el primer párrafo y el resto siga abajo.
 */
export function parrafosDeResumen(resumen, maximo = 70) {
  const texto = String(resumen || '').trim();
  if (!texto) return [];
  const palabras = (s) => s.trim().split(/\s+/).filter(Boolean).length;
  if (palabras(texto) <= maximo) return [texto];
  const oraciones = texto.match(/[^.]+\.(?:\s|$)|[^.]+$/g) || [texto];
  const primero = [];
  let n = 0;
  let i = 0;
  for (; i < oraciones.length; i++) {
    const siguiente = n + palabras(oraciones[i]);
    if (primero.length && siguiente > maximo) break;
    primero.push(oraciones[i]);
    n = siguiente;
  }
  const resto = oraciones.slice(i).join('').trim();
  return resto ? [primero.join('').trim(), resto] : [primero.join('').trim()];
}

const DIA = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
/** «2026-11-12» → «12 de noviembre de 2026». */
export function fechaLarga(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
  if (!m) return '';
  return `${Number(m[3])} de ${DIA[Number(m[2]) - 1]} de ${m[1]}`;
}

/**
 * El texto de la ficha interactiva, en HTML plano (23-dic-2026).
 *
 * La ficha de la aplicación responde a lo que el profesional elige;
 * Google y los asistentes de IA no eligen nada, así que aquí va todo
 * su contenido escrito, con sus citas. Sin esto, el rediseño sumaría
 * más de mil palabras que el buscador nunca vería.
 */
export function htmlDeFichaInteractiva(datos) {
  if (!datos) return '';
  const p = [];
  const lista = (titulo, filas) => filas.length
    ? `<h3>${esc(titulo)}</h3><ul>${filas.map((x) => `<li>${x}</li>`).join('')}</ul>` : '';

  if (datos.reloj?.tramos?.length) {
    p.push(`<h3>Qué ocurre, hora a hora</h3>${datos.reloj.tramos
      .map((x) => `<p><strong>${esc(x.titulo)}:</strong> ${conCitas(x.texto)}</p>`).join('')}`);
  }
  if (datos.umbral?.tramos?.length) {
    p.push(`<h3>${esc(datos.umbral.pregunta)}</h3><p>${conCitas(datos.umbral.nota)}</p>${datos.umbral.tramos
      .map((x) => `<p><strong>${esc(x.titulo)}:</strong> ${conCitas(x.texto)}</p>`).join('')}`);
  }
  if (datos.dosis?.situaciones?.length) {
    p.push(`<h3>${esc(datos.dosis.titulo)}</h3><p>${conCitas(datos.dosis.subtitulo)}</p>`);
    p.push(`<table><tbody>${datos.dosis.situaciones.flatMap((s) => s.campos
      .map((c) => `<tr><th>${esc(s.t)}</th><td>${esc(c.l)}</td><td>${conCitas(`${c.v} ${c.u}`)}</td></tr>`)).join('')}</tbody></table>`);
    p.push(`<ul>${(datos.dosis.avisos || []).map((a) => `<li>${conCitas(a)}</li>`).join('')}</ul>`);
  }
  if (datos.tecnica?.pasos?.length) {
    p.push(`<h3>${esc(datos.tecnica.titulo)}</h3><ol>${datos.tecnica.pasos
      .map((x) => `<li><strong>${esc(x.t)}.</strong> ${conCitas(x.d)}</li>`).join('')}</ol>`);
  }
  if (datos.cuerpo?.puntos?.length) {
    p.push(lista(datos.cuerpo.titulo, datos.cuerpo.puntos
      .map((x) => `<strong>${esc(x.t)}</strong> (${esc(x.k)}): ${conCitas(x.d)}`)));
    p.push(`<p><strong>Embarazo:</strong> ${conCitas(datos.cuerpo.embarazo)}</p>`);
    p.push(`<p><strong>Lactancia:</strong> ${conCitas(datos.cuerpo.lactancia)}</p>`);
  }
  if (datos.interacciones?.lista?.length) {
    p.push(lista(datos.interacciones.titulo, datos.interacciones.lista
      .map((x) => `<strong>${esc(x.t)}</strong> (${esc(x.s)}): ${esc(x.e)}. ${conCitas(x.q)}`)));
  }
  if (datos.mostrador) {
    p.push(`<h3>${esc(datos.mostrador.titulo)}</h3><p>${conCitas(datos.mostrador.subtitulo)}</p>`);
    p.push(`<ul>${(datos.mostrador.minnesota || []).map((m) => `<li><strong>${esc(m.t)}:</strong> ${conCitas(m.d)}</li>`).join('')}</ul>`);
    p.push(`<h4>Situaciones de práctica</h4>${(datos.mostrador.casos || []).map((c) => {
      const buena = c.opciones.find((o) => o.ok);
      return `<p><strong>${esc(c.q)}</strong> ${esc(buena ? `${buena.t}.` : '')} ${conCitas(c.explica)}</p>`;
    }).join('')}`);
    if (datos.mostrador.entrevista) {
      p.push(lista(datos.mostrador.entrevista.titulo, (datos.mostrador.entrevista.puntos || []).map(esc)));
    }
  }
  if (datos.ciencia) {
    const c = datos.ciencia;
    p.push(`<h3>${esc(c.titulo)}</h3>`);
    if (c.estructura?.partes?.length) {
      p.push(`<h4>Estructura (${esc(c.estructura.formula)})</h4><ul>${c.estructura.partes
        .map((x) => `<li><strong>${esc(x.t)}:</strong> ${conCitas(x.d)}</li>`).join('')}</ul>`);
    }
    if (c.mecanismo) {
      p.push(`<h4>Mecanismo</h4><p>${esc((c.mecanismo.pasos || []).join(' → '))}</p><p>${conCitas(c.mecanismo.texto)}</p>`);
    }
    if (c.cinetica?.length) {
      p.push(`<h4>Farmacocinética</h4><table><tbody>${c.cinetica
        .map(([k, v]) => `<tr><th>${esc(k)}</th><td>${conCitas(v)}</td></tr>`).join('')}</tbody></table>`);
    }
    if (c.evidencia) {
      p.push(`<h4>${esc(c.evidencia.titulo)}</h4><p>${conCitas(c.evidencia.texto)}</p><ul>${(c.evidencia.barras || [])
        .map((b) => `<li>${esc(b.t)}: ${esc(b.v)}</li>`).join('')}</ul>`);
    }
    if (c.regulatorio?.length) {
      p.push(`<h4>Situación regulatoria</h4><table><tbody>${c.regulatorio
        .map(([k, v]) => `<tr><th>${esc(k)}</th><td>${conCitas(v)}</td></tr>`).join('')}</tbody></table>`);
    }
  }
  if (datos.prueba) {
    const buena = datos.prueba.opciones.find((o) => o.ok);
    p.push(`<h3>${esc(datos.prueba.titulo)}</h3><p><strong>${esc(datos.prueba.pregunta)}</strong> ${esc(buena ? buena.t : '')}. ${conCitas(datos.prueba.acierto)}</p>`);
  }
  return `<section id="ficha-interactiva"><h2>La ficha en uso</h2>${p.join('')}</section>`;
}

/**
 * El artículo para pacientes del mismo medicamento («<x>-para-que-sirve»), si
 * la monografía lo enlaza. Las dos páginas responden a búsquedas distintas
 * (profesional y paciente): se señalan arriba la una a la otra para que
 * Google y la persona sepan cuál es cuál (24-dic-2026).
 */
export function articuloParaPacientes(pagina) {
  const ruta = `/articulos/${pagina?.slug}-para-que-sirve`;
  const enlace = (pagina?.enlaces || []).find(([, u]) => u === ruta);
  return enlace ? { titulo: enlace[0], url: ruta } : null;
}

export function htmlDePagina(pagina, { hijos = [], enlaces = [], clases = null, casosHtml = '', interactiva = null } = {}) {
  const partes = [];
  const secciones = partesDe(pagina).flatMap((x) => x.secciones);
  for (const parrafo of parrafosDeResumen(pagina.resumen)) partes.push(`<p>${conCitas(parrafo)}</p>`);
  if (pagina.actualizado) {
    const pacientes = articuloParaPacientes(pagina);
    partes.push(`<p>Información para profesionales de la salud · Actualizado el <time datetime="${esc(pagina.actualizado)}">${esc(fechaLarga(pagina.actualizado))}</time>${pacientes ? ` · Para pacientes: <a href="${esc(pacientes.url)}">${esc(pacientes.titulo)}</a>` : ''}</p>`);
  }
  if (pagina.datosClave?.length) {
    partes.push(`<table><tbody>${pagina.datosClave.map(([k, v]) => `<tr><th>${conCitas(k)}</th><td>${conCitas(v)}</td></tr>`).join('')}</tbody></table>`);
  }
  partes.push(`<nav aria-label="Contenido"><ol>${secciones.map((s) => `<li><a href="#${esc(s.id)}">${esc(s.titulo)}</a></li>`).join('')}</ol></nav>`);
  // Las monografías con ficha interactiva traen su texto aquí, para
  // que Google y los asistentes de IA lean lo que la página muestra.
  if (interactiva) partes.push(htmlDeFichaInteractiva(interactiva));
  for (const s of secciones) {
    partes.push(`<section id="${esc(s.id)}"><h2>${esc(s.titulo)}</h2>${(s.bloques || []).map(htmlDeBloque).join('')}</section>`);
  }
  if (hijos.length) {
    partes.push(`<section id="monografias"><h2>Monografías del grupo</h2><ul>${hijos.map((h) => `<li><a href="/vademecum/${esc(h.slug)}">${esc(h.nombre)}</a>: ${esc(h.resumenCorto || '')}</li>`).join('')}</ul></section>`);
  }
  if (clases) partes.push(htmlDeClases(clases));
  if (casosHtml) partes.push(casosHtml);
  if (enlaces.length) {
    partes.push(`<section><h2>Para seguir leyendo</h2><ul>${enlaces.map(([t, u]) => `<li><a href="${esc(u)}">${esc(t)}</a></li>`).join('')}</ul></section>`);
  }
  // La aplicación enlaza cada referencia a su fuente (CIMA, DailyMed,
  // PubMed, INVIMA); el HTML las escribía como texto plano, así que
  // ninguna de las 167 páginas enlazaba una fuente oficial.
  partes.push(`<section id="referencias"><h2>Referencias</h2><ol>${(pagina.referencias || []).map((r, i) => {
    const texto = esc(r.texto);
    const url = esc(r.url || '');
    // La cita Vancouver ya termina en «Disponible en: <url>»: se enlaza
    // esa misma dirección en lugar de repetirla.
    const cuerpo = !url ? texto
      : texto.includes(url) ? texto.replace(url, `<a href="${url}" rel="noopener" target="_blank">${url}</a>`)
      : `${texto} <a href="${url}" rel="noopener" target="_blank">${url}</a>`;
    return `<li id="ref-${i + 1}">${cuerpo}</li>`;
  }).join('')}</ol></section>`);
  partes.push('<p>Información para profesionales de la salud, basada en las fichas técnicas y la literatura citada. No reemplaza la ficha técnica vigente ni el criterio clínico.</p>');
  return partes.join('');
}

/**
 * Datos estructurados del vademécum.
 *
 * 30-nov-2026, Search Console: en schema.org «Drug» también es un
 * Product, y Google marcaba cada medicamento como fragmento de producto
 * no válido (sin offers, review ni aggregateRating) y como ficha de
 * comerciante sin imagen ni precio. Edvanta no vende medicamentos: cada
 * monografía va como Substance con additionalType Drug, y el grupo como
 * DrugClass sin la lista de Drug (las monografías se enlazan en el HTML).
 */
export const TIPO_DRUG = 'https://schema.org/Drug';

export function jsonLdDePagina(pagina, { hijos = [] } = {}) {
  const url = `${SITIO}/vademecum/${pagina.slug}`;
  if (pagina.tipo === 'grupo') {
    return {
      '@context': 'https://schema.org',
      '@type': 'DrugClass',
      name: pagina.nombre,
      description: pagina.seo.descripcion,
      url,
      ...(hijos.length ? { relatedLink: hijos.map((h) => `${SITIO}/vademecum/${h.slug}`) } : {}),
    };
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'Substance',
    additionalType: TIPO_DRUG,
    name: pagina.nombre,
    ...(pagina.marcas?.length ? { alternateName: pagina.marcas } : {}),
    description: pagina.seo.descripcion,
    url,
    ...(pagina.atc ? { code: { '@type': 'MedicalCode', codeValue: pagina.atc, codingSystem: 'ATC' } } : {}),
  };
}
