/**
 * Las partes de una clase en el orden en que se escuchan.
 *
 * Una sola lista para las tres formas de estudiar: el guion del audio
 * (scripts/generar-audio-clases.mjs), las marcas de tiempo, el resaltado del
 * párrafo que suena (atributo data-voz de ExperienciaDeClase) y las pantallas
 * de «Ver». Así una parte se llama igual en todas:
 *
 *   bienvenida · objetivo · objetivos · situacion · s1.0 (sección 1, párrafo 0) · i1 (imagen 1) ·
 *   f0 (figura 0) · resumen
 *
 * Las tablas y figuras se cuentan con su texto alternativo, que resume la
 * conclusión en una frase.
 */
import { sinCitas } from './citas-vancouver.js';

export const textoLimpio = (t) => sinCitas(String(t || '')).replaceAll('**', '').replace(/[ \n\t]+/g, ' ').replace(/(\d) %/g, '$1\u00a0%').trim();

export function partesDeClase(d) {
  if (!d?.gancho) return [];
  const situacion = { id: 'situacion', capitulo: d.bienvenida ? 'Empecemos' : 'La situación', titulo: textoLimpio(d.gancho.titulo), texto: textoLimpio(d.gancho.texto) };
  const objetivos = d.objetivos?.length ? [{ id: 'objetivos', capitulo: d.bienvenida ? 'Objetivo' : 'Al terminar podrás', titulo: 'Al terminar podrás', items: d.objetivos.map(textoLimpio) }] : [];
  // Bienvenida → Objetivo → Empecemos. Las clases anteriores abren con la situación.
  const partes = d.bienvenida ? [
    { id: 'bienvenida', capitulo: 'Bienvenida', titulo: 'Bienvenida al curso', texto: textoLimpio(d.bienvenida.texto) },
    ...(d.objetivo ? [{ id: 'objetivo', capitulo: 'Objetivo', titulo: 'Objetivo', texto: textoLimpio(d.objetivo), primera: true }] : []),
    ...objetivos,
    situacion,
  ] : [situacion, ...objetivos];
  (d.secciones || []).forEach((s, i) => {
    const titulo = textoLimpio(s.titulo);
    const comun = { capitulo: titulo, titulo, seccion: i + 1 };
    s.parrafos.forEach((p, j) => partes.push({ id: `s${i + 1}.${j}`, ...comun, texto: textoLimpio(p), primera: j === 0 }));
    (d.ilustraciones || []).forEach((m, n) => { if (m.despuesDe === i + 1) partes.push({ id: `i${n}`, ...comun, imagen: n, texto: textoLimpio(m.pie) }); });
    (d.figuras || []).forEach((f, n) => { if (f.despuesDe === i + 1) partes.push({ id: `f${n}`, ...comun, figura: n, texto: textoLimpio(f.tipo === 'clave' ? `${f.titulo}. ${f.texto || ''}` : f.alt || f.titulo) }); });
  });
  if (d.resumen?.length) partes.push({ id: 'resumen', capitulo: 'En resumen', titulo: 'En resumen', items: d.resumen.map(textoLimpio) });
  return partes;
}

/** ¿Es la apertura de la clase? Ahí no hay lectura que retomar. */
export const esApertura = (id) => ['bienvenida', 'objetivo', 'objetivos', 'situacion'].includes(id);

/** Capítulos para saltar: el primero de cada tema. */
export function capitulosDeClase(partes) {
  return partes.filter((p, i) => i === 0 || p.capitulo !== partes[i - 1].capitulo).map((p) => ({ id: p.id, titulo: p.capitulo }));
}

/** Minutos de lectura a 200 palabras por minuto. */
export function minutosDeLectura(partes) {
  const n = partes.reduce((s, p) => s + [p.texto, ...(p.items || [])].filter(Boolean).join(' ').split(' ').length, 0);
  return Math.max(1, Math.round(n / 200));
}
