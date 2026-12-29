/**
 * Relaciones de un contenido con otras páginas del sitio (tabla
 * aula_studio_relaciones). Entran en lo público al publicar: cambiarlas en
 * algo ya aprobado lo devuelve a borrador, como cualquier otro cambio.
 */
import { audit } from '../../audit.js';
import { badRequest, conflict, oneOf, str } from '../../http.js';
import { cargar } from '../contenidos.js';
import { VUELVE_A_BORRADOR } from '../estados.js';
import { exigir } from '../permisos.js';
import { enlazadoDesde, RELACIONES, relacionesDe } from './relacionesPublicas.js';

const PROHIBIDO = /[\s<>"'\\]|^\/\//;

/** `cargar` aplica el alcance por curso: con cursos asignados, lo del sitio no se abre. */
export async function leerRelaciones(db, id, studio) {
  const c = await cargar(db, id, studio);
  return { relaciones: await relacionesDe(db, id), desde: await enlazadoDesde(db, c.ruta), tipos: RELACIONES };
}

export async function guardarRelaciones(db, id, body, { studio, actor, ip, now = new Date() }) {
  exigir(studio, 'contenido.editar');
  if (!Array.isArray(body.relaciones) || body.relaciones.length > 60) throw badRequest('Un contenido admite como máximo 60 relaciones.', { field: 'relaciones' });
  const vistas = new Set();
  const lista = [];
  for (const [i, r] of body.relaciones.entries()) {
    const relacion = oneOf(r?.relacion, `relaciones.${i}.relacion`, 'El tipo de relación', Object.keys(RELACIONES));
    const etiqueta = str(r.etiqueta, `relaciones.${i}.etiqueta`, 'El nombre de la relación', { max: 200 });
    const destino = str(r.destino, `relaciones.${i}.destino`, 'La dirección', { max: 300 }).replace(/^https:\/\/(www\.)?edvanta\.co(?=\/)/i, '');
    if (!destino.startsWith('/') || PROHIBIDO.test(destino)) throw badRequest(`«${etiqueta}» debe apuntar a una página de Edvanta que empiece por «/».`, { field: `relaciones.${i}.destino` });
    if (vistas.has(`${relacion} ${destino}`)) continue;
    vistas.add(`${relacion} ${destino}`);
    lista.push({ relacion, etiqueta, destino });
  }
  return db.tx(async (tx) => {
    const c = await cargar(tx, id, studio, { bloquear: true });
    if (c.estado === 'archivado') throw conflict('Este contenido está archivado. Restáuralo para editarlo.');
    if (lista.some((r) => r.destino === c.ruta)) throw badRequest('Un contenido no se relaciona consigo mismo.', { field: 'relaciones' });
    const antes = await relacionesDe(tx, id);
    if (JSON.stringify(antes) === JSON.stringify(lista)) return { relaciones: lista, estado: c.estado, sinCambios: true };
    await tx.query('DELETE FROM aula_studio_relaciones WHERE contenido_id = $1', [id]);
    for (const [i, r] of lista.entries()) await tx.query('INSERT INTO aula_studio_relaciones (contenido_id, relacion, etiqueta, destino, orden) VALUES ($1, $2, $3, $4, $5)', [id, r.relacion, r.etiqueta, r.destino, i]);
    const estado = VUELVE_A_BORRADOR.has(c.estado) ? 'borrador' : c.estado;
    if (estado !== c.estado) {
      await tx.query("UPDATE aula_studio_contenidos SET estado = 'borrador', programado_para = NULL, updated_at = $2 WHERE id = $1", [id, now]);
      await tx.query("INSERT INTO aula_studio_eventos (contenido_id, tipo, de_estado, a_estado, comentario, actor_id, actor_email, created_at) VALUES ($1, 'estado', $2, 'borrador', 'Cambiaron sus relaciones.', $3, $4, $5)", [id, c.estado, actor.id, actor.email, now]);
    }
    await audit(tx, { actor, ip, action: 'studio.relaciones', entityType: 'studio', entityId: id, summary: `Relaciones de «${c.titulo}»: ${lista.length}.`, before: antes, after: lista });
    return { relaciones: lista, estado };
  });
}
