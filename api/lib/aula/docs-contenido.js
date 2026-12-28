/**
 * Edvanta Docs · funciones puras sobre el contenido de una clase.
 *
 * Palabras, texto para buscar, huella de los bloques, estados calculados
 * de clases y cursos, avance y plantillas integradas. Nada de esto toca la
 * base de datos: se prueba aparte (api/tests/docs-contenido.test.js).
 * Contrato: docs/docs-edvanta/CONTRATO.md.
 */
import { createHash } from 'node:crypto';
import { stableStringify } from './snapshot.js';

// ── Texto plano ─────────────────────────────────────────────

const ENTITIES = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'" };

/** Texto de un HTML para contar y buscar (no se muestra: no hace falta un parser completo). */
export function textoPlano(html) {
  return String(html || '')
    .replace(/<(script|style|template)\b[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(nbsp|amp|lt|gt|quot|apos|#39);/gi, (_, e) => ENTITIES[e.toLowerCase()] ?? ' ')
    .replace(/&#(\d{1,6});/g, (_, n) => String.fromCodePoint(Math.min(Number(n), 0x10ffff)))
    .replace(/\s+/g, ' ')
    .trim();
}

const WORD = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu;

export function contarPalabras(texto) {
  return (String(texto || '').match(WORD) || []).length;
}

const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const SALTAR = new Set(['url', 'embedUrl', 'fileId', 'id', 'provider', 'videoId', 'hash', 'icono', 'imagen', 'tipo', 'source', 'tone', 'layout', 'size', 'align', 'aspect', 'estiloCitas']);

/** Todas las cadenas de un objeto (experiencias y bloques que no son de texto). */
function cadenas(value, out = [], key = '') {
  if (SALTAR.has(key)) return out;
  if (typeof value === 'string') {
    if (!/^https?:\/\//i.test(value)) out.push(value);
  } else if (Array.isArray(value)) {
    for (const v of value) cadenas(v, out);
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) cadenas(v, out, k);
  }
  return out;
}

/** El texto que se lee en un bloque. */
export function textoDeBloque(type, data) {
  const d = obj(data);
  switch (type) {
    case 'encabezado': return String(d.text || '');
    case 'texto': return textoPlano(d.html);
    case 'destacado': return [d.title, textoPlano(d.html)].filter(Boolean).join(' ');
    case 'html': return [d.title, textoPlano(d.html)].filter(Boolean).join(' ');
    case 'imagen': return String(d.caption || '');
    case 'infografia': return [d.caption, textoPlano(d.longDescriptionHtml)].filter(Boolean).join(' ');
    case 'galeria': return (Array.isArray(d.items) ? d.items : []).map((i) => i?.caption).filter(Boolean).join(' ');
    case 'video':
    case 'audio': return [d.title, textoPlano(d.transcriptHtml)].filter(Boolean).join(' ');
    case 'experiencia': return cadenas(d).map(textoPlano).join(' ');
    default: return [d.title, d.description].filter((t) => typeof t === 'string' && t).join(' ');
  }
}

export function textoDeBloques(bloques = []) {
  return (Array.isArray(bloques) ? bloques : []).map((b) => textoDeBloque(b?.type, b?.data)).filter(Boolean).join(' ');
}

export const palabrasDeBloques = (bloques) => contarPalabras(textoDeBloques(bloques));

/** Minúsculas y sin tildes: así «farmacología» encuentra «Farmacologia». */
export function normalizarBusqueda(texto) {
  return String(texto || '').normalize('NFD').replace(/\p{M}+/gu, '').toLowerCase().replace(/\s+/g, ' ').trim();
}

const MAX_BUSQUEDA = 120_000;

/** Texto guardado para buscar: título y contenido, normalizado. */
export function textoDeBusqueda(titulo, bloques) {
  return normalizarBusqueda(`${titulo || ''} ${textoDeBloques(bloques)}`).slice(0, MAX_BUSQUEDA);
}

/** Un fragmento del texto alrededor de lo buscado (sin cortar palabras). */
export function fragmento(texto, termino, largo = 180) {
  const plano = String(texto || '').replace(/\s+/g, ' ').trim();
  if (!plano) return '';
  const at = normalizarBusqueda(plano).indexOf(normalizarBusqueda(termino));
  if (at < 0 || plano.length <= largo) return plano.slice(0, largo).trim() + (plano.length > largo ? '…' : '');
  let start = Math.max(0, at - Math.floor(largo / 3));
  let end = Math.min(plano.length, start + largo);
  start = Math.max(0, end - largo);
  if (start > 0) start = plano.indexOf(' ', start) + 1 || start;
  if (end < plano.length) end = plano.lastIndexOf(' ', end) > start ? plano.lastIndexOf(' ', end) : end;
  return `${start > 0 ? '…' : ''}${plano.slice(start, end).trim()}${end < plano.length ? '…' : ''}`;
}

// ── Huella de los bloques ───────────────────────────────────

/**
 * Huella de la lista de bloques de una clase (orden incluido). Si la de
 * ahora difiere de la anotada en el último guardado de Docs, los bloques
 * cambiaron fuera de Docs (por ejemplo en el editor de /aula/admin).
 */
export function huellaDeBloques(bloques = []) {
  const forma = (Array.isArray(bloques) ? bloques : []).map((b) => [
    b.id ?? null, b.type, b.data ?? {}, Boolean(b.allowDownload ?? b.allow_download),
  ]);
  return createHash('sha256').update(stableStringify(forma)).digest('hex');
}

/** Huella solo del contenido (tipo y datos, en orden, sin ids): ¿la clase sigue igual a su plantilla? */
export function huellaDeContenido(bloques = []) {
  const forma = (Array.isArray(bloques) ? bloques : []).map((b) => [b.type, b.data ?? {}]);
  return createHash('sha256').update(stableStringify(forma)).digest('hex');
}

/**
 * Ficha de una clase a partir de sus bloques: cuántos tiene, si ya tiene
 * contenido propio (no es la plantilla intacta), palabras y texto de búsqueda.
 */
export function fichaDeBloques(titulo, bloques = [], huellaPlantilla = null) {
  const lista = Array.isArray(bloques) ? bloques : [];
  const conContenido = lista.length > 0 && (!huellaPlantilla || huellaDeContenido(lista) !== huellaPlantilla);
  return {
    bloques: lista.length,
    conContenido,
    palabras: conContenido ? palabrasDeBloques(lista) : 0,
    busqueda: textoDeBusqueda(titulo, lista),
  };
}

// ── Estados ─────────────────────────────────────────────────

export const ESTADOS_CLASE = ['pendiente', 'borrador', 'en_revision', 'cambios', 'aprobada'];
export const ESTADOS_CURSO = ['por_asignar', 'en_redaccion', 'en_revision', 'cambios', 'aprobado', 'publicado'];

/** Estado visible de una clase: «pendiente» es una clase sin contenido propio. */
export function estadoDeClase({ estado = null, conContenido = false, palabras = 0 } = {}) {
  if (estado && estado !== 'borrador') return estado;
  return conContenido || Number(palabras) > 0 ? 'borrador' : 'pendiente';
}

export function conteoVacio() {
  return { total: 0, pendiente: 0, borrador: 0, en_revision: 0, cambios: 0, aprobada: 0 };
}

/**
 * Estado de producción de un curso (contrato 4.2): publicado › cambios ›
 * aprobado › en_revision › en_redaccion › por_asignar.
 */
export function estadoDeCurso({ publicado = false, clases = conteoVacio(), redactores = 0 } = {}) {
  if (publicado) return 'publicado';
  if (clases.cambios > 0) return 'cambios';
  if (clases.total > 0 && clases.aprobada === clases.total) return 'aprobado';
  if (clases.total > 0 && clases.en_revision > 0 && clases.en_revision + clases.aprobada === clases.total) return 'en_revision';
  if (redactores > 0) return 'en_redaccion';
  return 'por_asignar';
}

/** Cuánto vale cada estado de una clase en el avance de un curso. */
export const PESO_AVANCE = { pendiente: 0, borrador: 50, cambios: 50, en_revision: 75, aprobada: 100 };

/** Avance de 0 a 100: un curso publicado está completo; si no, el promedio de sus clases. */
export function avanceDeCurso({ publicado = false, clases = conteoVacio() } = {}) {
  if (publicado) return 100;
  if (!clases.total) return 0;
  const suma = Object.entries(PESO_AVANCE).reduce((s, [estado, peso]) => s + (clases[estado] || 0) * peso, 0);
  return Math.round(suma / clases.total);
}

/** Expresión SQL del estado de una clase (dc = aula_docs_clases, puede faltar la fila). */
export const SQL_ESTADO_CLASE = (dc = 'dc') => `(CASE
  WHEN ${dc}.estado IN ('en_revision', 'cambios', 'aprobada') THEN ${dc}.estado
  WHEN COALESCE(${dc}.con_contenido, FALSE) OR COALESCE(${dc}.palabras, 0) > 0 THEN 'borrador'
  ELSE 'pendiente' END)`;

export const PRIORIDADES = { alta: 1, media: 2, baja: 3 };

// ── Plantillas integradas ───────────────────────────────────
// Solo bloques de texto. {{clase}} y {{curso}} se reemplazan al crear la clase.

const h = (text, level = 2) => ({ type: 'encabezado', data: { text, level } });
const t = (html) => ({ type: 'texto', data: { html } });
const r = (tone, title, html) => ({ type: 'destacado', data: { tone, title, html } });

const REFERENCIAS = t('<ol><li>Apellido A, Apellido B. Título del artículo o de la guía. Revista u organización. Año;volumen(número):páginas. Disponible en: https://…</li><li>Agrega una referencia por cada fuente que citaste en la clase, en el orden en que aparecen.</li></ol>');

export const PLANTILLAS_INTEGRADAS = [
  {
    id: 'clase-edvanta',
    nombre: 'Clase Edvanta',
    descripcion: 'La estructura de las clases del Aula: bienvenida, objetivo, un caso para empezar, conceptos clave, la lectura por secciones, ejemplo resuelto, errores frecuentes, resumen y referencias.',
    bloques: [
      r('info', 'Bienvenida', '<p>Te damos la bienvenida a «{{clase}}», una clase del curso «{{curso}}». Cuenta en dos o tres frases de qué trata la clase y qué conviene tener a mano para aprovecharla.</p>'),
      h('Objetivo'),
      t('<p>Escribe en una o dos frases para qué sirve esta clase en el trabajo real. Por ejemplo: «Al terminar, sabrás reconocer… y decidir…».</p><p><strong>Al terminar podrás:</strong></p><ul><li>Un resultado con un verbo que se pueda observar: identificar, explicar, calcular, decidir.</li><li>Un segundo resultado.</li><li>Un tercer resultado.</li></ul>'),
      h('Empecemos'),
      t('<p>Plantea un caso verosímil en pocas líneas: quién, dónde y qué problema aparece. Termina con la pregunta que la clase va a responder.</p>'),
      h('Conceptos clave'),
      t('<ul><li><strong>Concepto 1:</strong> definición breve, con su fuente [1].</li><li><strong>Concepto 2:</strong> definición breve, con su fuente [2].</li><li><strong>Concepto 3:</strong> definición breve, con su fuente [3].</li></ul>'),
      h('La clase en texto'),
      h('Primera idea', 3),
      t('<p>Desarrolla una sola idea por sección, en párrafos cortos que se entiendan también al escucharlos. Cita cada dato con un número entre corchetes [1] que corresponda a las referencias del final.</p>'),
      h('Segunda idea', 3),
      t('<p>Sigue con la siguiente idea. Si un dato se entiende mejor en una tabla, un esquema o una imagen, agrégalo justo aquí, con su leyenda y su fuente.</p>'),
      r('importante', 'Para recordar', '<p>La alerta o el dato que nadie debería olvidar de esta clase.</p>'),
      h('Ejemplo resuelto'),
      t('<ol><li>Presenta la situación.</li><li>Muestra el razonamiento paso a paso.</li><li>Cierra con la decisión y explica por qué es la correcta.</li></ol>'),
      h('Errores frecuentes'),
      t('<ul><li><strong>Error:</strong> lo que suele hacerse mal. <strong>Corrección:</strong> cómo hacerlo bien.</li><li><strong>Error:</strong> … <strong>Corrección:</strong> …</li><li><strong>Error:</strong> … <strong>Corrección:</strong> …</li></ul>'),
      r('consejo', 'Resumen', '<ul><li>La idea principal de la clase.</li><li>La segunda idea que hay que llevarse.</li><li>La tercera idea, o el siguiente paso para practicar.</li></ul>'),
      h('Referencias'),
      REFERENCIAS,
    ],
  },
  {
    id: 'clase-practica',
    nombre: 'Clase práctica',
    descripcion: 'Para enseñar un procedimiento o una habilidad: qué se necesita, el paso a paso, cómo verificar que quedó bien y una práctica con pista.',
    bloques: [
      r('info', 'En esta clase', '<p>En «{{clase}}» vas a practicar… Al terminar podrás hacerlo sin ayuda y comprobar que quedó bien.</p>'),
      h('Antes de empezar'),
      t('<ul><li>Lo que necesitas saber de las clases anteriores de «{{curso}}».</li><li>Materiales, formatos o herramientas.</li><li>Tiempo aproximado.</li></ul>'),
      h('Paso a paso'),
      t('<ol><li><strong>Paso 1.</strong> Qué hacer y cómo saber que está bien hecho.</li><li><strong>Paso 2.</strong> Qué hacer y cómo saber que está bien hecho.</li><li><strong>Paso 3.</strong> Qué hacer y cómo saber que está bien hecho.</li></ol>'),
      r('advertencia', 'Cuidado', '<p>El error que más se comete en este procedimiento y cómo evitarlo.</p>'),
      h('Cómo verificar que quedó bien'),
      t('<ul data-type="taskList"><li data-type="taskItem" data-checked="false"><label><input type="checkbox"><span></span></label><div><p>Un criterio que se pueda comprobar.</p></div></li><li data-type="taskItem" data-checked="false"><label><input type="checkbox"><span></span></label><div><p>Otro criterio que se pueda comprobar.</p></div></li></ul>'),
      h('Practica'),
      t('<p>Propón un ejercicio parecido al del paso a paso, con menos ayuda.</p><details><summary>Ver una pista</summary><div data-type="details-content"><p>Escribe aquí la pista para quien se atasque.</p></div></details>'),
      r('consejo', 'Resumen', '<ul><li>Lo esencial del procedimiento.</li><li>El punto en el que más hay que fijarse.</li></ul>'),
      h('Referencias'),
      REFERENCIAS,
    ],
  },
  {
    id: 'clase-caso',
    nombre: 'Caso para analizar',
    descripcion: 'Para aprender a decidir: el caso, sus datos, preguntas para analizar, el razonamiento, la decisión y lo que deja el caso.',
    bloques: [
      r('info', 'El caso', '<p>Presenta a la persona o la situación de «{{clase}}»: quién es, dónde ocurre y qué pasa. Usa datos verosímiles y anónimos.</p>'),
      h('Datos del caso'),
      t('<table><tbody><tr><th>Dato</th><th>Qué sabemos</th></tr><tr><td>Contexto</td><td>…</td></tr><tr><td>Antecedentes</td><td>…</td></tr><tr><td>Lo que se observa o se reporta</td><td>…</td></tr></tbody></table>'),
      h('Preguntas para analizar'),
      t('<ol><li>¿Cuál es el problema principal?</li><li>¿Qué información falta y dónde la buscarías?</li><li>¿Qué harías primero y por qué?</li></ol>'),
      h('Análisis'),
      t('<p>Explica cómo razonaría una persona con experiencia, paso a paso y con sus fuentes [1].</p>'),
      r('importante', 'La decisión', '<p>Qué se decidió, por qué es la mejor opción y qué hay que vigilar después.</p>'),
      h('Lo que nos deja este caso'),
      t('<ul><li>Una enseñanza para aplicar en «{{curso}}».</li><li>Una señal de alerta para reconocer a tiempo.</li></ul>'),
      h('Referencias'),
      REFERENCIAS,
    ],
  },
];

const escapar = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Bloques de una plantilla con {{clase}} y {{curso}} reemplazados (en HTML, escapados). */
export function aplicarPlantilla(bloques = [], { clase = '', curso = '' } = {}) {
  const plano = (s) => String(s ?? '').replace(/\{\{\s*clase\s*\}\}/g, clase).replace(/\{\{\s*curso\s*\}\}/g, curso);
  const html = (s) => String(s ?? '').replace(/\{\{\s*clase\s*\}\}/g, escapar(clase)).replace(/\{\{\s*curso\s*\}\}/g, escapar(curso));
  return bloques.map((b) => {
    const d = { ...obj(b.data) };
    if (typeof d.text === 'string') d.text = plano(d.text).slice(0, 200);
    if (typeof d.title === 'string') d.title = plano(d.title).slice(0, 200);
    if (typeof d.html === 'string') d.html = html(d.html);
    return { type: b.type, data: d };
  });
}
