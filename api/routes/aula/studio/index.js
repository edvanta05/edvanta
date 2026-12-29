/**
 * API de Edvanta Studio (/api/aula/studio). Usa la sesión del aula; cada
 * ruta comprueba su permiso en el servidor (lib/aula/studio/permisos.js).
 */
import express from 'express';
import { audit } from '../../../lib/aula/audit.js';
import { many, one } from '../../../lib/aula/db.js';
import { badRequest, id as idField, notFound, oneOf, route, str } from '../../../lib/aula/http.js';
import {
  abrirClase, cambiarEstado, cambiarSlug, comentar, comparar, crear, duplicar, guardar, historial, importar, indice, listar, listarVersiones, obtener,
  obtenerVersion, programar, publicar, restaurar, traerDelAula,
} from '../../../lib/aula/studio/contenidos.js';
import {
  arbolDeCurso, cambiarEstructura, editarCurso, listarCertificaciones, listarClases, listarCursos, listarEscuelas, listarUnidades, publicarCurso, revisarCurso,
} from '../../../lib/aula/studio/cursos.js';
import { editarExterno, listarExternos, obtenerExterno } from '../../../lib/aula/studio/externos.js';
import { ESTADOS } from '../../../lib/aula/studio/estados.js';
import { FORMATOS } from '../../../lib/aula/studio/formatos.js';
import { archivarMedio, crearMedio, editarMedio, listarMedios } from '../../../lib/aula/studio/medios.js';
import { conPermiso, exigirStudio, PERMISOS, PERMISOS_DE_ROL, ROLES } from '../../../lib/aula/studio/permisos.js';
import { tablero } from '../../../lib/aula/studio/tablero.js';
import { TIPOS } from '../../../lib/aula/studio/tipos.js';
import { actorOf } from '../middleware.js';
import ia from './ia.js';
import preguntas from './preguntas.js';
import referencias from './referencias.js';
import seo from './seo.js';

const ctx = (req) => ({ studio: req.studio, actor: actorOf(req), ip: req.aula.ip, now: req.aula.now });
const param = (req, n = 'id') => idField(req.params[n], n, 'El identificador');

export function studioRouter(deps) {
  const router = express.Router();
  router.use(exigirStudio);

  router.get('/yo', (req, res) => res.json({
    roles: req.studio.roles.map((r) => ({ rol: r, nombre: ROLES[r] })), permisos: [...req.studio.permisos], cursos: req.studio.cursos,
    estados: ESTADOS, tipos: Object.fromEntries(Object.entries(TIPOS).map(([k, t]) => [k, { nombre: t.nombre, plural: t.plural, formato: t.formato, creable: Boolean(t.ruta) }])),
  }));
  router.get('/tablero', route(async (req, res) => res.json(await tablero(req.aula.db, req.studio))));

  // ── Contenidos ──────────────────────────────────────────────
  router.get('/contenidos', route(async (req, res) => res.json(await listar(req.aula.db, req.query, req.studio))));
  router.post('/contenidos', route(async (req, res) => { const r = await crear(req.aula.db, req.body || {}, ctx(req)); res.status(201).json({ id: r.id }); }));
  router.post('/contenidos/importar', route(async (req, res) => res.status(201).json(await importar(req.aula.db, req.body || {}, ctx(req)))));
  router.post('/clases/:id/abrir', route(async (req, res) => res.json({ id: await abrirClase(req.aula.db, param(req), ctx(req)) })));
  router.get('/contenidos/indice', route(async (req, res) => res.json({ contenidos: await indice(req.aula.db, String(req.query.tipo || ''), req.studio) })));
  router.get('/contenidos/:id', route(async (req, res) => res.json(await obtener(req.aula.db, param(req), req.studio))));
  router.put('/contenidos/:id', route(async (req, res) => res.json(await guardar(req.aula.db, param(req), req.body || {}, ctx(req)))));
  router.post('/contenidos/:id/duplicar', route(async (req, res) => { const r = await duplicar(req.aula.db, param(req), ctx(req)); res.status(201).json({ id: r.id }); }));
  router.post('/contenidos/:id/estado', route(async (req, res) => res.json(await cambiarEstado(req.aula.db, param(req), req.body || {}, ctx(req)))));
  router.post('/contenidos/:id/publicar', route(async (req, res) => res.json(await publicar(req.aula.db, param(req), req.body || {}, ctx(req)))));
  router.post('/contenidos/:id/programar', route(async (req, res) => res.json(await programar(req.aula.db, param(req), req.body?.programadoPara, ctx(req)))));
  router.post('/contenidos/:id/direccion', route(async (req, res) => res.json(await cambiarSlug(req.aula.db, param(req), req.body?.slug, ctx(req)))));
  router.post('/contenidos/:id/traer-del-aula', conPermiso('contenido.editar'), route(async (req, res) => res.json({ id: await traerDelAula(req.aula.db, param(req), ctx(req)) })));
  router.get('/contenidos/:id/versiones', route(async (req, res) => res.json({ versiones: await listarVersiones(req.aula.db, param(req), req.studio) })));
  router.get('/contenidos/:id/versiones/:n', route(async (req, res) => res.json(await obtenerVersion(req.aula.db, param(req), param(req, 'n'), req.studio))));
  router.get('/contenidos/:id/comparar', route(async (req, res) => res.json(await comparar(req.aula.db, param(req), String(req.query.a || ''), String(req.query.b || 'borrador'), req.studio))));
  router.post('/contenidos/:id/restaurar', conPermiso('contenido.editar'), route(async (req, res) => res.json(await restaurar(req.aula.db, param(req), Number(req.body?.numero) || 0, ctx(req)))));
  router.get('/contenidos/:id/historial', route(async (req, res) => res.json({ eventos: await historial(req.aula.db, param(req), req.studio) })));
  router.post('/contenidos/:id/comentarios', route(async (req, res) => { await comentar(req.aula.db, param(req), req.body?.comentario, ctx(req)); res.status(201).json({ ok: true }); }));

  // ── Cursos ──────────────────────────────────────────────────
  router.get('/cursos', route(async (req, res) => res.json({ cursos: await listarCursos(req.aula.db, req.query, req.studio) })));
  router.get('/cursos/:id', route(async (req, res) => res.json(await arbolDeCurso(req.aula.db, param(req), req.studio))));
  router.post('/cursos/:id/estructura', route(async (req, res) => res.json(await cambiarEstructura(req.aula.db, param(req), req.body || {}, ctx(req)))));

  router.put('/cursos/:id', route(async (req, res) => res.json(await editarCurso(req.aula.db, param(req), req.body || {}, ctx(req)))));
  router.get('/cursos/:id/publicar', route(async (req, res) => res.json(await revisarCurso(req.aula.db, param(req), req.studio))));
  router.post('/cursos/:id/publicar', route(async (req, res) => res.json(await publicarCurso(req.aula.db, param(req), req.body || {}, ctx(req)))));
  router.get('/escuelas', route(async (req, res) => res.json({ escuelas: await listarEscuelas(req.aula.db, req.studio) })));
  router.get('/unidades', route(async (req, res) => res.json(await listarUnidades(req.aula.db, req.query, req.studio))));
  router.get('/clases', route(async (req, res) => res.json(await listarClases(req.aula.db, req.query, req.studio))));
  router.get('/certificaciones', route(async (req, res) => res.json(await listarCertificaciones(req.aula.db, req.query, req.studio))));
  router.get('/externos', route(async (req, res) => res.json(await listarExternos(req.aula.db, req.query, req.studio))));
  router.get('/externos/:id', route(async (req, res) => res.json(await obtenerExterno(req.aula.db, param(req), req.studio))));
  router.put('/externos/:id', route(async (req, res) => res.json(await editarExterno(req.aula.db, param(req), req.body || {}, ctx(req)))));

  // ── Biblioteca multimedia ───────────────────────────────────
  router.get('/medios', route(async (req, res) => res.json(await listarMedios(req.aula.db, req.query))));
  router.post('/medios', conPermiso('medios.editar'), route(async (req, res) => res.status(201).json(await crearMedio(req.aula.db, req.body || {}, ctx(req)))));
  router.put('/medios/:id', conPermiso('medios.editar'), route(async (req, res) => res.json(await editarMedio(req.aula.db, param(req), req.body || {}, ctx(req)))));
  router.delete('/medios/:id', conPermiso('medios.editar'), route(async (req, res) => { await archivarMedio(req.aula.db, param(req), ctx(req)); res.json({ ok: true }); }));

  // ── Plantillas y componentes ────────────────────────────────
  router.get('/plantillas', route(async (req, res) => res.json({
    plantillas: await many(req.aula.db, `SELECT id, clase, tipo, nombre, descripcion, datos, updated_at AS "actualizadaEn" FROM aula_studio_plantillas
      WHERE archivada_en IS NULL AND ($1::text IS NULL OR clase = $1) AND ($2::text IS NULL OR tipo = $2) ORDER BY nombre`, [req.query.clase || null, req.query.tipo || null]),
  })));
  const leerPlantilla = (b) => {
    const clase = oneOf(b.clase, 'clase', 'La clase', ['plantilla', 'componente']);
    const tipo = clase === 'componente' ? 'documento' : oneOf(b.tipo, 'tipo', 'El tipo', Object.keys(TIPOS));
    const formato = clase === 'componente' ? 'documento' : TIPOS[tipo].formato;
    if (formato === 'ficha') throw badRequest('Las páginas con diseño propio no usan plantillas.');
    const crudo = formato === 'clase' ? { ...b.datos, title: b.datos?.title || b.nombre, bloques: (b.datos?.bloques || []).map((x) => ({ ...x, id: null })) } : b.datos;
    const datos = FORMATOS[formato].leer(crudo || {}, {});
    if (clase === 'componente' && datos.bloques.some((x) => x.tipo === 'componente')) throw badRequest('Un componente no puede contener otro componente.');
    return { clase, tipo, datos: clase === 'componente' ? { v: 1, bloques: datos.bloques } : datos, nombre: str(b.nombre, 'nombre', 'El nombre', { max: 160 }), descripcion: str(b.descripcion, 'descripcion', 'La descripción', { max: 500, optional: true }) };
  };
  router.post('/plantillas', conPermiso('plantillas.editar'), route(async (req, res) => {
    const p = leerPlantilla(req.body || {});
    const r = await one(req.aula.db, 'INSERT INTO aula_studio_plantillas (clase, tipo, nombre, descripcion, datos, creada_por, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $7) RETURNING id', [p.clase, p.tipo, p.nombre, p.descripcion, JSON.stringify(p.datos), req.aula.user.id, req.aula.now]);
    await audit(req.aula.db, { actor: actorOf(req), ip: req.aula.ip, action: 'studio.plantilla', entityType: 'studio', entityId: r.id, summary: `${p.clase === 'componente' ? 'Componente' : 'Plantilla'} «${p.nombre}» guardada.` });
    res.status(201).json(r);
  }));
  router.put('/plantillas/:id', conPermiso('plantillas.editar'), route(async (req, res) => {
    const p = leerPlantilla(req.body || {});
    const r = await one(req.aula.db, 'UPDATE aula_studio_plantillas SET nombre = $2, descripcion = $3, datos = $4, updated_at = $5 WHERE id = $1 AND clase = $6 AND tipo = $7 AND archivada_en IS NULL RETURNING id', [param(req), p.nombre, p.descripcion, JSON.stringify(p.datos), req.aula.now, p.clase, p.tipo]);
    if (!r) throw notFound('No encontramos esa plantilla.');
    res.json(r);
  }));
  router.delete('/plantillas/:id', conPermiso('plantillas.editar'), route(async (req, res) => {
    await req.aula.db.query('UPDATE aula_studio_plantillas SET archivada_en = $2 WHERE id = $1', [param(req), req.aula.now]);
    res.json({ ok: true });
  }));

  // ── SEO: redirecciones ──────────────────────────────────────
  router.get('/redirecciones', route(async (req, res) => res.json({ redirecciones: await many(req.aula.db, 'SELECT desde, hacia, created_at AS "creadaEn" FROM aula_studio_redirecciones ORDER BY created_at DESC') })));

  // ── Permisos ────────────────────────────────────────────────
  router.get('/permisos', conPermiso('permisos.administrar'), route(async (req, res) => res.json({
    roles: Object.entries(ROLES).map(([rol, nombre]) => ({ rol, nombre, permisos: PERMISOS_DE_ROL[rol], asignable: rol !== 'superadministrador' })), permisos: PERMISOS,
    personas: await many(req.aula.db, `SELECT u.id, u.email, btrim(concat_ws(' ', u.first_name, u.last_name)) AS nombre, u.role AS "rolAula", p.roles, p.cursos, p.updated_at AS "actualizadoEn"
      FROM aula_users u LEFT JOIN aula_studio_permisos p ON p.user_id = u.id WHERE u.deleted_at IS NULL AND (u.role = 'admin' OR p.user_id IS NOT NULL) ORDER BY u.role, nombre`),
  })));
  router.put('/permisos', conPermiso('permisos.administrar'), route(async (req, res) => {
    const { db, user, now, ip } = req.aula;
    const email = str(req.body?.email, 'email', 'El correo', { max: 254 }).toLowerCase();
    const u = await one(db, "SELECT id, role, email FROM aula_users WHERE lower(email) = $1 AND deleted_at IS NULL AND status = 'active'", [email]);
    if (!u) throw notFound('No hay una cuenta activa con ese correo. La persona debe registrarse primero en el aula.');
    if (u.role === 'admin') throw badRequest('Quien administra el aula ya tiene todos los permisos.');
    const roles = [...new Set((Array.isArray(req.body.roles) ? req.body.roles : []).filter((r) => ROLES[r] && r !== 'superadministrador'))];
    const cursos = Array.isArray(req.body.cursos) && req.body.cursos.length ? req.body.cursos.map((c) => idField(c, 'cursos', 'El curso')) : null;
    const antes = await one(db, 'SELECT roles, cursos FROM aula_studio_permisos WHERE user_id = $1', [u.id]);
    if (roles.length) {
      await db.query(`INSERT INTO aula_studio_permisos (user_id, roles, cursos, otorgado_por, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $5)
        ON CONFLICT (user_id) DO UPDATE SET roles = EXCLUDED.roles, cursos = EXCLUDED.cursos, otorgado_por = EXCLUDED.otorgado_por, updated_at = EXCLUDED.updated_at`, [u.id, roles, cursos, user.id, now]);
    } else await db.query('DELETE FROM aula_studio_permisos WHERE user_id = $1', [u.id]);
    await audit(db, { actor: actorOf(req), ip, action: 'studio.permisos', entityType: 'usuario', entityId: u.id, summary: roles.length ? `Roles de Studio de ${u.email}: ${roles.map((r) => ROLES[r]).join(', ')}.` : `${u.email} ya no tiene acceso a Studio.`, before: antes, after: { roles, cursos } });
    res.json({ ok: true });
  }));
  router.get('/auditoria', conPermiso('permisos.administrar'), route(async (req, res) => res.json({
    eventos: await many(req.aula.db, "SELECT id, actor_email AS autor, action AS accion, summary AS resumen, reason AS motivo, created_at AS fecha FROM aula_audit_log WHERE action LIKE 'studio.%' ORDER BY id DESC LIMIT 200"),
  })));

  for (const [ruta, montar] of Object.entries(MODULOS)) router.use(ruta, montar(deps));
  return router;
}

/** Módulos con su propio archivo: referencias, agentes de IA, preguntas y enlaces. */
const MODULOS = { '/referencias': referencias, '/ia': ia, '/preguntas': preguntas, '/seo': seo };
