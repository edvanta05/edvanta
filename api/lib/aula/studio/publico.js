/** Lo que Studio publica, para el sitio. Solo lectura y sin datos internos. */
import { many, one } from '../db.js';
import { TIPOS } from './tipos.js';

/** Guías, landings, recursos y casos comparten /p/<slug>: ahí manda la dirección y no el tipo. */
const porRuta = (db, ruta) => one(db, 'SELECT v.publico, c.publicado_en, c.slug, c.ruta FROM aula_studio_contenidos c JOIN aula_studio_versiones v ON v.id = c.version_publicada_id WHERE c.ruta = $1', [ruta]);

export const publicadoDe = async (db, tipo, slug) => (tipo === 'p' && /^[a-z0-9/-]{1,200}$/.test(slug) ? porRuta(db, `/p/${slug}`) : TIPOS[tipo] && tipo !== 'clase' && /^[a-z0-9/-]{1,200}$/.test(slug)
  ? (await one(db, `SELECT v.publico, c.publicado_en, c.slug, c.ruta FROM aula_studio_contenidos c JOIN aula_studio_versiones v ON v.id = c.version_publicada_id WHERE c.tipo = $1 AND c.slug = $2`, [tipo, slug])) : null);

/** Para listados y para el prerender del sitio. */
export const indicePublico = (db, { tipo = null } = {}) => many(db, `SELECT c.tipo, c.formato, c.slug, c.ruta, v.titulo, c.categoria, c.origen, c.publicado_en AS "publicadoEn", v.publico->>'resumen' AS resumen, v.publico->'portada' AS portada, v.publico->'seo' AS seo
  FROM aula_studio_contenidos c JOIN aula_studio_versiones v ON v.id = c.version_publicada_id
  WHERE c.tipo <> 'clase' AND ($1::text IS NULL OR c.tipo = $1) ORDER BY c.publicado_en DESC LIMIT 5000`, [tipo]);
export const redirecciones = (db) => many(db, 'SELECT desde, hacia FROM aula_studio_redirecciones ORDER BY desde');
