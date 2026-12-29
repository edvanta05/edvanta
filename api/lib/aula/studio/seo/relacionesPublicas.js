/** Lectura de relaciones, sin depender del motor (el motor la usa al publicar). */
import { many } from '../../db.js';

export const RELACIONES = {
  medicamento: 'Medicamentos', grupo_terapeutico: 'Grupos farmacológicos', patologia: 'Patologías', articulo: 'Artículos', guia: 'Guías',
  caso_clinico: 'Casos clínicos', curso: 'Cursos', clase: 'Clases', comunidad: 'Comunidades', herramienta: 'Herramientas',
};
const POR_TIPO = { articulo: 'articulo', monografia: 'medicamento', comunidad: 'comunidad', caso_clinico: 'caso_clinico', guia: 'guia', herramienta: 'herramienta' };

export const relacionesDe = (db, id) => many(db, 'SELECT relacion, etiqueta, destino FROM aula_studio_relaciones WHERE contenido_id = $1 ORDER BY orden, id', [id]);

/** Publicados que apuntan a esta página: la relación se lee en los dos sentidos. */
export async function enlazadoDesde(db, ruta) {
  if (!ruta) return [];
  const filas = await many(db, `SELECT c.tipo, v.titulo, c.ruta FROM aula_studio_contenidos c JOIN aula_studio_versiones v ON v.id = c.version_publicada_id
    WHERE c.ruta IS NOT NULL AND c.ruta <> $1 AND v.publico->'relaciones' @> jsonb_build_array(jsonb_build_object('destino', $1::text)) ORDER BY v.titulo LIMIT 24`, [ruta]);
  return filas.filter((f) => POR_TIPO[f.tipo]).map((f) => ({ relacion: POR_TIPO[f.tipo], etiqueta: f.titulo, destino: f.ruta }));
}

const palabras = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-z]+/).filter((p) => p.length > 1);
/**
 * Fecha de la última revisión científica, solo si quien la hizo en Studio es
 * la persona que el contenido nombra como revisora. Que otra persona apruebe
 * una errata no cambia la fecha de la revisión que se muestra al público.
 */
export async function fechaDeRevision(db, c) {
  const nombrada = palabras(c.datos?.revisor);
  if (!nombrada.length || !c.revisado_cientifico_en || !c.revisor_cientifico_id) return null;
  const [u] = await many(db, 'SELECT first_name, last_name FROM aula_users WHERE id = $1', [c.revisor_cientifico_id]);
  const quien = palabras(`${u?.first_name || ''} ${u?.last_name || ''}`);
  return quien.length > 1 && quien.every((p) => nombrada.includes(p)) ? c.revisado_cientifico_en : null;
}
