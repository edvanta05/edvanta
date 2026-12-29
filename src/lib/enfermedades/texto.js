/**
 * Texto de las páginas de /enfermedades con citas [n] y enlaces internos
 * [texto](/ruta). Lo usan la página, el HTML estático y los datos
 * estructurados. El formato está en docs/CALIDAD-CONTENIDO-SALUD.md.
 */
const MARCAS = /\[(\d{1,2})\](?!\()|\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/** «Se toma así [1]» → [{ texto }, { cita: 1 }]; los enlaces, { texto, ruta }. */
export function partesDeTexto(texto) {
  const t = String(texto ?? '');
  const partes = [];
  let desde = 0;
  for (const m of t.matchAll(MARCAS)) {
    if (m.index > desde) partes.push({ texto: t.slice(desde, m.index) });
    partes.push(m[1] ? { cita: Number(m[1]) } : { texto: m[2], ruta: m[3] });
    desde = m.index + m[0].length;
  }
  if (desde < t.length) partes.push({ texto: t.slice(desde) });
  return partes;
}

/** Texto corrido, para los datos estructurados y los libros. */
export const sinMarcas = (texto) => String(texto ?? '')
  .replace(/\s*\[\d{1,2}\](?!\()/g, '')
  .replace(/\[([^\]]+)\]\(\/[^)\s]*\)/g, '$1');

export const TITULOS_ENFERMEDAD = {
  causes: 'Causas frecuentes',
  symptoms: 'Síntomas más comunes',
  diagnosis: '¿Cómo se diagnostica?',
  treatment: 'Tratamiento',
  followUp: 'Importancia del seguimiento médico',
  commonMistakes: 'Errores frecuentes que cometen los pacientes',
};
export const titulosDe = (enf) => ({ ...TITULOS_ENFERMEDAD, ...(enf?.titulos || {}) });

/**
 * La página con su texto curado. Sin revisión anotada se queda el texto
 * anterior: así, subir una versión nueva no publica nada que Karla no
 * haya leído, y la fecha de revisión nunca cubre un texto distinto.
 */
export function conTextoCurado(base, curada, revision) {
  if (!curada || !revision?.reviewedAt) return base;
  const { cambios: _interno, ...visible } = curada;
  return { ...base, ...visible, seo: { ...base.seo, ...curada.seo }, ...revision };
}

/** Una comunidad con sus señales de alarma y su herramienta revisadas. La misma regla de conTextoCurado. */
export function comunidadConCurado(base, curada, revision) {
  if (!curada || !revision?.reviewedAt) return base;
  const { alarma, noEs, herramienta, fuentes } = curada;
  // La herramienta también sale dentro de los artículos, donde no está la lista de fuentes: va sin [n].
  const limpia = herramienta && JSON.parse(JSON.stringify(herramienta), (_, v) => (typeof v === 'string' ? sinMarcas(v) : v));
  return { ...base, alarma, fuentes, ...(noEs ? { noEs } : {}), ...(limpia ? { herramienta: { ...base.herramienta, ...limpia } } : {}), ...revision };
}
