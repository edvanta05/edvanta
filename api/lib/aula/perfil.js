/**
 * Perfil del estudiante, su semana, los cursos guardados y el repaso
 * espaciado. Todo sale de lo que la persona hizo de verdad: el avance de
 * «Mi semana» lo cuenta el servidor, no una casilla.
 */
import { many, one } from './db.js';
import { badRequest, bogotaDayStart, bogotaYmd, bool, notFound, oneOf, str } from './http.js';
import { limite, lunesDe, nombrePublico, sinDatosPersonales, sumarDias } from './comunidad.js';

export const CARRERAS = ['farmacia-clinica', 'calidad', 'asuntos-regulatorios', 'farmacovigilancia'];
const MAX_METAS = 6;

const fila = (db, userId) => one(db, 'SELECT * FROM aula_perfiles WHERE user_id = $1', [userId]);

const vista = (p, user) => ({
  nombre: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
  titular: p?.titular || '',
  ciudad: p?.ciudad || '',
  sobreMi: p?.sobre_mi || '',
  carreraObjetivo: p?.carrera_objetivo || null,
  visible: Boolean(p?.visible),
});

export async function leerPerfil(db, user) {
  return vista(await fila(db, user.id), user);
}

export async function guardarPerfil(db, user, datos = {}, now = new Date()) {
  const previo = vista(await fila(db, user.id), user);
  const trae = (k) => Object.prototype.hasOwnProperty.call(datos, k);
  const texto = (k, etiqueta, max) => (trae(k)
    ? sinDatosPersonales(str(datos[k], k, etiqueta, { max, optional: true }), k) : previo[k] || null);
  const titular = texto('titular', 'El titular', 120);
  const ciudad = texto('ciudad', 'La ciudad', 80);
  const sobreMi = texto('sobreMi', 'La presentación', 600);
  const carrera = trae('carreraObjetivo')
    ? oneOf(datos.carreraObjetivo, 'carreraObjetivo', 'La carrera objetivo', CARRERAS, { optional: true })
    : previo.carreraObjetivo;
  const visible = trae('visible') ? bool(datos.visible, 'visible', 'La visibilidad') : previo.visible;
  const p = await one(
    db,
    `INSERT INTO aula_perfiles (user_id, titular, ciudad, sobre_mi, carrera_objetivo, visible, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $7)
     ON CONFLICT (user_id) DO UPDATE SET titular = EXCLUDED.titular, ciudad = EXCLUDED.ciudad,
       sobre_mi = EXCLUDED.sobre_mi, carrera_objetivo = EXCLUDED.carrera_objetivo,
       visible = EXCLUDED.visible, updated_at = EXCLUDED.updated_at
     RETURNING *`,
    [user.id, titular, ciudad, sobreMi, carrera, visible, now],
  );
  return vista(p, user);
}

/** Competencias en construcción: el área de cada curso y sus evidencias reales. */
async function competencias(db, userId) {
  const filas = await many(
    db,
    `SELECT c.id, c.title, c.category, c.learning_outcomes, e.progress_pct, e.lessons_done, e.lessons_required,
            e.assessments_passed, e.assessments_required, e.activities_approved, e.activities_required
       FROM aula_enrollments_v e JOIN aula_courses c ON c.id = e.course_id
      WHERE e.user_id = $1 AND e.withdrawn_at IS NULL AND c.deleted_at IS NULL AND e.lessons_done > 0
      ORDER BY e.progress_pct DESC, c.id LIMIT 6`,
    [userId],
  );
  return filas.map((f) => ({
    courseId: f.id,
    nombre: f.category || f.title,
    desde: f.title,
    nivel: Math.min(6, Math.max(1, Math.round((Number(f.progress_pct) / 100) * 6))),
    evidencias: [
      `${f.lessons_done} de ${f.lessons_required} clases`,
      f.assessments_required ? `${f.assessments_passed} de ${f.assessments_required} evaluaciones` : null,
      f.activities_required ? `${f.activities_approved} de ${f.activities_required} actividades` : null,
    ].filter(Boolean),
  }));
}

export async function certificadosDe(db, userId) {
  const filas = await many(
    db,
    `SELECT ce.code, ce.course_title, ce.hours, ce.issued_at FROM aula_certificates ce
       JOIN aula_enrollments e ON e.id = ce.enrollment_id
      WHERE e.user_id = $1 AND ce.status = 'emitido' ORDER BY ce.issued_at DESC`,
    [userId],
  );
  return filas.map((c) => ({ codigo: c.code, curso: c.course_title, horas: c.hours, emitidoEl: c.issued_at }));
}

export async function resumenDePerfil(db, user) {
  const [perfil, comp, certificados, constancias, salas] = await Promise.all([
    leerPerfil(db, user),
    competencias(db, user.id),
    certificadosDe(db, user.id),
    many(
      db,
      `SELECT c.codigo, c.tipo, c.en_perfil, c.created_at, p.titulo, p.slug
         FROM aula_constancias c JOIN aula_proyectos p ON p.id = c.proyecto_id
        WHERE c.user_id = $1 ORDER BY c.id DESC`,
      [user.id],
    ),
    many(
      db,
      `SELECT s.id, s.nombre, s.area, s.imagen FROM aula_sala_miembros m JOIN aula_salas s ON s.id = m.sala_id
        WHERE m.user_id = $1 AND s.archivada_at IS NULL ORDER BY m.created_at DESC`,
      [user.id],
    ),
  ]);
  return {
    perfil,
    competencias: comp,
    certificados,
    constancias: constancias.map((c) => ({
      codigo: c.codigo, tipo: c.tipo, enPerfil: c.en_perfil, creadaEl: c.created_at, proyecto: c.titulo, slug: c.slug,
    })),
    salas,
  };
}

/** Lo que ve un colega. Solo si la persona activó su perfil. */
export async function perfilDeColega(db, userId) {
  const u = await one(
    db,
    `SELECT u.id, u.first_name, u.last_name, p.titular, p.ciudad, p.sobre_mi, p.visible
       FROM aula_users u JOIN aula_perfiles p ON p.user_id = u.id
      WHERE u.id = $1 AND p.visible AND u.deleted_at IS NULL AND u.status = 'active'`,
    [userId],
  );
  if (!u) throw notFound('Este perfil no está disponible.');
  const [certificados, constancias] = await Promise.all([
    certificadosDe(db, userId),
    many(
      db,
      `SELECT c.codigo, c.tipo, p.titulo, p.slug FROM aula_constancias c
         JOIN aula_proyectos p ON p.id = c.proyecto_id WHERE c.user_id = $1 AND c.en_perfil ORDER BY c.id DESC`,
      [userId],
    ),
  ]);
  return {
    id: u.id,
    nombre: nombrePublico({ nombre: u.first_name, apellido: u.last_name, visible: true }),
    titular: u.titular || '',
    ciudad: u.ciudad || '',
    sobreMi: u.sobre_mi || '',
    certificados: certificados.map(({ curso, emitidoEl }) => ({ curso, emitidoEl })),
    constancias: constancias.map((c) => ({ tipo: c.tipo, proyecto: c.titulo, slug: c.slug })),
  };
}

export async function ponerConstanciaEnPerfil(db, userId, codigo, enPerfil) {
  const c = await one(
    db,
    'UPDATE aula_constancias SET en_perfil = $3 WHERE codigo = $1 AND user_id = $2 RETURNING codigo, en_perfil',
    [codigo, userId, enPerfil],
  );
  if (!c) throw notFound('No encontramos esa constancia.');
  return { codigo: c.codigo, enPerfil: c.en_perfil };
}

// ─── Mi semana ──────────────────────────────────────────────

export async function semanaDe(db, user, now) {
  const lunes = lunesDe(now);
  const desde = bogotaDayStart(lunes);
  const [auto, metas] = await Promise.all([
    one(
      db,
      `SELECT
         EXISTS (SELECT 1 FROM aula_perfiles WHERE user_id = $1 AND carrera_objetivo IS NOT NULL) AS carrera,
         EXISTS (SELECT 1 FROM aula_lesson_progress lp JOIN aula_enrollments e ON e.id = lp.enrollment_id
                  WHERE e.user_id = $1 AND lp.completed_at >= $2) AS clase,
         EXISTS (SELECT 1 FROM aula_repasos WHERE user_id = $1 AND respondida_at >= $2) AS repaso,
         (EXISTS (SELECT 1 FROM aula_muro WHERE user_id = $1 AND created_at >= $2 AND retirada_at IS NULL)
          OR EXISTS (SELECT 1 FROM aula_muro_respuestas WHERE user_id = $1 AND created_at >= $2 AND retirada_at IS NULL)
          OR EXISTS (SELECT 1 FROM aula_sala_mensajes WHERE user_id = $1 AND created_at >= $2 AND retirado_at IS NULL)) AS aporte`,
      [user.id, desde],
    ),
    many(db, 'SELECT id, texto, hecha_at FROM aula_metas WHERE user_id = $1 AND semana = $2 ORDER BY id', [user.id, lunes]),
  ]);
  const items = [
    { id: 'carrera', texto: 'Elegir mi carrera objetivo', hecha: auto.carrera, automatica: true, enlace: '/aula/perfil' },
    { id: 'clase', texto: 'Terminar una clase', hecha: auto.clase, automatica: true, enlace: null },
    { id: 'repaso', texto: 'Hacer un repaso de un minuto', hecha: auto.repaso, automatica: true, enlace: '#repaso' },
    { id: 'aporte', texto: 'Preguntar o responder en el muro o en una sala', hecha: auto.aporte, automatica: true, enlace: '/aula/muro' },
    ...metas.map((m) => ({ id: m.id, texto: m.texto, hecha: Boolean(m.hecha_at), automatica: false })),
  ];
  return { semana: lunes, items, hechas: items.filter((i) => i.hecha).length, total: items.length, puedeAgregar: metas.length < MAX_METAS };
}

export async function agregarMeta(db, user, texto, now) {
  const limpio = str(texto, 'texto', 'La meta', { max: 120 });
  const lunes = lunesDe(now);
  const { n } = await one(db, 'SELECT count(*)::int AS n FROM aula_metas WHERE user_id = $1 AND semana = $2', [user.id, lunes]);
  if (n >= MAX_METAS) throw badRequest(`Puedes tener hasta ${MAX_METAS} metas propias por semana. Quita una para agregar otra.`);
  await db.query('INSERT INTO aula_metas (user_id, semana, texto, created_at) VALUES ($1, $2, $3, $4)', [user.id, lunes, limpio, now]);
}

export async function marcarMeta(db, user, metaId, hecha, now) {
  const r = await one(
    db,
    'UPDATE aula_metas SET hecha_at = $3 WHERE id = $1 AND user_id = $2 RETURNING id',
    [metaId, user.id, hecha ? now : null],
  );
  if (!r) throw notFound('No encontramos esa meta.');
}

export async function quitarMeta(db, user, metaId) {
  await db.query('DELETE FROM aula_metas WHERE id = $1 AND user_id = $2', [metaId, user.id]);
}

// ─── Repaso espaciado ───────────────────────────────────────

/** Días hasta que la pregunta vuelve, según los aciertos seguidos. */
export const diasDeRepaso = (racha) => (racha <= 0 ? 1 : [2, 4, 9, 20, 45][Math.min(racha, 5) - 1]);

export async function estadoDeRepaso(db, user, now) {
  const hoy = bogotaYmd(now);
  const filas = await many(db, 'SELECT pregunta, proxima, respondida_at FROM aula_repasos WHERE user_id = $1', [user.id]);
  return {
    vencidas: filas.filter((f) => f.proxima <= hoy).map((f) => f.pregunta),
    vistas: filas.map((f) => f.pregunta),
    respondidasHoy: filas.filter((f) => bogotaYmd(f.respondida_at) === hoy).length,
  };
}

export async function responderRepaso(db, user, datos, now) {
  const pregunta = str(datos?.pregunta, 'pregunta', 'La pregunta', { max: 160 });
  if (!/^[a-z0-9-]+\/[a-z0-9_-]+$/i.test(pregunta)) throw badRequest('Esa pregunta no es válida.', { field: 'pregunta' });
  const acierto = bool(datos?.acierto, 'acierto', 'El resultado');
  const hoy = bogotaYmd(now);
  const previa = await one(db, 'SELECT racha, respondida_at FROM aula_repasos WHERE user_id = $1 AND pregunta = $2', [user.id, pregunta]);
  if (!previa) {
    const { n } = await one(db, 'SELECT count(*)::int AS n FROM aula_repasos WHERE user_id = $1', [user.id]);
    if (n >= 3000) throw badRequest('Ya tienes demasiadas preguntas en repaso.');
  }
  // Repetirla el mismo día no alarga el plazo: la memoria necesita espacio.
  const mismoDia = previa && bogotaYmd(previa.respondida_at) === hoy;
  const racha = !acierto ? 0 : mismoDia ? previa.racha : (previa?.racha || 0) + 1;
  const proxima = sumarDias(hoy, diasDeRepaso(racha));
  await db.query(
    `INSERT INTO aula_repasos (user_id, pregunta, racha, aciertos, respuestas, proxima, respondida_at)
     VALUES ($1, $2, $3, $4, 1, $5, $6)
     ON CONFLICT (user_id, pregunta) DO UPDATE SET racha = EXCLUDED.racha,
       aciertos = aula_repasos.aciertos + EXCLUDED.aciertos, respuestas = aula_repasos.respuestas + 1,
       proxima = EXCLUDED.proxima, respondida_at = EXCLUDED.respondida_at`,
    [user.id, pregunta, racha, acierto ? 1 : 0, proxima, now],
  );
  return { proxima };
}

// ─── Cursos guardados ───────────────────────────────────────

export async function guardarCurso(db, user, courseId, guardar, now) {
  if (!guardar) {
    await db.query('DELETE FROM aula_cursos_guardados WHERE user_id = $1 AND course_id = $2', [user.id, courseId]);
    return;
  }
  const c = await one(
    db,
    `SELECT id FROM aula_courses WHERE id = $1 AND kind = 'edvanta' AND status = 'publicado' AND deleted_at IS NULL`,
    [courseId],
  );
  if (!c) throw notFound('Este curso ya no está disponible.');
  await limite(db, 'aula_cursos_guardados', user.id, { max: 60, minutos: 60, now });
  await db.query('INSERT INTO aula_cursos_guardados (user_id, course_id, created_at) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING', [user.id, courseId, now]);
}

export async function cursosGuardados(db, user) {
  return (await many(db, 'SELECT course_id FROM aula_cursos_guardados WHERE user_id = $1 ORDER BY created_at DESC', [user.id])).map((f) => f.course_id);
}
