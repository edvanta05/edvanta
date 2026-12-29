/**
 * Cursos de otras plataformas (tabla `courses`: Edutin, Coursera, Udemy…).
 * Edvanta solo los recomienda: aquí se corrige su ficha y, con permiso
 * comercial, sus enlaces. Su contenido es de la plataforma, su precio se
 * muestra tal como lo dio y su dirección (slug) no se toca.
 */
import { audit } from '../audit.js';
import { many, one, whereBuilder } from '../db.js';
import { badRequest, bool, forbidden, notFound, oneOf, pageResult, paging, str, strList } from '../http.js';
import { exigir } from './permisos.js';

const NIVELES = ['beginner', 'intermediate', 'advanced', 'mixed', 'unknown'];

/** Son del sitio, no de un curso asignado: con alcance por curso no se ven. */
function exigirSitio(studio) {
  if (studio.cursos) throw forbidden('Tu rol en Studio solo cubre los cursos que tienes asignados.');
}

const VISTA = `id, title AS titulo, slug, provider AS plataforma, short_description AS resumen, full_description AS descripcion, category AS categoria, professional_area AS area, language AS idioma, level AS nivel,
  duration AS duracion, institution AS institucion, instructor, image_url AS imagen, skills AS habilidades, learning_outcomes AS resultados, requirements AS requisitos,
  featured AS destacado, active AS activo, affiliate_url AS "enlaceAfiliado", original_url AS "enlaceOriginal", current_price AS precio, currency AS moneda, price_type AS "tipoDePrecio", updated_at AS "actualizadoEn"`;
const arreglar = (c) => ({ ...c, precio: c.precio === null ? null : Number(c.precio) });

export async function listarExternos(db, query, studio) {
  exigirSitio(studio);
  const p = paging(query, { defaultSize: 25, maxSize: 100 });
  // Los propios también tienen fila en esta tabla, pero se editan en el aula.
  const w = whereBuilder(["provider IN ('edutin', 'coursera', 'udemy')"]);
  if (query.plataforma) w.and(`provider = ${w.param(String(query.plataforma))}`);
  if (query.enlace === 'sin') w.and("COALESCE(btrim(affiliate_url), '') = ''");
  if (query.activo) w.and(`active = ${w.param(query.activo === 'si')}`);
  if (query.q) w.and(`title ILIKE ${w.param(`%${String(query.q).slice(0, 120).replace(/[\\%_]/g, '\\$&')}%`)}`);
  const { n } = await one(db, `SELECT count(*)::int AS n FROM courses ${w.sql}`, w.params);
  const filas = await many(db, `SELECT ${VISTA} FROM courses ${w.sql} ORDER BY title, id LIMIT ${w.param(p.size)} OFFSET ${w.param(p.offset)}`, w.params);
  return pageResult(filas.map(arreglar), n, p);
}

export async function obtenerExterno(db, id, studio) {
  exigirSitio(studio);
  const c = await one(db, `SELECT ${VISTA} FROM courses WHERE id = $1 AND provider IN ('edutin', 'coursera', 'udemy')`, [id]);
  if (!c) throw notFound('No encontramos ese curso externo.');
  return arreglar(c);
}

const enlace = (v, campo, nombre) => {
  const t = str(v, campo, nombre, { max: 2048, optional: true });
  if (!t) return null;
  let u; try { u = new URL(t); } catch { u = null; }
  if (u?.protocol !== 'https:') throw badRequest(`${nombre} debe empezar por https://.`, { field: campo });
  return t;
};
const texto = (max, nombre) => (v, campo) => str(v, campo, nombre, { max, optional: true });
const varios = (nombre) => (v, campo) => strList(v, campo, nombre, { maxItems: 20, maxLength: 300 });
const FICHA = {
  titulo: ['title', (v, c) => str(v, c, 'El título', { max: 300 })], resumen: ['short_description', texto(600, 'El resumen')], descripcion: ['full_description', texto(8000, 'La descripción')],
  categoria: ['category', texto(120, 'La categoría')], area: ['professional_area', texto(120, 'El área')], idioma: ['language', texto(40, 'El idioma')],
  nivel: ['level', (v, c) => oneOf(v, c, 'El nivel', NIVELES, { optional: true })], duracion: ['duration', texto(120, 'La duración')], institucion: ['institution', texto(200, 'La institución')], instructor: ['instructor', texto(200, 'Quien enseña')],
  habilidades: ['skills', varios('Las habilidades')], resultados: ['learning_outcomes', varios('Los resultados')], requisitos: ['requirements', varios('Los requisitos')],
};
const COMERCIAL = {
  enlaceAfiliado: ['affiliate_url', (v, c) => enlace(v, c, 'El enlace de afiliado')], enlaceOriginal: ['original_url', (v, c) => enlace(v, c, 'El enlace del curso')],
  destacado: ['featured', (v, c) => bool(v, c, 'Destacado')], activo: ['active', (v, c) => bool(v, c, 'Visible en el sitio')],
};

export async function editarExterno(db, id, body, { studio, actor, ip, now = new Date() }) {
  exigir(studio, 'contenido.editar');
  const antes = await obtenerExterno(db, id, studio);
  const cambia = (k) => body[k] !== undefined && JSON.stringify(body[k] ?? null) !== JSON.stringify(antes[k] ?? null);
  const comerciales = Object.keys(COMERCIAL).filter(cambia);
  if (comerciales.length) exigir(studio, 'contenido.comercial');
  const campos = [...Object.keys(FICHA).filter(cambia), ...comerciales];
  // La ficha está en el sitio y se ve al guardar: no hay borrador que revisar.
  if (campos.length) exigir(studio, 'contenido.publicar');
  if (!campos.length) return antes;
  const valores = campos.map((k) => { const [, leer] = FICHA[k] || COMERCIAL[k]; return leer(body[k], k); });
  await db.query(`UPDATE courses SET ${campos.map((k, i) => `${(FICHA[k] || COMERCIAL[k])[0]} = $${i + 3}`).join(', ')}, updated_at = $2, editado_en_studio = $2 WHERE id = $1`, [id, now, ...valores]);
  await audit(db, {
    actor, ip, action: 'studio.curso_externo', entityType: 'curso_externo', entityId: id, summary: `Curso externo «${antes.titulo}»: ${campos.join(', ')}.`,
    before: Object.fromEntries(campos.map((k) => [k, antes[k]])), after: Object.fromEntries(campos.map((k, i) => [k, valores[i]])),
  });
  return obtenerExterno(db, id, studio);
}
