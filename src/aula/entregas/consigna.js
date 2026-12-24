/**
 * La consigna de una actividad, en el orden en que se lee:
 * introducción (sin título), caso de estudio, instrucciones y apoyo.
 *
 * Los textos guardados traen secciones de plantilla que repiten lo que la
 * página ya muestra (rúbrica, peso, modalidad) o que no le sirven a quien
 * estudia (nivel de Bloom). Aquí se ordenan y se depuran al mostrarlos; lo
 * que escribió el docente no se modifica.
 */

const sinTildes = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const plano = (h) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const clave = (t) => sinTildes(plano(t)).toLowerCase();

/**
 * «Actividad de la unidad 1 · Marco de calidad» → «Actividad 1. Marco de calidad».
 * Sin número propio se usa el de la unidad.
 */
export function tituloDeActividad(titulo = '', unidad = null) {
  const t = titulo.trim();
  const partes = /^(?:actividad(?: de la unidad)?)\s+(\d+)\s*[·:.–-]\s*(.+)$/i.exec(t);
  if (partes) return `Actividad ${partes[1]}. ${partes[2]}`;
  const proyecto = /^proyecto integrador\s*·\s*(entrega[^:]*):\s*(.+)$/i.exec(t);
  if (proyecto) {
    const [, entrega, nombre] = proyecto;
    return `Proyecto, ${entrega.toLowerCase()}. ${nombre[0].toUpperCase()}${nombre.slice(1)}`;
  }
  return unidad && !/^(actividad|proyecto)\b/i.test(t) ? `Actividad ${unidad}. ${t}` : t;
}

/** Parte un texto en secciones por sus <h2>. Lo que va antes del primero queda sin título. */
export function secciones(html = '') {
  const trozos = String(html || '').split(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
  const out = trozos[0].trim() ? [{ titulo: '', html: trozos[0].trim() }] : [];
  for (let i = 1; i < trozos.length; i += 2) out.push({ titulo: plano(trozos[i]), html: (trozos[i + 1] || '').trim() });
  return out;
}

const SIN_BLOOM = /<(p|li)[^>]*>\s*(?:<strong>)?\s*Nivel(?:es)? de la taxonom[ií]a de Bloom[\s\S]*?<\/\1>/gi;

/** «Proyecto que se desarrolla…» y «Datos simulados» van en negrita al final del caso: pasan a nota. */
const notaDelCaso = (html) => html.replace(/<p>\s*<strong>(Caso ficticio[\s\S]*?)<\/strong>\s*<\/p>/i, '<p><em>$1</em></p>');

const DESTINO = [
  [/^caso de estudio/, 'caso'],
  [/^(instrucciones|que vas a hacer|puntos a resolver)/, 'instrucciones'],
  [/^(para que sirve|el proyecto avanza)/, 'intro'],
  [/^(que entregas|producto esperado)/, 'entregas'],
  [/^tiempo y modalidad/, 'tiempo'],
  [/^rubrica/, 'rubrica'],
  [/^como se evalua/, 'evaluacion'],
];

export function ordenarConsigna(activity) {
  const r = { intro: [], caso: '', instrucciones: '', entregas: '', evaluacion: '', tiempo: '', apoyo: [] };
  const conRubrica = activity.rubric?.criteria?.length > 0;
  const partes = [...secciones(activity.caseHtml), ...secciones(activity.instructionsHtml), ...secciones(activity.supportHtml)];
  const primeraDelCaso = activity.caseHtml && !/<h2/i.test(activity.caseHtml) ? 0 : -1;
  partes.forEach((p, i) => {
    const html = p.html.replace(SIN_BLOOM, '').trim();
    if (!html) return;
    const destino = i === primeraDelCaso ? 'caso' : !p.titulo ? 'instrucciones'
      : DESTINO.find(([re]) => re.test(clave(p.titulo)))?.[1] || 'apoyo';
    if (destino === 'intro') {
      const texto = clave(p.titulo).startsWith('para que sirve');
      r.intro[texto ? 'unshift' : 'push']({ html, objetivos: texto });
    } else if (destino === 'caso') r.caso += notaDelCaso(html);
    else if (destino === 'tiempo') r.tiempo = /Tiempo estimado:\s*([^<.]+)/i.exec(html)?.[1]?.trim() || '';
    else if (destino === 'rubrica') { if (!conRubrica) r.evaluacion += html; } else if (destino === 'evaluacion') { if (!conRubrica) r.evaluacion += html; } else if (destino === 'apoyo') r.apoyo.push({ titulo: p.titulo, html });
    else r[destino] += html;
  });
  return r;
}
