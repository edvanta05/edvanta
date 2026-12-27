/**
 * Salas de estudio: grupos por tema con tres canales de chat, preguntas
 * lanzadas al grupo, sesiones de estudio y archivos.
 *
 * La lista de salas la ve cualquiera con sesión. Lo que pasa dentro
 * (mensajes, archivos, integrantes) solo lo ven sus miembros y quien
 * administra.
 */
import { many, one } from './db.js';
import { badRequest, bogotaDayStart, date, forbidden, id as idField, int, notFound, oneOf, str, strList } from './http.js';
import { AREAS, AUTOR, autorDe, enlaceSeguro, limite, lunesDe, sinDatosPersonales } from './comunidad.js';
import { notifyMany } from './notify.js';

export const AREAS_DE_SALA = ['farmacia-clinica', 'calidad', 'regulatorio', 'habilidades-blandas'];
const CANALES = ['general', 'casos', 'dudas'];
export const RETO_SEMANAL = 6;
// Solo servicios de videollamada conocidos: el enlace lo abre todo el grupo.
const VIDEO = ['meet.google.com', 'zoom.us', 'teams.microsoft.com', 'teams.live.com', 'meet.jit.si'];

const IMAGEN_DEL_AREA = {
  'farmacia-clinica': '/img/fotos/farmacia-clinica-quimica-farmaceutica-800.webp',
  calidad: '/img/escuelas/calidad.webp',
  regulatorio: '/img/escuelas/regulatorios.webp',
  'habilidades-blandas': '/img/escuelas/habilidades-blandas.webp',
};

const vistaSala = (s) => ({
  id: s.id,
  // Con la clave, la pantalla busca el contenido de estudio de la sala.
  clave: s.clave || null,
  nombre: s.nombre,
  descripcion: s.descripcion || '',
  area: s.area,
  areaNombre: AREAS[s.area],
  imagen: s.imagen || IMAGEN_DEL_AREA[s.area],
  integrantes: s.integrantes,
  soyMiembro: Boolean(s.mi_rol),
  soyAnfitrion: s.mi_rol === 'anfitrion',
  misAportes: s.mis_aportes || 0,
  reto: RETO_SEMANAL,
  // Movimiento de la sala: lo que ayuda a elegir una que esté viva.
  mensajes7: s.mensajes7 || 0,
  ultimoMensaje: s.ultimo_mensaje || null,
});

const SELECT_SALA = `
  SELECT s.*, mi.rol AS mi_rol,
         (SELECT count(*)::int FROM aula_sala_miembros m WHERE m.sala_id = s.id) AS integrantes,
         (SELECT count(*)::int FROM aula_sala_mensajes x
           WHERE x.sala_id = s.id AND x.user_id = $1 AND x.retirado_at IS NULL AND x.created_at >= $2) AS mis_aportes,
         (SELECT count(*)::int FROM aula_sala_mensajes x
           WHERE x.sala_id = s.id AND x.retirado_at IS NULL AND x.created_at >= now() - interval '7 days') AS mensajes7,
         (SELECT max(x.created_at) FROM aula_sala_mensajes x WHERE x.sala_id = s.id AND x.retirado_at IS NULL) AS ultimo_mensaje
    FROM aula_salas s
    LEFT JOIN aula_sala_miembros mi ON mi.sala_id = s.id AND mi.user_id = $1`;

export async function listarSalas(db, user, { area } = {}, now = new Date()) {
  const params = [user.id, bogotaDayStart(lunesDe(now))];
  let filtro = '';
  if (area) {
    params.push(oneOf(area, 'area', 'El área', AREAS_DE_SALA));
    filtro = `AND s.area = $${params.length}`;
  }
  const filas = await many(
    db,
    `${SELECT_SALA} WHERE s.archivada_at IS NULL ${filtro} ORDER BY (mi.rol IS NOT NULL) DESC, s.id LIMIT 120`,
    params,
  );
  return filas.map(vistaSala);
}

async function salaAbierta(db, salaId) {
  const s = await one(db, 'SELECT * FROM aula_salas WHERE id = $1 AND archivada_at IS NULL', [salaId]);
  if (!s) throw notFound('Esta sala ya no está disponible.');
  return s;
}

/** Miembro de la sala o administración. Si no, se invita a unirse. */
export async function miembro(db, user, salaId) {
  const sala = await salaAbierta(db, salaId);
  const m = await one(db, 'SELECT rol FROM aula_sala_miembros WHERE sala_id = $1 AND user_id = $2', [salaId, user.id]);
  if (!m && user.role !== 'admin') throw forbidden('Únete a la sala para participar en ella.');
  return { sala, rol: m?.rol || null, manda: m?.rol === 'anfitrion' || user.role === 'admin' };
}

export async function crearSala(db, user, datos = {}, now = new Date()) {
  const nombre = sinDatosPersonales(str(datos.nombre, 'nombre', 'El nombre de la sala', { min: 3, max: 80 }), 'nombre');
  const area = oneOf(datos.area, 'area', 'El área', AREAS_DE_SALA);
  const descripcion = sinDatosPersonales(str(datos.descripcion, 'descripcion', 'La descripción', { max: 240, optional: true }), 'descripcion');
  const { n } = await one(db, 'SELECT count(*)::int AS n FROM aula_salas WHERE creada_por = $1 AND archivada_at IS NULL', [user.id]);
  if (n >= 5) throw badRequest('Puedes tener hasta cinco salas abiertas. Archiva una para crear otra.');
  const igual = await one(db, 'SELECT id FROM aula_salas WHERE lower(nombre) = lower($1) AND archivada_at IS NULL', [nombre]);
  if (igual) throw badRequest('Ya existe una sala con ese nombre. Únete a ella o elige otro.', { field: 'nombre' });
  const id = await db.tx(async (tx) => {
    const s = await one(
      tx,
      'INSERT INTO aula_salas (nombre, descripcion, area, creada_por, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $5) RETURNING id',
      [nombre, descripcion, area, user.id, now],
    );
    await tx.query(`INSERT INTO aula_sala_miembros (sala_id, user_id, rol, created_at) VALUES ($1, $2, 'anfitrion', $3)`, [s.id, user.id, now]);
    return s.id;
  });
  return { id };
}

export async function unirse(db, user, salaId, now) {
  await salaAbierta(db, salaId);
  await db.query('INSERT INTO aula_sala_miembros (sala_id, user_id, created_at) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING', [salaId, user.id, now]);
}

/** Al salir quien la creó, hereda el miembro más antiguo; nadie se queda sin anfitrión. */
export async function salir(db, user, salaId) {
  await db.tx(async (tx) => {
    const m = await one(tx, 'DELETE FROM aula_sala_miembros WHERE sala_id = $1 AND user_id = $2 RETURNING rol', [salaId, user.id]);
    if (m?.rol !== 'anfitrion') return;
    await tx.query(
      `UPDATE aula_sala_miembros SET rol = 'anfitrion' WHERE sala_id = $1 AND user_id =
         (SELECT user_id FROM aula_sala_miembros WHERE sala_id = $1 ORDER BY created_at, user_id LIMIT 1)`,
      [salaId],
    );
  });
}

export async function editarSala(db, user, salaId, datos = {}, now = new Date()) {
  const { sala, manda } = await miembro(db, user, salaId);
  if (!manda) throw forbidden('Solo quien organiza la sala puede cambiarla.');
  const trae = (k) => Object.prototype.hasOwnProperty.call(datos, k);
  const meta = trae('meta') ? sinDatosPersonales(str(datos.meta, 'meta', 'La meta', { max: 160, optional: true }), 'meta') : sala.meta;
  const descripcion = trae('descripcion')
    ? sinDatosPersonales(str(datos.descripcion, 'descripcion', 'La descripción', { max: 240, optional: true }), 'descripcion') : sala.descripcion;
  const archivar = datos.archivar === true;
  // Las salas que abre Edvanta no las cierra un miembro.
  if (archivar && sala.clave && user.role !== 'admin') throw forbidden('Esta sala la administra Edvanta.');
  await db.query(
    'UPDATE aula_salas SET meta = $2, descripcion = $3, archivada_at = $4, updated_at = $5 WHERE id = $1',
    [salaId, meta, descripcion, archivar ? now : null, now],
  );
}

export async function verSala(db, user, salaId, now = new Date()) {
  const { sala, manda } = await miembro(db, user, salaId);
  const row = await one(db, `${SELECT_SALA} WHERE s.id = $3`, [user.id, bogotaDayStart(lunesDe(now)), salaId]);
  const [gente, sesiones, archivos] = await Promise.all([
    many(
      db,
      `SELECT m.rol, ${AUTOR()} FROM aula_sala_miembros m JOIN aula_users u ON u.id = m.user_id
         LEFT JOIN aula_perfiles p ON p.user_id = u.id
        WHERE m.sala_id = $1 AND u.deleted_at IS NULL ORDER BY (m.rol = 'anfitrion') DESC, m.created_at LIMIT 60`,
      [salaId],
    ),
    many(
      db,
      `SELECT s.*, (SELECT count(*)::int FROM aula_sala_asistentes a WHERE a.sesion_id = s.id) AS confirmados,
              EXISTS (SELECT 1 FROM aula_sala_asistentes a WHERE a.sesion_id = s.id AND a.user_id = $2) AS voy
         FROM aula_sala_sesiones s
        WHERE s.sala_id = $1 AND s.cancelada_at IS NULL AND s.inicia_at + make_interval(mins => s.minutos) > $3
        ORDER BY s.inicia_at LIMIT 5`,
      [salaId, user.id, now],
    ),
    many(
      db,
      `SELECT a.id, a.file_id, a.user_id, f.original_name, f.extension, f.size_bytes, a.created_at
         FROM aula_sala_archivos a JOIN aula_files f ON f.id = a.file_id AND f.deleted_at IS NULL AND f.status = 'listo'
        WHERE a.sala_id = $1 AND a.retirado_at IS NULL ORDER BY a.id DESC LIMIT 40`,
      [salaId],
    ),
  ]);
  return {
    ...vistaSala(row),
    meta: sala.meta || '',
    puedoOrganizar: manda,
    esDeEdvanta: Boolean(sala.clave),
    miembros: gente.map((g) => ({ ...autorDe(g, user.id), anfitrion: g.rol === 'anfitrion' })),
    sesiones: sesiones.map((s) => ({
      id: s.id, titulo: s.titulo, iniciaEl: s.inicia_at, minutos: s.minutos, enlace: s.enlace,
      confirmados: s.confirmados, voy: s.voy, puedoCancelar: manda || s.creada_por === user.id,
    })),
    archivos: archivos.map((a) => ({
      id: a.id, fileId: a.file_id, nombre: a.original_name, extension: a.extension, peso: a.size_bytes,
      puedoQuitar: manda || a.user_id === user.id,
    })),
  };
}

// ─── Mensajes ───────────────────────────────────────────────

async function vistaMensajes(db, user, filas) {
  const ids = filas.filter((f) => f.opciones.length).map((f) => f.id);
  const votos = ids.length ? await many(
    db,
    `SELECT mensaje_id, opcion, count(*)::int AS n, bool_or(user_id = $2) AS mio
       FROM aula_sala_respuestas WHERE mensaje_id = ANY($1::bigint[]) GROUP BY mensaje_id, opcion`,
    [ids, user.id],
  ) : [];
  return filas.map((f) => {
    const suyos = votos.filter((v) => v.mensaje_id === f.id);
    const mia = suyos.find((v) => v.mio)?.opcion ?? null;
    // La respuesta correcta solo viaja cuando ya se respondió (o a su autor).
    const veCorrecta = mia !== null || f.user_id === user.id;
    return {
      id: f.id,
      cuerpo: f.cuerpo,
      creadoEl: f.created_at,
      autor: autorDe(f, user.id),
      pregunta: f.opciones.length ? {
        opciones: f.opciones.map((texto, k) => ({ texto, n: veCorrecta ? (suyos.find((v) => v.opcion === k)?.n || 0) : null })),
        miRespuesta: mia,
        correcta: veCorrecta ? f.correcta : null,
        respuestas: suyos.reduce((s, v) => s + v.n, 0),
      } : null,
    };
  });
}

const SELECT_MENSAJE = `SELECT x.id, x.user_id, x.cuerpo, x.opciones, x.correcta, x.created_at, ${AUTOR()}
  FROM aula_sala_mensajes x JOIN aula_users u ON u.id = x.user_id LEFT JOIN aula_perfiles p ON p.user_id = u.id`;

/** Los últimos, los nuevos desde uno, o los anteriores a uno. */
export async function mensajes(db, user, salaId, { canal, despues, antes } = {}) {
  await miembro(db, user, salaId);
  const c = oneOf(canal || 'general', 'canal', 'El canal', CANALES);
  const params = [salaId, c];
  let extra = '';
  let orden = 'DESC';
  if (despues !== undefined && despues !== '') {
    params.push(int(despues, 'despues', 'La posición', { min: 0 }));
    extra = 'AND x.id > $3';
    orden = 'ASC';
  } else if (antes) {
    params.push(idField(antes, 'antes', 'La posición'));
    extra = 'AND x.id < $3';
  }
  const filas = await many(
    db,
    `${SELECT_MENSAJE} WHERE x.sala_id = $1 AND x.canal = $2 AND x.retirado_at IS NULL ${extra} ORDER BY x.id ${orden} LIMIT 50`,
    params,
  );
  if (orden === 'DESC') filas.reverse();
  return { items: await vistaMensajes(db, user, filas), hayMas: orden === 'DESC' && filas.length === 50 };
}

export async function escribir(db, user, salaId, datos = {}, now = new Date()) {
  await miembro(db, user, salaId);
  const canal = oneOf(datos.canal || 'general', 'canal', 'El canal', CANALES);
  const cuerpo = sinDatosPersonales(str(datos.cuerpo, 'cuerpo', 'El mensaje', { max: 1500 }));
  let opciones = [];
  let correcta = null;
  if (datos.opciones !== undefined) {
    opciones = strList(datos.opciones, 'opciones', 'Las opciones', { maxItems: 4, maxLength: 120 });
    // Si se descartó alguna (vacía o repetida), la correcta ya no apuntaría a la misma.
    if (opciones.length < 2 || opciones.length !== datos.opciones.length) {
      throw badRequest('Escribe entre dos y cuatro opciones, todas distintas y sin dejar ninguna vacía.', { field: 'opciones' });
    }
    opciones.forEach((o) => sinDatosPersonales(o, 'opciones'));
    correcta = int(datos.correcta, 'correcta', 'La respuesta correcta', { min: 0, max: opciones.length - 1 });
  }
  await limite(db, 'aula_sala_mensajes', user.id, { max: 40, minutos: 10, now });
  const { id } = await one(
    db,
    `INSERT INTO aula_sala_mensajes (sala_id, canal, user_id, cuerpo, opciones, correcta, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
    [salaId, canal, user.id, cuerpo, opciones, correcta, now],
  );
  return mensaje(db, user, id);
}

async function mensaje(db, user, mensajeId) {
  const filas = await many(db, `${SELECT_MENSAJE} WHERE x.id = $1 AND x.retirado_at IS NULL`, [mensajeId]);
  if (!filas.length) throw notFound('Ese mensaje ya no está.');
  return (await vistaMensajes(db, user, filas))[0];
}

/** Se responde una vez: cambiarla después de ver la correcta no vale. */
export async function responderPregunta(db, user, salaId, mensajeId, opcion, now) {
  await miembro(db, user, salaId);
  const m = await one(db, 'SELECT opciones FROM aula_sala_mensajes WHERE id = $1 AND sala_id = $2 AND retirado_at IS NULL', [mensajeId, salaId]);
  if (!m?.opciones.length) throw notFound('Esa pregunta ya no está.');
  const k = int(opcion, 'opcion', 'La respuesta', { min: 0, max: m.opciones.length - 1 });
  await db.query('INSERT INTO aula_sala_respuestas (mensaje_id, user_id, opcion, created_at) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING', [mensajeId, user.id, k, now]);
  return mensaje(db, user, mensajeId);
}

export async function perteneceALaSala(db, salaId, mensajeId) {
  const m = await one(db, 'SELECT id FROM aula_sala_mensajes WHERE id = $1 AND sala_id = $2', [mensajeId, salaId]);
  if (!m) throw notFound('Ese mensaje ya no está.');
}

// ─── Sesiones de estudio ────────────────────────────────────

function enlaceDeVideo(valor) {
  const href = enlaceSeguro(valor);
  if (!href) return null;
  const host = new URL(href).hostname;
  if (!VIDEO.some((v) => host === v || host.endsWith(`.${v}`))) {
    throw badRequest('Usa un enlace de Google Meet, Zoom, Microsoft Teams o Jitsi.', { field: 'enlace' });
  }
  return href;
}

export async function crearSesion(db, user, salaId, datos = {}, now = new Date()) {
  const { sala, manda } = await miembro(db, user, salaId);
  const titulo = sinDatosPersonales(str(datos.titulo, 'titulo', 'El tema de la sesión', { min: 3, max: 120 }), 'titulo');
  const inicia = date(datos.iniciaEl, 'iniciaEl', 'La fecha y la hora');
  const minutos = int(datos.minutos ?? 60, 'minutos', 'La duración', { min: 15, max: 240 });
  if (inicia <= now) throw badRequest('Elige una fecha y una hora que no hayan pasado.', { field: 'iniciaEl' });
  if (inicia.getTime() - now.getTime() > 180 * 86400_000) throw badRequest('Programa la sesión dentro de los próximos seis meses.', { field: 'iniciaEl' });
  const enlace = enlaceDeVideo(datos.enlace);
  const { n } = await one(
    db,
    'SELECT count(*)::int AS n FROM aula_sala_sesiones WHERE sala_id = $1 AND cancelada_at IS NULL AND inicia_at > $2',
    [salaId, now],
  );
  if (n >= 5 && !manda) throw badRequest('La sala ya tiene cinco sesiones programadas.');
  const s = await one(
    db,
    `INSERT INTO aula_sala_sesiones (sala_id, titulo, inicia_at, minutos, enlace, creada_por, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
    [salaId, titulo, inicia, minutos, enlace, user.id, now],
  );
  await db.query('INSERT INTO aula_sala_asistentes (sesion_id, user_id, created_at) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING', [s.id, user.id, now]);
  const otros = await many(db, 'SELECT user_id FROM aula_sala_miembros WHERE sala_id = $1 AND user_id <> $2 LIMIT 500', [salaId, user.id]);
  await notifyMany(db, otros.map((o) => o.user_id), {
    type: 'sala_sesion', title: `Nueva sesión en ${sala.nombre}`, body: titulo, link: `/aula/salas/${salaId}`, dedupeKey: `sala-sesion-${s.id}`, now,
  });
  return { id: s.id };
}

const sesionDe = async (db, salaId, sesionId) => {
  const s = await one(db, 'SELECT * FROM aula_sala_sesiones WHERE id = $1 AND sala_id = $2 AND cancelada_at IS NULL', [sesionId, salaId]);
  if (!s) throw notFound('Esa sesión ya no está programada.');
  return s;
};

export async function confirmar(db, user, salaId, sesionId, voy, now) {
  await miembro(db, user, salaId);
  await sesionDe(db, salaId, sesionId);
  if (voy) await db.query('INSERT INTO aula_sala_asistentes (sesion_id, user_id, created_at) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING', [sesionId, user.id, now]);
  else await db.query('DELETE FROM aula_sala_asistentes WHERE sesion_id = $1 AND user_id = $2', [sesionId, user.id]);
}

export async function cancelarSesion(db, user, salaId, sesionId, now) {
  const { sala, manda } = await miembro(db, user, salaId);
  const s = await sesionDe(db, salaId, sesionId);
  if (!manda && s.creada_por !== user.id) throw forbidden('Solo quien la programó puede cancelarla.');
  await db.query('UPDATE aula_sala_sesiones SET cancelada_at = $2 WHERE id = $1', [sesionId, now]);
  const van = await many(db, 'SELECT user_id FROM aula_sala_asistentes WHERE sesion_id = $1 AND user_id <> $2', [sesionId, user.id]);
  await notifyMany(db, van.map((o) => o.user_id), {
    type: 'sala_sesion', title: `Se canceló una sesión de ${sala.nombre}`, body: s.titulo, link: `/aula/salas/${salaId}`, dedupeKey: `sala-cancelada-${sesionId}`, now,
  });
}

/** Próxima sesión de cualquiera de mis salas, para el inicio del aula. */
export async function proximaSesion(db, user, now) {
  const s = await one(
    db,
    `SELECT s.id, s.titulo, s.inicia_at, s.sala_id, sa.nombre FROM aula_sala_sesiones s
       JOIN aula_sala_miembros m ON m.sala_id = s.sala_id AND m.user_id = $1
       JOIN aula_salas sa ON sa.id = s.sala_id AND sa.archivada_at IS NULL
      WHERE s.cancelada_at IS NULL AND s.inicia_at + make_interval(mins => s.minutos) > $2
      ORDER BY s.inicia_at LIMIT 1`,
    [user.id, now],
  );
  return s ? { id: s.id, titulo: s.titulo, iniciaEl: s.inicia_at, salaId: s.sala_id, sala: s.nombre } : null;
}

// ─── Archivos ───────────────────────────────────────────────

export async function agregarArchivo(db, user, salaId, fileId, now) {
  await miembro(db, user, salaId);
  const f = await one(
    db,
    `SELECT id FROM aula_files WHERE id = $1 AND uploaded_by = $2 AND purpose = 'sala' AND status = 'listo' AND deleted_at IS NULL`,
    [fileId, user.id],
  );
  if (!f) throw notFound('No encontramos ese archivo.');
  await db.query('INSERT INTO aula_sala_archivos (sala_id, file_id, user_id, created_at) VALUES ($1, $2, $3, $4)', [salaId, fileId, user.id, now]);
}

export async function quitarArchivo(db, user, salaId, archivoId, now) {
  const { manda } = await miembro(db, user, salaId);
  const a = await one(
    db,
    `UPDATE aula_sala_archivos SET retirado_at = $4 WHERE id = $1 AND sala_id = $2 AND retirado_at IS NULL AND (user_id = $3 OR $5) RETURNING id`,
    [archivoId, salaId, user.id, now, manda],
  );
  if (!a) throw notFound('No encontramos ese archivo.');
}

// ─── El cuarto de estudio: avance y minutos ─────────────────

const CLAVE_DE_AVANCE = /^(tema|paper):[a-z0-9-]{1,60}$/;

export async function estudio(db, user, salaId, now = new Date()) {
  await miembro(db, user, salaId);
  const semana = bogotaDayStart(lunesDe(now));
  const [mias, leidos, minutos] = await Promise.all([
    many(db, 'SELECT clave FROM aula_sala_avance WHERE sala_id = $1 AND user_id = $2', [salaId, user.id]),
    many(db, `SELECT clave, count(*)::int AS n FROM aula_sala_avance WHERE sala_id = $1 AND clave LIKE 'paper:%' GROUP BY clave`, [salaId]),
    one(
      db,
      `SELECT coalesce(sum(minutos), 0)::int AS sala, coalesce(sum(minutos) FILTER (WHERE user_id = $2), 0)::int AS mios,
              count(DISTINCT user_id)::int AS personas
         FROM aula_sala_foco WHERE sala_id = $1 AND created_at >= $3`,
      [salaId, user.id, semana],
    ),
  ]);
  return {
    hechos: mias.map((m) => m.clave),
    leidos: Object.fromEntries(leidos.map((l) => [l.clave, l.n])),
    minutos,
  };
}

export async function marcarAvance(db, user, salaId, datos = {}, now = new Date()) {
  await miembro(db, user, salaId);
  const clave = str(datos.clave, 'clave', 'El tema', { max: 70 });
  if (!CLAVE_DE_AVANCE.test(clave)) throw badRequest('Ese tema no existe.', { field: 'clave' });
  if (typeof datos.hecho !== 'boolean') throw badRequest('Falta el estado.', { field: 'hecho' });
  if (!datos.hecho) {
    await db.query('DELETE FROM aula_sala_avance WHERE sala_id = $1 AND user_id = $2 AND clave = $3', [salaId, user.id, clave]);
    return;
  }
  const { n } = await one(db, 'SELECT count(*)::int AS n FROM aula_sala_avance WHERE sala_id = $1 AND user_id = $2', [salaId, user.id]);
  if (n >= 200) throw badRequest('Ya marcaste demasiados temas en esta sala.');
  await db.query('INSERT INTO aula_sala_avance (sala_id, user_id, clave, created_at) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING', [salaId, user.id, clave, now]);
}

/** Suma un bloque de estudio terminado. Nadie estudia 25 minutos en menos de 25. */
export async function sumarFoco(db, user, salaId, minutos, now = new Date()) {
  await miembro(db, user, salaId);
  const m = int(minutos, 'minutos', 'Los minutos', { min: 5, max: 60 });
  await db.query(
    `INSERT INTO aula_sala_foco (sala_id, user_id, minutos, created_at)
     SELECT $1::bigint, $2::bigint, $3::smallint, $4::timestamptz
      WHERE NOT EXISTS (SELECT 1 FROM aula_sala_foco WHERE user_id = $2 AND created_at > $4::timestamptz - make_interval(mins => $3::int - 1))`,
    [salaId, user.id, m, now],
  );
}
