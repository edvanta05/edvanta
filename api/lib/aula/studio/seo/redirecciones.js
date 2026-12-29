/** Direcciones movidas: una sola redirección, nunca cadenas ni círculos. */
import { audit } from '../../audit.js';
import { one } from '../../db.js';
import { badRequest, conflict, notFound, str } from '../../http.js';

const RUTA = /^\/[a-z0-9][a-z0-9/_-]*$/i;
const leer = (v, campo, nombre) => {
  const r = str(v, campo, nombre, { max: 300 }).replace(/^https:\/\/(www\.)?edvanta\.co(?=\/)/i, '').replace(/\/+$/, '');
  if (!RUTA.test(r) || r.includes('//')) throw badRequest(`${nombre} debe ser una página de Edvanta, como /articulos/mi-articulo.`, { field: campo });
  return r;
};

export async function crearRedireccion(db, body, { actor, ip, now = new Date() }) {
  const desde = leer(body.desde, 'desde', 'La dirección antigua');
  let hacia = leer(body.hacia, 'hacia', 'La dirección nueva');
  if (/^\/(studio|aula|api|admin)(\/|$)/.test(desde)) throw badRequest('Esa dirección es de la aplicación y no se redirige.', { field: 'desde' });
  return db.tx(async (tx) => {
    const viva = await one(tx, 'SELECT titulo FROM aula_studio_contenidos WHERE ruta = $1 AND version_publicada_id IS NOT NULL', [desde]);
    if (viva) throw conflict(`En ${desde} está publicado «${viva.titulo}». Archívalo o cambia su dirección antes de redirigirla.`, { field: 'desde' });
    if (await one(tx, 'SELECT 1 FROM aula_studio_redirecciones WHERE desde = $1', [desde])) throw conflict('Esa dirección ya redirige a otra. Quita primero la redirección anterior.', { field: 'desde' });
    const siguiente = await one(tx, 'SELECT hacia FROM aula_studio_redirecciones WHERE desde = $1', [hacia]);
    if (siguiente) hacia = siguiente.hacia;
    if (hacia === desde) throw badRequest('Las dos direcciones terminan en el mismo lugar.', { field: 'hacia' });
    await tx.query('UPDATE aula_studio_redirecciones SET hacia = $2 WHERE hacia = $1', [desde, hacia]);
    await tx.query('INSERT INTO aula_studio_redirecciones (desde, hacia, creada_por, created_at) VALUES ($1, $2, $3, $4)', [desde, hacia, actor.id, now]);
    await audit(tx, { actor, ip, action: 'studio.redireccion', entityType: 'studio', summary: `Redirección: ${desde} → ${hacia}.` });
    return { desde, hacia };
  });
}

export async function borrarRedireccion(db, desde, { actor, ip }) {
  const r = await one(db, 'DELETE FROM aula_studio_redirecciones WHERE desde = $1 RETURNING hacia', [String(desde || '')]);
  if (!r) throw notFound('Esa redirección ya no existe.');
  await audit(db, { actor, ip, action: 'studio.redireccion', entityType: 'studio', summary: `Se quitó la redirección ${desde} → ${r.hacia}.` });
}
